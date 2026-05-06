




// import React, { useEffect, useRef, useState, useCallback } from 'react';
// import {
//   SafeAreaView, StatusBar, StyleSheet, Text, View,
//   Pressable, Animated, Easing, ScrollView,
//   Alert, RefreshControl, Dimensions,
// } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import {
//   fetchPendingAppsApi, fetchAppStatsApi,
//   fetchAdminUnreadCountApi, approveAppApi, rejectAppApi,
// } from '../utils/apiService';
// import { useMarketplace } from '../context/MarketplaceContext';
// import SharedImageCarousel from '../components/SharedImageCarousel';

// // ─────────────────────────────────────────────────
// // STAT CARD
// // ─────────────────────────────────────────────────
// function StatCard({ label, value, color, accent, delay }) {
//   const scale = useRef(new Animated.Value(0.82)).current;
//   const op    = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     scale.setValue(0.82);
//     op.setValue(0);
//     Animated.sequence([
//       Animated.delay(delay),
//       Animated.parallel([
//         Animated.spring(scale, { toValue: 1, friction: 7, tension: 80, useNativeDriver: true }),
//         Animated.timing(op,    { toValue: 1, duration: 400, useNativeDriver: true }),
//       ]),
//     ]).start();
//   }, [value]);

//   return (
//     <Animated.View style={[sStyles.wrap, { opacity: op, transform: [{ scale }] }]}>
//       <LinearGradient
//         colors={['rgba(255,255,255,0.09)', 'rgba(255,255,255,0.03)']}
//         style={[sStyles.card, { borderColor: accent }]}
//       >
//         <View style={[sStyles.topBar, { backgroundColor: color }]} />
//         <Text style={[sStyles.value, { color }]}>{value}</Text>
//         <Text style={sStyles.label}>{label}</Text>
//       </LinearGradient>
//     </Animated.View>
//   );
// }
// const sStyles = StyleSheet.create({
//   wrap:   { flex: 1 },
//   card:   { borderRadius: 20, borderWidth: 1, paddingTop: 16, paddingBottom: 18, paddingHorizontal: 8, alignItems: 'center', overflow: 'hidden' },
//   topBar: { width: 28, height: 3, borderRadius: 2, marginBottom: 12 },
//   value:  { fontSize: 34, fontWeight: '800', marginBottom: 4 },
//   label:  { color: 'rgba(255,255,255,0.50)', fontSize: 11, fontWeight: '600', letterSpacing: 0.4 },
// });

// // ─────────────────────────────────────────────────
// // APP REVIEW CARD
// // ─────────────────────────────────────────────────
// function AppReviewCard({ app, index, onApprove, onReject, actionLoading }) {
//   const slideAnim = useRef(new Animated.Value(44)).current;
//   const opAnim    = useRef(new Animated.Value(0)).current;
//   const isLoading = actionLoading === app.id;

//   const CARD_W = Dimensions.get('window').width - 32;

//   const images = Array.isArray(app.imageUrls) && app.imageUrls.length > 0
//     ? app.imageUrls
//     : app.imageUrl ? [app.imageUrl] : [];

//   useEffect(() => {
//     Animated.sequence([
//       Animated.delay(index * 120),
//       Animated.parallel([
//         Animated.timing(slideAnim, { toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
//         Animated.timing(opAnim,   { toValue: 1, duration: 420, useNativeDriver: true }),
//       ]),
//     ]).start();
//   }, []);

//   return (
//     <Animated.View style={{ opacity: opAnim, transform: [{ translateY: slideAnim }], marginBottom: 18 }}>
//       <LinearGradient
//         colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)']}
//         style={cStyles.card}
//       >
//         <View style={cStyles.shine} />

//         <View style={{ width: '100%', position: 'relative' }}>
//           <SharedImageCarousel images={images} width={CARD_W} height={220} />
//           <View style={cStyles.imageBadgeRow} pointerEvents="none">
//             <View style={cStyles.catPill}>
//               <Text style={cStyles.catText}>{app.category || 'Uncategorized'}</Text>
//             </View>
//             <View style={cStyles.pendingPill}>
//               <View style={cStyles.pendingDot} />
//               <Text style={cStyles.pendingText}>PENDING</Text>
//             </View>
//           </View>
//           <View style={cStyles.priceOverlay} pointerEvents="none">
//             <Text style={cStyles.priceOverlayText}>
//               ₹{app.price ? Number(app.price).toLocaleString('en-IN') : '0'}
//             </Text>
//           </View>
//         </View>

//         <View style={cStyles.body}>
//           <Text style={cStyles.title} numberOfLines={1}>{app.title}</Text>
//           <Text style={cStyles.desc}  numberOfLines={2}>{app.description}</Text>
//           <View style={cStyles.divider} />
//           <View style={cStyles.metaGrid}>
//             <View style={cStyles.metaItem}>
//               <Text style={cStyles.metaKey}>Owner</Text>
//               <Text style={cStyles.metaVal} numberOfLines={1}>{app.ownerName || '—'}</Text>
//             </View>
//             <View style={cStyles.metaItem}>
//               <Text style={cStyles.metaKey}>Price</Text>
//               <Text style={[cStyles.metaVal, { color: '#67E6E8' }]}>
//                 ₹{app.price ? Number(app.price).toLocaleString('en-IN') : '0'}
//               </Text>
//             </View>
//             <View style={cStyles.metaItem}>
//               <Text style={cStyles.metaKey}>Email</Text>
//               <Text style={cStyles.metaVal} numberOfLines={1}>{app.ownerEmail || '—'}</Text>
//             </View>
//             <View style={cStyles.metaItem}>
//               <Text style={cStyles.metaKey}>Phone</Text>
//               <Text style={cStyles.metaVal} numberOfLines={1}>{app.ownerPhone || '—'}</Text>
//             </View>
//             {!!app.company && (
//               <View style={cStyles.metaItemFull}>
//                 <Text style={cStyles.metaKey}>Company</Text>
//                 <Text style={cStyles.metaVal}>{app.company}</Text>
//               </View>
//             )}
//           </View>

//           <View style={cStyles.actionRow}>
//             <Pressable
//               onPress={() => onReject(app)}
//               disabled={isLoading}
//               style={({ pressed }) => [cStyles.rejectBtn, pressed && { opacity: 0.7 }]}
//             >
//               <Text style={cStyles.rejectText}>{isLoading ? '...' : '✕  Reject'}</Text>
//             </Pressable>
//             <Pressable
//               onPress={() => onApprove(app)}
//               disabled={isLoading}
//               style={({ pressed }) => [{ flex: 1 }, pressed && { opacity: 0.85 }]}
//             >
//               <LinearGradient
//                 colors={['#67E6E8', '#42DDE2', '#1FCFD6']}
//                 start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
//                 style={cStyles.approveBtn}
//               >
//                 <View style={cStyles.approveBtnShine} />
//                 <Text style={cStyles.approveText}>
//                   {isLoading ? 'Processing...' : '✓  Approve & Publish'}
//                 </Text>
//               </LinearGradient>
//             </Pressable>
//           </View>
//         </View>
//       </LinearGradient>
//     </Animated.View>
//   );
// }

