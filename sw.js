// sw.js
//
// Service Worker = ブラウザとネットワークの間に立つ「代理人」のようなスクリプトです。
// 一度読み込んだファイルをキャッシュ（保存）しておき、電波が悪い/圏外のときは
// キャッシュから返すことで、アプリの表示自体は止まらないようにします。
//
// ファイルの中身を変更したときは、下の CACHE_NAME の数字を上げてください
// （例 "qs-app-v1" → "qs-app-v2"）。そうしないと、古いキャッシュが使われ続けて
// 変更が反映されないことがあります。

const CACHE_NAME = "qs-app-v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./icons/icon.svg",
  "./src/app.js",
  "./src/data/phrases.js",
  "./src/data/eventNotes.js",
  "./src/data/openingTemplates.js",
  "./src/utils/storage.js",
  "./src/utils/pronouns.js",
  "./src/utils/search.js",
  "./src/utils/similar.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

// キャッシュ優先。キャッシュになければネットワークから取りに行き、成功したら次回用にキャッシュへ保存する。
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          // Google FontsなどこのSWが管理していないオリジンも、成功したら一緒にキャッシュしておく
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // オフラインかつキャッシュにも無い場合はここに来る（例: 初回アクセス時にオフライン）
          return cached;
        });
    })
  );
});
