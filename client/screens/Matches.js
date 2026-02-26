import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import api from '../api';

export default function Matches({ navigation }) {
  const [matches, setMatches] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const fetchMatches = async () => {
      const res = await api.get('/matches');
      setCurrentUserId(res.data.currentUserId);
      setMatches(res.data.matches);
    };
    fetchMatches();
  }, []);

  return (
    <View style={styles.bg}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>❤️ Your Matches</Text>
        <Text style={styles.headerSub}>{matches.length} connections</Text>
      </View>
      <FlatList
        data={matches}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const other = item.user1._id === currentUserId ? item.user2 : item.user1;
          const photoUrl = other.photos && other.photos.length > 0 ? other.photos[0] : null;
          return (
            <TouchableOpacity
              style={styles.matchCard}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Chat', {
                matchId: item._id,
                otherName: other.name || other.email,
                otherPhoto: photoUrl,
                otherNickname: item.otherNickname || '',
                otherId: other._id,
              })}
            >
              {photoUrl ? (
                <Image source={{ uri: photoUrl }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                  <Text style={styles.avatarText}>{(other.name || other.email || '?')[0].toUpperCase()}</Text>
                </View>
              )}
              <View style={styles.matchInfo}>
                <Text style={styles.matchName}>{other.name || other.email}</Text>
                <Text style={styles.matchBio} numberOfLines={1}>{other.bio || ''}</Text>
                <Text style={styles.matchCollege}>{other.college || ''}</Text>
              </View>
              <View style={styles.chatBadge}>
                <Text style={styles.chatBadgeText}>💬</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#FFF5F5' },
  header: { backgroundColor: '#FF6B6B', paddingTop: 48, paddingBottom: 20, paddingHorizontal: 24 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 14, color: '#ffe0e0', marginTop: 4 },
  list: { padding: 16 },
  matchCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 18, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 4,
  },
  avatar: { width: 64, height: 64, borderRadius: 32, marginRight: 14, borderWidth: 3, borderColor: '#FF6B6B' },
  avatarPlaceholder: { backgroundColor: '#FF6B6B', justifyContent: 'center', alignItems: 'center', borderWidth: 0 },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  matchInfo: { flex: 1 },
  matchName: { fontSize: 18, fontWeight: '700', color: '#333' },
  matchBio: { fontSize: 14, color: '#777', marginTop: 2 },
  matchCollege: { fontSize: 12, color: '#FF6B6B', marginTop: 3, fontWeight: '500' },
  chatBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF0F0', justifyContent: 'center', alignItems: 'center' },
  chatBadgeText: { fontSize: 20 },
});