// const cStyles = StyleSheet.create({
//   card:            { borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)', overflow: 'hidden' },
//   shine:           { position: 'absolute', top: 0, left: '12%', right: '12%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)', zIndex: 1 },
//   imageBadgeRow:   { position: 'absolute', top: 12, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between', zIndex: 10 },
//   priceOverlay:    { position: 'absolute', bottom: 38, right: 14, backgroundColor: 'rgba(8,12,20,0.78)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.40)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5, zIndex: 10 },
//   priceOverlayText:{ color: '#67E6E8', fontSize: 13, fontWeight: '800' },
//   catPill:         { backgroundColor: 'rgba(103,230,232,0.13)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.30)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
//   catText:         { color: '#67E6E8', fontSize: 11, fontWeight: '700' },
//   pendingPill:     { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,184,77,0.13)', borderWidth: 1, borderColor: 'rgba(255,184,77,0.30)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
//   pendingDot:      { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFB84D' },
//   pendingText:     { color: '#FFB84D', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
//   body:            { paddingHorizontal: 18, paddingVertical: 16 },
//   title:           { color: '#FFFFFF', fontSize: 19, fontWeight: '800', marginBottom: 6 },
//   desc:            { color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 19, marginBottom: 14 },
//   divider:         { height: 1, backgroundColor: 'rgba(255,255,255,0.07)', marginBottom: 14 },
//   metaGrid:        { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
//   metaItem:        { width: '47%' },
//   metaItemFull:    { width: '100%' },
//   metaKey:         { color: 'rgba(255,255,255,0.35)', fontSize: 10, fontWeight: '600', letterSpacing: 0.4, marginBottom: 3 },
//   metaVal:         { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
//   actionRow:       { flexDirection: 'row', gap: 10 },
//   rejectBtn:       { paddingHorizontal: 20, minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,77,106,0.12)', borderWidth: 1, borderColor: 'rgba(255,77,106,0.30)' },
//   rejectText:      { color: '#FF4D6A', fontSize: 13, fontWeight: '800' },
//   approveBtn:      { flex: 1, minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
//   approveBtnShine: { position: 'absolute', top: 0, left: 8, right: 8, height: 1, backgroundColor: 'rgba(255,255,255,0.35)' },
//   approveText:     { color: '#0A2A2B', fontSize: 13, fontWeight: '800' },
// });

// // ─────────────────────────────────────────────────
// // QUICK CARD
// // ─────────────────────────────────────────────────
// function QuickCard({ label, sublabel, emoji, onPress, accent }) {
//   const ps = useRef(new Animated.Value(1)).current;
//   return (
//     <Pressable
//       onPress={onPress}
//       onPressIn={() => Animated.spring(ps, { toValue: 0.95, useNativeDriver: true }).start()}
//       onPressOut={() => Animated.spring(ps, { toValue: 1,    useNativeDriver: true }).start()}
//       style={{ width: '47.5%' }}
//     >
//       <Animated.View style={{ transform: [{ scale: ps }] }}>
//         <LinearGradient
//           colors={['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.03)']}
//           style={[qStyles.card, { borderColor: accent || 'rgba(255,255,255,0.09)' }]}
//         >
//           <View style={qStyles.shine} />
//           <Text style={qStyles.emoji}>{emoji}</Text>
//           <Text style={qStyles.label}>{label}</Text>
//           <Text style={qStyles.sub}>{sublabel}</Text>
//           <Text style={[qStyles.arrow, { color: '#67E6E8' }]}>→</Text>
//         </LinearGradient>
//       </Animated.View>
//     </Pressable>
//   );
// }
// const qStyles = StyleSheet.create({
//   card:  { borderRadius: 20, borderWidth: 1, padding: 16, minHeight: 112, overflow: 'hidden', position: 'relative' },
//   shine: { position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, backgroundColor: 'rgba(255,255,255,0.12)' },
//   emoji: { fontSize: 22, marginBottom: 8 },
//   label: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', marginBottom: 3 },
//   sub:   { color: 'rgba(255,255,255,0.42)', fontSize: 10, fontWeight: '500' },
//   arrow: { position: 'absolute', right: 14, bottom: 14, fontSize: 16, fontWeight: '800' },
// });

// // ─────────────────────────────────────────────────
// // ADMIN HEADER COMPONENT — fixed, never moves
// // ─────────────────────────────────────────────────
// function AdminHeader({ unreadCount, onBellPress, onLogout, fadeAnim }) {
//   const bellPulse = useRef(new Animated.Value(1)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(bellPulse, { toValue: 1.20, duration: 160, useNativeDriver: true }),
//         Animated.timing(bellPulse, { toValue: 1,    duration: 160, useNativeDriver: true }),
//         Animated.delay(3400),
//       ])
//     ).start();
//   }, []);

//   return (
//     <Animated.View style={[hStyles.wrapper, { opacity: fadeAnim }]}>
//       <LinearGradient
//         colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.03)']}
//         style={hStyles.card}
//       >
//         <View style={hStyles.shine} />

//         {/* Left — Badge + Title + Subtitle */}
//         <View style={hStyles.left}>
//           <LinearGradient
//             colors={['#A855F7', '#7E22CE']}
//             start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
//             style={hStyles.adminBadge}
//           >
//             <Text style={hStyles.adminBadgeText}>⚙ ADMIN</Text>
//           </LinearGradient>
//           <Text style={hStyles.title}>Control Panel</Text>
//           <Text style={hStyles.subtitle}>Apps Marketplace</Text>
//         </View>

//         {/* Right — Bell + Logout */}
//         <View style={hStyles.right}>
//           {/* Bell button */}
//           <Pressable
//             onPress={onBellPress}
//             style={({ pressed }) => [hStyles.bellBtn, pressed && { opacity: 0.7 }]}
//           >
//             <Animated.View style={{ transform: [{ scale: bellPulse }] }}>
//               <Text style={hStyles.bellIcon}>🔔</Text>
//             </Animated.View>
//             {unreadCount > 0 && (
//               <View style={hStyles.bellBadge}>
//                 <Text style={hStyles.bellBadgeText}>
//                   {unreadCount > 9 ? '9+' : String(unreadCount)}
//                 </Text>
//               </View>
//             )}
//           </Pressable>

//           {/* Logout button */}
//           <Pressable
//             onPress={onLogout}
//             style={({ pressed }) => [hStyles.logoutBtn, pressed && { opacity: 0.7 }]}
//           >
//             <Text style={hStyles.logoutText}>Logout</Text>
//           </Pressable>
//         </View>
//       </LinearGradient>
//     </Animated.View>
//   );
// }

// const hStyles = StyleSheet.create({
//   // ✅ wrapper — no absolute, no translateY, sits naturally after SafeAreaView
//   wrapper: {
//     paddingHorizontal: 16,
//     paddingTop: 28,
//     paddingBottom: 10,
//     backgroundColor: '#0E1420', // matches bg — no transparent gap
//     zIndex: 100,
//   },
//   card: {
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.12)',
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     overflow: 'hidden',
//     // ✅ subtle shadow for depth on all devices
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 8,
//   },
//   shine: {
//     position: 'absolute',
//     top: 0,
//     left: '10%',
//     right: '10%',
//     height: 1,
//     backgroundColor: 'rgba(255,255,255,0.16)',
//   },
//   left: {
//     flex: 1,
//     gap: 4,
//   },
//   right: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },
//   adminBadge: {
//     alignSelf: 'flex-start',
//     borderRadius: 999,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     marginBottom: 2,
//   },
//   adminBadgeText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '800',
//     letterSpacing: 0.8,
//   },
//   title: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: '800',
//     letterSpacing: -0.3,
//     lineHeight: 24,
//   },
//   subtitle: {
//     color: 'rgba(255,255,255,0.40)',
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   // ✅ Bell — clean emoji approach, works on all devices
//   bellBtn: {
//     width: 44,
//     height: 44,
//     borderRadius: 14,
//     backgroundColor: 'rgba(255,255,255,0.07)',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.12)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },
//   bellIcon: {
//     fontSize: 18,
//   },
//   bellBadge: {
//     position: 'absolute',
//     top: -4,
//     right: -4,
//     minWidth: 18,
//     height: 18,
//     borderRadius: 9,
//     backgroundColor: '#FF4D6A',
//     borderWidth: 2,
//     borderColor: '#0E1420',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 3,
//     zIndex: 10,
//   },
//   bellBadgeText: {
//     color: '#FFFFFF',
//     fontSize: 9,
//     fontWeight: '800',
//     lineHeight: 11,
//   },
//   logoutBtn: {
//     paddingHorizontal: 14,
//     paddingVertical: 10,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,77,106,0.12)',
//     borderWidth: 1,
//     borderColor: 'rgba(255,77,106,0.30)',
//   },
//   logoutText: {
//     color: '#FF4D6A',
//     fontSize: 12,
//     fontWeight: '800',
//   },
// });

