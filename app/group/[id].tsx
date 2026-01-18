import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function StaticGroupDetailScreen() {
  // 1. Static Data (Hardcoded for testing the UI)
  const [isAdmin] = useState(true); 
  const [isEditing, setIsEditing] = useState(false);
  
  const [group, setGroup] = useState({
    name: "Movie Night Crew",
    icon: "users",
    createdAt: "Jan 18, 2026",
    watchedCount: 42,
    members: [
      { id: '1', name: 'Edo', role: 'Admin' },
      { id: '2', name: 'Denno', role: 'Member' },
      { id: '3', name: 'Sara', role: 'Member' },
    ]
  });

  const handleExpel = (name: string) => {
    Alert.alert("Expel Member", `Remove ${name} from the group?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Expel", style: "destructive" }
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Configure the Header inside the file */}
      <Stack.Screen options={{ 
        title: isEditing ? "Edit Group" : group.name,
        headerRight: () => (
          isAdmin && (
            <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
              <Text style={styles.editBtn}>{isEditing ? "Done" : "Edit"}</Text>
            </TouchableOpacity>
          )
        )
      }} />

      {/* Group Header Area */}
      <View style={styles.header}>
        <View style={styles.iconCircle} lightColor="#eee" darkColor="#222">
          <FontAwesome name="group" size={40} color="#3b82f6" />
        </View>
        
        {isEditing ? (
          <TextInput 
            style={styles.input} 
            value={group.name} 
            onChangeText={(t) => setGroup({...group, name: t})}
          />
        ) : (
          <Text style={styles.groupName}>{group.name}</Text>
        )}
        <Text style={styles.subText}>Established {group.createdAt}</Text>
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{group.watchedCount}</Text>
          <Text style={styles.statLabel}>Watched</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{group.members.length}</Text>
          <Text style={styles.statLabel}>Members</Text>
        </View>
      </View>

      {/* Member List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Members</Text>
        {group.members.map((m) => (
          <View key={m.id} style={styles.memberRow}>
            <View style={styles.memberInfo}>
              <FontAwesome name="user-circle" size={24} color="#888" />
              <View style={{marginLeft: 12, backgroundColor: 'transparent'}}>
                <Text style={styles.memberName}>{m.name}</Text>
                <Text style={styles.memberRole}>{m.role}</Text>
              </View>
            </View>
            {isEditing && m.role !== 'Admin' && (
              <TouchableOpacity onPress={() => handleExpel(m.name)}>
                <FontAwesome name="minus-circle" size={20} color="#ef4444" />
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

      {/* Invite Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Invite Link</Text>
        <View style={styles.inviteCard} lightColor="#f9fafb" darkColor="#111">
          <Text style={styles.inviteLink}>carcioscar.app/join/mnc42</Text>
          <FontAwesome name="qrcode" size={24} color="#3b82f6" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  editBtn: { color: '#3b82f6', fontWeight: '600', marginRight: 15 },
  header: { alignItems: 'center', padding: 30, backgroundColor: 'transparent' },
  iconCircle: { width: 90, height: 90, borderRadius: 45, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  groupName: { fontSize: 24, fontWeight: 'bold' },
  input: { fontSize: 24, fontWeight: 'bold', borderBottomWidth: 1, borderBottomColor: '#3b82f6', color: '#3b82f6' },
  subText: { color: '#888', marginTop: 5 },
  statsContainer: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 30, backgroundColor: 'transparent' },
  statBox: { alignItems: 'center', width: 100 },
  statNum: { fontSize: 18, fontWeight: 'bold' },
  statLabel: { color: '#888', fontSize: 12 },
  section: { paddingHorizontal: 20, marginBottom: 30, backgroundColor: 'transparent' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#888' },
  memberRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, backgroundColor: 'transparent' },
  memberInfo: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  memberName: { fontSize: 16, fontWeight: '500' },
  memberRole: { fontSize: 12, color: '#888' },
  inviteCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(128,128,128,0.2)' },
  inviteLink: { color: '#3b82f6', textDecorationLine: 'underline' }
});