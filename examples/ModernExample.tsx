import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { ModernPlacesAutocomplete, Place } from '../src';

const ModernExample: React.FC = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const handlePlaceSelect = (place: Place) => {
    setSelectedPlace(place);
    Alert.alert('Place Selected', `You selected: ${place.description}`);
  };

  const handleTextChange = (text: string) => {
    console.log('Text changed:', text);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modern Google Places Autocomplete</Text>
      <Text style={styles.subtitle}>Using the new Places API (New)</Text>

      <ModernPlacesAutocomplete
        apiKey="YOUR_GOOGLE_PLACES_API_KEY"
        placeholder="Search for a place..."
        onPlaceSelect={handlePlaceSelect}
        onTextChange={handleTextChange}
        country="ng"
        language="en"
        debounceMs={300}
        minLength={2}
        loadingColor="#007AFF"
        containerStyle={styles.autocompleteContainer}
        inputStyle={styles.input}
        listStyle={styles.list}
        itemStyle={styles.item}
        itemTextStyle={styles.itemText}
        itemSubTextStyle={styles.itemSubText}
      />

      {selectedPlace && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Selected Place:</Text>
          <Text style={styles.resultText}>
            Name: {selectedPlace.description}
          </Text>
          <Text style={styles.resultText}>
            Place ID: {selectedPlace.place_id}
          </Text>
          <Text style={styles.resultText}>
            Main Text: {selectedPlace.structured_formatting.main_text}
          </Text>
          {selectedPlace.structured_formatting.secondary_text && (
            <Text style={styles.resultText}>
              Secondary Text:{' '}
              {selectedPlace.structured_formatting.secondary_text}
            </Text>
          )}
        </View>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Features:</Text>
        <Text style={styles.infoText}>✅ New Google Places API (New)</Text>
        <Text style={styles.infoText}>✅ POST requests with JSON body</Text>
        <Text style={styles.infoText}>✅ Location bias support</Text>
        <Text style={styles.infoText}>✅ Country and language filtering</Text>
        <Text style={styles.infoText}>✅ Debounced search</Text>
        <Text style={styles.infoText}>✅ Customizable styling</Text>
        <Text style={styles.infoText}>✅ TypeScript support</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  autocompleteContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    borderColor: '#ddd',
  },
  list: {
    backgroundColor: 'white',
  },
  item: {
    backgroundColor: 'white',
  },
  itemText: {
    color: '#333',
  },
  itemSubText: {
    color: '#666',
  },
  resultContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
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
    marginBottom: 4,
  },
  infoContainer: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 8,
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

export default ModernExample;