// // ─────────────────────────────────────────────────
// // MAIN SCREEN
// // ─────────────────────────────────────────────────
// export default function AdminHomeScreen({ navigation, route }) {
//   const user = route?.params?.user;
//   const { refreshApps } = useMarketplace();

//   const [pendingApps,   setPendingApps]   = useState([]);
//   const [stats,         setStats]         = useState({ pending: 0, approved: 0, rejected: 0 });
//   const [unreadCount,   setUnreadCount]   = useState(0);
//   const [loading,       setLoading]       = useState(true);
//   const [refreshing,    setRefreshing]    = useState(false);
//   const [actionLoading, setActionLoading] = useState(null);

//   // ✅ Only fade — no translateY that pushes header off screen
//   const headerFade  = useRef(new Animated.Value(0)).current;
//   const contentFade = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     // ✅ Simple fade in — no slide that causes header to jump
//     Animated.sequence([
//       Animated.timing(headerFade,  { toValue: 1, duration: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
//       Animated.timing(contentFade, { toValue: 1, duration: 350, useNativeDriver: true }),
//     ]).start();

//     loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       setLoading(true);
//       const [pendingData, statsData, unread] = await Promise.all([
//         fetchPendingAppsApi(),
//         fetchAppStatsApi(),
//         fetchAdminUnreadCountApi(),
//       ]);
//       setPendingApps(Array.isArray(pendingData) ? pendingData : []);
//       setStats(statsData || { pending: 0, approved: 0, rejected: 0 });
//       setUnreadCount(unread || 0);
//     } catch (e) {
//       Alert.alert('Error', 'Could not load data. Pull down to retry.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await loadData();
//     setRefreshing(false);
//   }, []);

//   const refreshStats = async () => {
//     try {
//       const [statsData, unread] = await Promise.all([
//         fetchAppStatsApi(),
//         fetchAdminUnreadCountApi(),
//       ]);
//       setStats(statsData || { pending: 0, approved: 0, rejected: 0 });
//       setUnreadCount(unread || 0);
//     } catch (_) {}
//   };

//   const handleApprove = (app) => {
//     Alert.alert(
//       'Approve App',
//       `Approve "${app.title}"?\n\nIt will go live in the marketplace immediately.`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Yes, Approve',
//           onPress: async () => {
//             try {
//               setActionLoading(app.id);
//               await approveAppApi(app.id);
//               setPendingApps(prev => prev.filter(a => a.id !== app.id));
//               await refreshApps();
//               Alert.alert('✅ Published!', `"${app.title}" is now live in the marketplace.`);
//               setTimeout(refreshStats, 600);
//             } catch (e) {
//               Alert.alert('Error', e.message || 'Approve failed. Try again.');
//             } finally {
//               setActionLoading(null);
//             }
//           },
//         },
//       ]
//     );
//   };

//   const handleReject = (app) => {
//     Alert.alert(
//       'Reject App',
//       `Reject "${app.title}"?\n\nThis cannot be undone.`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Reject',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               setActionLoading(app.id);
//               await rejectAppApi(app.id);
//               setPendingApps(prev => prev.filter(a => a.id !== app.id));
//               await refreshApps();
//               Alert.alert('❌ Rejected', `"${app.title}" has been rejected.`);
//               setTimeout(refreshStats, 600);
//             } catch (e) {
//               Alert.alert('Error', e.message || 'Reject failed. Try again.');
//             } finally {
//               setActionLoading(null);
//             }
//           },
//         },
//       ]
//     );
//   };

//   const handleLogout = () => {
//     Alert.alert('Logout', 'Are you sure you want to logout?', [
//       { text: 'Cancel', style: 'cancel' },
//       { text: 'Logout', style: 'destructive', onPress: () => navigation.replace('SignIn') },
//     ]);
//   };

//   return (
//     // ✅ SafeAreaView — full bg color so no white flash on any device
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="light-content" backgroundColor="#0E1420" />

//       {/* ✅ Full bg wrapper — LinearGradient as flex container */}
//       <LinearGradient colors={['#0E1420', '#141B2B', '#0A1218']} style={styles.bg}>

//         {/* ✅ HEADER — outside ScrollView, always visible, never scrolls away */}
//         <AdminHeader
//           unreadCount={unreadCount}
//           onBellPress={() => navigation.navigate('AdminNotifications')}
//           onLogout={handleLogout}
//           fadeAnim={headerFade}
//         />

//         {/* ✅ CONTENT — takes remaining flex space below header */}
//         <Animated.View style={[styles.contentArea, { opacity: contentFade }]}>
//           <ScrollView
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={styles.scroll}
//             refreshControl={
//               <RefreshControl
//                 refreshing={refreshing}
//                 onRefresh={onRefresh}
//                 tintColor="#67E6E8"
//                 colors={['#67E6E8']}
//               />
//             }
//           >
//             {/* Welcome Strip */}
//             <LinearGradient
//               colors={['rgba(168,85,247,0.15)', 'rgba(126,34,206,0.06)']}
//               start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
//               style={styles.welcomeStrip}
//             >
//               <View style={styles.welcomeShine} />
//               <View>
//                 <Text style={styles.welcomeLabel}>Welcome back</Text>
//                 <Text style={styles.welcomeName}>Admin Dashboard</Text>
//               </View>
//               <View style={styles.liveRow}>
//                 <View style={styles.liveDot} />
//                 <Text style={styles.liveText}>Live</Text>
//               </View>
//             </LinearGradient>

//             {/* Stats */}
//             <View style={styles.statsRow}>
//               <StatCard label="Pending"  value={stats.pending}  color="#FFB84D" accent="rgba(255,184,77,0.25)"  delay={80}  />
//               <StatCard label="Approved" value={stats.approved} color="#67E6E8" accent="rgba(103,230,232,0.25)" delay={160} />
//               <StatCard label="Rejected" value={stats.rejected} color="#FF4D6A" accent="rgba(255,77,106,0.25)"  delay={240} />
//             </View>
//             <Text style={styles.statsNote}>All-time totals · pull down to refresh</Text>

//             {/* Pending Section Header */}
//             <View style={styles.sectionHeader}>
//               <View>
//                 <Text style={styles.sectionEye}>PENDING REVIEW</Text>
//                 <Text style={styles.sectionTitle}>
//                   {loading
//                     ? 'Loading...'
//                     : pendingApps.length > 0
//                     ? `${pendingApps.length} app${pendingApps.length !== 1 ? 's' : ''} waiting`
//                     : 'All clear ✓'}
//                 </Text>
//               </View>
//               <Pressable
//                 onPress={loadData}
//                 style={({ pressed }) => [styles.refreshBtn, pressed && { opacity: 0.7 }]}
//               >
//                 <Text style={styles.refreshBtnText}>↻  Refresh</Text>
//               </Pressable>
//             </View>

