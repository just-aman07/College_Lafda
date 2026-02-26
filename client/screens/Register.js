import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text, KeyboardAvoidingView, Platform } from 'react-native';
import api from '../api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Register({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('');

  const handleRegister = async () => {
    try {
      setMessage('');
      await api.post('/auth/register', { email, password });
      setMessage('OTP sent! Enter code below.');
      setStep(2);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleVerifyAndLogin = async () => {
    try {
      setMessage('');
      await api.post('/auth/verify', { email, code: otp });
      const res = await api.post('/auth/login', { email, password });
      await AsyncStorage.setItem('token', res.data.token);
      navigation.replace('Home');
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || 'Verification failed');
    }
  };

  return (
    <View style={styles.bg}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <Text style={styles.logo}>✨</Text>
        <Text style={styles.title}>Join the Club</Text>
        <Text style={styles.subtitle}>{step === 1 ? 'Create your account' : 'Verify your email'}</Text>

        <View style={styles.card}>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <TextInput
            style={[styles.input, step === 2 && styles.inputDisabled]}
            placeholder="College Email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={step === 1}
          />
          <TextInput
            style={[styles.input, step === 2 && styles.inputDisabled]}
            placeholder="Password"
            placeholderTextColor="#aaa"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={step === 1}
          />
          {step === 2 && (
            <TextInput
              style={styles.input}
              placeholder="Enter OTP (hint: 2000)"
              placeholderTextColor="#aaa"
              value={otp}
              onChangeText={setOtp}
              keyboardType="numeric"
            />
          )}
          <TouchableOpacity style={styles.btn} onPress={step === 1 ? handleRegister : handleVerifyAndLogin}>
            <Text style={styles.btnText}>{step === 1 ? 'Send OTP' : 'Verify & Login'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOutline} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.btnOutlineText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#FF6B6B' },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: { fontSize: 56, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#ffe0e0', textAlign: 'center', marginBottom: 28 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 24, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  input: { backgroundColor: '#f5f5f5', borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 14, color: '#333' },
  inputDisabled: { backgroundColor: '#eee', color: '#999' },
  message: { textAlign: 'center', marginBottom: 12, color: '#FF6B6B', fontSize: 14, fontWeight: '500' },
  btn: { backgroundColor: '#FF6B6B', borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 12, marginTop: 4 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  btnOutline: { borderWidth: 2, borderColor: '#FF6B6B', borderRadius: 12, padding: 14, alignItems: 'center' },
  btnOutlineText: { color: '#FF6B6B', fontSize: 16, fontWeight: '600' },
});
