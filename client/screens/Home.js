import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home({ navigation }) {
  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    navigation.replace('Login');
  };

  return (
    <View style={styles.bg}>
      <View style={styles.header}>
        <Text style={styles.logo}>💕</Text>
        <Text style={styles.title}>College Crush</Text>
        <Text style={styles.subtitle}>Swipe. Match. Connect.</Text>
      </View>

      <View style={styles.cardArea}>
        <View style={styles.swipePlaceholder}>
          <Text style={styles.swipeIcon}>💘</Text>
          <Text style={styles.swipeText}>Swipe Cards Coming Soon</Text>
          <Text style={styles.swipeHint}>Check your matches in the meantime!</Text>
        </View>
      </View>

      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navBtn} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, styles.navBtnMain]} onPress={() => navigation.navigate('Matches')}>
          <Text style={styles.navIconMain}>❤️</Text>
          <Text style={styles.navLabelMain}>Matches</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => navigation.navigate('Payment')}>
          <Text style={styles.navIcon}>⭐</Text>
          <Text style={styles.navLabel}>Premium</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={handleLogout}>
          <Text style={styles.navIcon}>🚪</Text>
          <Text style={styles.navLabel}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#FFF5F5' },
  header: { paddingTop: 50, paddingBottom: 16, alignItems: 'center', backgroundColor: '#FF6B6B' },
  logo: { fontSize: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#ffe0e0', marginTop: 4 },
  cardArea: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  swipePlaceholder: { backgroundColor: '#fff', borderRadius: 24, padding: 48, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 6, width: '100%', maxWidth: 360 },
  swipeIcon: { fontSize: 64, marginBottom: 16 },
  swipeText: { fontSize: 20, fontWeight: '600', color: '#333', marginBottom: 8 },
  swipeHint: { fontSize: 14, color: '#999', textAlign: 'center' },
  navBar: { flexDirection: 'row', backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 8, borderTopWidth: 1, borderTopColor: '#f0f0f0', justifyContent: 'space-around' },
  navBtn: { alignItems: 'center', paddingHorizontal: 12 },
  navBtnMain: { backgroundColor: '#FF6B6B', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 8, marginTop: -24, shadowColor: '#FF6B6B', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  navIcon: { fontSize: 22 },
  navIconMain: { fontSize: 26 },
  navLabel: { fontSize: 11, color: '#888', marginTop: 2 },
  navLabelMain: { fontSize: 11, color: '#fff', fontWeight: 'bold', marginTop: 2 },
});
