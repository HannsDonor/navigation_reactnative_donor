import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>HD</Text>
        </View>

        <Text style={styles.profileName}>Hanns Donor</Text>
      </View>

      <View style={styles.settingsContainer}>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingText}>Active Status</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingText}>Notifications & Sound</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingText}>Data Saver</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingText}>Account Settings</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingText}>Report Technical Problem</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingText}>Legal & Policies</Text>
        </Pressable>

      </View>

      <View style={styles.bottomNav}>
        <Pressable 
          style={styles.navItem} 
          onPress={() => router.push('/chats')} 
        >
          <Ionicons
            name="arrow-back-outline"
            size={24}
            color="#007AFF"
          />
          <Text style={styles.navText}>Back to Chats</Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  profile: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 30,
    marginBottom: 15,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },

  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  profileEmail: {
    color: 'gray',
    marginTop: 4,
  },

  settingsContainer: {
    backgroundColor: '#fff',
  },

  settingItem: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },

  settingText: {
    fontSize: 16,
  },

  bottomNav: {
    height: 65,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },

  navItem: {
    alignItems: 'center',
  },

  navText: {
    marginTop: 4,
    fontSize: 12,
    color: '#007AFF',
  },
});