self.addEventListener('push', function(event) {
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification('TinTon - Simu Inaingia', {
      body: data.name + ' anakupigia...',
      icon: 'icon-192.png',
      vibrate: [200, 100, 200],
      sound: 'ring.mp3',
      requireInteraction: true,
      actions: [
        {action: 'answer', title: 'Pokea'},
        {action: 'decline', title: 'Kataa'}
      ]
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow('./index.html'));
});
