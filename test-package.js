#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log(
  '🧪 Testing react-native-new-google-places-autocomplete package...\n'
);

// Test 1: Check if dist folder exists and has required files
console.log('1. Checking build output...');
if (!fs.existsSync('dist')) {
  console.log('❌ dist folder not found. Run "npm run build" first.');
  process.exit(1);
}

const requiredFiles = [
  'dist/index.js',
  'dist/index.d.ts',
  'dist/types/index.d.ts',
  'dist/utils/api.js',
  'dist/components/GoogleNewPlacesAutocomplete.js',
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - missing`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.log('\n❌ Some required files are missing. Build may have failed.');
  process.exit(1);
}

// Test 2: Check package.json
console.log('\n2. Checking package.json...');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

const requiredFields = ['name', 'version', 'description', 'main', 'types'];
requiredFields.forEach(field => {
  if (packageJson[field]) {
    console.log(`✅ ${field}: ${packageJson[field]}`);
  } else {
    console.log(`❌ ${field} - missing`);
    allFilesExist = false;
  }
});

// Test 3: Check main entry point structure
console.log('\n3. Testing main entry point...');
try {
  const fs = require('fs');
  const indexContent = fs.readFileSync('dist/index.js', 'utf8');

  // Check for expected exports
  const expectedExports = [
    'GoogleNewPlacesAutocomplete',
    'PlacesAPIError',
    'searchPlacesNew',
  ];
  const missingExports = expectedExports.filter(
    exp => !indexContent.includes(exp)
  );

  if (missingExports.length > 0) {
    console.log('❌ Missing exports:', missingExports);
    allFilesExist = false;
  } else {
    console.log('✅ All expected exports found in index.js');
  }

  console.log('✅ Main entry point structure is valid');
} catch (error) {
  console.log('❌ Failed to check main entry point:', error.message);
  allFilesExist = false;
}

// Test 4: Check TypeScript definitions
console.log('\n4. Checking TypeScript definitions...');
try {
  const typesContent = fs.readFileSync('dist/index.d.ts', 'utf8');
  if (typesContent.includes('export')) {
    console.log('✅ TypeScript definitions found');
  } else {
    console.log('❌ TypeScript definitions appear to be empty');
    allFilesExist = false;
  }
} catch (error) {
  console.log('❌ Failed to read TypeScript definitions:', error.message);
  allFilesExist = false;
}

// Test 5: Check package size
console.log('\n5. Checking package size...');
const distSize = getDirectorySize('dist');
console.log(`✅ dist folder size: ${(distSize / 1024).toFixed(2)} KB`);

if (allFilesExist) {
  console.log('\n🎉 All tests passed! Package is ready for publishing.');
  console.log('\nNext steps:');
  console.log('1. Run: npm test (to run Jest tests)');
  console.log('2. Run: npm pack --dry-run (to see what will be published)');
  console.log('3. Run: npm publish (to publish the package)');
} else {
  console.log(
    '\n❌ Some tests failed. Please fix the issues before publishing.'
  );
  process.exit(1);
}

function getDirectorySize(dirPath) {
  let size = 0;
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);

    if (stats.isDirectory()) {
      size += getDirectorySize(filePath);
    } else {
      size += stats.size;
    }
  });

  return size;
}
