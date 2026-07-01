import AsyncStorage from '@react-native-async-storage/async-storage';
import { RemoteDevice, HomeSettings } from '../types';
import { STORAGE_KEYS } from '../constants';

class StorageService {
  /**
   * Get all paired devices
   */
  async getPairedDevices(): Promise<RemoteDevice[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PAIRED_DEVICES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading paired devices:', error);
      return [];
    }
  }

  /**
   * Save a paired device
   */
  async savePairedDevice(device: RemoteDevice): Promise<void> {
    try {
      const devices = await this.getPairedDevices();
      const existingIndex = devices.findIndex((d) => d.id === device.id);

      if (existingIndex >= 0) {
        devices[existingIndex] = device;
      } else {
        devices.push(device);
      }

      await AsyncStorage.setItem(
        STORAGE_KEYS.PAIRED_DEVICES,
        JSON.stringify(devices)
      );
    } catch (error) {
      console.error('Error saving paired device:', error);
    }
  }

  /**
   * Remove a paired device
   */
  async removePairedDevice(deviceId: string): Promise<void> {
    try {
      const devices = await this.getPairedDevices();
      const filtered = devices.filter((d) => d.id !== deviceId);
      await AsyncStorage.setItem(
        STORAGE_KEYS.PAIRED_DEVICES,
        JSON.stringify(filtered)
      );
    } catch (error) {
      console.error('Error removing paired device:', error);
    }
  }

  /**
   * Get home settings
   */
  async getHomeSettings(): Promise<HomeSettings> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.HOME_SETTINGS);
      return data
        ? JSON.parse(data)
        : {
            geofenceRadius: 50,
            enableNotifications: true,
          };
    } catch (error) {
      console.error('Error reading home settings:', error);
      return {
        geofenceRadius: 50,
        enableNotifications: true,
      };
    }
  }

  /**
   * Save home settings
   */
  async saveHomeSettings(settings: HomeSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.HOME_SETTINGS,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.error('Error saving home settings:', error);
    }
  }

  /**
   * Update device location
   */
  async updateDeviceLocation(
    deviceId: string,
    location: { latitude: number; longitude: number; room?: string }
  ): Promise<void> {
    try {
      const devices = await this.getPairedDevices();
      const device = devices.find((d) => d.id === deviceId);

      if (device) {
        device.lastSeen = new Date();
        device.lastLocation = location;
        await this.savePairedDevice(device);
      }
    } catch (error) {
      console.error('Error updating device location:', error);
    }
  }

  /**
   * Clear all data
   */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.PAIRED_DEVICES,
        STORAGE_KEYS.HOME_SETTINGS,
        STORAGE_KEYS.DEVICE_HISTORY,
        STORAGE_KEYS.LAST_LOCATIONS,
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
}

export default new StorageService();
