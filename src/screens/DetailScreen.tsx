/**
 * Detail Screen - Artwork detail view
 */

import React from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ArtworkDetail } from '../components/ArtworkDetail';
import { colors, semanticColors } from '../constants/colors';

export const DetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { artwork } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </Pressable>
      </View>
      <ArtworkDetail
        title={artwork.title}
        description={artwork.description}
        imageUrl={artwork.imageUrl}
        artist={artwork.artist}
        year={artwork.year}
        medium={artwork.medium}
        dimensions={artwork.dimensions}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray300,
    backgroundColor: colors.white,
  },
  backButton: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
