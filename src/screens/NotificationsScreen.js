

// import React, { useEffect, useState, useCallback, useRef } from 'react';
// import {
//   SafeAreaView, StatusBar, StyleSheet, Text, View,
//   FlatList, Pressable, RefreshControl, Animated,
// } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import {
//   fetchUserNotificationsApi,
//   markUserNotificationsReadApi,
// } from '../utils/apiService';

// function UserNotifCard({ item, index }) {
//   const slideAnim = useRef(new Animated.Value(28)).current;
//   const opAnim    = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.sequence([
//       Animated.delay(index * 65),
//       Animated.parallel([
//         Animated.timing(slideAnim, { toValue: 0, duration: 360, useNativeDriver: true }),
//         Animated.timing(opAnim,   { toValue: 1, duration: 360, useNativeDriver: true }),
//       ]),
//     ]).start();
//   }, []);

//   const isApproved = item.type === 'APPROVED';
//   const isRejected = item.type === 'REJECTED';

//   const accentColor = isApproved ? '#67E6E8' : isRejected ? '#FF4D6A' : '#FFB84D';
//   const bgColor     = isApproved
//     ? 'rgba(103,230,232,0.08)' : isRejected
//     ? 'rgba(255,77,106,0.08)'  : 'rgba(255,184,77,0.08)';
//   const borderColor = isApproved
//     ? 'rgba(103,230,232,0.22)' : isRejected
//     ? 'rgba(255,77,106,0.22)'  : 'rgba(255,184,77,0.22)';
//   const icon = isApproved ? '✓' : isRejected ? '✕' : '•';

//   const dateStr = item.createdAt
//     ? new Date(item.createdAt).toLocaleString('en-IN', {
//         day: 'numeric', month: 'short',
//         hour: '2-digit', minute: '2-digit',
//       })
//     : '';

//   return (
//     <Animated.View style={{ opacity: opAnim, transform: [{ translateY: slideAnim }] }}>
//       <View style={[styles.card, { backgroundColor: bgColor, borderColor }]}>
//         <View style={styles.cardLeft}>
//           <View style={[styles.iconCircle, {
//             backgroundColor: accentColor + '22',
//             borderColor: accentColor + '55',
//           }]}>
//             <Text style={[styles.iconText, { color: accentColor }]}>{icon}</Text>
//           </View>
//         </View>
//         <View style={styles.cardBody}>
//           <View style={styles.cardTopRow}>
//             <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
//             {!item.isRead && <View style={[styles.unreadDot, { backgroundColor: accentColor }]} />}
//           </View>
//           <Text style={styles.cardMsg} numberOfLines={3}>{item.message}</Text>
//           {!!dateStr && <Text style={styles.cardDate}>{dateStr}</Text>}
//         </View>
//       </View>
//     </Animated.View>
//   );
// }

// export default function NotificationsScreen({ navigation, route }) {
//   // ✅ Get user email from route params to filter their notifications
//   const userEmail = route?.params?.user?.email || null;

//   const [notifications, setNotifications] = useState([]);
//   const [loading,       setLoading]       = useState(true);
//   const [refreshing,    setRefreshing]    = useState(false);

//   const loadNotifications = async () => {
//     try {
//       setLoading(true);
//       // ✅ Pass email — backend returns only THIS user's notifications
//       const data = await fetchUserNotificationsApi(userEmail);
//       setNotifications(Array.isArray(data) ? data : []);
//       // Mark as read
//       await markUserNotificationsReadApi(userEmail);
//     } catch (e) {
//       console.log('loadNotifications error', e);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { loadNotifications(); }, []);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await loadNotifications();
//     setRefreshing(false);
//   }, []);

//   const approvedCount = notifications.filter(n => n.type === 'APPROVED').length;
//   const rejectedCount = notifications.filter(n => n.type === 'REJECTED').length;

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="light-content" backgroundColor="#0D1117" />

//       {/* Header */}
//       <LinearGradient
//         colors={['rgba(255,255,255,0.06)', 'rgba(255,255,255,0.01)']}
//         style={styles.header}
//       >
//         <View style={styles.headerShine} />
//         <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
//           <Text style={styles.backText}>←</Text>
//         </Pressable>
//         <View>
//           <Text style={styles.headerTitle}>Notifications</Text>
//           <Text style={styles.headerSub}>{notifications.length} alerts</Text>
//         </View>
//       </LinearGradient>

