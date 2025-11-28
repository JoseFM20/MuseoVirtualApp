/**
 * ArtworkDetail Component
 * Full artwork view with large image
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Image } from 'expo-image';
import { useImage } from '../hooks/useImage';
import { colors, semanticColors } from '../constants/colors';

interface ArtworkDetailProps {
  title: string;
  description: string;
  imageUrl: string;
  artist?: string;
  year?: string;
  medium?: string;
  dimensions?: string;
}

export const ArtworkDetail: React.FC<ArtworkDetailProps> = ({
  title,
  description,
  imageUrl,
  artist,
  year,
  medium,
  dimensions,
}) => {
  const { imageUri, loading } = useImage(imageUrl);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        {loading && (
          <ActivityIndicator size="large" color="#666" style={styles.loader} />
        )}
        {imageUri && (
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            contentFit="contain"
          />
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        {artist && <Text style={styles.artist}>Artist: {artist}</Text>}
        {year && <Text style={styles.year}>Year: {year}</Text>}
        {medium && <Text style={styles.medium}>Medium: {medium}</Text>}
        {dimensions && <Text style={styles.dimensions}>Dimensions: {dimensions}</Text>}

        <Text style={styles.descriptionLabel}>Description</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    width: '100%',
    height: 400,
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
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 14,
    lineHeight: 34,
  },
  artist: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 6,
    fontWeight: '600',
  },
  year: {
    fontSize: 14,
    color: colors.textTertiary,
    marginBottom: 12,
    fontWeight: '500',
  },
  medium: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 6,
    fontWeight: '500',
  },
  dimensions: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 20,
    fontWeight: '500',
  },
  descriptionLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 12,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 24,
    marginBottom: 24,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
