import { useAppSelector } from '../store/hooks';

const lightColors = {
  background: '#FFFFFF',
  card: '#F5F5F5',
  text: '#1A1A1A',
  textSecondary: '#666666',
  border: '#E0E0E0',
  primary: '#007AFF',
  error: '#FF3B30',
  success: '#34C759',
  warning: '#FF9500',
  favorite: '#FF3B30',
};

const darkColors = {
  background: '#0A0E1A',       // Very dark blue-black background
  card: '#1A1F2E',             // Slightly lighter dark blue for cards
  text: '#FFFFFF',             // Pure white text
  textSecondary: '#8B93A8',    // Muted blue-gray for secondary text
  border: '#252A38',           // Subtle dark border
  primary: '#5B8DEF',          // Bright blue accent (like in the dashboard)
  error: '#EF5B5B',            // Soft red
  success: '#5BEF9D',          // Soft green
  warning: '#EFBB5B',          // Soft orange/yellow
  favorite: '#EF5B8D',         // Soft pink
};

export const useTheme = () => {
  const themeMode = useAppSelector((state) => state.theme.mode);
  const colors = themeMode === 'dark' ? darkColors : lightColors;

  return {
    colors,
    isDark: themeMode === 'dark',
    mode: themeMode,
  };
};






