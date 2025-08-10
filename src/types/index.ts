export interface Place {
  place_id: string;
  description: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
  terms: Array<{
    offset: number;
    value: string;
  }>;
  types: string[];
}

export interface LocationBias {
  latitude: number;
  longitude: number;
  radius?: number;
}

export interface LocationRestriction {
  latitude: number;
  longitude: number;
  radius: number;
}

export interface GoogleNewPlacesAutocompleteProps {
  apiKey: string;
  placeholder?: string;
  onPlaceSelect?: (place: Place) => void;
  onTextChange?: (text: string) => void;
  value?: string;
  onChangeText?: (text: string) => void;
  style?: any;
  containerStyle?: any;
  inputStyle?: any;
  listStyle?: any;
  itemStyle?: any;
  itemTextStyle?: any;
  itemSubTextStyle?: any;
  loadingColor?: string;
  showLoader?: boolean;
  customLoader?: React.ReactNode;
  loaderStyle?: any;
  loadingText?: string;
  loadingTextStyle?: any;
  debounceMs?: number;
  minLength?: number;
  // API Parameters (based on official documentation)
  includedRegionCodes?: string[];
  languageCode?: string;
  locationBias?: LocationBias;
  locationRestriction?: LocationRestriction;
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
}
