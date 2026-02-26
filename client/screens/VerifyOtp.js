import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import api from '../api';

export default function VerifyOtp({ route, navigation }) {
  const { email } = route.params;
  const [code, setCode] = useState('');

  const handleVerify = async () => {
    try {
      await api.post('/auth/verify', { email, code });
      alert('Verified! Please log in');
      navigation.replace('Login');
    } catch (err) {
      console.error(err);
      alert('Verification failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>
      <TextInput
        style={styles.input}
        placeholder="OTP Code"
        value={code}
        onChangeText={setCode}
        keyboardType="numeric"
      />
      <Button title="Verify" onPress={handleVerify} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  title: { fontSize: 24, marginBottom: 24, textAlign: 'center' },
  input: { borderWidth: 1, padding: 8, marginBottom: 12 }
});
