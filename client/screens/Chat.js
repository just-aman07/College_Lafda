import React, { useState, useEffect, useRef } from 'react';
import {
  View, TextInput, TouchableOpacity, FlatList, Text, StyleSheet,
  KeyboardAvoidingView, Platform, Image, Modal, Animated,
} from 'react-native';
import api from '../api';

function formatTime(dateStr) {
  const d = new Date(dateStr);
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return h + ':' + m + ' ' + ampm;
}

function formatDateLabel(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now - d;
  if (diff < 86400000 && d.getDate() === now.getDate()) return 'Today';
  if (diff < 172800000) return 'Yesterday';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Chat({ route, navigation }) {
  const { matchId, otherName, otherPhoto, otherNickname: initialNickname, otherId } = route.params;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [nickname, setNickname] = useState(initialNickname || '');
  const [showNicknameModal, setShowNicknameModal] = useState(false);
  const [nicknameInput, setNicknameInput] = useState(nickname);
  const [currentUserId, setCurrentUserId] = useState(null);
  const flatListRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const displayName = nickname || otherName || 'Chat';

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [msgRes, matchRes] = await Promise.all([
          api.get('/matches/' + matchId + '/messages'),
          api.get('/matches'),
        ]);
        setMessages(msgRes.data);
        setCurrentUserId(matchRes.data.currentUserId);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [matchId]);

  const sendMessage = async () => {
    if (!text.trim()) return;
    try {
      const res = await api.post('/matches/' + matchId + '/message', { text });
      // Add your sent message immediately
      setMessages(prev => [...prev, res.data.sent]);
      setText('');
      setTimeout(() => {
        if (flatListRef.current) flatListRef.current.scrollToEnd({ animated: true });
      }, 100);
      // Show auto-reply after a 1.5s delay
      setTimeout(() => {
        setMessages(prev => [...prev, res.data.reply]);
        setTimeout(() => {
          if (flatListRef.current) flatListRef.current.scrollToEnd({ animated: true });
        }, 100);
      }, 1500);
    } catch (err) {
      console.error(err);
      alert('Cannot send message');
    }
  };

  const saveNickname = async () => {
    try {
      await api.put('/matches/' + matchId + '/nickname', { nickname: nicknameInput.trim() });
      setNickname(nicknameInput.trim());
      setShowNicknameModal(false);
    } catch (err) {
      console.error(err);
      alert('Failed to save nickname');
    }
  };

  // Group messages by date
  const renderMessages = () => {
    if (!messages.length) return [];
    const items = [];
    let lastDate = '';
    for (const msg of messages) {
      const dateLabel = formatDateLabel(msg.createdAt);
      if (dateLabel !== lastDate) {
        items.push({ type: 'date', label: dateLabel, _id: 'date-' + msg._id });
        lastDate = dateLabel;
      }
      items.push({ type: 'msg', ...msg });
    }
    return items;
  };

  const isMe = (senderId) => currentUserId && senderId === currentUserId;

  return (
    <Animated.View style={[styles.bg, { opacity: fadeAnim }]}>  
      {/* ── HEADER with larger photo on the right ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>{'\u2190'}</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <TouchableOpacity onPress={() => { setNicknameInput(nickname); setShowNicknameModal(true); }}>
            <Text style={styles.headerName} numberOfLines={1}>{displayName}</Text>
            {nickname ? (
              <Text style={styles.headerRealName}>{otherName}</Text>
            ) : null}
            <Text style={styles.headerHint}>tap to set nickname</Text>
          </TouchableOpacity>
        </View>
        {otherPhoto ? (
          <Image source={{ uri: otherPhoto }} style={styles.headerAvatar} />
        ) : (
          <View style={[styles.headerAvatar, styles.headerAvatarPlaceholder]}>
            <Text style={styles.headerAvatarText}>{(otherName || '?')[0].toUpperCase()}</Text>
          </View>
        )}
      </View>

      {/* ── CHAT AREA ── */}
      <KeyboardAvoidingView
        style={styles.chatArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={renderMessages()}
          keyExtractor={item => item._id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => {
            if (flatListRef.current) flatListRef.current.scrollToEnd({ animated: false });
          }}
          renderItem={({ item }) => {
            if (item.type === 'date') {
              return (
                <View style={styles.dateLabelWrap}>
                  <View style={styles.dateLine} />
                  <Text style={styles.dateLabel}>{item.label}</Text>
                  <View style={styles.dateLine} />
                </View>
              );
            }
            const mine = isMe(item.sender);
            return (
              <View style={[styles.bubbleRow, mine ? styles.bubbleRowRight : styles.bubbleRowLeft]}>
                {!mine && otherPhoto ? (
                  <Image source={{ uri: otherPhoto }} style={styles.bubbleAvatar} />
                ) : !mine ? (
                  <View style={[styles.bubbleAvatar, styles.bubbleAvatarPlaceholder]}>
                    <Text style={styles.bubbleAvatarText}>{(otherName || '?')[0].toUpperCase()}</Text>
                  </View>
                ) : null}
                <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleTheirs]}>
                  <Text style={[styles.bubbleText, mine ? styles.bubbleTextMine : styles.bubbleTextTheirs]}>
                    {item.text}
                  </Text>
                  <Text style={[styles.timeText, mine ? styles.timeTextMine : styles.timeTextTheirs]}>
                    {formatTime(item.createdAt)}
                    {mine ? ' \u2713\u2713' : ''}
                  </Text>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyChat}>
              {otherPhoto ? (
                <Image source={{ uri: otherPhoto }} style={styles.emptyAvatar} />
              ) : null}
              <Text style={styles.emptyChatIcon}>{'\uD83D\uDC8C'}</Text>
              <Text style={styles.emptyChatText}>Start a conversation</Text>
              <Text style={styles.emptyChatHint}>Say hi to {displayName}!</Text>
            </View>
          }
        />

        {/* ── INPUT BAR ── */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder={'Message ' + displayName + '...'}
            placeholderTextColor="#bbb"
            multiline
            maxLength={1000}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]}
            onPress={sendMessage}
            disabled={!text.trim()}
          >
            <Text style={styles.sendBtnText}>{'\u27A4'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* ── NICKNAME MODAL ── */}
      <Modal visible={showNicknameModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {otherPhoto ? (
              <Image source={{ uri: otherPhoto }} style={styles.modalAvatar} />
            ) : null}
            <Text style={styles.modalTitle}>Set Nickname</Text>
            <Text style={styles.modalSub}>Give {otherName} a special name</Text>
            <TextInput
              style={styles.modalInput}
              value={nicknameInput}
              onChangeText={setNicknameInput}
              placeholder="e.g. Cutie, Bestie, Babe..."
              placeholderTextColor="#ccc"
              maxLength={30}
              autoFocus
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setShowNicknameModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSaveBtn} onPress={saveNickname}>
                <Text style={styles.modalSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
            {nickname ? (
              <TouchableOpacity onPress={() => { setNicknameInput(''); }} style={styles.modalClearBtn}>
                <Text style={styles.modalClearText}>Clear nickname</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#FFF5F5' },

  /* ── Header ── */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingTop: 48,
    paddingBottom: 14,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  backText: { fontSize: 22, color: '#fff', marginTop: -2 },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 20, fontWeight: '800', color: '#fff' },
  headerRealName: { fontSize: 12, color: '#FFD4D4', marginTop: 1 },
  headerHint: { fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  headerAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    borderColor: '#fff',
    marginLeft: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  headerAvatarPlaceholder: { backgroundColor: '#E85555', justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#fff' },
  headerAvatarText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },

  /* ── Chat Area ── */
  chatArea: { flex: 1 },
  messageList: { padding: 12, paddingBottom: 8, flexGrow: 1 },

  /* ── Date Labels ── */
  dateLabelWrap: { flexDirection: 'row', alignItems: 'center', marginVertical: 16, paddingHorizontal: 8 },
  dateLine: { flex: 1, height: 1, backgroundColor: '#F0D0D0' },
  dateLabel: { marginHorizontal: 12, fontSize: 12, color: '#CC8888', fontWeight: '600' },

  /* ── Bubbles ── */
  bubbleRow: { flexDirection: 'row', marginBottom: 6, alignItems: 'flex-end' },
  bubbleRowLeft: { justifyContent: 'flex-start', paddingRight: 48 },
  bubbleRowRight: { justifyContent: 'flex-end', paddingLeft: 48 },
  bubbleAvatar: { width: 28, height: 28, borderRadius: 14, marginRight: 6, marginBottom: 2 },
  bubbleAvatarPlaceholder: { backgroundColor: '#FF6B6B', justifyContent: 'center', alignItems: 'center' },
  bubbleAvatarText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  bubble: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  bubbleMine: {
    backgroundColor: '#FF6B6B',
    borderBottomRightRadius: 6,
  },
  bubbleTheirs: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  bubbleText: { fontSize: 15, lineHeight: 21 },
  bubbleTextMine: { color: '#fff' },
  bubbleTextTheirs: { color: '#333' },
  timeText: { fontSize: 10, marginTop: 4 },
  timeTextMine: { color: 'rgba(255,255,255,0.7)', textAlign: 'right' },
  timeTextTheirs: { color: '#ccc', textAlign: 'right' },

  /* ── Empty state ── */
  emptyChat: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 80 },
  emptyAvatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 16, borderWidth: 3, borderColor: '#FF6B6B' },
  emptyChatIcon: { fontSize: 48, marginBottom: 12 },
  emptyChatText: { fontSize: 20, fontWeight: '700', color: '#999' },
  emptyChatHint: { fontSize: 14, color: '#bbb', marginTop: 6 },

  /* ── Input Bar ── */
  inputBar: {
    flexDirection: 'row',
    padding: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#FFE8E8',
    alignItems: 'flex-end',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
    elevation: 3,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFF5F5',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
    marginRight: 10,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: '#FFE0E0',
  },
  sendBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B6B',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  sendBtnDisabled: { backgroundColor: '#FFAAAA', shadowOpacity: 0 },
  sendBtnText: { fontSize: 20, color: '#fff' },

  /* ── Nickname Modal ── */
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalCard: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  modalAvatar: { width: 72, height: 72, borderRadius: 36, marginBottom: 16, borderWidth: 3, borderColor: '#FF6B6B' },
  modalTitle: { fontSize: 22, fontWeight: '800', color: '#333', marginBottom: 4 },
  modalSub: { fontSize: 14, color: '#999', marginBottom: 20 },
  modalInput: {
    width: '100%',
    backgroundColor: '#FFF5F5',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#FFE0E0',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalBtns: { flexDirection: 'row', gap: 12 },
  modalCancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 16, backgroundColor: '#f5f5f5', alignItems: 'center' },
  modalCancelText: { fontSize: 16, fontWeight: '600', color: '#999' },
  modalSaveBtn: { flex: 1, paddingVertical: 14, borderRadius: 16, backgroundColor: '#FF6B6B', alignItems: 'center' },
  modalSaveText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  modalClearBtn: { marginTop: 14 },
  modalClearText: { fontSize: 13, color: '#FF6B6B', textDecorationLine: 'underline' },
});
