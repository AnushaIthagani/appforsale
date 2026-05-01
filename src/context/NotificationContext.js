


// import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
// import {
//   fetchUserNotificationsApi,
// } from '../utils/apiService';

// const NotificationContext = createContext(null);

// function createLocalNotification(title, message, type = 'info') {
//   return {
//     id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
//     title,
//     message,
//     type,
//     read: false,
//     createdAt: new Date().toISOString(),
//   };
// }

// export function NotificationProvider({ children }) {
//   const [notifications, setNotifications] = useState([]);

//   useEffect(() => {
//     loadNotifications();
//   }, []);

//   // ✅ USER notifications మాత్రమే fetch — role="USER" filter backend లో చేస్తోంది
//   const loadNotifications = async () => {
//     try {
//       const data = await fetchUserNotificationsApi();
//       setNotifications(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.log('loadNotifications error:', error);
//       setNotifications([]);
//     }
//   };

//   // ✅ App submit అయినప్పుడు local notification add చేస్తాం
//   // Backend కి notification పంపం — backend /upload endpoint లోనే
//   // ADMIN notification save అవుతోంది automatically
//   // USER కి notification backend approve/reject లో save అవుతోంది
//   const addNotification = (title, message, type = 'info') => {
//     const item = createLocalNotification(title, message, type);
//     setNotifications((prev) => [item, ...prev]);
//     // ✅ Backend కి పంపడం లేదు — backend లోనే handle అవుతోంది
//   };

//   const markAsRead = (id) => {
//     setNotifications((prev) =>
//       prev.map((item) => item.id === id ? { ...item, read: true } : item)
//     );
//   };

//   const markAllAsRead = () => {
//     setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
//   };

//   const removeNotification = (id) => {
//     setNotifications((prev) => prev.filter((item) => item.id !== id));
//   };

//   const clearAllNotifications = () => setNotifications([]);

//   const unreadCount = useMemo(
//     () => notifications.filter((item) => !item.read).length,
//     [notifications]
//   );

//   return (
//     <NotificationContext.Provider value={{
//       notifications, unreadCount, addNotification,
//       markAsRead, markAllAsRead, removeNotification, clearAllNotifications,
//     }}>
//       {children}
//     </NotificationContext.Provider>
//   );
// }

// export function useNotifications() {
//   const context = useContext(NotificationContext);
//   if (!context) throw new Error('useNotifications must be used inside NotificationProvider');
//   return context;
// }


import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  fetchUserNotificationsApi,
  markUserNotificationsReadApi,
} from '../utils/apiService';

const NotificationContext = createContext(null);

function createLocalNotification(title, message, type = 'info') {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    message,
    type,
    isRead: false,
    read: false,
    createdAt: new Date().toISOString(),
  };
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  // ✅ USER notifications fetch — role="USER" backend లో filter అవుతుంది
  const loadNotifications = async () => {
    try {
      const data = await fetchUserNotificationsApi();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log('loadNotifications error:', error);
      setNotifications([]);
    }
  };

  // ✅ App submit అయినప్పుడు local notification add — backend handle చేస్తోంది
  const addNotification = (title, message, type = 'info') => {
    const item = createLocalNotification(title, message, type);
    setNotifications((prev) => [item, ...prev]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => item.id === id ? { ...item, isRead: true, read: true } : item)
    );
  };

  // ✅ KEY FIX — local state వెంటనే update + backend కి పంపు
  // email pass చేయాలి — user specific notifications mark అవుతాయి
  const markAllAsRead = async (email) => {
    // Local state లో వెంటనే అన్నీ read గా mark చేయి → badge immediately disappear
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, isRead: true, read: true }))
    );
    // Backend లో కూడా mark read చేయి
    try {
      await markUserNotificationsReadApi(email);
    } catch (e) {
      console.log('markAllAsRead backend error:', e);
    }
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAllNotifications = () => setNotifications([]);

  // ✅ isRead (backend field) మరియు read (local field) రెండూ check చేయి
  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.isRead && !item.read).length,
    [notifications]
  );

  return (
    <NotificationContext.Provider value={{
      notifications, unreadCount, addNotification,
      markAsRead, markAllAsRead, removeNotification,
      clearAllNotifications, loadNotifications,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotifications must be used inside NotificationProvider');
  return context;
}