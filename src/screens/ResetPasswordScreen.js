// import React, { useState, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   StyleSheet,
//   Alert,
//   SafeAreaView,
//   StatusBar,
//   Animated,
//   ActivityIndicator,
// } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import { resetPasswordApi } from '../utils/apiService';

// export default function ResetPasswordScreen({ navigation, route }) {
//   const { email } = route.params;

//   const [newPassword, setNewPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [showNew, setShowNew] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const slideAnim = useRef(new Animated.Value(120)).current;
//   const fadeAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 900,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   const match =
//     confirmPassword.length > 0 && newPassword === confirmPassword;

//   const handleUpdate = async () => {
//     if (!newPassword || !confirmPassword) {
//       Alert.alert('Error', 'Fill all fields');
//       return;
//     }
//     if (!match) {
//       Alert.alert('Error', 'Passwords not matching');
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await resetPasswordApi(email, newPassword);

//       Alert.alert('Success', res.message, [
//         { text: 'Login', onPress: () => navigation.navigate('SignIn') },
//       ]);
//     } catch (err) {
//       Alert.alert('Error', err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="light-content" backgroundColor="#141B27" />

//       <LinearGradient
//         colors={['#141B27', '#212C3D', '#182130']}
//         style={styles.container}
//       >
//         <Animated.View
//           style={[
//             styles.card,
//             {
//               opacity: fadeAnim,
//               transform: [{ translateY: slideAnim }],
//             },
//           ]}
//         >
//           {/* 🔐 Icon */}
//           <View style={styles.iconWrap}>
//             <Text style={styles.iconText}>🔒</Text>
//           </View>

//           <Text style={styles.title}>Reset Password</Text>
//           <Text style={styles.subtitle}>
//             Enter your new password below
//           </Text>

//           {/* New Password */}
//           <View style={styles.inputWrap}>
//             <TextInput
//               placeholder="New Password"
//               placeholderTextColor="#aaa"
//               secureTextEntry={!showNew}
//               value={newPassword}
//               onChangeText={setNewPassword}
//               style={styles.input}
//             />
//             <Pressable onPress={() => setShowNew(!showNew)}>
//               <Text style={styles.eye}>{showNew ? '🙈' : '👁️'}</Text>
//             </Pressable>
//           </View>

//           {/* Confirm Password */}
//           <View
//             style={[
//               styles.inputWrap,
//               match && styles.inputSuccess,
//               confirmPassword && !match && styles.inputError,
//             ]}
//           >
//             <TextInput
//               placeholder="Confirm Password"
//               placeholderTextColor="#aaa"
//               secureTextEntry={!showConfirm}
//               value={confirmPassword}
//               onChangeText={setConfirmPassword}
//               style={styles.input}
//             />
//             <Pressable onPress={() => setShowConfirm(!showConfirm)}>
//               <Text style={styles.eye}>{showConfirm ? '🙈' : '👁️'}</Text>
//             </Pressable>
//           </View>

//           {/* Match text */}
//           {match && <Text style={styles.success}>Passwords match</Text>}
//           {confirmPassword && !match && (
//             <Text style={styles.error}>Passwords do not match</Text>
//           )}

//           {/* Button */}
//           <Pressable onPress={handleUpdate} disabled={!match}>
//             <LinearGradient
//               colors={['#4DEBFF', '#4DEBFF', '#4DEBFF']}
//               style={[
//                 styles.button,
//                 !match && { opacity: 0.5 },
//               ]}
//             >
//               {loading ? (
//                 <ActivityIndicator color="#fff" />
//               ) : (
//                 <Text style={styles.buttonText}>Update Password</Text>
//               )}
//             </LinearGradient>
//           </Pressable>

//           <Pressable onPress={() => navigation.goBack()}>
//             <Text style={styles.back}>← Back</Text>
//           </Pressable>
//         </Animated.View>
//       </LinearGradient>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: { flex: 1, backgroundColor: '#141B27' },
//   container: { flex: 1, justifyContent: 'center', padding: 20 },

