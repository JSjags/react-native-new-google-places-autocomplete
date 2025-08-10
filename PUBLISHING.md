# Publishing Guide

## 🚀 How to Publish Your Package

### Prerequisites

- [ ] npm account created
- [ ] npm CLI installed
- [ ] Git repository set up (optional but recommended)

### Step 1: Login to npm

```bash
npm login
```

Enter your npm username, password, and email when prompted.

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Run Tests

```bash
npm test
```

### Step 4: Build the Package

```bash
npm run build
```

This will create the `dist/` folder with compiled JavaScript and TypeScript definitions.

### Step 5: Check Package Contents (Optional)

```bash
npm pack --dry-run
```

This shows what files will be included in the package without actually creating it.

### Step 6: Publish

```bash
npm publish
```

### Step 7: Verify Publication

Check your package on npm:
https://www.npmjs.com/package/react-native-new-google-places-autocomplete

## 🔧 Troubleshooting

### Network Issues

If you encounter network errors during `npm install`:

```bash
# Try using a different npm registry
npm config set registry https://registry.npmjs.org/

# Or use yarn instead
yarn install
```

### Build Errors

If TypeScript compilation fails:

```bash
# Check TypeScript version
npx tsc --version

# Run type checking
npm run type-check
```

### Publishing Errors

If you get permission errors:

```bash
# Make sure you're logged in
npm whoami

# Check if package name is available
npm view react-native-new-google-places-autocomplete
```

## 📦 Package Contents

Your package will include:

- `dist/` - Compiled JavaScript and TypeScript definitions
- `README.md` - Documentation
- `LICENSE` - MIT license
- `package.json` - Package metadata

## 🎯 After Publishing

1. **Update your README** with the correct installation instructions
2. **Create a GitHub release** with the same version number
3. **Share on social media** or relevant communities
4. **Monitor for issues** and respond to user feedback

## 🔄 Updating the Package

To publish updates:

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Run `npm run build`
4. Run `npm publish`

## 📋 Quick Commands

```bash
# Full publishing process
./publish.sh

# Or manually:
npm install && npm test && npm run build && npm publish
```

## 🆘 Need Help?

- Check npm documentation: https://docs.npmjs.com/
- npm support: https://www.npmjs.com/support
- Package troubleshooting: https://docs.npmjs.com/cli/v8/commands/npm-publish
