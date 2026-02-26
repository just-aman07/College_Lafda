import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text, ScrollView, Image, Modal } from 'react-native';
import api from '../api';

const TOPUP_PRESETS = [100, 200, 500, 1000, 2000, 5000];

export default function Profile() {
  const [profile, setProfile] = useState({});
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [balance, setBalance] = useState(0);
  const [showTopUp, setShowTopUp] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('');
  const [topUpLoading, setTopUpLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await api.get('/users/me');
      setProfile(res.data);
      setName(res.data.name || '');
      setBio(res.data.bio || '');
      setBalance(res.data.balance || 0);
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    await api.put('/users/me', { name, bio });
    alert('Profile updated!');
  };

  const handleTopUp = async () => {
    const amt = Number(topUpAmount);
    if (!amt || amt <= 0) { alert('Enter a valid amount'); return; }
    setTopUpLoading(true);
    try {
      const res = await api.post('/users/topup', { amount: amt });
      setBalance(res.data.balance);
      setTopUpAmount('');
      setShowTopUp(false);
      alert('Added Rs ' + amt + ' successfully!');
    } catch (err) {
      alert('Top-up failed');
    }
    setTopUpLoading(false);
  };

  const photoUrl = profile.photos && profile.photos.length > 0 ? profile.photos[0] : null;

  return (
    <View style={styles.bg}>
      {/* ── HEADER ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          {photoUrl ? (
            <Image source={{ uri: photoUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarText}>{(name || '?')[0].toUpperCase()}</Text>
            </View>
          )}
          <View style={styles.headerRight}>
            <Text style={styles.headerName} numberOfLines={1}>{name || 'Your Name'}</Text>
            <Text style={styles.headerEmail}>{profile.email || ''}</Text>
            <Text style={styles.headerCollege}>{profile.college || 'Chandigarh University'}</Text>
          </View>
        </View>
      </View>

      {/* ── WALLET CARD ── */}
      <View style={styles.walletCard}>
        <View style={styles.walletLeft}>
          <Text style={styles.walletLabel}>Account Balance</Text>
          <Text style={styles.walletAmount}>
            {'\u20B9'} {balance.toLocaleString('en-IN')}
          </Text>
        </View>
        <TouchableOpacity style={styles.topUpBtn} onPress={() => setShowTopUp(true)}>
          <Text style={styles.topUpBtnIcon}>+</Text>
          <Text style={styles.topUpBtnText}>Top Up</Text>
        </TouchableOpacity>
      </View>

      {/* ── FORM ── */}
      <ScrollView style={styles.form} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.sectionTitle}>Edit Profile</Text>

        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#aaa"
          value={name}
          onChangeText={setName}
        />
        <Text style={styles.label}>Bio</Text>
        <TextInput
          style={[styles.input, styles.bioInput]}
          placeholder="Tell people about yourself..."
          placeholderTextColor="#aaa"
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
        />
        <TouchableOpacity style={styles.btn} onPress={handleSave}>
          <Text style={styles.btnText}>Save Profile</Text>
        </TouchableOpacity>

        {/* ── ACCOUNT INFO ── */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Account Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{profile.email || '-'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>College</Text>
            <Text style={styles.infoValue}>{profile.college || '-'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Membership</Text>
            <Text style={[styles.infoValue, { color: profile.membershipActive ? '#22C55E' : '#EF4444' }]}>
              {profile.membershipActive ? 'Active' : 'Inactive'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>OTP Verified</Text>
            <Text style={[styles.infoValue, { color: profile.otpVerified ? '#22C55E' : '#EF4444' }]}>
              {profile.otpVerified ? 'Yes' : 'No'}
            </Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.infoLabel}>Balance</Text>
            <Text style={[styles.infoValue, { fontWeight: '800', color: '#FF6B6B' }]}>
              {'\u20B9'} {balance.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ── TOP-UP MODAL ── */}
      <Modal visible={showTopUp} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Top Up Account</Text>
            <Text style={styles.modalSub}>Current Balance: {'\u20B9'} {balance.toLocaleString('en-IN')}</Text>

            {/* Quick amounts */}
            <View style={styles.presetsRow}>
              {TOPUP_PRESETS.map(amt => (
                <TouchableOpacity
                  key={amt}
                  style={[styles.presetBtn, topUpAmount === String(amt) && styles.presetBtnActive]}
                  onPress={() => setTopUpAmount(String(amt))}
                >
                  <Text style={[styles.presetText, topUpAmount === String(amt) && styles.presetTextActive]}>
                    {'\u20B9'}{amt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.orText}>or enter custom amount</Text>

            <TextInput
              style={styles.modalInput}
              value={topUpAmount}
              onChangeText={setTopUpAmount}
              placeholder="Enter amount"
              placeholderTextColor="#ccc"
              keyboardType="numeric"
              maxLength={6}
            />

            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.modalCancelBtn} onPress={() => { setShowTopUp(false); setTopUpAmount(''); }}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalPayBtn, topUpLoading && { opacity: 0.6 }]}
                onPress={handleTopUp}
                disabled={topUpLoading}
              >
                <Text style={styles.modalPayText}>
                  {topUpLoading ? 'Processing...' : 'Add Money'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#FFF5F5' },

  /* Header */
  header: {
    backgroundColor: '#FF6B6B',
    paddingTop: 48,
    paddingBottom: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  avatarPlaceholder: {
    backgroundColor: '#E85555',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  avatarText: { fontSize: 34, fontWeight: 'bold', color: '#fff' },
  headerRight: { flex: 1, marginLeft: 16 },
  headerName: { fontSize: 22, fontWeight: '800', color: '#fff' },
  headerEmail: { fontSize: 14, color: '#FFD4D4', marginTop: 2 },
  headerCollege: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  /* Wallet Card */
  walletCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: -14,
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  walletLeft: { flex: 1 },
  walletLabel: { fontSize: 13, color: '#999', fontWeight: '600' },
  walletAmount: { fontSize: 28, fontWeight: '900', color: '#333', marginTop: 2 },
  topUpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
    shadowColor: '#FF6B6B',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  topUpBtnIcon: { fontSize: 20, color: '#fff', fontWeight: 'bold', marginRight: 4 },
  topUpBtnText: { fontSize: 15, fontWeight: '700', color: '#fff' },

  /* Form */
  form: { flex: 1, padding: 20, paddingTop: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#333', marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '600', color: '#888', marginBottom: 6, marginTop: 4 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  bioInput: { height: 90, textAlignVertical: 'top' },
  btn: {
    backgroundColor: '#FF6B6B',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#FF6B6B',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  btnText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },

  /* Account Info Card */
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  infoTitle: { fontSize: 16, fontWeight: '800', color: '#333', marginBottom: 12 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#FFF0F0',
  },
  infoLabel: { fontSize: 14, color: '#999', fontWeight: '500' },
  infoValue: { fontSize: 14, color: '#333', fontWeight: '600' },

  /* Top-up Modal */
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 36,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -8 },
    elevation: 10,
  },
  modalTitle: { fontSize: 22, fontWeight: '800', color: '#333', textAlign: 'center' },
  modalSub: { fontSize: 14, color: '#999', textAlign: 'center', marginTop: 4, marginBottom: 18 },
  presetsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 12 },
  presetBtn: {
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFD0D0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFF5F5',
  },
  presetBtnActive: { borderColor: '#FF6B6B', backgroundColor: '#FF6B6B' },
  presetText: { fontSize: 15, fontWeight: '700', color: '#FF6B6B' },
  presetTextActive: { color: '#fff' },
  orText: { textAlign: 'center', fontSize: 12, color: '#ccc', marginVertical: 8 },
  modalInput: {
    backgroundColor: '#FFF5F5',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#FFE0E0',
    marginBottom: 18,
  },
  modalBtns: { flexDirection: 'row', gap: 12 },
  modalCancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 16, backgroundColor: '#f5f5f5', alignItems: 'center' },
  modalCancelText: { fontSize: 16, fontWeight: '600', color: '#999' },
  modalPayBtn: { flex: 1, paddingVertical: 14, borderRadius: 16, backgroundColor: '#FF6B6B', alignItems: 'center' },
  modalPayText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
