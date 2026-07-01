import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, REMOTE_TYPES } from '../constants';
import { RemoteDevice } from '../types';

interface RemoteCardProps {
  device: RemoteDevice;
  onPress?: () => void;
  onLongPress?: () => void;
  action?: {
    label: string;
    onPress: () => void;
  };
}

export function RemoteCard({
  device,
  onPress,
  onLongPress,
  action,
}: RemoteCardProps) {
  const remote = REMOTE_TYPES.find((r) => r.id === device.type);
  const signalQuality =
    device.signalStrength > -60
      ? 'strong'
      : device.signalStrength > -80
      ? 'medium'
      : 'weak';

  const signalColor =
    signalQuality === 'strong'
      ? COLORS.success
      : signalQuality === 'medium'
      ? COLORS.warning
      : COLORS.danger;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{remote?.icon || '📱'}</Text>
        <View style={styles.info}>
          <Text style={styles.name}>{device.name}</Text>
          <Text style={styles.type}>{device.type}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{device.batteryLevel}%</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <View style={[styles.indicator, { backgroundColor: signalColor }]} />
          <Text style={styles.statLabel}>Signal</Text>
          <Text style={styles.statValue}>{device.signalStrength}dBm</Text>
        </View>

        {device.lastLocation?.room && (
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Room</Text>
            <Text style={styles.statValue}>{device.lastLocation.room}</Text>
          </View>
        )}

        <View style={styles.stat}>
          <Text style={styles.statLabel}>Status</Text>
          <Text
            style={[
              styles.statValue,
              { color: device.isConnected ? COLORS.success : COLORS.textSecondary },
            ]}
          >
            {device.isConnected ? 'Connected' : 'Away'}
          </Text>
        </View>
      </View>

      {action && (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={action.onPress}
          activeOpacity={0.6}
        >
          <Text style={styles.actionButtonText}>{action.label}</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 36,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  type: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  badge: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.cardBackground,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  statValue: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 2,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 8,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.cardBackground,
    textAlign: 'center',
  },
});