//       {loading ? (
//         <View style={styles.center}>
//           <Text style={styles.loadingText}>Loading...</Text>
//         </View>
//       ) : (
//         <FlatList
//           data={notifications}
//           keyExtractor={item => String(item.id)}
//           contentContainerStyle={styles.list}
//           showsVerticalScrollIndicator={false}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={onRefresh}
//               tintColor="#67E6E8"
//             />
//           }
//           ListHeaderComponent={
//             notifications.length > 0 ? (
//               <View>
//                 <View style={styles.summaryRow}>
//                   {approvedCount > 0 && (
//                     <View style={[styles.summaryChip, { backgroundColor: 'rgba(103,230,232,0.10)', borderColor: 'rgba(103,230,232,0.28)' }]}>
//                       <Text style={[styles.summaryText, { color: '#67E6E8' }]}>✓ {approvedCount} Approved</Text>
//                     </View>
//                   )}
//                   {rejectedCount > 0 && (
//                     <View style={[styles.summaryChip, { backgroundColor: 'rgba(255,77,106,0.10)', borderColor: 'rgba(255,77,106,0.28)' }]}>
//                       <Text style={[styles.summaryText, { color: '#FF4D6A' }]}>✕ {rejectedCount} Rejected</Text>
//                     </View>
//                   )}
//                 </View>
//                 <View style={styles.infoBox}>
//                   <Text style={styles.infoText}>
//                     You'll be notified here when admin approves or rejects your submitted apps.
//                   </Text>
//                 </View>
//               </View>
//             ) : null
//           }
//           ListEmptyComponent={
//             <View style={styles.emptyWrap}>
//               <View style={styles.emptyIconWrap}>
//                 <Text style={styles.emptyIcon}>🔔</Text>
//               </View>
//               <Text style={styles.emptyTitle}>No notifications yet</Text>
//               <Text style={styles.emptySub}>
//                 Upload an app and you'll be notified here when admin reviews it.
//               </Text>
//               <Pressable
//                 onPress={() => navigation.navigate('UploadApp')}
//                 style={({ pressed }) => [styles.uploadBtn, pressed && { opacity: 0.8 }]}
//               >
//                 <LinearGradient
//                   colors={['#67E6E8', '#42DDE2', '#1FCFD6']}
//                   style={styles.uploadBtnGrad}
//                 >
//                   <Text style={styles.uploadBtnText}>+ Upload App</Text>
//                 </LinearGradient>
//               </Pressable>
//             </View>
//           }
//           renderItem={({ item, index }) => <UserNotifCard item={item} index={index} />}
//           ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
//         />
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: { flex: 1, backgroundColor: '#0D1117' },

//   header:      { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)', overflow: 'hidden' },
//   headerShine: { position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, backgroundColor: 'rgba(255,255,255,0.10)' },
//   backBtn:     { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.09)' },
//   backText:    { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
//   headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
//   headerSub:   { color: 'rgba(255,255,255,0.42)', fontSize: 12 },

//   list: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 44 },

//   summaryRow:  { flexDirection: 'row', gap: 8, marginBottom: 12, flexWrap: 'wrap' },
//   summaryChip: { borderRadius: 999, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 7 },
//   summaryText: { fontSize: 13, fontWeight: '800' },

//   infoBox:  { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: 14, padding: 12, marginBottom: 16 },
//   infoText: { color: 'rgba(255,255,255,0.45)', fontSize: 12, lineHeight: 18 },

//   card:       { flexDirection: 'row', gap: 12, borderRadius: 18, borderWidth: 1, padding: 14 },
//   cardLeft:   { paddingTop: 2 },
//   iconCircle: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
//   iconText:   { fontSize: 15, fontWeight: '800' },
//   cardBody:   { flex: 1 },
//   cardTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 },
//   cardTitle:  { color: '#FFFFFF', fontSize: 14, fontWeight: '800', flex: 1, marginRight: 8 },
//   unreadDot:  { width: 8, height: 8, borderRadius: 4 },
//   cardMsg:    { color: 'rgba(255,255,255,0.62)', fontSize: 12, lineHeight: 18, marginBottom: 5 },
//   cardDate:   { color: 'rgba(255,255,255,0.28)', fontSize: 10 },

//   center:      { flex: 1, alignItems: 'center', justifyContent: 'center' },
//   loadingText: { color: '#67E6E8', fontSize: 14 },

