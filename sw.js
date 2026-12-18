// Sinyal — Canlı Konum Ağı — Service Worker
// Bu dosya sadece PWA'nın "yüklenebilir" sayılması için gereken minimum
// service worker'dır. Bilinçli olarak hiçbir şeyi önbelleğe almıyor —
// uygulama zaten canlı internet bağlantısına (Firebase) ihtiyaç duyuyor,
// bu yüzden eski/bayat bir sürümü önbellekten göstermek yerine her zaman
// ağdan taze veri çekilmesini sağlıyoruz.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Kasıtlı olarak boş bırakıldı: tarayıcının normal ağ davranışına
  // müdahale etmiyoruz. Bu dinleyicinin var olması, Chrome/Edge'in
  // "yüklenebilir PWA" saymasının teknik şartlarından biridir.
});
