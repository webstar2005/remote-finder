import { BleManager } from 'react-native-ble-plx';
import { BLE_CONFIG } from '../constants';
import { BLEDevice, RemoteDevice } from '../types';

class BLEService {
  private manager: BleManager;
  private isScanning: boolean = false;

  constructor() {
    this.manager = new BleManager();
  }

  /**
   * Initialize BLE and request permissions
   */
  async initialize(): Promise<boolean> {
    try {
      const state = await this.manager.state();
      if (state !== 'PoweredOn') {
        console.warn('BLE is not powered on');
        return false;
      }
      return true;
    } catch (error) {
      console.error('BLE initialization error:', error);
      return false;
    }
  }

  /**
   * Start scanning for BLE devices
   */
  async startScan(onDeviceFound: (device: BLEDevice) => void): Promise<void> {
    if (this.isScanning) return;

    this.isScanning = true;

    try {
      this.manager.startDeviceScan(null, null, (error, device) => {
        if (error) {
          console.error('BLE scan error:', error);
          return;
        }

        if (device && device.name?.startsWith(BLE_CONFIG.DEVICE_PREFIX)) {
          onDeviceFound({
            id: device.id,
            name: device.name || 'Unknown',
            rssi: device.rssi || -100,
            mtu: device.mtu,
            isConnectable: device.isConnectable,
          });
        }
      });

      // Auto-stop scan after timeout
      setTimeout(() => {
        this.stopScan();
      }, BLE_CONFIG.SCAN_TIMEOUT);
    } catch (error) {
      console.error('Failed to start BLE scan:', error);
      this.isScanning = false;
    }
  }

  /**
   * Stop scanning for BLE devices
   */
  stopScan(): void {
    try {
      this.manager.stopDeviceScan();
      this.isScanning = false;
    } catch (error) {
      console.error('Error stopping scan:', error);
    }
  }

  /**
   * Connect to a BLE device
   */
  async connect(deviceId: string): Promise<boolean> {
    try {
      const device = await this.manager.connectToDevice(deviceId, {
        timeout: BLE_CONFIG.CONNECTION_TIMEOUT,
      });
      await device.discoverAllServicesAndCharacteristics();
      return true;
    } catch (error) {
      console.error('Failed to connect to device:', error);
      return false;
    }
  }

  /**
   * Disconnect from a BLE device
   */
  async disconnect(deviceId: string): Promise<boolean> {
    try {
      await this.manager.cancelDeviceConnection(deviceId);
      return true;
    } catch (error) {
      console.error('Failed to disconnect:', error);
      return false;
    }
  }

  /**
   * Trigger buzzer on connected device
   */
  async triggerBuzzer(deviceId: string): Promise<boolean> {
    try {
      await this.connect(deviceId);

      await this.manager.writeCharacteristicWithoutResponseForDevice(
        deviceId,
        BLE_CONFIG.SERVICE_UUID,
        BLE_CONFIG.BUZZER_CHAR_UUID,
        Buffer.from([0x01]).toString('base64')
      );

      await this.disconnect(deviceId);
      return true;
    } catch (error) {
      console.error('Failed to trigger buzzer:', error);
      return false;
    }
  }

  /**
   * Read battery level from device
   */
  async readBatteryLevel(deviceId: string): Promise<number | null> {
    try {
      await this.connect(deviceId);

      const characteristic = await this.manager.readCharacteristicForDevice(
        deviceId,
        BLE_CONFIG.SERVICE_UUID,
        BLE_CONFIG.BATTERY_CHAR_UUID
      );

      const batteryBuffer = Buffer.from(characteristic.value || '', 'base64');
      const batteryLevel = batteryBuffer[0];

      await this.disconnect(deviceId);
      return batteryLevel;
    } catch (error) {
      console.error('Failed to read battery level:', error);
      return null;
    }
  }

  /**
   * Get current RSSI (signal strength) of a connected device
   */
  async getRSSI(deviceId: string): Promise<number | null> {
    try {
      const device = await this.manager.readRSSIForDevice(deviceId);
      return device.rssi || null;
    } catch (error) {
      console.error('Failed to read RSSI:', error);
      return null;
    }
  }

  /**
   * Destroy BLE manager
   */
  destroy(): void {
    try {
      this.manager.destroy();
    } catch (error) {
      console.error('Error destroying BLE manager:', error);
    }
  }
}

export default new BLEService();
