import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Switch, StyleSheet } from 'react-native';
import api from '../api';

export default function Admin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    };
    fetchUsers();
  }, []);

  const toggleMembership = async (userId, current) => {
    await api.put(`/admin/membership/${userId}`, { active: !current });
    setUsers(users.map(u => u._id === userId ? { ...u, membershipActive: !current } : u));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>
      <FlatList
        data={users}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <View style={styles.userRow}>
            <Text>{item.email}</Text>
            <Switch
              value={item.membershipActive}
              onValueChange={() => toggleMembership(item._id, item.membershipActive)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 16 },
  userRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }
});
