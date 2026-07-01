import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  FlatList,
  ScrollView,
} from 'react-native';
import { COLORS, REMOTE_TYPES } from '../constants';
import { RemoteDevice, HomeSettings } from '../types';
import StorageService from '../services/StorageService';

export default function SettingsScreen() {
  const [devices, setDevices] = useState<RemoteDevice[]>([]);
  const [settings, setSettings] = useState<HomeSettings>({
    enableNotifications: true,
    geofenceRadius: 50,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const paired = await StorageService.getPairedDevices();
    const homeSettings = await StorageService.getHomeSettings();
    setDevices(paired);
    setSettings(homeSettings);
    setLoading(false);
  };

  const handleRemoveDevice = (deviceId: string) => {
    Alert.alert(
      'Remove Device',
      'Are you sure you want to remove this remote?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await StorageService.removePairedDevice(deviceId);
            await loadData();
          },
        },
      ]
    );
  };

  const handleNotificationsToggle = async (value: boolean) => {
    const updated = { ...settings, enableNotifications: value };
    setSettings(updated);
    await StorageService.saveHomeSettings(updated);
  };

  const handleGeofenceChange = async (radius: number) => {
    const updated = { ...settings, geofenceRadius: radius };
    setSettings(updated);
    await StorageService.saveHomeSettings(updated);
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Data',
      'This will remove all devices and settings. This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await StorageService.clearAll();
            await loadData();
            Alert.alert('Success', 'All data has been cleared');
          },
        },
      ]
    );
  };

  const renderDevice = ({ item }: { item: RemoteDevice }) => {
    const remote = REMOTE_TYPES.find((r) => r.id === item.type);
    return (
      <View style={styles.deviceItem}>
        <View style={styles.deviceItemContent}>
          <Text style={styles.deviceItemIcon}>{remote?.icon}</Text>
          <View style={styles.deviceItemText}>
            <Text style={styles.deviceItemName}>{item.name}</Text>
            <Text style={styles.deviceItemType}>{item.type}</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => handleRemoveDevice(item.id)}
          style={styles.removeButton}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {/* Paired Devices Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Paired Devices ({devices.length})</Text>
        {devices.length > 0 ? (
          <FlatList
            data={devices}
            renderItem={renderDevice}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        ) : (
          <Text style={styles.emptyText}>No devices paired yet</Text>
        )}
      </View>

      {/* Notifications Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingLabel}>Enable Notifications</Text>
            <Text style={styles.settingDescription}>
              Get alerts when remotes leave home
            </Text>
          </View>
          <Switch
            value={settings.enableNotifications}
            onValueChange={handleNotificationsToggle}
            trackColor={{ false: '#767577', true: COLORS.primary }}
          />
        </View>
      </View>

      {/* Geofence Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Geofence Settings</Text>
        <Text style={styles.settingLabel}>Detection Radius</Text>
        <Text style={styles.settingValue}>{settings.geofenceRadius}m</Text>

        <View style={styles.radiusOptions}>
          {[30, 50, 100, 150].map((radius) => (
            <TouchableOpacity
              key={radius}
              style={[
                styles.radiusButton,
                settings.geofenceRadius === radius && styles.radiusButtonActive,
              ]}
              onPress={() => handleGeofenceChange(radius)}
            >
              <Text
                style={[
                  styles.radiusButtonText,
                  settings.geofenceRadius === radius && styles.radiusButtonTextActive,
                ]}
              >
                {radius}m
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.aboutItem}>
          <Text style={styles.aboutLabel}>App Version</Text>
          <Text style={styles.aboutValue}>1.0.0</Text>
        </View>
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.dangerButton} onPress={handleClearAll}>
          <Text style={styles.dangerButtonText}>Clear All Data</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    margin: 16,
    marginBottom: 20,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  settingRow: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  settingDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  settingValue: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
    marginVertical: 8,
  },
  radiusOptions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  radiusButton: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  radiusButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  radiusButtonText: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  radiusButtonTextActive: {
    color: COLORS.cardBackground,
  },
  deviceItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  deviceItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceItemIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  deviceItemText: {
    flex: 1,
  },
  deviceItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  deviceItemType: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  removeButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.cardBackground,
  },
  aboutItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  aboutLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  aboutValue: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  dangerButton: {
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    padding: 14,
  },
  dangerButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.cardBackground,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingVertical: 16,
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
  footer: {
    height: 40,
  },
});
