export const BLE_CONFIG = {
  SCAN_TIMEOUT: 10000, // milliseconds
  CONNECTION_TIMEOUT: 5000,
  DEVICE_PREFIX: 'RemoteFinder',
  SERVICE_UUID: '12345678-1234-1234-1234-123456789012',
  BUZZER_CHAR_UUID: '11111111-1111-1111-1111-111111111111',
  BATTERY_CHAR_UUID: '22222222-2222-2222-2222-222222222222',
  SIGNAL_UPDATE_INTERVAL: 1000,
};

export const GEOFENCE_CONFIG = {
  DEFAULT_RADIUS: 50, // meters
  CHECK_INTERVAL: 30000, // milliseconds
};

export const STORAGE_KEYS = {
  PAIRED_DEVICES: 'paired_devices',
  HOME_SETTINGS: 'home_settings',
  DEVICE_HISTORY: 'device_history',
  LAST_LOCATIONS: 'last_locations',
};

export const REMOTE_TYPES = [
  { id: 'tv', label: 'TV', icon: '📺' },
  { id: 'ac', label: 'Air Conditioner', icon: '❄️' },
  { id: 'projector', label: 'Projector', icon: '🎬' },
  { id: 'other', label: 'Other', icon: '📱' },
];

export const COLORS = {
  primary: '#007AFF',
  secondary: '#5AC8FA',
  danger: '#FF3B30',
  success: '#34C759',
  warning: '#FF9500',
  background: '#F2F2F7',
  cardBackground: '#FFFFFF',
  text: '#000000',
  textSecondary: '#999999',
  border: '#E5E5EA',
};
