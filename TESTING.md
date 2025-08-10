# Testing Guide

## 🧪 How to Test Your Package

### **1. Package Structure Testing**

Run the automated package test:

```bash
node test-package.js
```

This will check:

- ✅ Build output exists
- ✅ Required files are present
- ✅ Package.json is valid
- ✅ Main entry point loads
- ✅ TypeScript definitions exist
- ✅ Package size is reasonable

### **2. Unit Testing**

Run Jest tests:

```bash
npm test
```

This runs:

- Component tests
- API utility tests
- Type checking

### **3. Build Testing**

Test the build process:

```bash
npm run build
npm run type-check
```

### **4. Local Package Testing**

Test the package locally before publishing:

```bash
# Build the package
npm run build

# Create a local tarball
npm pack

# This creates: react-native-new-google-places-autocomplete-1.0.0.tgz

# Test in a new directory
mkdir test-install
cd test-install
npm init -y
npm install ../react-native-new-google-places-autocomplete-1.0.0.tgz
```

### **5. React Native Integration Testing**

#### Option A: Use the Test App

1. Copy `test-app/App.tsx` to a new React Native project
2. Replace `"YOUR_GOOGLE_PLACES_API_KEY"` with your actual API key
3. Run the app and test the component

#### Option B: Test in Existing Project

```bash
# In your React Native project
npm install ../path/to/your/package

# Import and use
import { GoogleNewPlacesAutocomplete } from 'react-native-new-google-places-autocomplete';
```

### **6. API Testing**

Test with a real Google Places API key:

1. **Get API Key:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Places API (New)
   - Enable Geocoding API
   - Create credentials

2. **Test Basic Functionality:**

   ```tsx
   <GoogleNewPlacesAutocomplete
     apiKey="YOUR_ACTUAL_API_KEY"
     placeholder="Search..."
     onPlaceSelected={place => console.log(place)}
     onError={error => console.error(error)}
   />
   ```

3. **Test Features:**
   - ✅ Basic search
   - ✅ Place selection
   - ✅ Error handling
   - ✅ Custom styling
   - ✅ Current location
   - ✅ Predefined places

### **7. TypeScript Testing**

Test TypeScript integration:

```bash
# Create a test file
echo '
import { GoogleNewPlacesAutocomplete, Place } from "react-native-new-google-places-autocomplete";

const test: Place = {
  place_id: "test",
  description: "test",
  structured_formatting: { main_text: "test", secondary_text: "test" },
  terms: [],
  types: []
};
' > types-test.ts

# Check types
npx tsc --noEmit types-test.ts
```

### **8. Browser Testing (Optional)**

Test in a web environment:

```bash
# Install in a React project
npm install ../path/to/your/package

# Test basic functionality
```

### **9. Performance Testing**

Check bundle size and performance:

```bash
# Check package size
npm pack --dry-run

# Check what files are included
tar -tzf react-native-new-google-places-autocomplete-*.tgz
```

### **10. Cross-Platform Testing**

Test on different platforms:

- ✅ iOS Simulator
- ✅ Android Emulator
- ✅ Physical devices
- ✅ Different React Native versions

## 🔧 Testing Checklist

### **Before Publishing:**

- [ ] Package builds successfully
- [ ] All tests pass
- [ ] TypeScript definitions work
- [ ] Component renders correctly
- [ ] API calls work with real key
- [ ] Error handling works
- [ ] Styling is customizable
- [ ] No console errors
- [ ] Package size is reasonable
- [ ] Documentation is complete

### **After Publishing:**

- [ ] Package installs correctly
- [ ] Imports work in new projects
- [ ] No runtime errors
- [ ] All features work as expected
- [ ] TypeScript support works
- [ ] Examples run correctly

## 🐛 Common Issues & Solutions

### **Build Issues:**

```bash
# If TypeScript fails
npm install typescript@latest
npm run build

# If dependencies are missing
npm install
```

### **Import Issues:**

```bash
# Check if package is built
ls dist/

# Rebuild if needed
npm run build
```

### **API Issues:**

- Check API key is valid
- Ensure Places API is enabled
- Check API quotas
- Verify network connectivity

### **React Native Issues:**

- Clear Metro cache: `npx react-native start --reset-cache`
- Reinstall node_modules: `rm -rf node_modules && npm install`
- Check React Native version compatibility

## 📊 Test Results Template

```
Package: react-native-new-google-places-autocomplete
Version: 1.0.0
Date: [DATE]

✅ Build: PASS
✅ Tests: PASS
✅ TypeScript: PASS
✅ React Native: PASS
✅ API Integration: PASS
✅ Documentation: PASS

Issues Found: [LIST ANY ISSUES]
Recommendations: [ANY RECOMMENDATIONS]
```

## 🚀 Quick Test Commands

```bash
# Full test suite
npm install && npm test && npm run build && node test-package.js

# Quick build test
npm run build && node test-package.js

# Package test
npm pack --dry-run
```
