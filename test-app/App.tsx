import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Alert,
} from 'react-native';
import { GoogleNewPlacesAutocomplete, Place } from '../src';

const App = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const handlePlaceSelect = (place: Place) => {
    setSelectedPlace(place);
    Alert.alert('Success!', `Selected: ${place.description}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Package Test App</Text>
          <Text style={styles.subtitle}>
            Testing GoogleNewPlacesAutocomplete with Google Places API (New)
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Test</Text>
          <GoogleNewPlacesAutocomplete
            apiKey="YOUR_GOOGLE_PLACES_API_KEY"
            placeholder="Search for a place..."
            onPlaceSelect={handlePlaceSelect}
            includedRegionCodes={['NG']}
            languageCode="en"
            containerStyle={{
              marginBottom: 20,
            }}
            inputStyle={{
              height: 44,
              color: '#5d5d5d',
              fontSize: 16,
              backgroundColor: 'white',
              borderRadius: 8,
              borderWidth: 1,
              borderColor: '#ddd',
              paddingHorizontal: 12,
            }}
            listStyle={{
              backgroundColor: 'white',
              borderRadius: 8,
              marginTop: 4,
              elevation: 3,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
            }}
            itemStyle={{
              backgroundColor: 'white',
              padding: 16,
              minHeight: 44,
            }}
            itemTextStyle={{
              fontSize: 15,
              color: '#000',
            }}
            loadingColor="#007AFF"
            loadingText="Finding places..."
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Custom Loading Test</Text>
          <GoogleNewPlacesAutocomplete
            apiKey="YOUR_GOOGLE_PLACES_API_KEY"
            placeholder="Search with custom loader..."
            onPlaceSelect={handlePlaceSelect}
            includedRegionCodes={['NG']}
            languageCode="en"
            loadingColor="#FF6B6B"
            loadingText="Searching for places..."
            loadingTextStyle={{
              color: '#FF6B6B',
              fontSize: 12,
              fontStyle: 'italic',
            }}
            containerStyle={{
              marginBottom: 20,
            }}
            inputStyle={{
              height: 44,
              color: '#5d5d5d',
              fontSize: 16,
              backgroundColor: 'white',
              borderRadius: 8,
              borderWidth: 1,
              borderColor: '#ddd',
              paddingHorizontal: 12,
            }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>No Loader Test</Text>
          <GoogleNewPlacesAutocomplete
            apiKey="YOUR_GOOGLE_PLACES_API_KEY"
            placeholder="Search without loader..."
            onPlaceSelect={handlePlaceSelect}
            includedRegionCodes={['NG']}
            languageCode="en"
            showLoader={false}
            containerStyle={{
              marginBottom: 20,
            }}
            inputStyle={{
              height: 44,
              color: '#5d5d5d',
              fontSize: 16,
              backgroundColor: 'white',
              borderRadius: 8,
              borderWidth: 1,
              borderColor: '#ddd',
              paddingHorizontal: 12,
            }}
          />
        </View>

        {selectedPlace && (
          <View style={styles.resultSection}>
            <Text style={styles.sectionTitle}>Selected Place:</Text>
            <View style={styles.resultCard}>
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
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Instructions:</Text>
          <Text style={styles.instructionText}>
            1. Replace "YOUR_GOOGLE_PLACES_API_KEY" with your actual API key
          </Text>
          <Text style={styles.instructionText}>
            2. Type in the search box to test autocomplete (Google Places API
            New)
          </Text>
          <Text style={styles.instructionText}>
            3. Select a place to see the result
          </Text>
          <Text style={styles.instructionText}>
            4. Check that the component renders correctly
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features to Test:</Text>
          <Text style={styles.featureText}>
            ✅ Google Places API (New) integration
          </Text>
          <Text style={styles.featureText}>✅ Basic rendering</Text>
          <Text style={styles.featureText}>✅ Text input functionality</Text>
          <Text style={styles.featureText}>✅ Place selection</Text>
          <Text style={styles.featureText}>✅ Styling customization</Text>
          <Text style={styles.featureText}>✅ TypeScript support</Text>
          <Text style={styles.featureText}>
            ✅ Region and language filtering
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    padding: 20,
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  resultSection: {
    padding: 20,
    backgroundColor: '#e8f5e8',
    margin: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  resultCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
});

export default App;
