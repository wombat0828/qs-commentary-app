// src/utils/storage.js
//
// localStorage は「ブラウザの中にある、アプリ専用の小さな保存箱」です。
// ここに保存したデータは、ページを閉じても・再読み込みしても残り続けます
// （ただし「ブラウザの閲覧データを削除」をすると消えます。サーバーには一切送られません）。
//
// この関数群を経由することで、他のファイルは
// 「JSON.parseに失敗したらどうするか」のような細かい心配をしなくて済みます。

const PREFIX = "qsapp:";

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[storage] failed to load "${key}", using fallback`, err);
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (err) {
    console.warn(`[storage] failed to save "${key}"`, err);
  }
}

export const storage = {
  // アプリの画面状態（最後に選んだカテゴリー、検索ワードなど）
  loadState: () =>
    load("state", {
      category: "All",
      subcategory: "All",
      search: "",
      pronoun: "neutral",
      favoritesOnly: false,
      activeTab: "search" // "search" | "admin" | "opening"
    }),
  saveState: (state) => save("state", state),

  // お気に入りのフレーズID一覧
  loadFavorites: () => load("favorites", []),
  saveFavorites: (arr) => save("favorites", arr),

  // 最近使った（コピーした）フレーズID一覧。先頭が最新。
  loadRecent: () => load("recent", []),
  saveRecent: (arr) => save("recent", arr),

  // アプリ内の管理画面から追加/編集したフレーズ（サンプルデータとは別に保存する）
  loadCustomPhrases: () => load("customPhrases", []),
  saveCustomPhrases: (arr) => save("customPhrases", arr)
};
