import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { GoogleNewPlacesAutocomplete, Place } from 'react-native-new-google-places-autocomplete';

const BasicExample: React.FC = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const handlePlaceSelected = (place: Place) => {
    setSelectedPlace(place);
    Alert.alert('Place Selected', `You selected: ${place.description}`);
  };

  const handleError = (error: string) => {
    Alert.alert('Error', `An error occurred: ${error}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Google Places Autocomplete</Text>
      
      <GoogleNewPlacesAutocomplete
        apiKey="YOUR_GOOGLE_PLACES_API_KEY"
        placeholder="Search for a place..."
        onPlaceSelected={handlePlaceSelected}
        onError={handleError}
        styles={{
          container: {
            flex: 0,
            marginHorizontal: 16,
            marginTop: 20,
          },
          textInput: {
            height: 44,
            color: '#5d5d5d',
            fontSize: 16,
            backgroundColor: 'white',
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#ddd',
          },
          listView: {
            backgroundColor: 'white',
            borderRadius: 8,
            marginTop: 8,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
          },
          row: {
            backgroundColor: 'white',
            padding: 16,
            minHeight: 44,
          },
          description: {
            fontSize: 15,
            color: '#000',
          },
        }}
      />

      {selectedPlace && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Selected Place:</Text>
          <Text style={styles.resultText}>{selectedPlace.description}</Text>
          {selectedPlace.geometry && (
            <Text style={styles.resultText}>
              Lat: {selectedPlace.geometry.location.lat.toFixed(4)}, 
              Lng: {selectedPlace.geometry.location.lng.toFixed(4)}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  resultContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  resultText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});

export default BasicExample; 