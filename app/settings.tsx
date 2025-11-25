import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import { toggleTheme } from '../store/slices/themeSlice';

export default function SettingsScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { colors, isDark } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/(auth)/login');
  };

  const settingsItems = [
    {
      icon: 'bell',
      title: 'Notification',
      type: 'toggle',
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      icon: isDark ? 'sun' : 'moon',
      title: 'Dark Mode',
      type: 'toggle',
      value: isDark,
      onToggle: handleToggleTheme,
    },
    {
      icon: 'star',
      title: 'Rate App',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'share-2',
      title: 'Share App',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'lock',
      title: 'Privacy Policy',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'file-text',
      title: 'Terms and Condition',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'shield',
      title: 'Cookies Policy',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'mail',
      title: 'Contact',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'message-square',
      title: 'Feedback',
      type: 'link',
      onPress: () => {},
    },
    {
      icon: 'log-out',
      title: 'Logout',
      type: 'logout',
      onPress: handleLogout,
    },
  ];

  const styles = createStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)/explore')} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {settingsItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              { backgroundColor: '#1a2332', borderColor: '#2a3544' },
              item.type === 'logout' && { backgroundColor: colors.background, borderWidth: 0 },
            ]}
            onPress={item.type === 'link' || item.type === 'logout' ? item.onPress : undefined}
            disabled={item.type === 'toggle'}
            activeOpacity={item.type === 'toggle' ? 1 : 0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: colors.primary + '20' }]}>
                <Feather 
                  name={item.icon as keyof typeof Feather.glyphMap} 
                  size={20} 
                  color={item.type === 'logout' ? colors.error : colors.primary} 
                />
              </View>
              <Text style={[
                styles.menuItemTitle, 
                { color: item.type === 'logout' ? colors.error : colors.text }
              ]}>
                {item.title}
              </Text>
            </View>
            {item.type === 'toggle' && (
              <Switch
                value={item.value}
                onValueChange={item.onToggle}
                trackColor={{ false: '#1a2332', true: '#2a4a6f' }}
                thumbColor={item.value ? '#5B8DEF' : '#4a5568'}
              />
            )}
            {item.type === 'link' && (
              <Feather name="chevron-right" size={20} color={colors.textSecondary} />
            )}
            {item.type === 'logout' && (
              <Feather name="chevron-right" size={20} color={colors.error} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      paddingTop: 60,
      borderBottomWidth: 1,
    },
    backButton: {
      width: 40,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '600',
    },
    scrollContent: {
      padding: 20,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      marginBottom: 12,
    },
    menuItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    menuItemTitle: {
      fontSize: 16,
      fontWeight: '500',
    },
  });
