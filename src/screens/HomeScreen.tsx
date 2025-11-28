/**
 * Home Screen - Main gallery view
 */

import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useArtworks } from '../hooks/useArtworks';
import { ArtworkCard } from '../components/ArtworkCard';
import { SearchBar } from '../components/SearchBar';
import { colors, semanticColors } from '../constants/colors';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { artworks, loading, error, searchArtworks } = useArtworks();

  useEffect(() => {
    // Load popular artworks on mount
    searchArtworks('famous paintings');
  }, []);

  const handleArtworkPress = (artwork: any) => {
    navigation.navigate('detail', { artwork });
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {error || 'Search for artworks to get started'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar onSearch={searchArtworks} loading={loading} />

      {loading && artworks.length === 0 ? (
        <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
      ) : (
        <FlatList
          data={artworks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardContainer}>
              <ArtworkCard
                title={item.title}
                artist={item.artist}
                imageUrl={item.imageUrl}
                onPress={() => handleArtworkPress(item)}
              />
            </View>
          )}
          ListEmptyComponent={renderEmptyState}
          scrollEnabled={true}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cardContainer: {
    paddingHorizontal: 16,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
