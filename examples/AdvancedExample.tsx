import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  GoogleNewPlacesAutocomplete,
  Place,
} from 'react-native-new-google-places-autocomplete';

const AdvancedExample: React.FC = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [searchHistory, setSearchHistory] = useState<Place[]>([]);
  const autocompleteRef = useRef<any>(null);

  const predefinedPlaces: Place[] = [
    {
      place_id: 'predefined_1',
      description: '🏠 Home',
      structured_formatting: {
        main_text: '🏠 Home',
        secondary_text: '123 Main St, City',
      },
      terms: [],
      types: ['predefined'],
    },
    {
      place_id: 'predefined_2',
      description: '🏢 Work',
      structured_formatting: {
        main_text: '🏢 Work',
        secondary_text: '456 Business Ave, City',
      },
      terms: [],
      types: ['predefined'],
    },
  ];

  const handlePlaceSelected = (place: Place) => {
    setSelectedPlace(place);

    // Add to search history if it's not a predefined place
    if (
      !place.types.includes('predefined') &&
      place.place_id !== 'current_location'
    ) {
      setSearchHistory(prev => {
        const filtered = prev.filter(p => p.place_id !== place.place_id);
        return [place, ...filtered.slice(0, 4)]; // Keep last 5 searches
      });
    }

    Alert.alert('Place Selected', `You selected: ${place.description}`);
  };

  const handleError = (error: string) => {
    Alert.alert('Error', `An error occurred: ${error}`);
  };

  const handleNotFound = () => {
    Alert.alert('No Results', 'No places found for your search.');
  };

  const clearSearch = () => {
    autocompleteRef.current?.clear();
    setSelectedPlace(null);
  };

  const focusSearch = () => {
    autocompleteRef.current?.focus();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Advanced Google Places Autocomplete</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={focusSearch}>
          <Text style={styles.buttonText}>Focus Search</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={clearSearch}>
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <GoogleNewPlacesAutocomplete
        ref={autocompleteRef}
        apiKey="YOUR_GOOGLE_PLACES_API_KEY"
        placeholder="Search for a place..."
        onPlaceSelected={handlePlaceSelected}
        onError={handleError}
        onNotFound={handleNotFound}
        minLength={2}
        debounce={500}
        fetchDetails={true}
        currentLocation={true}
        currentLocationLabel="📍 Use Current Location"
        predefinedPlaces={predefinedPlaces}
        predefinedPlacesAlwaysVisible={true}
        query={{
          language: 'en',
          types: 'geocode',
          components: 'country:us',
        }}
        styles={{
          container: {
            flex: 0,
            marginHorizontal: 16,
            marginTop: 20,
          },
          textInput: {
            height: 50,
            color: '#5d5d5d',
            fontSize: 16,
            backgroundColor: 'white',
            borderRadius: 12,
            borderWidth: 2,
            borderColor: '#007AFF',
            paddingHorizontal: 16,
          },
          listView: {
            backgroundColor: 'white',
            borderRadius: 12,
            marginTop: 8,
            elevation: 5,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            maxHeight: 400,
          },
          row: {
            backgroundColor: 'white',
            padding: 16,
            minHeight: 50,
            borderBottomWidth: 0.5,
            borderBottomColor: '#f0f0f0',
          },
          description: {
            fontSize: 15,
            color: '#000',
            fontWeight: '500',
          },
          separator: {
            height: 1,
            backgroundColor: '#f0f0f0',
          },
          poweredContainer: {
            backgroundColor: '#f8f9fa',
            borderTopWidth: 1,
            borderTopColor: '#e9ecef',
          },
          powered: {
            fontSize: 12,
            color: '#6c757d',
            fontStyle: 'italic',
          },
        }}
        textInputProps={{
          autoCorrect: false,
          autoCapitalize: 'words',
          returnKeyType: 'search',
        }}
      />

      {selectedPlace && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Selected Place Details:</Text>
          <Text style={styles.resultText}>
            Name: {selectedPlace.description}
          </Text>

          {selectedPlace.geometry && (
            <Text style={styles.resultText}>
              Coordinates: {selectedPlace.geometry.location.lat.toFixed(6)},{' '}
              {selectedPlace.geometry.location.lng.toFixed(6)}
            </Text>
          )}

          {selectedPlace.details && (
            <>
              <Text style={styles.resultText}>
                Full Address: {selectedPlace.details.formatted_address}
              </Text>
              <Text style={styles.resultText}>
                Types: {selectedPlace.details.types.join(', ')}
              </Text>
            </>
          )}

          <Text style={styles.resultText}>
            Place ID: {selectedPlace.place_id}
          </Text>
        </View>
      )}

      {searchHistory.length > 0 && (
        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Recent Searches:</Text>
          {searchHistory.map((place, index) => (
            <TouchableOpacity
              key={`${place.place_id}-${index}`}
              style={styles.historyItem}
              onPress={() => handlePlaceSelected(place)}
            >
              <Text style={styles.historyText}>{place.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Features Demonstrated:</Text>
        <Text style={styles.infoText}>• Custom styling and theming</Text>
        <Text style={styles.infoText}>• Predefined places (Home, Work)</Text>
        <Text style={styles.infoText}>• Current location option</Text>
        <Text style={styles.infoText}>• Place details fetching</Text>
        <Text style={styles.infoText}>• Search history tracking</Text>
        <Text style={styles.infoText}>• Custom query parameters</Text>
        <Text style={styles.infoText}>• Ref methods (focus, clear)</Text>
        <Text style={styles.infoText}>• Error and not found handling</Text>
        <Text style={styles.infoText}>• Debounced search (500ms)</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  resultText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    lineHeight: 20,
  },
  historyContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  historyItem: {
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0',
  },
  historyText: {
    fontSize: 14,
    color: '#666',
  },
  infoContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1976d2',
  },
  infoText: {
    fontSize: 14,
    color: '#424242',
    marginBottom: 4,
  },
});

export default AdvancedExample;
