import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';

const PLANS = [
  { amount: 50, label: '₹50', speed: 'Standard', desc: 'Replies within 24 hrs', icon: '⏳', color: '#FF9800' },
  { amount: 100, label: '₹100', speed: 'Fast', desc: 'Replies within 6 hrs', icon: '⚡', color: '#4CAF50' },
  { amount: 200, label: '₹200', speed: 'Priority', desc: 'Replies within 1 hr', icon: '🚀', color: '#2196F3' },
  { amount: 500, label: '₹500', speed: 'VIP', desc: 'Instant replies + Extra perks', icon: '👑', color: '#FF6B6B' },
];

export default function Payment({ navigation }) {
  const [selected, setSelected] = useState(0);

  return (
    <View style={styles.bg}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.headerIcon}>⭐</Text>
          <Text style={styles.headerTitle}>Go Premium</Text>
          <Text style={styles.headerSub}>Unlock faster replies & premium features</Text>
        </View>

        <Text style={styles.sectionTitle}>Choose a Plan</Text>
        <View style={styles.plans}>
          {PLANS.map((plan, i) => (
            <TouchableOpacity
              key={plan.amount}
              style={[styles.planCard, selected === i && { borderColor: plan.color, borderWidth: 2.5 }]}
              activeOpacity={0.85}
              onPress={() => setSelected(i)}
            >
              <Text style={styles.planIcon}>{plan.icon}</Text>
              <Text style={[styles.planAmount, { color: plan.color }]}>{plan.label}</Text>
              <Text style={styles.planSpeed}>{plan.speed}</Text>
              <Text style={styles.planDesc}>{plan.desc}</Text>
              {selected === i && <View style={[styles.selectedBadge, { backgroundColor: plan.color }]}><Text style={styles.selectedText}>✓</Text></View>}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.qrSection}>
          <Text style={styles.qrTitle}>Scan & Pay {PLANS[selected].label}</Text>
          <Text style={styles.qrHint}>Pay using any UPI app</Text>
          <View style={styles.qrCard}>
            <Image
              source={{ uri: 'http://localhost:3101/photos/QR.jpeg' }}
              style={styles.qrImage}
              resizeMode="contain"
            />
            <Text style={styles.upiId}>UPI ID: 20006amangupta@okicici</Text>
          </View>
          <Text style={styles.qrNote}>After payment, send screenshot to verify</Text>
        </View>

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>Premium Benefits</Text>
          <View style={styles.featureRow}><Text style={styles.featureIcon}>💬</Text><Text style={styles.featureText}>Unlimited messaging</Text></View>
          <View style={styles.featureRow}><Text style={styles.featureIcon}>⚡</Text><Text style={styles.featureText}>Faster replies based on plan</Text></View>
          <View style={styles.featureRow}><Text style={styles.featureIcon}>👀</Text><Text style={styles.featureText}>See who liked you</Text></View>
          <View style={styles.featureRow}><Text style={styles.featureIcon}>🔝</Text><Text style={styles.featureText}>Profile boost</Text></View>
          <View style={styles.featureRow}><Text style={styles.featureIcon}>💎</Text><Text style={styles.featureText}>Priority in match queue</Text></View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#FFF5F5' },
  scroll: { paddingBottom: 40 },
  header: { backgroundColor: '#FF6B6B', paddingTop: 48, paddingBottom: 28, alignItems: 'center' },
  headerIcon: { fontSize: 48, marginBottom: 8 },
  headerTitle: { fontSize: 30, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 14, color: '#ffe0e0', marginTop: 4 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#333', marginTop: 24, marginBottom: 12, paddingHorizontal: 20 },
  plans: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 12, gap: 12 },
  planCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16, width: '44%', alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4,
    borderWidth: 1.5, borderColor: '#eee', position: 'relative',
  },
  planIcon: { fontSize: 28, marginBottom: 6 },
  planAmount: { fontSize: 24, fontWeight: 'bold' },
  planSpeed: { fontSize: 14, fontWeight: '600', color: '#555', marginTop: 2 },
  planDesc: { fontSize: 11, color: '#999', marginTop: 4, textAlign: 'center' },
  selectedBadge: { position: 'absolute', top: -8, right: -8, width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
  selectedText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  qrSection: { alignItems: 'center', marginTop: 28, paddingHorizontal: 20 },
  qrTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  qrHint: { fontSize: 14, color: '#888', marginTop: 4, marginBottom: 16 },
  qrCard: {
    backgroundColor: '#fff', borderRadius: 20, padding: 20, alignItems: 'center', width: '100%', maxWidth: 320,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 6,
  },
  qrImage: { width: 260, height: 260, borderRadius: 12 },
  upiId: { fontSize: 14, color: '#666', marginTop: 12, fontWeight: '500' },
  qrNote: { fontSize: 12, color: '#aaa', marginTop: 12, fontStyle: 'italic' },
  features: { marginTop: 32, paddingHorizontal: 24 },
  featuresTitle: { fontSize: 20, fontWeight: '700', color: '#333', marginBottom: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  featureIcon: { fontSize: 20, marginRight: 12 },
  featureText: { fontSize: 16, color: '#555' },
});