//             {/* Loading */}
//             {loading && (
//               <LinearGradient
//                 colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
//                 style={styles.loadingCard}
//               >
//                 <Text style={styles.loadingText}>Loading apps...</Text>
//               </LinearGradient>
//             )}

//             {/* Empty */}
//             {!loading && pendingApps.length === 0 && (
//               <LinearGradient
//                 colors={['rgba(103,230,232,0.08)', 'rgba(255,255,255,0.02)']}
//                 style={styles.emptyCard}
//               >
//                 <View style={styles.emptyIconWrap}>
//                   <Text style={styles.emptyIconText}>✓</Text>
//                 </View>
//                 <Text style={styles.emptyTitle}>All caught up!</Text>
//                 <Text style={styles.emptySub}>No apps waiting for review.{'\n'}Pull down to refresh.</Text>
//               </LinearGradient>
//             )}

//             {/* Pending App Cards */}
//             {!loading && pendingApps.map((app, index) => (
//               <AppReviewCard
//                 key={app.id}
//                 app={app}
//                 index={index}
//                 onApprove={handleApprove}
//                 onReject={handleReject}
//                 actionLoading={actionLoading}
//               />
//             ))}

//             {/* Live Strip */}
//             <LinearGradient
//               colors={['rgba(103,230,232,0.10)', 'rgba(255,255,255,0.02)']}
//               style={styles.liveStrip}
//             >
//               <View style={styles.liveStripShine} />
//               <View>
//                 <Text style={styles.liveStripLabel}>Apps live in marketplace</Text>
//                 <Text style={styles.liveStripValue}>{stats.approved} apps</Text>
//               </View>
//               <Pressable
//                 onPress={() => navigation.navigate('Apps')}
//                 style={({ pressed }) => [styles.viewAllBtn, pressed && { opacity: 0.7 }]}
//               >
//                 <Text style={styles.viewAllText}>View all →</Text>
//               </Pressable>
//             </LinearGradient>

//             {/* Quick Actions */}
//             <View style={styles.sectionHeader}>
//               <View>
//                 <Text style={styles.sectionEye}>QUICK ACTIONS</Text>
//                 <Text style={styles.sectionTitle}>Navigate</Text>
//               </View>
//             </View>
//             <View style={styles.quickGrid}>
//               <QuickCard
//                 label="All Apps" sublabel="Browse marketplace" emoji="🛒"
//                 accent="rgba(103,230,232,0.25)"
//                 onPress={() => navigation.navigate('Apps')}
//               />
//               <QuickCard
//                 label="Notifications" sublabel="View all alerts" emoji="🔔"
//                 accent="rgba(168,85,247,0.25)"
//                 onPress={() => navigation.navigate('AdminNotifications')}
//               />
//               <QuickCard
//                 label="Publish App" sublabel="Add directly to marketplace" emoji="⚡"
//                 accent="rgba(168,85,247,0.22)"
//                 onPress={() => navigation.navigate('UploadApp', { isAdmin: true })}
//               />
//               <QuickCard
//                 label="Marketplace" sublabel="User home view" emoji="🏠"
//                 accent="rgba(255,77,106,0.22)"
//                 onPress={() => navigation.navigate('Home')}
//               />
//             </View>

//             {/* Footer */}
//             <LinearGradient
//               colors={['rgba(255,255,255,0.04)', 'rgba(255,255,255,0.01)']}
//               style={styles.footer}
//             >
//               <View style={styles.footerShine} />
//               <Text style={styles.footerTitle}>Apps Marketplace</Text>
//               <Text style={styles.footerSub}>Admin Panel · Pull down to refresh</Text>
//             </LinearGradient>
//           </ScrollView>
//         </Animated.View>
//       </LinearGradient>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea:    { flex: 1, backgroundColor: '#0E1420' },
//   bg:          { flex: 1 },

//   // ✅ contentArea — flex: 1 so it fills space below header exactly
//   contentArea: { flex: 1 },

//   scroll:         { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 56 },
//   welcomeStrip:   { borderRadius: 18, borderWidth: 1, borderColor: 'rgba(168,85,247,0.22)', paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, overflow: 'hidden' },
//   welcomeShine:   { position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, backgroundColor: 'rgba(168,85,247,0.32)' },
//   welcomeLabel:   { color: 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: '600', marginBottom: 3 },
//   welcomeName:    { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
//   liveRow:        { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(103,230,232,0.12)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.24)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
//   liveDot:        { width: 7, height: 7, borderRadius: 4, backgroundColor: '#67E6E8' },
//   liveText:       { color: '#67E6E8', fontSize: 11, fontWeight: '800' },
//   statsRow:       { flexDirection: 'row', gap: 10, marginBottom: 8 },
//   statsNote:      { color: 'rgba(255,255,255,0.28)', fontSize: 11, marginBottom: 22, paddingHorizontal: 2 },
//   sectionHeader:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
//   sectionEye:     { color: '#67E6E8', fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
//   sectionTitle:   { color: '#FFFFFF', fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
//   refreshBtn:     { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' },
//   refreshBtnText: { color: '#67E6E8', fontSize: 12, fontWeight: '700' },
//   loadingCard:    { borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', paddingVertical: 28, alignItems: 'center', marginBottom: 14 },
//   loadingText:    { color: '#67E6E8', fontSize: 14, fontWeight: '600' },
//   emptyCard:      { borderRadius: 22, borderWidth: 1, borderColor: 'rgba(103,230,232,0.16)', paddingVertical: 36, paddingHorizontal: 24, alignItems: 'center', marginBottom: 24 },
//   emptyIconWrap:  { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(103,230,232,0.14)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.28)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
//   emptyIconText:  { color: '#67E6E8', fontSize: 22, fontWeight: '800' },
//   emptyTitle:     { color: '#FFFFFF', fontSize: 18, fontWeight: '800', marginBottom: 6 },
//   emptySub:       { color: 'rgba(255,255,255,0.45)', fontSize: 13, textAlign: 'center', lineHeight: 19 },
//   liveStrip:      { borderRadius: 18, borderWidth: 1, borderColor: 'rgba(103,230,232,0.20)', paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22, overflow: 'hidden' },
//   liveStripShine: { position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, backgroundColor: 'rgba(103,230,232,0.24)' },
//   liveStripLabel: { color: 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: '600', marginBottom: 3 },
//   liveStripValue: { color: '#67E6E8', fontSize: 17, fontWeight: '800' },
//   viewAllBtn:     { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: 'rgba(103,230,232,0.10)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.26)' },
//   viewAllText:    { color: '#67E6E8', fontSize: 12, fontWeight: '700' },
//   quickGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
//   footer:         { borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', paddingVertical: 18, alignItems: 'center', overflow: 'hidden' },
//   footerShine:    { position: 'absolute', top: 0, left: '20%', right: '20%', height: 1, backgroundColor: 'rgba(255,255,255,0.10)' },
//   footerTitle:    { color: 'rgba(255,255,255,0.52)', fontSize: 13, fontWeight: '700', marginBottom: 4 },
//   footerSub:      { color: 'rgba(255,255,255,0.25)', fontSize: 11 },
// });



import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  SafeAreaView, StatusBar, StyleSheet, Text, View,
  Pressable, Animated, Easing, ScrollView,
  Modal, RefreshControl, Dimensions, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  fetchPendingAppsApi, fetchAppStatsApi,
  fetchAdminUnreadCountApi, approveAppApi, rejectAppApi,
} from '../utils/apiService';
import { useMarketplace } from '../context/MarketplaceContext';

