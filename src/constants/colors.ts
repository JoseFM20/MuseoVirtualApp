/**
 * Color Palette - Modern & Professional Design
 * Primary: Deep Purple (Museum feel)
 * Secondary: Gold Accent (Art gallery aesthetic)
 * Neutral: Elegant grays
 */

export const colors = {
  // Primary Colors
  primary: '#6C5B7B',      // Deep purple
  primaryLight: '#8B7BA8', // Light purple
  primaryDark: '#4A3C56',  // Dark purple

  // Secondary Colors (Accent)
  accent: '#D4AF37',       // Gold
  accentLight: '#E5C158',  // Light gold
  accentDark: '#B89E2A',   // Dark gold

  // Neutral Colors
  white: '#FFFFFF',
  black: '#1A1A1A',
  gray100: '#F5F5F5',      // Lightest gray
  gray200: '#EEEEEE',      // Very light gray
  gray300: '#E0E0E0',      // Light gray
  gray400: '#BDBDBD',      // Medium-light gray
  gray500: '#9E9E9E',      // Medium gray
  gray600: '#757575',      // Medium-dark gray
  gray700: '#616161',      // Dark gray
  gray800: '#424242',      // Very dark gray
  gray900: '#212121',      // Nearly black

  // Status Colors
  success: '#4CAF50',      // Green
  warning: '#FF9800',      // Orange
  error: '#F44336',        // Red
  info: '#2196F3',         // Blue

  // Background
  background: '#FAFAFA',   // Very light
  surfaceLight: '#FFFFFF',
  surfaceDark: '#F5F5F5',

  // Text
  textPrimary: '#1A1A1A',
  textSecondary: '#616161',
  textTertiary: '#9E9E9E',
  textInverse: '#FFFFFF',

  // Borders
  border: '#E0E0E0',
  borderLight: '#EEEEEE',
};

// Semantic color aliases for easier use
export const semanticColors = {
  // Card backgrounds
  cardBg: colors.white,
  cardBorder: colors.gray300,
  cardShadow: colors.black,

  // Button colors
  buttonPrimary: colors.primary,
  buttonPrimaryHover: colors.primaryLight,
  buttonSecondary: colors.gray300,
  buttonSecondaryHover: colors.gray400,
  buttonAccent: colors.accent,

  // Input colors
  inputBg: colors.gray100,
  inputBorder: colors.gray300,
  inputFocus: colors.primary,
  inputText: colors.textPrimary,
  inputPlaceholder: colors.textTertiary,

  // Navigation
  navBg: colors.white,
  navBorder: colors.gray300,
  navActive: colors.primary,
  navInactive: colors.gray500,

  // Loading & Placeholder
  skeleton: colors.gray200,
  placeholder: colors.gray400,
};
