import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function UserScreen() {
  const router = useRouter();

  const menuItems = [
    { 
      label: 'My Groups', 
      icon: 'users', 
      path: '/user/groups' 
    },
    { 
      label: 'Streaming Services', 
      icon: 'play-circle', 
      path: '/user/services' 
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>E</Text>
        </View>
        <Text style={styles.userName}>Edo</Text>
      </View>

      <View style={styles.menuContainer}>
        {menuItems.map((item) => (
          <TouchableOpacity 
            key={item.path} 
            style={styles.menuItem} 
            onPress={() => router.push(item.path as any)}
          >
            <View style={styles.menuLeft}>
              <FontAwesome name={item.icon as any} size={20} color="#888" />
              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#444" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { alignItems: 'center', marginVertical: 40, backgroundColor: 'transparent' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  avatarText: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  userName: { fontSize: 22, fontWeight: 'bold' },
  menuContainer: { backgroundColor: 'transparent', marginTop: 20 },
  menuItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 20, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: 'rgba(128,128,128,0.2)', 
    marginBottom: 12 
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  menuLabel: { marginLeft: 15, fontSize: 16, fontWeight: '500' },
});