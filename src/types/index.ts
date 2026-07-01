export interface RemoteDevice {
  id: string;
  name: string;
  type: 'tv' | 'ac' | 'projector' | 'other';
  lastSeen: Date;
  lastLocation?: {
    latitude: number;
    longitude: number;
    room?: string;
  };
  signalStrength: number; // RSSI value
  batteryLevel: number; // 0-100
  isConnected: boolean;
  icon?: string;
}

export interface BLEDevice {
  id: string;
  name: string;
  rssi: number;
  mtu?: number;
  isConnectable?: boolean;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: Date;
  room?: string;
}

export interface HomeSettings {
  homeLocation?: LocationData;
  geofenceRadius: number; // in meters
  enableNotifications: boolean;
  familyMembers?: string[];
}
