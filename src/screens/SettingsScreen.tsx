/**
 * Settings Screen - App settings and cache management
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { imageCacheManager } from '../services/imageCache';
import { colors, semanticColors } from '../constants/colors';

export const SettingsScreen: React.FC = () => {
  const [cacheStats, setCacheStats] = useState(
    imageCacheManager.getCacheStats()
  );

  // Update cache stats when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      setCacheStats(imageCacheManager.getCacheStats());
    }, [])
  );

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'Are you sure you want to clear all cached images?',
      [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Clear',
          onPress: async () => {
            await imageCacheManager.clearCache();
            setCacheStats(imageCacheManager.getCacheStats());
            Alert.alert('Success', 'Cache cleared successfully');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cache Management</Text>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Cache Size:</Text>
          <Text style={styles.statValue}>
            {formatBytes(cacheStats.size)} / {formatBytes(cacheStats.maxSize)}
          </Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Cached Images:</Text>
          <Text style={styles.statValue}>
            {cacheStats.entries} / {cacheStats.maxEntries}
          </Text>
        </View>

        <Pressable
          style={[styles.button, styles.dangerButton]}
          onPress={handleClearCache}
        >
          <Text style={styles.buttonText}>Clear Cache</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>
          Museo Virtual v1.0.0{'\n\n'}
          A memory-optimized virtual museum app featuring artworks from
          Wikipedia.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    padding: 18,
    shadowColor: semanticColors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 14,
    letterSpacing: 0.3,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 14,
    alignItems: 'center',
  },
  dangerButton: {
    backgroundColor: colors.error,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  aboutText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
