// src/utils/similar.js
//
// 「似た表現」と「別の言い方（ランダム表示）」のロジックをまとめたファイルです。

// 同じsubcategory・同じtype・共通キーワードを基準に、似ているフレーズを探す
export function findSimilarPhrases(phrase, allPhrases, limit = 5) {
  const candidates = allPhrases.filter((p) => p.id !== phrase.id);

  const scored = candidates.map((p) => {
    let score = 0;
    if (p.subcategory === phrase.subcategory) score += 3;
    if (p.type === phrase.type) score += 2;

    const sharedKeywords = (p.keywords || []).filter((k) =>
      (phrase.keywords || []).includes(k)
    );
    score += sharedKeywords.length;

    return { phrase: p, score };
  });

  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.phrase);
}

// 「別の言い方」ボタン用: 同じsubcategoryからランダムに1件選ぶ。
// 直近使ったフレーズ（recentIds）は優先度を下げる = できるだけ避ける。
export function pickRandomAlternative(phrase, allPhrases, recentIds = []) {
  const sameSubcategory = allPhrases.filter(
    (p) => p.subcategory === phrase.subcategory && p.id !== phrase.id
  );
  if (sameSubcategory.length === 0) return null;

  const notRecent = sameSubcategory.filter((p) => !recentIds.includes(p.id));
  const pool = notRecent.length > 0 ? notRecent : sameSubcategory;

  return pool[Math.floor(Math.random() * pool.length)];
}
