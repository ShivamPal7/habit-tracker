// theme.ts
export const theme = {
  colors: {
    primary: "#4ADE80",   // green success
    secondary: "#60A5FA", // calm blue
    accent: "#FBBF24",    // motivating yellow

    background: "#F9FAFB",  // light gray
    card: "#FFFFFF",        // elevated background
    border: "#E5E7EB",      // divider

    text: "#111827",        // main text
    textMuted: "#6B7280",   // secondary text

    success: "#22C55E", // darker green for states
    error: "#EF4444",   // danger / error
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 6,
    md: 12,
    lg: 20,
    full: 9999,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    "2xl": 30,
  },
};

export const enhancedTheme = {
  ...theme,
  shadows: {
    small: {
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    medium: {
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    large: {
      shadowColor: theme.colors.text,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
  gradients: {
    primary: [theme.colors.primary, theme.colors.success],
    secondary: [theme.colors.secondary, '#3B82F6'],
    accent: [theme.colors.accent, '#F59E0B'],
  },
};