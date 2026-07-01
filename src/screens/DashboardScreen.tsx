import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { COLORS, REMOTE_TYPES } from '../constants';
import { RemoteDevice } from '../types';
import StorageService from '../services/StorageService';

export default function DashboardScreen() {
  const [devices, setDevices] = useState<RemoteDevice[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    const paired = await StorageService.getPairedDevices();
    setDevices(paired);
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDevices();
    setRefreshing(false);
  };

  const getSignalStrengthColor = (rssi: number) => {
    if (rssi > -60) return COLORS.success;
    if (rssi > -80) return COLORS.warning;
    return COLORS.danger;
  };

  const getRemoteIcon = (type: string) => {
    const remote = REMOTE_TYPES.find((r) => r.id === type);
    return remote?.icon || '📱';
  };

  const renderDevice = ({ item }: { item: RemoteDevice }) => (
    <TouchableOpacity style={styles.deviceCard}>
      <View style={styles.deviceHeader}>
        <Text style={styles.deviceIcon}>{getRemoteIcon(item.type)}</Text>
        <View style={styles.deviceInfo}>
          <Text style={styles.deviceName}>{item.name}</Text>
          <Text style={styles.deviceType}>{item.type.toUpperCase()}</Text>
        </View>
        <View style={styles.batteryBadge}>
          <Text style={styles.batteryText}>{item.batteryLevel}%</Text>
        </View>
      </View>

      <View style={styles.deviceStats}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Signal</Text>
          <View
            style={[
              styles.signalDot,
              { backgroundColor: getSignalStrengthColor(item.signalStrength) },
            ]}
          />
          <Text style={styles.statValue}>{item.signalStrength} dBm</Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Last Seen</Text>
          <Text style={styles.statValue}>
            {item.lastSeen ? new Date(item.lastSeen).toLocaleTimeString() : 'Never'}
          </Text>
        </View>

        {item.lastLocation?.room && (
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Location</Text>
            <Text style={styles.statValue}>{item.lastLocation.room}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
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
        <Text style={styles.emptyTitle}>No Remotes Added</Text>
        <Text style={styles.emptyDescription}>
          Add your first remote tracker from the settings
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Remotes</Text>
      <FlatList
        data={devices}
        renderItem={renderDevice}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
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
    marginBottom: 16,
  },
  listContent: {
    gap: 12,
    paddingBottom: 20,
  },
  deviceCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  deviceIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  deviceInfo: {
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
  batteryBadge: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  batteryText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.cardBackground,
  },
  deviceStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  signalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginVertical: 4,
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
