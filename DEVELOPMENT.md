# Development Setup Guide

## Project Overview

The Remote Finder app is a React Native/Expo application for locating Bluetooth-enabled remote tracker devices. The project follows a feature-based folder structure with clear separation of concerns.

## Quick Start

### 1. Prerequisites
- Node.js 16 or higher
- npm 7 or higher
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator

### 2. Installation Steps

```bash
# Navigate to project directory
cd remote-finder

# Install dependencies
npm install --legacy-peer-deps

# Start the dev server
npm start

# Choose platform:
# - Press 'i' for iOS Simulator
# - Press 'a' for Android Emulator
# - Press 'w' for Web
# - Scan QR code with Expo Go app on physical device
```

### 3. Project Structure

```
src/
├── screens/          # Screen components (5 screens)
├── services/         # Business logic (BLE, Storage)
├── components/       # Reusable UI components
├── navigation/       # Navigation configuration
├── types/            # TypeScript interfaces
├── constants/        # App-wide constants
└── utils/            # Helper functions
```

## Architecture Overview

### Services Layer
**`BLEService`** - Bluetooth communication
- Device scanning & connection
- Buzzer/LED triggering
- Battery & signal reading
- Error handling

**`StorageService`** - Local data persistence
- Device management
- Settings storage
- Location history
- Async operations

### UI Layer
**Screens** (Bottom tab navigation):
1. Dashboard - Overview of all devices
2. Find Remote - Trigger finder
3. Map - Location visualization
4. Settings - Configuration

### Component Layer
**Reusable Components**:
- `RemoteCard` - Device card with stats
- Additional components as needed

## Development Workflow

### Adding a New Feature

1. **Create Type Definition** (if needed)
   - Add to `src/types/index.ts`

2. **Implement Business Logic**
   - Create service method in `src/services/`
   - Add storage if persistent

3. **Build UI Components**
   - Create component in `src/components/`
   - Or add to screen in `src/screens/`

4. **Hook Into Navigation**
   - Update `src/navigation/Navigation.tsx` if needed

### Example: Adding a New Device Pairing Flow

```typescript
// 1. Add type (src/types/index.ts)
export interface PairingContext {
  discoveredDevices: BLEDevice[];
  selectedDevice: BLEDevice | null;
}

// 2. Add BLE method (src/services/BLEService.ts)
async startPairingMode(): Promise<void> { ... }

// 3. Create screen component (src/screens/PairScreen.tsx)
export default function PairScreen() { ... }

// 4. Add to navigation (src/navigation/Navigation.tsx)
<Tab.Screen name="Pair" component={PairScreen} />
```

## Debugging

### Enable Debug Mode
```typescript
// In App.tsx
import { LogBox } from 'react-native';
LogBox.ignoreLogs(['Non-serializable values...']);
```

### Use Expo DevTools
- Press `j` in terminal to open debugger
- Use `console.log()` for debugging
- React Native debugger app for advanced debugging

### Common Issues

**"BLE not initialized"**
- Ensure Bluetooth is enabled on device
- Check permissions in app settings
- Restart app

**"unable to resolve dependency tree"**
- Use `--legacy-peer-deps` flag
- Update package versions in `package.json`
- Clear `node_modules` and reinstall

**"Map not showing"**
- Grant location permissions
- Check device has GPS
- Verify coordinates are valid

## Testing

### Manual Testing Checklist

- [ ] Device pairing works
- [ ] Buzzer trigger succeeds
- [ ] Signal strength updates
- [ ] Battery level displays
- [ ] Map shows locations
- [ ] Settings persist after restart
- [ ] Offline mode works

### Unit Testing (Future)
```bash
npm test
```

## Deployment

### iOS
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

### Web
```bash
npm run web
```

## Performance Optimization

### Current Optimizations
- Lazy loading screens
- Memoized components
- Efficient re-renders with React.memo
- Debounced API calls

### Future Optimizations
- Image optimization
- Code splitting
- State management (Redux/Context)
- Background task optimization

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required variables:
- BLE_SCAN_TIMEOUT
- BLE_CONNECTION_TIMEOUT
- DEFAULT_GEOFENCE_RADIUS

Optional (Firebase):
- FIREBASE_API_KEY
- FIREBASE_PROJECT_ID
- etc.

## Useful Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Navigation](https://reactnavigation.org)
- [react-native-ble-plx](https://github.com/dotintent/react-native-ble-plx)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)

## Contributing Guidelines

1. Create feature branch: `git checkout -b feature/my-feature`
2. Follow existing code style
3. Add comments for complex logic
4. Test on both platforms before PR
5. Update README if needed

## Support

For issues or questions:
1. Check existing GitHub issues
2. Search documentation
3. Create new issue with detailed description
4. Include device/OS info and reproduction steps