//   emptyWrap:    { paddingTop: 70, alignItems: 'center', paddingHorizontal: 32 },
//   emptyIconWrap:{ width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(103,230,232,0.10)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.22)', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
//   emptyIcon:    { fontSize: 32 },
//   emptyTitle:   { color: '#FFFFFF', fontSize: 18, fontWeight: '800', marginBottom: 8 },
//   emptySub:     { color: 'rgba(255,255,255,0.45)', fontSize: 13, textAlign: 'center', lineHeight: 19, marginBottom: 24 },
//   uploadBtn:    { borderRadius: 14, overflow: 'hidden' },
//   uploadBtnGrad:{ paddingHorizontal: 24, paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
//   uploadBtnText:{ color: '#0A2A2B', fontSize: 14, fontWeight: '800' },
// });


import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  SafeAreaView, StatusBar, StyleSheet, Text, View,
  FlatList, Pressable, RefreshControl, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useNotifications } from '../context/NotificationContext';
import {
  fetchUserNotificationsApi,
} from '../utils/apiService';

function UserNotifCard({ item, index }) {
  const slideAnim = useRef(new Animated.Value(28)).current;
  const opAnim    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 65),
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 360, useNativeDriver: true }),
        Animated.timing(opAnim,   { toValue: 1, duration: 360, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const isApproved = item.type === 'APPROVED';
  const isRejected = item.type === 'REJECTED';

  const accentColor = isApproved ? '#67E6E8' : isRejected ? '#FF4D6A' : '#FFB84D';
  const bgColor     = isApproved
    ? 'rgba(103,230,232,0.08)' : isRejected
    ? 'rgba(255,77,106,0.08)'  : 'rgba(255,184,77,0.08)';
  const borderColor = isApproved
    ? 'rgba(103,230,232,0.22)' : isRejected
    ? 'rgba(255,77,106,0.22)'  : 'rgba(255,184,77,0.22)';
  const icon = isApproved ? '✓' : isRejected ? '✕' : '•';

  const dateStr = item.createdAt
    ? new Date(item.createdAt).toLocaleString('en-IN', {
        day: 'numeric', month: 'short',
        hour: '2-digit', minute: '2-digit',
      })
    : '';

  // ✅ isRead (backend) లేదా read (local) — రెండూ support
  const isRead = item.isRead || item.read;

  return (
    <Animated.View style={{ opacity: opAnim, transform: [{ translateY: slideAnim }] }}>
      <View style={[styles.card, { backgroundColor: bgColor, borderColor }]}>
        <View style={styles.cardLeft}>
          <View style={[styles.iconCircle, {
            backgroundColor: accentColor + '22',
            borderColor: accentColor + '55',
          }]}>
            <Text style={[styles.iconText, { color: accentColor }]}>{icon}</Text>
          </View>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
            {/* ✅ read అయినప్పుడు dot చూపించకు */}
            {!isRead && <View style={[styles.unreadDot, { backgroundColor: accentColor }]} />}
          </View>
          <Text style={styles.cardMsg} numberOfLines={3}>{item.message}</Text>
          {!!dateStr && <Text style={styles.cardDate}>{dateStr}</Text>}
        </View>
      </View>
    </Animated.View>
  );
}

export default function NotificationsScreen({ navigation, route }) {
  // ✅ User email route params నుండి తీసుకో
  const userEmail = route?.params?.user?.email || null;

  // ✅ Context నుండి markAllAsRead తీసుకో
  const { markAllAsRead } = useNotifications();

  const [notifications, setNotifications] = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [refreshing,    setRefreshing]    = useState(false);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      // ✅ Email pass చేయి — backend ఆ user notifications మాత్రమే return చేస్తుంది
      const data = await fetchUserNotificationsApi(userEmail);
      setNotifications(Array.isArray(data) ? data : []);
    } catch (e) {
      console.log('loadNotifications error', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadNotifications(); }, []);

  // ✅ KEY FIX — screen focus అయిన వెంటనే badge clear అవుతుంది
  // Home screen కి back వెళ్ళినప్పుడు red number badge disappear అవుతుంది
  useFocusEffect(
    useCallback(() => {
      markAllAsRead(userEmail);
    }, [userEmail])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadNotifications();
    setRefreshing(false);
  }, []);

  const approvedCount = notifications.filter(n => n.type === 'APPROVED').length;
  const rejectedCount = notifications.filter(n => n.type === 'REJECTED').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />

      {/* Header */}
      <LinearGradient
        colors={['rgba(255,255,255,0.06)', 'rgba(255,255,255,0.01)']}
        style={styles.header}
      >
        <View style={styles.headerShine} />
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <View>
          <Text style={styles.headerTitle}>Notifications</Text>
          <Text style={styles.headerSub}>{notifications.length} alerts</Text>
        </View>
      </LinearGradient>

      {loading ? (
        <View style={styles.center}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#67E6E8"
            />
          }
          ListHeaderComponent={
            notifications.length > 0 ? (
              <View>
                <View style={styles.summaryRow}>
                  {approvedCount > 0 && (
                    <View style={[styles.summaryChip, { backgroundColor: 'rgba(103,230,232,0.10)', borderColor: 'rgba(103,230,232,0.28)' }]}>
                      <Text style={[styles.summaryText, { color: '#67E6E8' }]}>✓ {approvedCount} Approved</Text>
                    </View>
                  )}
                  {rejectedCount > 0 && (
                    <View style={[styles.summaryChip, { backgroundColor: 'rgba(255,77,106,0.10)', borderColor: 'rgba(255,77,106,0.28)' }]}>
                      <Text style={[styles.summaryText, { color: '#FF4D6A' }]}>✕ {rejectedCount} Rejected</Text>
                    </View>
                  )}
                </View>
                <View style={styles.infoBox}>
                  <Text style={styles.infoText}>
                    You'll be notified here when admin approves or rejects your submitted apps.
                  </Text>
                </View>
              </View>
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <View style={styles.emptyIconWrap}>
                <Text style={styles.emptyIcon}>🔔</Text>
              </View>
              <Text style={styles.emptyTitle}>No notifications yet</Text>
              <Text style={styles.emptySub}>
                Upload an app and you'll be notified here when admin reviews it.
              </Text>
              <Pressable
                onPress={() => navigation.navigate('UploadApp')}
                style={({ pressed }) => [styles.uploadBtn, pressed && { opacity: 0.8 }]}
              >
                <LinearGradient
                  colors={['#67E6E8', '#42DDE2', '#1FCFD6']}
                  style={styles.uploadBtnGrad}
                >
                  <Text style={styles.uploadBtnText}>+ Upload App</Text>
                </LinearGradient>
              </Pressable>
            </View>
          }
          renderItem={({ item, index }) => <UserNotifCard item={item} index={index} />}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0D1117' },

  header:      { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)', overflow: 'hidden' },
  headerShine: { position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, backgroundColor: 'rgba(255,255,255,0.10)' },
  backBtn:     { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.09)' },
  backText:    { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  headerSub:   { color: 'rgba(255,255,255,0.42)', fontSize: 12 },

  list: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 44 },

  summaryRow:  { flexDirection: 'row', gap: 8, marginBottom: 12, flexWrap: 'wrap' },
  summaryChip: { borderRadius: 999, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 7 },
  summaryText: { fontSize: 13, fontWeight: '800' },

  infoBox:  { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: 14, padding: 12, marginBottom: 16 },
  infoText: { color: 'rgba(255,255,255,0.45)', fontSize: 12, lineHeight: 18 },

  card:       { flexDirection: 'row', gap: 12, borderRadius: 18, borderWidth: 1, padding: 14 },
  cardLeft:   { paddingTop: 2 },
  iconCircle: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  iconText:   { fontSize: 15, fontWeight: '800' },
  cardBody:   { flex: 1 },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 },
  cardTitle:  { color: '#FFFFFF', fontSize: 14, fontWeight: '800', flex: 1, marginRight: 8 },
  unreadDot:  { width: 8, height: 8, borderRadius: 4 },
  cardMsg:    { color: 'rgba(255,255,255,0.62)', fontSize: 12, lineHeight: 18, marginBottom: 5 },
  cardDate:   { color: 'rgba(255,255,255,0.28)', fontSize: 10 },

  center:      { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#67E6E8', fontSize: 14 },

  emptyWrap:    { paddingTop: 70, alignItems: 'center', paddingHorizontal: 32 },
  emptyIconWrap:{ width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(103,230,232,0.10)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.22)', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  emptyIcon:    { fontSize: 32 },
  emptyTitle:   { color: '#FFFFFF', fontSize: 18, fontWeight: '800', marginBottom: 8 },
  emptySub:     { color: 'rgba(255,255,255,0.45)', fontSize: 13, textAlign: 'center', lineHeight: 19, marginBottom: 24 },
  uploadBtn:    { borderRadius: 14, overflow: 'hidden' },
  uploadBtnGrad:{ paddingHorizontal: 24, paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  uploadBtnText:{ color: '#0A2A2B', fontSize: 14, fontWeight: '800' },
});