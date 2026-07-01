# Remote Finder App

A cross-platform mobile app for locating lost TV remotes and other household remotes using Bluetooth Low Energy (BLE) trackers.

## Project Structure

```
remote-finder/
├── src/
│   ├── screens/
│   │   ├── DashboardScreen.tsx      # Main dashboard showing all paired remotes
│   │   ├── FindRemoteScreen.tsx     # Find/trigger buzzer on remotes
│   │   ├── MapScreen.tsx            # Last known location visualization
│   │   └── SettingsScreen.tsx       # Device management & app settings
│   ├── services/
│   │   ├── BLEService.ts            # Bluetooth Low Energy communication
│   │   └── StorageService.ts        # Local data persistence
│   ├── navigation/
│   │   └── Navigation.tsx           # Bottom tab navigation setup
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   ├── constants/
│   │   └── index.ts                 # App-wide constants
│   └── utils/                       # Utility functions (placeholder)
├── App.tsx                          # Main app entry point
├── app.json                         # Expo configuration
├── babel.config.js                  # Babel configuration with path aliases
├── package.json                     # Dependencies
└── .gitignore

```

## Features Implemented

### 1. **Dashboard Screen** 📱
- View all paired remote devices
- Real-time signal strength indicator
- Battery level display
- Last seen timestamp
- Room location tracking
- Pull-to-refresh functionality

### 2. **Find Remote Screen** 🔍
- One-tap buzzer/LED trigger on BLE devices
- Visual feedback during trigger
- Error handling and user alerts
- Easy-to-identify device cards

### 3. **Map Screen** 🗺️
- Display last known GPS locations
- Room detection information
- Device location legend
- Ready for geofencing features

### 4. **Settings Screen** ⚙️
- Paired devices management
- Add/remove devices
- Notification preferences
- Geofence radius configuration (30m, 50m, 100m, 150m)
- Clear all data option
- App version info

## Core Services

### BLEService (`src/services/BLEService.ts`)
Handles all Bluetooth Low Energy communication:
- Device scanning & discovery
- Connection management
- Buzzer/LED triggering
- Battery level reading
- Signal strength (RSSI) monitoring

### StorageService (`src/services/StorageService.ts`)
Manages local data persistence:
- Paired devices storage
- Last known locations
- Home settings & geofence config
- Device history tracking

## Getting Started

### Prerequisites
- Node.js 16+
- npm 7+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator
- Physical BLE devices for testing

### Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start the app
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## Tech Stack

- **Framework**: React Native (17.2.0)
- **Build Tool**: Expo 50
- **Navigation**: React Navigation 6
- **Bluetooth**: react-native-ble-plx 3.1.0
- **Storage**: AsyncStorage
- **Maps**: react-native-maps
- **State Management**: React Hooks
- **TypeScript**: Full type safety

## API Integration Points

### BLE Communication
- Service UUID: `12345678-1234-1234-1234-123456789012`
- Buzzer Characteristic: `11111111-1111-1111-1111-111111111111`
- Battery Characteristic: `22222222-2222-2222-2222-222222222222`

*Note: These UUIDs should match the hardware firmware implementation*

## Permissions Required

### iOS
- `NSBluetoothPeripheralUsageDescription`
- `NSLocationWhenInUseUsageDescription`
- `NSLocationAlwaysAndWhenInUseUsageDescription`

### Android
- `BLUETOOTH`
- `BLUETOOTH_ADMIN`
- `BLUETOOTH_SCAN`
- `BLUETOOTH_CONNECT`
- `ACCESS_FINE_LOCATION`
- `ACCESS_COARSE_LOCATION`

## Next Steps

### Priority 1: Hardware integration
1. [ ] Test with actual BLE hardware
2. [ ] Adjust BLE UUIDs to match hardware
3. [ ] Implement room detection algorithm
4. [ ] Add geofencing with geolocation

### Priority 2: Enhanced Features
1. [ ] Firebase sync for family members
2. [ ] Push notifications (Firebase Cloud Messaging)
3. [ ] Voice assistant integration
4. [ ] Device pairing flow UI
5. [ ] Low battery alerts

### Priority 3: Polish
1. [ ] Splash screen & app icons
2. [ ] Loading states & animations
3. [ ] Error recovery
4. [ ] Offline support
5. [ ] Unit tests

## Development Notes

- **Path Aliases**: Configured in `babel.config.js` for cleaner imports
- **Styling**: Color scheme defined in `src/constants/index.ts` (iOS-inspired)
- **Async Storage**: Used for offline data persistence
- **Expo Setup**: Configured for iOS/Android with proper permissions

## Known Limitations

- Currently using placeholder BLE UUIDs
- Maps feature requires GPS permissions
- No real-time location updates (GPS is battery-intensive)
- Single app instance support only (family sharing not yet implemented)

## License

MIT
