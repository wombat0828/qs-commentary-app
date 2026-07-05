// src/utils/pronouns.js
//
// フレーズのデータは基本的に "He" を主語にして書かれています（phrases.js参照）。
// この関数は、表示する直前に He/She/They へ変換します。
//
// もしフレーズに genderVariants（{he, she, neutral}の完成した英文）があれば、
// 機械変換はせず、そちらをそのまま使います。不自然な変換を避けるための逃げ道です。

// 単語単位で置き換えるためのテーブル。大文字小文字のパターンごとに用意しておく。
const REPLACEMENTS = {
  she: { he: "she", his: "her", him: "her" },
  neutral: { he: "they", his: "their", him: "them" }
};

// "He" のように先頭大文字、"he" のように小文字、両方に対応する
function applyCase(replacement, original) {
  if (original[0] === original[0].toUpperCase()) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

export function applyPronoun(phrase, mode) {
  // mode: "he" | "she" | "neutral"

  if (phrase.genderVariants && phrase.genderVariants[mode]) {
    return phrase.genderVariants[mode];
  }

  if (mode === "he") {
    // データ自体がheベースなので変換不要
    return phrase.english;
  }

  const table = REPLACEMENTS[mode];
  if (!table) return phrase.english;

  // \b(he|his|him)\b を単語境界つきで置換（大文字小文字を区別しないが、置換後は元の大文字小文字パターンを維持）
  return phrase.english.replace(/\b(he|his|him)\b/gi, (match) => {
    const lower = match.toLowerCase();
    const replacement = table[lower];
    if (!replacement) return match;
    return applyCase(replacement, match);
  });
}
