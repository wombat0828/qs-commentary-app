// src/data/openingTemplates.js
//
// 通常のフレーズ（phrases.js）とは違い、こちらは「穴埋めテンプレート」です。
// english / japanese の中にある [HEAT_NUMBER] のような [ ] で囲まれた部分が、
// 画面上の入力欄と連動して自動的に置き換わります。

export const OPENING_TEMPLATES = [
  {
    id: "opening-01",
    situation: "New Heat",
    english:
      "Welcome back. We are ready for Heat [HEAT_NUMBER] of the [ROUND], with [MINUTES] minutes on the clock.",
    japanese:
      "中継に戻ります。これから[ROUND]のヒート[HEAT_NUMBER]、試合時間は[MINUTES]分です。",
    variables: ["HEAT_NUMBER", "ROUND", "MINUTES"]
  },
  {
    id: "opening-02",
    situation: "Athlete vs Athlete",
    english:
      "In the water for this one, [ATHLETE_1] up against [ATHLETE_2].",
    japanese: "この一戦は[ATHLETE_1]と[ATHLETE_2]の対戦です。",
    variables: ["ATHLETE_1", "ATHLETE_2"]
  },
  {
    id: "opening-03",
    situation: "Conditions Update",
    english:
      "Conditions out there right now, [CONDITIONS], with [TIME_REMAINING] left on the heat clock.",
    japanese:
      "現在のコンディションは[CONDITIONS]、ヒートの残り時間は[TIME_REMAINING]です。",
    variables: ["CONDITIONS", "TIME_REMAINING"]
  },
  {
    id: "opening-04",
    situation: "Required Score",
    english:
      "[ATHLETE_1] now needs a [REQUIRED_SCORE] to move into the lead with [TIME_REMAINING] remaining.",
    japanese:
      "[ATHLETE_1]は残り[TIME_REMAINING]で首位に立つために[REQUIRED_SCORE]が必要です。",
    variables: ["ATHLETE_1", "REQUIRED_SCORE", "TIME_REMAINING"]
  },
  {
    id: "opening-05",
    situation: "Four-Athlete Heat",
    english:
      "Four in the water for Heat [HEAT_NUMBER], [ATHLETE_1], [ATHLETE_2], [ATHLETE_3] and [ATHLETE_4].",
    japanese:
      "ヒート[HEAT_NUMBER]は4人制、[ATHLETE_1]、[ATHLETE_2]、[ATHLETE_3]、[ATHLETE_4]です。",
    variables: ["HEAT_NUMBER", "ATHLETE_1", "ATHLETE_2", "ATHLETE_3", "ATHLETE_4"]
  },
  {
    id: "opening-06",
    situation: "Event Introduction",
    english:
      "Welcome to [EVENT], and we are into the [ROUND] here with the clock reading [MINUTES] minutes.",
    japanese:
      "[EVENT]へようこそ。ここからは[ROUND]、試合時間は[MINUTES]分です。",
    variables: ["EVENT", "ROUND", "MINUTES"]
  }
];