// ─────────────────────────────────────────────────
// WEB-COMPATIBLE IMAGE CAROUSEL
// ─────────────────────────────────────────────────
function WebImageCarousel({ images, width, height }) {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) {
    return (
      <View style={{ width, height, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', borderRadius: 0 }}>
        <Text style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>No Image</Text>
      </View>
    );
  }

  return (
    <View style={{ width, height, position: 'relative' }}>
      <Image
        source={{ uri: images[current] }}
        style={{ width, height, resizeMode: 'cover' }}
      />
      {images.length > 1 && (
        <>
          {/* Prev */}
          <Pressable
            onPress={() => setCurrent(p => (p - 1 + images.length) % images.length)}
            style={{ position: 'absolute', left: 8, top: '50%', marginTop: -18, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>‹</Text>
          </Pressable>
          {/* Next */}
          <Pressable
            onPress={() => setCurrent(p => (p + 1) % images.length)}
            style={{ position: 'absolute', right: 8, top: '50%', marginTop: -18, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '800' }}>›</Text>
          </Pressable>
          {/* Dots */}
          <View style={{ position: 'absolute', bottom: 10, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 6, zIndex: 10 }}>
            {images.map((_, i) => (
              <Pressable key={i} onPress={() => setCurrent(i)}>
                <View style={{ width: i === current ? 18 : 7, height: 7, borderRadius: 4, backgroundColor: i === current ? '#4DEBFF' : 'rgba(255,255,255,0.4)' }} />
              </Pressable>
            ))}
          </View>
          {/* Counter */}
          <View style={{ position: 'absolute', bottom: 10, right: 12, backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, zIndex: 10 }}>
            <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>{current + 1}/{images.length}</Text>
          </View>
        </>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────
// CUSTOM ALERT MODAL — Sky Blue only, no violet
// ─────────────────────────────────────────────────
function CustomAlert({ visible, type = 'success', title, message, buttons = [] }) {
  const scaleAnim = useRef(new Animated.Value(0.82)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 180 }),
        Animated.timing(fadeAnim,  { toValue: 1, duration: 220, useNativeDriver: true }),
      ]).start();
    } else {
      scaleAnim.setValue(0.82);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  const isError = type === 'error';

  // All alerts → sky blue, only error → red accent bar
  const accentColor  = isError ? '#FF6B6B' : '#4DEBFF';
  const iconBg       = isError ? 'rgba(255,107,107,0.13)' : 'rgba(77,235,255,0.13)';
  const iconBorder   = isError ? 'rgba(255,107,107,0.30)' : 'rgba(77,235,255,0.30)';
  const icon         = type === 'success' ? '✅' : type === 'confirm' ? '❓' : type === 'warning' ? '⚠️' : '❌';
  const primaryGrad  = isError ? ['#FF6B6B', '#E84545'] : ['#4DEBFF', '#38C8E0'];

  return (
    <Modal transparent visible={visible} animationType="none" statusBarTranslucent>
      <Animated.View style={[aStyles.backdrop, { opacity: fadeAnim }]}>
        <Animated.View style={[aStyles.box, { transform: [{ scale: scaleAnim }] }]}>

          <View style={[aStyles.accentBar, { backgroundColor: accentColor }]} />

          <View style={[aStyles.iconCircle, { backgroundColor: iconBg, borderColor: iconBorder }]}>
            <Text style={aStyles.icon}>{icon}</Text>
          </View>

          <Text style={aStyles.title}>{title}</Text>
          <Text style={aStyles.message}>{message}</Text>

          <View style={aStyles.buttons}>
            {buttons.map((btn, i) => (
              <Pressable
                key={i}
                onPress={btn.onPress}
                style={({ pressed }) => [
                  aStyles.btn,
                  { borderColor: accentColor },
                  pressed && { opacity: 0.82 },
                ]}
              >
                {i === 0 ? (
                  <LinearGradient
                    colors={primaryGrad}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={aStyles.btnGradient}
                  >
                    <Text style={aStyles.btnPrimaryText}>{btn.text}</Text>
                  </LinearGradient>
                ) : (
                  <View style={aStyles.btnSecondary}>
                    <Text style={aStyles.btnSecondaryText}>{btn.text}</Text>
                  </View>
                )}
              </Pressable>
            ))}
          </View>

        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const aStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  box: {
    width: '100%',
    borderRadius: 28,
    backgroundColor: '#1A2336',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    paddingHorizontal: 24,
    paddingTop: 0,
    paddingBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 10 },
    elevation: 20,
    overflow: 'hidden',
  },
  accentBar:   { width: '100%', height: 4, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginBottom: 24 },
  iconCircle:  { width: 64, height: 64, borderRadius: 32, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  icon:        { fontSize: 28 },
  title:       { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginBottom: 10, textAlign: 'center' },
  message:     { color: 'rgba(255,255,255,0.68)', fontSize: 14, lineHeight: 22, textAlign: 'center', marginBottom: 24 },
  buttons:     { width: '100%', gap: 10 },
  btn:         { borderRadius: 14, overflow: 'hidden', borderWidth: 1 },
  btnGradient:      { minHeight: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 13 },
  btnSecondary:     { minHeight: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.06)' },
  btnPrimaryText:   { color: '#0a1520', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
  btnSecondaryText: { color: 'rgba(255,255,255,0.72)', fontSize: 15, fontWeight: '600' },
});

// ─────────────────────────────────────────────────
// STAT CARD
// ─────────────────────────────────────────────────
function StatCard({ label, value, color, accent, delay }) {
  const scale = useRef(new Animated.Value(0.82)).current;
  const op    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    scale.setValue(0.82); op.setValue(0);
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, friction: 7, tension: 80, useNativeDriver: true }),
        Animated.timing(op,    { toValue: 1, duration: 400, useNativeDriver: true }),
      ]),
    ]).start();
  }, [value]);

  return (
    <Animated.View style={[sStyles.wrap, { opacity: op, transform: [{ scale }] }]}>
      <LinearGradient
        colors={['rgba(255,255,255,0.09)', 'rgba(255,255,255,0.03)']}
        style={[sStyles.card, { borderColor: accent }]}
      >
        <View style={[sStyles.topBar, { backgroundColor: color }]} />
        <Text style={[sStyles.value, { color }]}>{value}</Text>
        <Text style={sStyles.label}>{label}</Text>
      </LinearGradient>
    </Animated.View>
  );
}
const sStyles = StyleSheet.create({
  wrap:  { flex: 1 },
  card:  { borderRadius: 20, borderWidth: 1, paddingTop: 16, paddingBottom: 18, paddingHorizontal: 8, alignItems: 'center', overflow: 'hidden' },
  topBar:{ width: 28, height: 3, borderRadius: 2, marginBottom: 12 },
  value: { fontSize: 34, fontWeight: '800', marginBottom: 4 },
  label: { color: 'rgba(255,255,255,0.50)', fontSize: 11, fontWeight: '600', letterSpacing: 0.4 },
});

