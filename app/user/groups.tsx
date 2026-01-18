import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

// Mock Data - In a real app, this comes from your database
const INITIAL_GROUPS = [
  { id: '1', name: 'Movie Night Crew', members: 12, role: 'Admin' },
  { id: '2', name: 'Family Weekend', members: 5, role: 'Member' },
  { id: '3', name: 'Work Colleagues', members: 8, role: 'Member' },
];

export default function GroupsScreen() {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const router = useRouter();

  const handleLeaveGroup = (id: string, name: string) => {
    Alert.alert(
      "Leave Group",
      `Are you sure you want to leave "${name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Leave", 
          style: "destructive", 
          onPress: () => setGroups(prev => prev.filter(g => g.id !== id)) 
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: 'My Groups' }} />
      
      <View style={styles.padding}>
        <View style={styles.headerRow}>
          <Text style={styles.description}>Manage the groups you are currently a member of.</Text>
          <TouchableOpacity style={styles.joinButton}>
            <FontAwesome name="plus" size={14} color="#3b82f6" />
            <Text style={styles.joinButtonText}> Join New</Text>
          </TouchableOpacity>
        </View>

        {groups.map((group) => (
          <View key={group.id} style={styles.card}>
            <View style={styles.groupInfo}>
              <View style={styles.iconContainer} lightColor="#f1f5f9" darkColor="#1e293b">
                <FontAwesome name="users" size={18} color="#3b82f6" />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.groupName}>{group.name}</Text>
                <Text style={styles.memberCount}>{group.members} members • {group.role}</Text>
              </View>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push(`/group/${group.id}`)}
              >
                <Text style={styles.actionText}>View</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.leaveButton]}
                onPress={() => handleLeaveGroup(group.id, group.name)}
              >
                <FontAwesome name="sign-out" size={16} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  padding: { padding: 20, backgroundColor: 'transparent' },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 25,
    backgroundColor: 'transparent'
  },
  description: { color: '#888', flex: 1, marginRight: 10, lineHeight: 18 },
  joinButton: { flexDirection: 'row', alignItems: 'center' },
  joinButtonText: { color: '#3b82f6', fontWeight: '600' },
  
  card: { 
    padding: 15, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: 'rgba(128,128,128,0.2)', 
    marginBottom: 12,
    backgroundColor: 'transparent'
  },
  groupInfo: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  iconContainer: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  textContainer: { marginLeft: 12, backgroundColor: 'transparent' },
  groupName: { fontSize: 16, fontWeight: 'bold' },
  memberCount: { fontSize: 12, color: '#888', marginTop: 2 },
  
  actions: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end', 
    marginTop: 15, 
    borderTopWidth: 1, 
    borderTopColor: 'rgba(128,128,128,0.1)',
    paddingTop: 10,
    backgroundColor: 'transparent'
  },
  actionButton: { 
    paddingVertical: 6, 
    paddingHorizontal: 12, 
    borderRadius: 6, 
    backgroundColor: 'rgba(128,128,128,0.1)',
    marginLeft: 10
  },
  actionText: { fontSize: 13, fontWeight: '600' },
  leaveButton: { backgroundColor: 'rgba(239, 68, 68, 0.1)' }
});