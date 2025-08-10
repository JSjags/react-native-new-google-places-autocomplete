import { Place } from '../types';

const GOOGLE_PLACES_API_BASE = 'https://maps.googleapis.com/maps/api/place';
const GOOGLE_PLACES_API_NEW = 'https://places.googleapis.com/v1';

export class PlacesAPIError extends Error {
  constructor(
    message: string,
    public status: string
  ) {
    super(message);
    this.name = 'PlacesAPIError';
  }
}

export const buildQueryString = (params: Record<string, any>): string => {
  return Object.keys(params)
    .filter(key => params[key] !== undefined && params[key] !== null)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
};

export const searchPlacesNew = async (
  apiKey: string,
  input: string,
  options: {
    includedRegionCodes?: string[];
    languageCode?: string;
    locationBias?: {
      latitude: number;
      longitude: number;
      radius?: number;
    };
    locationRestriction?: {
      latitude: number;
      longitude: number;
      radius: number;
    };
    origin?: {
      latitude: number;
      longitude: number;
    };
    regionCode?: string;
    sessionToken?: string;
    includedPrimaryTypes?: string[];
    includeQueryPredictions?: boolean;
    includePureServiceAreaBusinesses?: boolean;
    inputOffset?: number;
  } = {}
): Promise<Place[]> => {
  try {
    const requestBody: any = {
      input,
      includedRegionCodes: options.includedRegionCodes,
      languageCode: options.languageCode || 'en',
    };

    // Add location bias if provided
    if (options.locationBias) {
      requestBody.locationBias = {
        circle: {
          center: {
            latitude: options.locationBias.latitude,
            longitude: options.locationBias.longitude,
          },
          radius: options.locationBias.radius || 5000.0,
        },
      };
    }

    // Add location restriction if provided
    if (options.locationRestriction) {
      requestBody.locationRestriction = {
        circle: {
          center: {
            latitude: options.locationRestriction.latitude,
            longitude: options.locationRestriction.longitude,
          },
          radius: options.locationRestriction.radius,
        },
      };
    }

    // Add origin if provided
    if (options.origin) {
      requestBody.origin = {
        latitude: options.origin.latitude,
        longitude: options.origin.longitude,
      };
    }

    // Add region code if provided
    if (options.regionCode) {
      requestBody.regionCode = options.regionCode;
    }

    // Add session token if provided
    if (options.sessionToken) {
      requestBody.sessionToken = options.sessionToken;
    }

    // Add included primary types if provided
    if (
      options.includedPrimaryTypes &&
      options.includedPrimaryTypes.length > 0
    ) {
      requestBody.includedPrimaryTypes = options.includedPrimaryTypes;
    }

    // Add include query predictions if provided
    if (options.includeQueryPredictions) {
      requestBody.includeQueryPredictions = options.includeQueryPredictions;
    }

    // Add include pure service area businesses if provided
    if (options.includePureServiceAreaBusinesses) {
      requestBody.includePureServiceAreaBusinesses =
        options.includePureServiceAreaBusinesses;
    }

    // Add input offset if provided
    if (options.inputOffset !== undefined) {
      requestBody.inputOffset = options.inputOffset;
    }

    const response = await fetch(
      `${GOOGLE_PLACES_API_NEW}/places:autocomplete`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      throw new PlacesAPIError(
        `HTTP error! status: ${response.status}`,
        'HTTP_ERROR'
      );
    }

    const data = await response.json();

    // Debug logging (remove in production)
    if (__DEV__) {
      console.log('Places API Response:', data);
    }

    if (data.suggestions) {
      // Transform the new API response format to match our interface
      const transformedPredictions = data.suggestions
        .filter((suggestion: any) => suggestion.placePrediction)
        .map((suggestion: any) => ({
          place_id: suggestion.placePrediction.placeId,
          description: suggestion.placePrediction.text.text,
          structured_formatting: {
            main_text:
              suggestion.placePrediction.structuredFormat.mainText.text,
            secondary_text:
              suggestion.placePrediction.structuredFormat.secondaryText?.text ||
              '',
          },
          terms: [],
          types: suggestion.placePrediction.types || [],
        }));

      return transformedPredictions;
    } else {
      console.warn('Places API Error:', data.error?.message || 'Unknown error');
      return [];
    }
  } catch (error) {
    if (error instanceof PlacesAPIError) {
      throw error;
    }
    throw new PlacesAPIError(
      `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      'NETWORK_ERROR'
    );
  }
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const generateSessionToken = (): string => {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
};

export const validateApiKey = (apiKey: string): boolean => {
  return typeof apiKey === 'string' && apiKey.length > 0;
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};
