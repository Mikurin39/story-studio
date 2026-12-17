// 一度開けば電波がなくても使えるようにする。画面は毎回新しいものを優先する
const C = 'story-v2'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('story-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return
  const save = (r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then((x) => x.put(e.request, c))) } return r }
  e.respondWith(u.pathname.includes('/assets/') ? caches.match(e.request).then((h) => h || fetch(e.request).then(save)) : fetch(e.request).then(save).catch(() => caches.match(e.request, { ignoreSearch: true })))
})
