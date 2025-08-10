import { searchPlaces, getPlaceDetails, buildQueryString, debounce, generateSessionToken, validateApiKey, sanitizeInput, PlacesAPIError } from '../api';

// Mock fetch globally
global.fetch = jest.fn();

describe('API Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('buildQueryString', () => {
    it('builds query string correctly', () => {
      const params = {
        key: 'test-key',
        input: 'New York',
        language: 'en',
      };

      const result = buildQueryString(params);
      expect(result).toBe('key=test-key&input=New%20York&language=en');
    });

    it('filters out undefined and null values', () => {
      const params = {
        key: 'test-key',
        input: 'New York',
        undefined: undefined,
        null: null,
        empty: '',
      };

      const result = buildQueryString(params);
      expect(result).toBe('key=test-key&input=New%20York&empty=');
    });
  });

  describe('searchPlaces', () => {
    it('successfully searches places', async () => {
      const mockResponse = {
        status: 'OK',
        predictions: [
          {
            place_id: '1',
            description: 'New York, NY, USA',
            structured_formatting: {
              main_text: 'New York',
              secondary_text: 'NY, USA',
            },
            terms: [],
            types: ['locality'],
          },
        ],
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const query = {
        key: 'test-key',
        input: 'New York',
      };

      const result = await searchPlaces(query);

      expect(fetch).toHaveBeenCalledWith(
        'https://maps.googleapis.com/maps/api/place/autocomplete/json?key=test-key&input=New%20York'
      );
      expect(result).toEqual(mockResponse.predictions);
    });

    it('handles ZERO_RESULTS status', async () => {
      const mockResponse = {
        status: 'ZERO_RESULTS',
        predictions: [],
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const query = {
        key: 'test-key',
        input: 'NonExistentPlace',
      };

      const result = await searchPlaces(query);

      expect(result).toEqual([]);
    });

    it('throws error for API errors', async () => {
      const mockResponse = {
        status: 'REQUEST_DENIED',
        error_message: 'Invalid API key',
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const query = {
        key: 'invalid-key',
        input: 'New York',
      };

      await expect(searchPlaces(query)).rejects.toThrow(PlacesAPIError);
    });

    it('throws error for HTTP errors', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
      });

      const query = {
        key: 'test-key',
        input: 'New York',
      };

      await expect(searchPlaces(query)).rejects.toThrow(PlacesAPIError);
    });

    it('throws error for network errors', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      const query = {
        key: 'test-key',
        input: 'New York',
      };

      await expect(searchPlaces(query)).rejects.toThrow(PlacesAPIError);
    });
  });

  describe('getPlaceDetails', () => {
    it('successfully fetches place details', async () => {
      const mockResponse = {
        status: 'OK',
        result: {
          place_id: '1',
          name: 'New York',
          formatted_address: 'New York, NY, USA',
          geometry: {
            location: { lat: 40.7128, lng: -74.0060 },
          },
          types: ['locality'],
          address_components: [],
        },
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await getPlaceDetails('1', 'test-key');

      expect(fetch).toHaveBeenCalledWith(
        'https://maps.googleapis.com/maps/api/place/details/json?place_id=1&key=test-key&fields=place_id%2Cname%2Cformatted_address%2Cgeometry%2Ctypes%2Caddress_components'
      );
      expect(result).toEqual(mockResponse.result);
    });

    it('throws error for API errors', async () => {
      const mockResponse = {
        status: 'NOT_FOUND',
        error_message: 'Place not found',
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await expect(getPlaceDetails('invalid-id', 'test-key')).rejects.toThrow(PlacesAPIError);
    });
  });

  describe('debounce', () => {
    it('debounces function calls', async () => {
      jest.useFakeTimers();
      
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn('test1');
      debouncedFn('test2');
      debouncedFn('test3');

      expect(mockFn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(300);

      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith('test3');

      jest.useRealTimers();
    });
  });

  describe('generateSessionToken', () => {
    it('generates unique session tokens', () => {
      const token1 = generateSessionToken();
      const token2 = generateSessionToken();

      expect(token1).toBeDefined();
      expect(token2).toBeDefined();
      expect(token1).not.toBe(token2);
      expect(typeof token1).toBe('string');
      expect(token1.length).toBeGreaterThan(0);
    });
  });

  describe('validateApiKey', () => {
    it('validates valid API keys', () => {
      expect(validateApiKey('valid-api-key')).toBe(true);
      expect(validateApiKey('AIzaSyB1234567890abcdefghijklmnopqrstuvwxyz')).toBe(true);
    });

    it('rejects invalid API keys', () => {
      expect(validateApiKey('')).toBe(false);
      expect(validateApiKey('   ')).toBe(false);
    });
  });

  describe('sanitizeInput', () => {
    it('sanitizes input correctly', () => {
      expect(sanitizeInput('  New York  ')).toBe('New York');
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
      expect(sanitizeInput('Normal text')).toBe('Normal text');
    });
  });

  describe('PlacesAPIError', () => {
    it('creates error with message and status', () => {
      const error = new PlacesAPIError('Test error', 'TEST_STATUS');
      
      expect(error.message).toBe('Test error');
      expect(error.status).toBe('TEST_STATUS');
      expect(error.name).toBe('PlacesAPIError');
    });
  });
}); 