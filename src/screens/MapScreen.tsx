import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, FlatList } from 'react-native';
import { COLORS } from '../constants';
import { RemoteDevice } from '../types';
import StorageService from '../services/StorageService';

export default function MapScreen() {
  const [devices, setDevices] = useState<RemoteDevice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const paired = await StorageService.getPairedDevices();
      const withLocation = paired.filter((d) => d.lastLocation);
      setDevices(withLocation);
    } catch (error) {
      Alert.alert('Error', 'Failed to load devices');
    } finally {
      setLoading(false);
    }
  };

  const renderDevice = ({ item }: { item: RemoteDevice }) => (
    <View style={styles.deviceItem}>
      <Text style={styles.deviceName}>{item.name}</Text>
      {item.lastLocation && (
        <View style={styles.locationInfo}>
          <Text style={styles.label}>Room: </Text>
          <Text style={styles.value}>{item.lastLocation.room || 'Unknown'}</Text>
        </View>
      )}
      {item.lastLocation && (
        <View style={styles.locationInfo}>
          <Text style={styles.label}>Coordinates: </Text>
          <Text style={styles.value}>
            {item.lastLocation.latitude.toFixed(4)}, {item.lastLocation.longitude.toFixed(4)}
          </Text>
        </View>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading locations...</Text>
      </View>
    );
  }

  if (devices.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No Locations Available</Text>
          <Text style={styles.emptyDescription}>
            Location data will appear here once remotes report their positions
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Last Seen Locations</Text>
      <Text style={styles.subtitle}>GPS coordinates and room detection</Text>

      <FlatList
        data={devices}
        renderItem={renderDevice}
        keyExtractor={(item) => item.id}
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
    marginBottom: 20,
  },
  listContent: {
    gap: 12,
  },
  deviceItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  locationInfo: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  value: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '500',
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
});

