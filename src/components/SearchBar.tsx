/**
 * SearchBar Component
 * Optimized search input with debouncing
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  Text,
  ActivityIndicator,
} from 'react-native';
import debounce from 'lodash.debounce';
import { colors, semanticColors } from '../constants/colors';

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading?: boolean;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  loading = false,
  placeholder = 'Search artworks...',
}) => {
  const [query, setQuery] = useState('');

  const debouncedSearch = useCallback(
    debounce((searchQuery: string) => {
      onSearch(searchQuery);
    }, 500),
    [onSearch]
  );

  const handleChangeText = (text: string) => {
    setQuery(text);
    debouncedSearch(text);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={query}
        onChangeText={handleChangeText}
        editable={!loading}
        placeholderTextColor="#999"
      />
      {loading ? (
        <View style={styles.rightContent}>
          <ActivityIndicator size="small" color="#666" />
        </View>
      ) : query ? (
        <Pressable style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: semanticColors.inputBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1.5,
    borderColor: colors.gray300,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: semanticColors.inputText,
    fontWeight: '500',
  },
  rightContent: {
    paddingLeft: 8,
  },
  clearButton: {
    padding: 8,
    marginLeft: 8,
  },
  clearText: {
    fontSize: 18,
    color: colors.textTertiary,
    fontWeight: '600',
  },
});