//   card: {
//     backgroundColor: 'rgba(255,255,255,0.05)',
//     borderRadius: 24,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.1)',
//   },

//   iconWrap: {
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   iconText: { fontSize: 30 },

//   title: {
//     fontSize: 24,
//     fontWeight: '800',
//     color: '#fff',
//   },
//   subtitle: {
//     color: '#aaa',
//     marginBottom: 20,
//   },

//   inputWrap: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderRadius: 14,
//     borderWidth: 1,
//     borderColor: '#67E6E8',
//     marginBottom: 12,
//     paddingHorizontal: 10,
//   },
//   input: {
//     flex: 1,
//     height: 50,
//     color: '#fff',
//   },
//   eye: { fontSize: 18 },

//   inputSuccess: { borderColor: '#4CAF50' },
//   inputError: { borderColor: '#FF5252' },

//   success: { color: '#4CAF50', marginBottom: 10 },
//   error: { color: '#FF5252', marginBottom: 10 },

//   button: {
//     padding: 14,
//     borderRadius: 14,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: '800',
//   },

//   back: {
//     marginTop: 15,
//     textAlign: 'center',
//     color: '#67E6E8',
//   },
// });

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { resetPasswordApi } from '../utils/apiService';

// ─────────────────────────────────────────────
// Web-Compatible Neat Alert Modal
// ─────────────────────────────────────────────
function WebAlert({ visible, type, title, message, buttons, onClose }) {
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim,  { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }),
      ]).start();
    } else {
      scaleAnim.setValue(0.85);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  if (!visible) return null;

  const isSuccess = type === 'success';
  const accentColor = isSuccess ? '#4ADE80' : '#FF6B6B';
  const resolvedButtons = buttons && buttons.length > 0
    ? buttons
    : [{ text: 'OK', onPress: onClose }];

  return (
    <Modal transparent animationType="none" visible={visible} onRequestClose={onClose}>
      <Animated.View style={[alertStyles.overlay, { opacity: fadeAnim }]}>
        <Animated.View style={[alertStyles.box, { transform: [{ scale: scaleAnim }], borderColor: `${accentColor}33` }]}>

          {/* Accent Bar */}
          <View style={[alertStyles.accentBar, { backgroundColor: accentColor }]} />

          {/* Icon Circle */}
          <View style={[alertStyles.iconCircle, { backgroundColor: `${accentColor}18` }]}>
            <Text style={alertStyles.iconText}>
              {isSuccess ? '✅' : '⚠️'}
            </Text>
          </View>

          {/* Title */}
          <Text style={alertStyles.title}>{title}</Text>

          {/* Message */}
          <Text style={alertStyles.message}>{message}</Text>

          {/* Divider */}
          <View style={alertStyles.divider} />

          {/* Buttons */}
          <View style={alertStyles.buttonRow}>
            {resolvedButtons.map((btn, index) => (
              <Pressable
                key={index}
                onPress={() => {
                  onClose();
                  btn.onPress && btn.onPress();
                }}
                style={({ pressed }) => [
                  alertStyles.button,
                  resolvedButtons.length > 1 && index < resolvedButtons.length - 1 && alertStyles.buttonBorder,
                  pressed && { backgroundColor: `${accentColor}18` },
                ]}
              >
                <Text style={[alertStyles.buttonText, { color: accentColor }]}>
                  {btn.text}
                </Text>
              </Pressable>
            ))}
          </View>

        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const alertStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 36,
  },
  box: {
    width: '100%',
    maxWidth: 310,
    backgroundColor: '#161F30',
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 28,
  },
  accentBar:  { height: 4, width: '100%' },
  iconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  iconText:   { fontSize: 30 },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  message: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 24,
    marginBottom: 22,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  buttonRow: { flexDirection: 'row' },
  button: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonBorder: {
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.07)',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

// ─────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────
export default function ResetPasswordScreen({ navigation, route }) {
  const { email } = route.params;

  const [newPassword, setNewPassword]         = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew]                 = useState(false);
  const [showConfirm, setShowConfirm]         = useState(false);
  const [loading, setLoading]                 = useState(false);

  // ── Alert State ──
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertType, setAlertType]       = useState('error');
  const [alertTitle, setAlertTitle]     = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertButtons, setAlertButtons] = useState([]);

  const showAlert = (type, title, message, buttons = []) => {
    setAlertType(type);
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertButtons(buttons);
    setAlertVisible(true);
  };

  const slideAnim = useRef(new Animated.Value(120)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      Animated.timing(fadeAnim,  { toValue: 1, duration: 900, useNativeDriver: true }),
    ]).start();
  }, []);

  const match = confirmPassword.length > 0 && newPassword === confirmPassword;

  const handleUpdate = async () => {
    if (!newPassword || !confirmPassword) {
      showAlert('error', 'Missing Fields', 'Please fill in all fields.');
      return;
    }
    if (!match) {
      showAlert('error', 'Mismatch', 'Passwords do not match. Please try again.');
      return;
    }

    try {
      setLoading(true);
      const res = await resetPasswordApi(email, newPassword);
      showAlert('success', 'Password Updated!', res.message || 'Your password has been reset successfully.', [
        { text: 'Login', onPress: () => navigation.navigate('SignIn') },
      ]);
    } catch (err) {
      showAlert('error', 'Update Failed', err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#141B27" />

      {/* ── Web-Compatible Alert Modal ── */}
      <WebAlert
        visible={alertVisible}
        type={alertType}
        title={alertTitle}
        message={alertMessage}
        buttons={alertButtons}
        onClose={() => setAlertVisible(false)}
      />

      <LinearGradient
        colors={['#141B27', '#212C3D', '#182130']}
        style={styles.container}
      >
        <Animated.View
          style={[
            styles.card,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* 🔐 Icon */}
          <View style={styles.iconWrap}>
            <Text style={styles.iconText}>🔒</Text>
          </View>

          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>Enter your new password below</Text>

          {/* New Password */}
          <View style={styles.inputWrap}>
            <TextInput
              placeholder="New Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showNew}
              value={newPassword}
              onChangeText={setNewPassword}
              style={styles.input}
            />
            <Pressable onPress={() => setShowNew(!showNew)}>
              <Text style={styles.eye}>{showNew ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>

          {/* Confirm Password */}
          <View
            style={[
              styles.inputWrap,
              match && styles.inputSuccess,
              confirmPassword && !match && styles.inputError,
            ]}
          >
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={styles.input}
            />
            <Pressable onPress={() => setShowConfirm(!showConfirm)}>
              <Text style={styles.eye}>{showConfirm ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>

          {/* Match text */}
          {match && <Text style={styles.success}>✓ Passwords match</Text>}
          {confirmPassword && !match && (
            <Text style={styles.error}>✗ Passwords do not match</Text>
          )}

          {/* Button */}
          <Pressable onPress={handleUpdate} disabled={!match || loading}>
            <LinearGradient
              colors={['#4DEBFF', '#4DEBFF', '#4DEBFF']}
              style={[styles.button, (!match || loading) && { opacity: 0.5 }]}
            >
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.buttonText}>Update Password</Text>
              }
            </LinearGradient>
          </Pressable>

          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </Pressable>

        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:  { flex: 1, backgroundColor: '#141B27' },
  container: { flex: 1, justifyContent: 'center', padding: 20 },

  card: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  iconWrap:  { alignItems: 'center', marginBottom: 10 },
  iconText:  { fontSize: 30 },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
  },
  subtitle: {
    color: '#aaa',
    marginBottom: 20,
  },

  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#67E6E8',
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  input:        { flex: 1, height: 50, color: '#fff' },
  eye:          { fontSize: 18 },
  inputSuccess: { borderColor: '#4CAF50' },
  inputError:   { borderColor: '#FF5252' },
  success:      { color: '#4CAF50', marginBottom: 10, fontSize: 13, fontWeight: '600' },
  error:        { color: '#FF5252', marginBottom: 10, fontSize: 13, fontWeight: '600' },

  button: {
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '800',
  },

  back: {
    marginTop: 15,
    textAlign: 'center',
    color: '#67E6E8',
  },
});