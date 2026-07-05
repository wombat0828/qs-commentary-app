// src/utils/search.js
//
// ここでは「検索文字を受け取って、順位づけされたフレーズの配列を返す」ことだけを行います。
// 画面の描画（DOM操作）は一切しません。こうしておくと、
// 「検索がおかしい」ときに見るべきファイルがここだけになり、原因を探しやすくなります。

// 1つのフレーズが、検索ワードとどれくらい一致しているかを点数化する。
// 一致していなければ -1 を返す（= 結果に出さない）。
function scorePhrase(phrase, queryLower, words) {
  const english = phrase.english.toLowerCase();
  const japanese = (phrase.japanese || "").toLowerCase();
  const keywords = (phrase.keywords || []).map((k) => k.toLowerCase());
  const category = (phrase.category || "").toLowerCase();
  const subcategory = (phrase.subcategory || "").toLowerCase();

  const combined = [english, japanese, ...keywords, category, subcategory].join(" | ");

  // 複数単語の場合、すべての単語がどこかに含まれていることを最低条件とする
  const allWordsPresent = words.every((w) => combined.includes(w));
  if (!allWordsPresent) return -1;

  let score = 0;

  // 優先度1: 英文の完全一致
  if (english === queryLower) score += 100;
  // 優先度2: 英文の前方一致
  else if (english.startsWith(queryLower)) score += 90;
  // 英文のどこかに丸ごと含まれる（完全一致・前方一致ではないが強い一致）
  else if (english.includes(queryLower)) score += 60;

  // 単語ごとの一致もスコアに加える（部分一致・複数単語対応）
  for (const w of words) {
    if (keywords.some((k) => k.includes(w))) score += 20; // 優先度3: キーワード一致
    if (japanese.includes(w)) score += 10; // 優先度4: 日本語訳一致
    if (category.includes(w) || subcategory.includes(w)) score += 5; // 優先度5: カテゴリー一致
    if (english.includes(w)) score += 8;
  }

  return score;
}

// phrases: フレーズの配列
// query: 検索欄に入力された文字列
export function searchPhrases(phrases, query) {
  const q = query.trim().toLowerCase();
  if (!q) return phrases;

  const words = q.split(/\s+/).filter(Boolean);

  return phrases
    .map((phrase) => ({ phrase, score: scorePhrase(phrase, q, words) }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.phrase);
}
