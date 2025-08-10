import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';
import { Place, GoogleNewPlacesAutocompleteProps } from '../types';
import { searchPlacesNew } from '../utils/api';

export default function GoogleNewPlacesAutocomplete({
  apiKey,
  placeholder = 'Search for a place...',
  onPlaceSelect,
  onTextChange,
  value = '',
  onChangeText,
  style,
  containerStyle,
  inputStyle,
  listStyle,
  itemStyle,
  itemTextStyle,
  itemSubTextStyle,
  loadingColor = '#007AFF',
  showLoader = true,
  customLoader,
  loaderStyle,
  loadingText = 'Searching...',
  loadingTextStyle,
  debounceMs = 300,
  minLength = 2,
  includedRegionCodes = ['NG'],
  languageCode = 'en',
  locationBias,
  locationRestriction,
  origin,
  regionCode,
  sessionToken,
  includedPrimaryTypes,
  includeQueryPredictions,
  includePureServiceAreaBusinesses,
  inputOffset,
}: GoogleNewPlacesAutocompleteProps) {
  const [query, setQuery] = useState(value);
  const [predictions, setPredictions] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);
  const [showList, setShowList] = useState(false);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  const searchPlaces = async (searchText: string) => {
    if (!searchText || searchText.length < minLength) {
      setPredictions([]);
      setShowList(false);
      return;
    }

    setLoading(true);
    try {
      const results = await searchPlacesNew(apiKey, searchText, {
        includedRegionCodes,
        languageCode,
        ...(locationBias && { locationBias }),
        ...(locationRestriction && { locationRestriction }),
        ...(origin && { origin }),
        ...(regionCode && { regionCode }),
        ...(sessionToken && { sessionToken }),
        ...(includedPrimaryTypes && { includedPrimaryTypes }),
        ...(includeQueryPredictions && { includeQueryPredictions }),
        ...(includePureServiceAreaBusinesses && {
          includePureServiceAreaBusinesses,
        }),
        ...(inputOffset !== undefined && { inputOffset }),
      });

      setPredictions(results);
      setShowList(true);
    } catch (error) {
      console.error('Error fetching places:', error);
      setPredictions([]);
      setShowList(false);
    } finally {
      setLoading(false);
    }
  };

  const handleTextChange = (text: string) => {
    setQuery(text);
    setShowList(false);

    if (onChangeText) {
      onChangeText(text);
    }

    if (onTextChange) {
      onTextChange(text);
    }

    // Clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Set new debounce
    debounceRef.current = setTimeout(() => {
      searchPlaces(text);
    }, debounceMs) as unknown as NodeJS.Timeout;
  };

  const handlePlaceSelect = (place: Place) => {
    setQuery(place.description);
    setShowList(false);
    setPredictions([]);

    if (onChangeText) {
      onChangeText(place.description);
    }

    if (onPlaceSelect) {
      onPlaceSelect(place);
    }
  };

  const renderPlaceItem = ({ item }: { item: Place }) => (
    <TouchableOpacity
      style={[styles.placeItem, itemStyle]}
      onPress={() => handlePlaceSelect(item)}
    >
      <Text style={[styles.placeMainText, itemTextStyle]}>
        {item.structured_formatting.main_text}
      </Text>
      {item.structured_formatting.secondary_text && (
        <Text style={[styles.placeSubText, itemSubTextStyle]}>
          {item.structured_formatting.secondary_text}
        </Text>
      )}
    </TouchableOpacity>
  );

  const renderEmptyList = () => {
    if (loading && showLoader) {
      return (
        <View style={styles.loadingContainer}>
          {customLoader ? (
            customLoader
          ) : (
            <>
              <ActivityIndicator 
                size="small" 
                color={loadingColor} 
                style={loaderStyle}
              />
              <Text style={[styles.loadingText, loadingTextStyle]}>
                {loadingText}
              </Text>
            </>
          )}
        </View>
      );
    }

    if (query.length >= minLength && predictions.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No places found</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.inputContainer, style]}>
        <TextInput
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor="#6B7280"
          value={query}
          onChangeText={handleTextChange}
          onFocus={() => {
            if (predictions.length > 0) {
              setShowList(true);
            }
          }}
          onBlur={() => {
            // Delay hiding to allow for touch events
            setTimeout(() => setShowList(false), 200);
          }}
        />
        {loading && showLoader && (
          customLoader ? (
            <View style={styles.inputLoader}>
              {customLoader}
            </View>
          ) : (
            <ActivityIndicator
              size="small"
              color={loadingColor}
              style={[styles.inputLoader, loaderStyle]}
            />
          )
        )}
      </View>

      {showList && (
        <View style={[styles.listContainer, listStyle]}>
          <FlatList
            data={predictions}
            renderItem={renderPlaceItem}
            keyExtractor={item => item.place_id}
            ListEmptyComponent={renderEmptyList}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.list}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 8,
    color: '#000000',
    fontSize: 16,
    fontFamily: 'BRHendrix-Regular',
  },
  inputLoader: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
  listContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    maxHeight: 200,
  },
  list: {
    flex: 1,
  },
  placeItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  placeMainText: {
    fontSize: 14,
    color: '#000000',
    fontFamily: 'BRHendrix-Regular',
    fontWeight: '500',
  },
  placeSubText: {
    fontSize: 12,
    color: '#6B7280',
    fontFamily: 'BRHendrix-Regular',
    marginTop: 2,
  },
  loadingContainer: {
    padding: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loadingText: {
    marginLeft: 8,
    color: '#6B7280',
    fontSize: 14,
  },
  emptyContainer: {
    padding: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: '#6B7280',
    fontSize: 14,
  },
});