// ─────────────────────────────────────────────────
// APP REVIEW CARD
// ─────────────────────────────────────────────────
function AppReviewCard({ app, index, onApprove, onReject, actionLoading }) {
  const slideAnim = useRef(new Animated.Value(44)).current;
  const opAnim    = useRef(new Animated.Value(0)).current;
  const isLoading = actionLoading === app.id;
  const CARD_W    = Dimensions.get('window').width - 32;

  const images = Array.isArray(app.imageUrls) && app.imageUrls.length > 0
    ? app.imageUrls
    : app.imageUrl ? [app.imageUrl] : [];

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 120),
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(opAnim,   { toValue: 1, duration: 420, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: opAnim, transform: [{ translateY: slideAnim }], marginBottom: 18 }}>
      <LinearGradient
        colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)']}
        style={cStyles.card}
      >
        <View style={cStyles.shine} />
        <View style={{ width: '100%', position: 'relative' }}>
          {/* ── Web-compatible image carousel ── */}
          <WebImageCarousel images={images} width={CARD_W} height={220} />
          <View style={cStyles.imageBadgeRow} pointerEvents="none">
            <View style={cStyles.catPill}>
              <Text style={cStyles.catText}>{app.category || 'Uncategorized'}</Text>
            </View>
            <View style={cStyles.pendingPill}>
              <View style={cStyles.pendingDot} />
              <Text style={cStyles.pendingText}>PENDING</Text>
            </View>
          </View>
          <View style={cStyles.priceOverlay} pointerEvents="none">
            <Text style={cStyles.priceOverlayText}>
              ₹{app.price ? Number(app.price).toLocaleString('en-IN') : '0'}
            </Text>
          </View>
        </View>

        <View style={cStyles.body}>
          <Text style={cStyles.title} numberOfLines={1}>{app.title}</Text>
          <Text style={cStyles.desc}  numberOfLines={2}>{app.description}</Text>
          <View style={cStyles.divider} />
          <View style={cStyles.metaGrid}>
            <View style={cStyles.metaItem}>
              <Text style={cStyles.metaKey}>Owner</Text>
              <Text style={cStyles.metaVal} numberOfLines={1}>{app.ownerName || '—'}</Text>
            </View>
            <View style={cStyles.metaItem}>
              <Text style={cStyles.metaKey}>Price</Text>
              <Text style={[cStyles.metaVal, { color: '#67E6E8' }]}>
                ₹{app.price ? Number(app.price).toLocaleString('en-IN') : '0'}
              </Text>
            </View>
            <View style={cStyles.metaItem}>
              <Text style={cStyles.metaKey}>Email</Text>
              <Text style={cStyles.metaVal} numberOfLines={1}>{app.ownerEmail || '—'}</Text>
            </View>
            <View style={cStyles.metaItem}>
              <Text style={cStyles.metaKey}>Phone</Text>
              <Text style={cStyles.metaVal} numberOfLines={1}>{app.ownerPhone || '—'}</Text>
            </View>
            {!!app.company && (
              <View style={cStyles.metaItemFull}>
                <Text style={cStyles.metaKey}>Company</Text>
                <Text style={cStyles.metaVal}>{app.company}</Text>
              </View>
            )}
          </View>

          <View style={cStyles.actionRow}>
            <Pressable
              onPress={() => onReject(app)}
              disabled={isLoading}
              style={({ pressed }) => [cStyles.rejectBtn, pressed && { opacity: 0.7 }]}
            >
              <Text style={cStyles.rejectText}>{isLoading ? '...' : '✕  Reject'}</Text>
            </Pressable>
            <Pressable
              onPress={() => onApprove(app)}
              disabled={isLoading}
              style={({ pressed }) => [{ flex: 1 }, pressed && { opacity: 0.85 }]}
            >
              <LinearGradient
                colors={['#67E6E8', '#42DDE2', '#1FCFD6']}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={cStyles.approveBtn}
              >
                <View style={cStyles.approveBtnShine} />
                <Text style={cStyles.approveText}>
                  {isLoading ? 'Processing...' : '✓  Approve & Publish'}
                </Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const cStyles = StyleSheet.create({
  card:            { borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)', overflow: 'hidden' },
  shine:           { position: 'absolute', top: 0, left: '12%', right: '12%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)', zIndex: 1 },
  imageBadgeRow:   { position: 'absolute', top: 12, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between', zIndex: 10 },
  priceOverlay:    { position: 'absolute', bottom: 38, right: 14, backgroundColor: 'rgba(8,12,20,0.78)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.40)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5, zIndex: 10 },
  priceOverlayText:{ color: '#67E6E8', fontSize: 13, fontWeight: '800' },
  catPill:         { backgroundColor: 'rgba(103,230,232,0.13)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.30)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  catText:         { color: '#67E6E8', fontSize: 11, fontWeight: '700' },
  pendingPill:     { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,184,77,0.13)', borderWidth: 1, borderColor: 'rgba(255,184,77,0.30)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  pendingDot:      { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFB84D' },
  pendingText:     { color: '#FFB84D', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  body:            { paddingHorizontal: 18, paddingVertical: 16 },
  title:           { color: '#FFFFFF', fontSize: 19, fontWeight: '800', marginBottom: 6 },
  desc:            { color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 19, marginBottom: 14 },
  divider:         { height: 1, backgroundColor: 'rgba(255,255,255,0.07)', marginBottom: 14 },
  metaGrid:        { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  metaItem:        { width: '47%' },
  metaItemFull:    { width: '100%' },
  metaKey:         { color: 'rgba(255,255,255,0.35)', fontSize: 10, fontWeight: '600', letterSpacing: 0.4, marginBottom: 3 },
  metaVal:         { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  actionRow:       { flexDirection: 'row', gap: 10 },
  rejectBtn:       { paddingHorizontal: 20, minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,77,106,0.12)', borderWidth: 1, borderColor: 'rgba(255,77,106,0.30)' },
  rejectText:      { color: '#FF4D6A', fontSize: 13, fontWeight: '800' },
  approveBtn:      { flex: 1, minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  approveBtnShine: { position: 'absolute', top: 0, left: 8, right: 8, height: 1, backgroundColor: 'rgba(255,255,255,0.35)' },
  approveText:     { color: '#0A2A2B', fontSize: 13, fontWeight: '800' },
});

// ─────────────────────────────────────────────────
// QUICK CARD
// ─────────────────────────────────────────────────
function QuickCard({ label, sublabel, emoji, onPress, accent }) {
  const ps = useRef(new Animated.Value(1)).current;
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => Animated.spring(ps, { toValue: 0.95, useNativeDriver: true }).start()}
      onPressOut={() => Animated.spring(ps, { toValue: 1,    useNativeDriver: true }).start()}
      style={{ width: '47.5%' }}
    >
      <Animated.View style={{ transform: [{ scale: ps }] }}>
        <LinearGradient
          colors={['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.03)']}
          style={[qStyles.card, { borderColor: accent || 'rgba(255,255,255,0.09)' }]}
        >
          <View style={qStyles.shine} />
          <Text style={qStyles.emoji}>{emoji}</Text>
          <Text style={qStyles.label}>{label}</Text>
          <Text style={qStyles.sub}>{sublabel}</Text>
          <Text style={[qStyles.arrow, { color: '#67E6E8' }]}>→</Text>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}
const qStyles = StyleSheet.create({
  card:  { borderRadius: 20, borderWidth: 1, padding: 16, minHeight: 112, overflow: 'hidden', position: 'relative' },
  shine: { position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, backgroundColor: 'rgba(255,255,255,0.12)' },
  emoji: { fontSize: 22, marginBottom: 8 },
  label: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', marginBottom: 3 },
  sub:   { color: 'rgba(255,255,255,0.42)', fontSize: 10, fontWeight: '500' },
  arrow: { position: 'absolute', right: 14, bottom: 14, fontSize: 16, fontWeight: '800' },
});

// ─────────────────────────────────────────────────
// ADMIN HEADER
// ─────────────────────────────────────────────────
function AdminHeader({ unreadCount, onBellPress, onLogout, fadeAnim }) {
  const bellPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bellPulse, { toValue: 1.20, duration: 160, useNativeDriver: true }),
        Animated.timing(bellPulse, { toValue: 1,    duration: 160, useNativeDriver: true }),
        Animated.delay(3400),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[hStyles.wrapper, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.03)']}
        style={hStyles.card}
      >
        <View style={hStyles.shine} />
        <View style={hStyles.left}>
          <LinearGradient
            colors={['#7E22CE', '#7E22CE']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={hStyles.adminBadge}
          >
            <Text style={hStyles.adminBadgeText}>⚙ ADMIN</Text>
          </LinearGradient>
          <Text style={hStyles.title}>Control Panel</Text>
          <Text style={hStyles.subtitle}>Apps Marketplace</Text>
        </View>
        <View style={hStyles.right}>
          <Pressable
            onPress={onBellPress}
            style={({ pressed }) => [hStyles.bellBtn, pressed && { opacity: 0.7 }]}
          >
            <Animated.View style={{ transform: [{ scale: bellPulse }] }}>
              <Text style={hStyles.bellIcon}>🔔</Text>
            </Animated.View>
            {unreadCount > 0 && (
              <View style={hStyles.bellBadge}>
                <Text style={hStyles.bellBadgeText}>
                  {unreadCount > 9 ? '9+' : String(unreadCount)}
                </Text>
              </View>
            )}
          </Pressable>
          <Pressable
            onPress={onLogout}
            style={({ pressed }) => [hStyles.logoutBtn, pressed && { opacity: 0.7 }]}
          >
            <Text style={hStyles.logoutText}>Logout</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const hStyles = StyleSheet.create({
  wrapper:       { paddingHorizontal: 16, paddingTop: 28, paddingBottom: 10, backgroundColor: '#0E1420', zIndex: 100 },
  card:          { borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
  shine:         { position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, backgroundColor: 'rgba(255,255,255,0.16)' },
  left:          { flex: 1, gap: 4 },
  right:         { flexDirection: 'row', alignItems: 'center', gap: 10 },
  adminBadge:    { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 2 },
  adminBadgeText:{ color: '#FFFFFF', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  title:         { color: '#FFFFFF', fontSize: 20, fontWeight: '800', letterSpacing: -0.3, lineHeight: 24 },
  subtitle:      { color: 'rgba(255,255,255,0.40)', fontSize: 12, fontWeight: '500' },
  bellBtn:       { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.07)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  bellIcon:      { fontSize: 18 },
  bellBadge:     { position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: '#FF4D6A', borderWidth: 2, borderColor: '#0E1420', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, zIndex: 10 },
  bellBadgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800', lineHeight: 11 },
  logoutBtn:     { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, backgroundColor: 'rgba(255,77,106,0.12)', borderWidth: 1, borderColor: 'rgba(255,77,106,0.30)' },
  logoutText:    { color: '#FF4D6A', fontSize: 12, fontWeight: '800' },
});

// ─────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────
export default function AdminHomeScreen({ navigation, route }) {
  const user = route?.params?.user;
  const { refreshApps } = useMarketplace();

  const [pendingApps,   setPendingApps]   = useState([]);
  const [stats,         setStats]         = useState({ pending: 0, approved: 0, rejected: 0 });
  const [unreadCount,   setUnreadCount]   = useState(0);
  const [loading,       setLoading]       = useState(true);
  const [refreshing,    setRefreshing]    = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  const [alertConfig, setAlertConfig] = useState({
    visible: false, type: 'success', title: '', message: '', buttons: [],
  });

  const showAlert = ({ type = 'success', title, message, buttons }) =>
    setAlertConfig({ visible: true, type, title, message, buttons });

  const hideAlert = () =>
    setAlertConfig(prev => ({ ...prev, visible: false }));

  const headerFade  = useRef(new Animated.Value(0)).current;
  const contentFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(headerFade,  { toValue: 1, duration: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(contentFade, { toValue: 1, duration: 350, useNativeDriver: true }),
    ]).start();
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [pendingData, statsData, unread] = await Promise.all([
        fetchPendingAppsApi(),
        fetchAppStatsApi(),
        fetchAdminUnreadCountApi(),
      ]);
      setPendingApps(Array.isArray(pendingData) ? pendingData : []);
      setStats(statsData || { pending: 0, approved: 0, rejected: 0 });
      setUnreadCount(unread || 0);
    } catch (e) {
      showAlert({
        type: 'error', title: 'Error',
        message: 'Could not load data. Pull down to retry.',
        buttons: [{ text: 'OK', onPress: hideAlert }],
      });
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, []);

  const refreshStats = async () => {
    try {
      const [statsData, unread] = await Promise.all([fetchAppStatsApi(), fetchAdminUnreadCountApi()]);
      setStats(statsData || { pending: 0, approved: 0, rejected: 0 });
      setUnreadCount(unread || 0);
    } catch (_) {}
  };

  const handleApprove = (app) => {
    showAlert({
      type: 'confirm',
      title: 'Approve App',
      message: `Approve "${app.title}"?\n\nIt will go live in the marketplace immediately.`,
      buttons: [
        {
          text: 'Yes, Approve',
          onPress: async () => {
            hideAlert();
            try {
              setActionLoading(app.id);
              await approveAppApi(app.id);
              setPendingApps(prev => prev.filter(a => a.id !== app.id));
              await refreshApps();
              showAlert({
                type: 'success', title: '✅ Published!',
                message: `"${app.title}" is now live in the marketplace.`,
                buttons: [{ text: 'OK', onPress: hideAlert }],
              });
              setTimeout(refreshStats, 600);
            } catch (e) {
              showAlert({
                type: 'error', title: 'Error',
                message: e.message || 'Approve failed. Try again.',
                buttons: [{ text: 'OK', onPress: hideAlert }],
              });
            } finally {
              setActionLoading(null);
            }
          },
        },
        { text: 'Cancel', onPress: hideAlert },
      ],
    });
  };

  const handleReject = (app) => {
    showAlert({
      type: 'error',
      title: 'Reject App',
      message: `Reject "${app.title}"?\n\nThis cannot be undone.`,
      buttons: [
        {
          text: 'Reject',
          onPress: async () => {
            hideAlert();
            try {
              setActionLoading(app.id);
              await rejectAppApi(app.id);
              setPendingApps(prev => prev.filter(a => a.id !== app.id));
              await refreshApps();
              showAlert({
                type: 'success', title: '❌ Rejected',
                message: `"${app.title}" has been rejected.`,
                buttons: [{ text: 'OK', onPress: hideAlert }],
              });
              setTimeout(refreshStats, 600);
            } catch (e) {
              showAlert({
                type: 'error', title: 'Error',
                message: e.message || 'Reject failed. Try again.',
                buttons: [{ text: 'OK', onPress: hideAlert }],
              });
            } finally {
              setActionLoading(null);
            }
          },
        },
        { text: 'Cancel', onPress: hideAlert },
      ],
    });
  };

  const handleLogout = () => {
    showAlert({
      type: 'confirm',
      title: 'Logout',
      message: 'Are you sure you want to logout?',
      buttons: [
        { text: 'Logout', onPress: () => { hideAlert(); navigation.replace('SignIn'); } },
        { text: 'Cancel', onPress: hideAlert },
      ],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0E1420" />

      <CustomAlert
        visible={alertConfig.visible}
        type={alertConfig.type}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
      />

      <LinearGradient colors={['#0E1420', '#141B2B', '#0A1218']} style={styles.bg}>

        <AdminHeader
          unreadCount={unreadCount}
          onBellPress={() => navigation.navigate('AdminNotifications')}
          onLogout={handleLogout}
          fadeAnim={headerFade}
        />

        <Animated.View style={[styles.contentArea, { opacity: contentFade }]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#67E6E8" colors={['#67E6E8']} />
            }
          >
            {/* Welcome Strip */}
            <LinearGradient
              colors={['rgba(168,85,247,0.15)', 'rgba(126,34,206,0.06)']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={styles.welcomeStrip}
            >
              <View style={styles.welcomeShine} />
              <View>
                <Text style={styles.welcomeLabel}>Welcome back</Text>
                <Text style={styles.welcomeName}>Admin Dashboard</Text>
              </View>
              <View style={styles.liveRow}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>Live</Text>
              </View>
            </LinearGradient>

            {/* Stats */}
            <View style={styles.statsRow}>
              <StatCard label="Pending"  value={stats.pending}  color="#FFB84D" accent="rgba(255,184,77,0.25)"  delay={80}  />
              <StatCard label="Approved" value={stats.approved} color="#67E6E8" accent="rgba(103,230,232,0.25)" delay={160} />
              <StatCard label="Rejected" value={stats.rejected} color="#FF4D6A" accent="rgba(255,77,106,0.25)"  delay={240} />
            </View>
            <Text style={styles.statsNote}>All-time totals · pull down to refresh</Text>

            {/* Pending Section Header */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionEye}>PENDING REVIEW</Text>
                <Text style={styles.sectionTitle}>
                  {loading ? 'Loading...' : pendingApps.length > 0 ? `${pendingApps.length} app${pendingApps.length !== 1 ? 's' : ''} waiting` : 'All clear ✓'}
                </Text>
              </View>
              <Pressable onPress={loadData} style={({ pressed }) => [styles.refreshBtn, pressed && { opacity: 0.7 }]}>
                <Text style={styles.refreshBtnText}>↻  Refresh</Text>
              </Pressable>
            </View>

            {loading && (
              <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']} style={styles.loadingCard}>
                <Text style={styles.loadingText}>Loading apps...</Text>
              </LinearGradient>
            )}

            {!loading && pendingApps.length === 0 && (
              <LinearGradient colors={['rgba(103,230,232,0.08)', 'rgba(255,255,255,0.02)']} style={styles.emptyCard}>
                <View style={styles.emptyIconWrap}>
                  <Text style={styles.emptyIconText}>✓</Text>
                </View>
                <Text style={styles.emptyTitle}>All caught up!</Text>
                <Text style={styles.emptySub}>No apps waiting for review.{'\n'}Pull down to refresh.</Text>
              </LinearGradient>
            )}

            {!loading && pendingApps.map((app, index) => (
              <AppReviewCard
                key={app.id}
                app={app}
                index={index}
                onApprove={handleApprove}
                onReject={handleReject}
                actionLoading={actionLoading}
              />
            ))}

            {/* Live Strip */}
            <LinearGradient colors={['rgba(103,230,232,0.10)', 'rgba(255,255,255,0.02)']} style={styles.liveStrip}>
              <View style={styles.liveStripShine} />
              <View>
                <Text style={styles.liveStripLabel}>Apps live in marketplace</Text>
                <Text style={styles.liveStripValue}>{stats.approved} apps</Text>
              </View>
              <Pressable onPress={() => navigation.navigate('Apps')} style={({ pressed }) => [styles.viewAllBtn, pressed && { opacity: 0.7 }]}>
                <Text style={styles.viewAllText}>View all →</Text>
              </Pressable>
            </LinearGradient>

            {/* Quick Actions */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionEye}>QUICK ACTIONS</Text>
                <Text style={styles.sectionTitle}>Navigate</Text>
              </View>
            </View>
            <View style={styles.quickGrid}>
              <QuickCard label="All Apps"      sublabel="Browse marketplace"          emoji="🛒" accent="rgba(103,230,232,0.25)" onPress={() => navigation.navigate('Apps')} />
              <QuickCard label="Notifications" sublabel="View all alerts"             emoji="🔔" accent="rgba(168,85,247,0.25)"  onPress={() => navigation.navigate('AdminNotifications')} />
              <QuickCard label="Publish App"   sublabel="Add directly to marketplace" emoji="⚡" accent="rgba(168,85,247,0.22)"  onPress={() => navigation.navigate('UploadApp', { isAdmin: true })} />
              <QuickCard label="Marketplace"   sublabel="User home view"              emoji="🏠" accent="rgba(255,77,106,0.22)"  onPress={() => navigation.navigate('Home')} />
            </View>

            {/* Footer */}
            <LinearGradient colors={['rgba(255,255,255,0.04)', 'rgba(255,255,255,0.01)']} style={styles.footer}>
              <View style={styles.footerShine} />
              <Text style={styles.footerTitle}>Apps Marketplace</Text>
              <Text style={styles.footerSub}>Admin Panel · Pull down to refresh</Text>
            </LinearGradient>
          </ScrollView>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:    { flex: 1, backgroundColor: '#0E1420' },
  bg:          { flex: 1 },
  contentArea: { flex: 1 },
  scroll:         { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 56 },
  welcomeStrip:   { borderRadius: 18, borderWidth: 1, borderColor: 'rgba(168,85,247,0.22)', paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, overflow: 'hidden' },
  welcomeShine:   { position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, backgroundColor: 'rgba(168,85,247,0.32)' },
  welcomeLabel:   { color: 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: '600', marginBottom: 3 },
  welcomeName:    { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  liveRow:        { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(103,230,232,0.12)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.24)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  liveDot:        { width: 7, height: 7, borderRadius: 4, backgroundColor: '#67E6E8' },
  liveText:       { color: '#67E6E8', fontSize: 11, fontWeight: '800' },
  statsRow:       { flexDirection: 'row', gap: 10, marginBottom: 8 },
  statsNote:      { color: 'rgba(255,255,255,0.28)', fontSize: 11, marginBottom: 22, paddingHorizontal: 2 },
  sectionHeader:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
  sectionEye:     { color: '#67E6E8', fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
  sectionTitle:   { color: '#FFFFFF', fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  refreshBtn:     { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' },
  refreshBtnText: { color: '#67E6E8', fontSize: 12, fontWeight: '700' },
  loadingCard:    { borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', paddingVertical: 28, alignItems: 'center', marginBottom: 14 },
  loadingText:    { color: '#67E6E8', fontSize: 14, fontWeight: '600' },
  emptyCard:      { borderRadius: 22, borderWidth: 1, borderColor: 'rgba(103,230,232,0.16)', paddingVertical: 36, paddingHorizontal: 24, alignItems: 'center', marginBottom: 24 },
  emptyIconWrap:  { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(103,232,240,0.14)', borderWidth: 1, borderColor: 'rgba(103,232,240,0.28)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  emptyIconText:  { color: '#67E6E8', fontSize: 22, fontWeight: '800' },
  emptyTitle:     { color: '#FFFFFF', fontSize: 18, fontWeight: '800', marginBottom: 6 },
  emptySub:       { color: 'rgba(255,255,255,0.45)', fontSize: 13, textAlign: 'center', lineHeight: 19 },
  liveStrip:      { borderRadius: 18, borderWidth: 1, borderColor: 'rgba(103,230,232,0.20)', paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22, overflow: 'hidden' },
  liveStripShine: { position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, backgroundColor: 'rgba(103,230,232,0.24)' },
  liveStripLabel: { color: 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: '600', marginBottom: 3 },
  liveStripValue: { color: '#67E6E8', fontSize: 17, fontWeight: '800' },
  viewAllBtn:     { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: 'rgba(103,230,232,0.10)', borderWidth: 1, borderColor: 'rgba(103,230,232,0.26)' },
  viewAllText:    { color: '#67E6E8', fontSize: 12, fontWeight: '700' },
  quickGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  footer:         { borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', paddingVertical: 18, alignItems: 'center', overflow: 'hidden' },
  footerShine:    { position: 'absolute', top: 0, left: '20%', right: '20%', height: 1, backgroundColor: 'rgba(255,255,255,0.10)' },
  footerTitle:    { color: 'rgba(255,255,255,0.52)', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  footerSub:      { color: 'rgba(255,255,255,0.25)', fontSize: 11 },
});