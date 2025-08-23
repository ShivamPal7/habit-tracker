import { theme } from "@/utils/theme";
import { StyleSheet } from "react-native";

export const LayoutStyle = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    height: 70,
    paddingBottom: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopLeftRadius: theme.radius.lg,
    borderTopRightRadius: theme.radius.lg,
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 10,
  },
  
  tabItem: {
    paddingHorizontal: theme.spacing.sm,
    flex: 1,
  },
  
  tabLabel: {
    fontSize: theme.fontSize.xs,
    fontWeight: '600',
    marginTop: 2,
    textTransform: 'none',
  },
  
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 32,
    borderRadius: theme.radius.lg,
    position: 'relative',
  },
  
  iconContainerFocused: {
    backgroundColor: `${theme.colors.primary}20`,
    width: 56,
    height: 32,
  },
  
  // Header Styles
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderBottomWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    height: 100,
  },
  
  headerTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text,
  },
  
  headerButton: {
    marginRight: theme.spacing.md,
    borderRadius: theme.radius.full,
    backgroundColor: `${theme.colors.secondary}10`,
  },
  
 // Floating Button Styles
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    marginLeft: -28,
    alignItems: 'center',
    zIndex: 1000,
  },
  
  floatingButton: {
    width: 56,
    height: 56,
  },
  
  floatingButtonShadow: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  
  floatingButtonInner: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    overflow: 'hidden',
  },
  
  floatingButtonGradient: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: theme.colors.card,
    // Inner shadow effect
    shadowColor: theme.colors.success,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  
  floatingButtonLabel: {
    fontSize: theme.fontSize.xs,
    fontWeight: '600',
    color: theme.colors.primary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
  headerLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16,
  },
  profileHeaderText: {
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
  },
  profileHeaderIcon: {
    marginRight: theme.spacing.md,
    borderRadius: theme.radius.full,
  },  
  profileHeaderButton: {
    marginRight: theme.spacing.md,
    borderRadius: theme.radius.full,
    padding: 4,
  },
});