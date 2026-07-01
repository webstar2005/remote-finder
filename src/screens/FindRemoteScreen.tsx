import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { COLORS, REMOTE_TYPES } from '../constants';
import { RemoteDevice } from '../types';
import StorageService from '../services/StorageService';
import BLEService from '../services/BLEService';

export default function FindRemoteScreen() {
  const [devices, setDevices] = useState<RemoteDevice[]>([]);
  const [triggering, setTriggering] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    const paired = await StorageService.getPairedDevices();
    setDevices(paired);
    setLoading(false);
  };

  const handleFindRemote = async (device: RemoteDevice) => {
    setTriggering(device.id);

    try {
      const success = await BLEService.triggerBuzzer(device.id);

      if (success) {
        Alert.alert('Success', `Buzzer triggered on ${device.name}!`);
      } else {
        Alert.alert('Error', `Failed to trigger buzzer on ${device.name}`);
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while triggering the buzzer');
    } finally {
      setTriggering(null);
    }
  };

  const getRemoteIcon = (type: string) => {
    const remote = REMOTE_TYPES.find((r) => r.id === type);
    return remote?.icon || '📱';
  };

  const renderDevice = ({ item }: { item: RemoteDevice }) => (
    <View style={styles.deviceCard}>
      <View style={styles.deviceInfo}>
        <Text style={styles.deviceIcon}>{getRemoteIcon(item.type)}</Text>
        <View style={styles.deviceDetails}>
          <Text style={styles.deviceName}>{item.name}</Text>
          <Text style={styles.deviceType}>{item.type.toUpperCase()}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.findButton,
          triggering === item.id && styles.findButtonActive,
        ]}
        onPress={() => handleFindRemote(item)}
        disabled={triggering === item.id}
      >
        <Text style={styles.findButtonText}>
          {triggering === item.id ? '🔊 Finding...' : '🔍 Find'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading devices...</Text>
      </View>
    );
  }

  if (devices.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyTitle}>No Remotes to Find</Text>
        <Text style={styles.emptyDescription}>
          Add remotes to your device first
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find My Remote</Text>
      <Text style={styles.subtitle}>Tap to trigger the buzzer and LED</Text>

      <FlatList
        data={devices}
        renderItem={renderDevice}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  listContent: {
    gap: 12,
  },
  deviceCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  deviceInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceIcon: {
    fontSize: 40,
    marginRight: 12,
  },
  deviceDetails: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  deviceType: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  findButton: {
    backgroundColor: COLORS.success,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginLeft: 12,
  },
  findButtonActive: {
    backgroundColor: COLORS.warning,
    opacity: 0.6,
  },
  findButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.cardBackground,
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 60,
  },
  emptyDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
});
