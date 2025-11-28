/**
 * ArtworkCard Component
 * Optimized card for displaying artwork in a list
 */

import React, { memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { Image } from 'expo-image';
import { useImage } from '../hooks/useImage';
import { colors, semanticColors } from '../constants/colors';

interface ArtworkCardProps {
  title: string;
  artist?: string;
  imageUrl: string;
  onPress: () => void;
}

const ArtworkCardComponent: React.FC<ArtworkCardProps> = ({
  title,
  artist,
  imageUrl,
  onPress,
}) => {
  const { imageUri, loading } = useImage(imageUrl);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        {loading && (
          <ActivityIndicator size="large" color="#666" style={styles.loader} />
        )}
        {imageUri && (
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            placeholder="L9Po@}xui^xZ"
            contentFit="cover"
          />
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        {artist && (
          <Text style={styles.artist} numberOfLines={1}>
            {artist}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: semanticColors.cardBg,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: semanticColors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    backgroundColor: colors.gray200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loader: {
    position: 'absolute',
  },
  content: {
    padding: 14,
    backgroundColor: semanticColors.cardBg,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  artist: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});

export const ArtworkCard = memo(ArtworkCardComponent);
