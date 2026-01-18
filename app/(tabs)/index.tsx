import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, TextInput, TouchableOpacity, useWindowDimensions } from 'react-native';

// Mock Data
const PEOPLE_DATA = [
  {
    id: 'db_user_101', 
    name: 'Edo',
    status: 'Present',
    avatar: 'https://i.pravatar.cc/150?u=edo',
    suggestions: ['The Big Short', "There's Still Tomorrow", 'Palm Springs'],
  },
  {
    id: 'db_user_102',
    name: 'Denno',
    status: 'Absent',
    avatar: null,
    suggestions: ['Memories of Murder', 'The Summit of the Gods', 'Prisoners'],
  },
  {
    id: 'db_user_103',
    name: 'Sara',
    status: 'Present',
    avatar: 'https://i.pravatar.cc/150?u=sara',
    suggestions: ['Inception', 'Parasite'],
  },
];

export default function TabOneScreen() {
  const currentUserId = 'db_user_101';
  const { width } = useWindowDimensions();
  const [newMovie, setNewMovie] = useState('');
  
  // Set initial layout based on screen size (PC/Tablet > 600px)
  const [isGrid, setIsGrid] = useState(width > 600);

  // Sync layout if screen size changes drastically (e.g., rotating tablet)
  useEffect(() => {
    setIsGrid(width > 600);
  }, [width > 600]);

  const currentUserData = PEOPLE_DATA.find(p => p.id === currentUserId);
  const otherPeople = PEOPLE_DATA.filter(p => p.id !== currentUserId);

  const renderAvatar = (person: typeof PEOPLE_DATA[0]) => (
    person.avatar ? (
      <Image source={{ uri: person.avatar }} style={styles.avatar} />
    ) : (
      <View style={styles.avatarPlaceholder} lightColor="#e2e8f0" darkColor="#334155">
        <FontAwesome name="user" size={16} color="#888" />
      </View>
    )
  );

  return (
    <View style={styles.container}>
      {/* Header with Group Selector and Layout Toggle */}
      <View style={styles.headerSection}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.selector} activeOpacity={0.7}>
            <Text style={styles.selectorText}>Movie Night Crew</Text>
            <FontAwesome name="chevron-down" size={12} color="#888" style={{ marginLeft: 8 }} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.layoutToggle} 
            onPress={() => setIsGrid(!isGrid)}
            activeOpacity={0.7}
          >
            <FontAwesome name={isGrid ? "th-list" : "th-large"} size={18} color="#888" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- LOGGED IN USER --- */}
        {currentUserData && (
          <View style={styles.userSection}>
            <Text style={styles.sectionLabel}>Your Suggestions ({currentUserData.suggestions.length})</Text>
            <View style={[styles.personCard, styles.currentUserCard]}>
              <View style={styles.cardHeader}>
                <View style={styles.userInfo}>
                  {renderAvatar(currentUserData)}
                  <Text style={styles.userName}>{currentUserData.name}</Text>
                </View>
              </View>
              {currentUserData.suggestions.map((movie, index) => (
                <View key={index} style={styles.movieRow} lightColor="#f0f9ff" darkColor="#1e293b">
                  <Text style={styles.movieText} numberOfLines={1}>{movie}</Text>
                  <TouchableOpacity><FontAwesome name="close" size={14} color="#ef4444" /></TouchableOpacity>
                </View>
              ))}
              <View style={styles.addMovieRow} lightColor="#fff" darkColor="#000">
                <TextInput
                  style={styles.input}
                  placeholder="Add..."
                  value={newMovie}
                  onChangeText={setNewMovie}
                />
                <TouchableOpacity><FontAwesome name="plus-circle" size={20} color="#3b82f6" /></TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

        {/* --- GROUP MEMBERS --- */}
        <Text style={styles.sectionLabel}>Group Members</Text>
        <View style={[styles.gridContainer, isGrid && styles.gridRow]}>
          {otherPeople.map((person) => (
            <View key={person.id} style={[styles.personCard, isGrid && styles.gridItem]}>
              <View style={styles.cardHeader}>
                <View style={styles.userInfo}>
                  {renderAvatar(person)}
                  <View style={{ backgroundColor: 'transparent' }}>
                    <Text style={styles.userName}>{person.name}</Text>
                    <Text style={styles.suggestionCount}>{person.suggestions.length} movies</Text>
                  </View>
                </View>
                <View style={[styles.statusIndicator, { backgroundColor: person.status === 'Present' ? '#4ade80' : '#94a3b8' }]} />
              </View>
              {person.suggestions.map((movie, index) => (
                <View key={index} style={styles.movieRow} lightColor="#f9fafb" darkColor="#1f2937">
                  <Text style={styles.movieText} numberOfLines={1}>{movie}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerSection: { paddingTop: 20, paddingHorizontal: 20 },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: 'transparent' 
  },
  selector: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: '#ccc' 
  },
  selectorText: { fontSize: 16, fontWeight: '600' },
  layoutToggle: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(128,128,128,0.2)',
  },
  scrollContent: { padding: 20 },
  sectionLabel: { fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', color: '#888', marginBottom: 10, marginLeft: 5 },
  
  personCard: { marginBottom: 15, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(128,128,128,0.2)' },
  currentUserCard: { borderColor: 'rgba(59, 130, 246, 0.4)', borderWidth: 1.5 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, backgroundColor: 'transparent' },
  userInfo: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  
  avatar: { width: 32, height: 32, borderRadius: 16, marginRight: 10 },
  avatarPlaceholder: { width: 32, height: 32, borderRadius: 16, marginRight: 10, justifyContent: 'center', alignItems: 'center' },
  
  userName: { fontSize: 15, fontWeight: 'bold' },
  suggestionCount: { fontSize: 11, color: '#888' },
  statusIndicator: { width: 8, height: 8, borderRadius: 4 },
  
  gridContainer: { backgroundColor: 'transparent' },
  gridRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridItem: { width: '48%' }, 

  movieRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 8, borderRadius: 6, marginBottom: 4 },
  movieText: { fontSize: 13, flex: 1 },
  addMovieRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: 'rgba(128,128,128,0.2)' },
  input: { flex: 1, fontSize: 13, height: 25 },
  separator: { height: 1, width: '100%', marginVertical: 20 },
  userSection: { backgroundColor: 'transparent' }
});