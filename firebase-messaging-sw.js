/* Receives pushes while the site is closed. Keep this file next to index.html. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyCeQs1LJeK5MW1fkULJFmTJ7t_EUZdms1I',
  authDomain: 'games-logs.firebaseapp.com',
  projectId: 'games-logs',
  messagingSenderId: '203205160510',
  appId: '1:203205160510:web:2ace18264b05d8bb502b6f'
});
/* Messages that carry a "notification" are shown by the Firebase SDK itself. */
firebase.messaging();
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && (e.notification.data.FCM_MSG && e.notification.data.FCM_MSG.notification && e.notification.data.FCM_MSG.notification.click_action)) || self.registration.scope;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if ('focus' in c) return c.focus();
    return clients.openWindow(url);
  }));
});
