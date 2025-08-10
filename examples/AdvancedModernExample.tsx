import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import {
  GoogleNewPlacesAutocomplete,
  Place,
  LocationBias,
  LocationRestriction,
} from '../src';

const AdvancedModernExample: React.FC = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const handlePlaceSelect = (place: Place) => {
    setSelectedPlace(place);
    Alert.alert('Place Selected', `You selected: ${place.description}`);
  };

  const handleTextChange = (text: string) => {
    console.log('Text changed:', text);
  };

  // Example location bias (Lagos, Nigeria)
  const locationBias: LocationBias = {
    latitude: 6.5244,
    longitude: 3.3792,
    radius: 10000, // 10km radius
  };

  // Example location restriction (restrict to Lagos area)
  const locationRestriction: LocationRestriction = {
    latitude: 6.5244,
    longitude: 3.3792,
    radius: 50000, // 50km radius
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Advanced Google New Places Autocomplete</Text>
      <Text style={styles.subtitle}>All Google Places API (New) Features</Text>

      {/* Basic Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Basic Search</Text>
        <GoogleNewPlacesAutocomplete
          apiKey="YOUR_GOOGLE_PLACES_API_KEY"
          placeholder="Search for a place..."
          onPlaceSelect={handlePlaceSelect}
          onTextChange={handleTextChange}
          includedRegionCodes={['NG']}
          languageCode="en"
          debounceMs={300}
          minLength={2}
        />
      </View>

      {/* Location Bias Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. With Location Bias (Lagos)</Text>
        <GoogleNewPlacesAutocomplete
          apiKey="YOUR_GOOGLE_PLACES_API_KEY"
          placeholder="Search near Lagos..."
          onPlaceSelect={handlePlaceSelect}
          locationBias={locationBias}
          includedRegionCodes={['NG']}
          languageCode="en"
          loadingColor="#FF6B6B"
        />
      </View>

      {/* Location Restriction Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. With Location Restriction</Text>
        <GoogleNewPlacesAutocomplete
          apiKey="YOUR_GOOGLE_PLACES_API_KEY"
          placeholder="Search within Lagos area..."
          onPlaceSelect={handlePlaceSelect}
          locationRestriction={locationRestriction}
          includedRegionCodes={['NG']}
          languageCode="en"
          loadingColor="#4ECDC4"
        />
      </View>

      {/* Business Data Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. With Primary Types Filter</Text>
        <GoogleNewPlacesAutocomplete
          apiKey="YOUR_GOOGLE_PLACES_API_KEY"
          placeholder="Search for restaurants..."
          onPlaceSelect={handlePlaceSelect}
          locationBias={locationBias}
          includedPrimaryTypes={['restaurant', 'cafe']}
          includedRegionCodes={['NG']}
          languageCode="en"
          loadingColor="#45B7D1"
        />
      </View>

      {/* Custom Styling Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>5. Custom Styling</Text>
        <GoogleNewPlacesAutocomplete
          apiKey="YOUR_GOOGLE_PLACES_API_KEY"
          placeholder="Custom styled search..."
          onPlaceSelect={handlePlaceSelect}
          includedRegionCodes={['NG']}
          languageCode="en"
          containerStyle={styles.customContainer}
          inputStyle={styles.customInput}
          listStyle={styles.customList}
          itemStyle={styles.customItem}
          itemTextStyle={styles.customItemText}
          itemSubTextStyle={styles.customItemSubText}
          loadingColor="#9B59B6"
        />
      </View>

      {/* Advanced Features Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>6. Advanced Features</Text>
        <GoogleNewPlacesAutocomplete
          apiKey="YOUR_GOOGLE_PLACES_API_KEY"
          placeholder="Advanced search..."
          onPlaceSelect={handlePlaceSelect}
          locationBias={locationBias}
          includedPrimaryTypes={['establishment', 'geocode']}
          includedRegionCodes={['NG']}
          languageCode="en"
          includeQueryPredictions={true}
          includePureServiceAreaBusinesses={true}
          sessionToken="your-session-token"
          regionCode="NG"
          debounceMs={500}
          minLength={3}
          loadingColor="#E67E22"
        />
      </View>

      {selectedPlace && (
        <View style={styles.resultSection}>
          <Text style={styles.resultTitle}>Selected Place Details:</Text>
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
          <Text style={styles.resultText}>
            Types: {selectedPlace.types.join(', ')}
          </Text>
        </View>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Available Features:</Text>
        <Text style={styles.infoText}>✅ Location Bias & Restriction</Text>
        <Text style={styles.infoText}>✅ Business Data Filtering</Text>
        <Text style={styles.infoText}>✅ Address Form Support</Text>
        <Text style={styles.infoText}>✅ Type Filtering</Text>
        <Text style={styles.infoText}>✅ Max Result Count</Text>
        <Text style={styles.infoText}>✅ Session Tokens</Text>
        <Text style={styles.infoText}>✅ Region Code Support</Text>
        <Text style={styles.infoText}>✅ Origin Location</Text>
        <Text style={styles.infoText}>✅ Customizable Styling</Text>
        <Text style={styles.infoText}>✅ Debounced Search</Text>
        <Text style={styles.infoText}>✅ Country & Language Filtering</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  resultSection: {
    backgroundColor: '#e8f5e8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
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
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
    marginBottom: 30,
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
  // Custom styling
  customContainer: {
    marginBottom: 10,
  },
  customInput: {
    backgroundColor: '#f0f0f0',
    borderColor: '#ddd',
    borderRadius: 12,
    height: 50,
    fontSize: 16,
  },
  customList: {
    backgroundColor: '#f8f9fa',
    borderColor: '#dee2e6',
    borderRadius: 12,
    elevation: 4,
  },
  customItem: {
    backgroundColor: '#ffffff',
    borderBottomColor: '#e9ecef',
    paddingVertical: 16,
  },
  customItemText: {
    color: '#495057',
    fontWeight: '600',
    fontSize: 15,
  },
  customItemSubText: {
    color: '#6c757d',
    fontSize: 13,
  },
});

export default AdvancedModernExample;
