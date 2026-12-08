// Generato da genera_sito_quiz.py: non modificare a mano.
const CACHE = 'quiz-75e81fa0ef9f';
const FILE = ["./", "index.html", "manifest.webmanifest", "icona-180.png", "icona-512.png", "quiz_adolescenza.html", "quiz_bruner.html", "quiz_comportamentismo.html", "quiz_generale.html", "quiz_intelligenza.html", "quiz_linguaggio.html", "quiz_metacognizione.html", "quiz_metodologie.html", "quiz_personalita.html", "quiz_piaget.html", "quiz_psicologia_integrazione.html", "quiz_stili_ambienti.html", "quiz_storia_pedagogia.html", "quiz_sviluppo.html", "quiz_vygotskij.html"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
