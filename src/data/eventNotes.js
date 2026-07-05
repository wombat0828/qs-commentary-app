// src/data/eventNotes.js
//
// ここは「今大会だけ」の情報を入れる場所です。phrases.js（ずっと使い回す実況フレーズ）とは
// 完全に別ファイルにしてあります。理由は2つ：
//   1. 大会が終わったら、このファイルの中身だけ入れ替えれば次の大会に使い回せる
//   2. アプリの画面上でも category が "Event Information" になるので、
//      検索・カテゴリータブで他のフレーズと混ざらない
//
// 次の大会用に差し替えたいときは、このファイルの中身をまるごと書き換えるか、
// Claudeに「次の大会は◯◯、フォーマットはこれ」と伝えて新しいeventNotes.jsを作ってもらってください。

export const EVENT_NOTES = [
  {
    id: "ei-siheung-001",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "This is a Qualifying Series 6000 event, with a field of 128 athletes, 80 men and 48 women.",
    japanese: "今大会はQS6000として開催され、出場選手は128名、男子80名・女子48名です。",
    keywords: ["QS6000", "field", "competitors", "format"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-002",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "That works out to 39 men's heats and 23 women's heats, 62 heats across the event.",
    japanese: "内訳は男子39ヒート、女子23ヒート、大会全体で62ヒートになります。",
    keywords: ["heats", "format", "schedule"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-003",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "This event runs at Siheung Wave Park, a Wave Garden pool, the same technology used at other stops on tour.",
    japanese: "会場はシフンウェーブパーク、他のツアーの大会でも使われているウェーブガーデン方式のプールです。",
    keywords: ["venue", "wave pool", "wave garden"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-004",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "Through the early rounds here, it's four-person heats, four rides each, with the best two scores counting.",
    japanese: "序盤のラウンドは4人制ヒート、各選手4本のライドで、上位2本のスコアが合計されます。",
    keywords: ["format", "opening round", "four rides", "best two"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-005",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "Once we reach the finals, it moves to six rides per surfer, still counting the best two.",
    japanese: "決勝ラウンドからは1選手6本のライドに増えますが、上位2本のカウントは変わりません。",
    keywords: ["format", "finals", "six rides"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-006",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "Every set here produces five waves, but only the second and fourth are surfed, that's how they keep space for judging between rides.",
    japanese: "1セットにつき5本の波が来ますが、実際に乗るのは2本目と4本目のみ。これはジャッジのための間隔を確保するためです。",
    keywords: ["set", "wave allocation", "judging gap", "pool format"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-007",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "If a surfer misses their allocated wave here, they need to clear the way immediately for whoever is up next.",
    japanese: "割り当てられた波を逃した場合、選手はすぐに次の選手のためにコースを空けなければなりません。",
    keywords: ["allocated wave", "rule", "interference"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-008",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "Last year's QS6000 title here went to Ketut Agus of Indonesia, with a 17.77 total in the final.",
    japanese: "昨年のQS6000優勝は、決勝で17.77をマークしたインドネシアのケトゥ・アグス選手でした。",
    keywords: ["2025 results", "champion", "Ketut Agus"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-009",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "Kei Kobayashi was runner-up here last year, and he is back as one of the favorites this time around.",
    japanese: "小林敬選手は昨年ここで準優勝しており、今回も優勝候補の一人として戻ってきています。",
    keywords: ["2025 results", "Kei Kobayashi", "returning athlete"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-010",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "On the women's side, Nanaho Tsuzuki took last year's title with a 16.93, backhand airs in that final.",
    japanese: "女子は昨年、都築南穂選手がバックハンドのエアーを決めて16.93で優勝しています。",
    keywords: ["2025 results", "Nanaho Tsuzuki", "women's champion"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-011",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "This is stop number two on the Bonsoy Asia Super Series, with the leader jersey back on the line.",
    japanese: "今大会はBonsoy Asia Super Seriesの第2戦、リーダージャージーがかかった大会でもあります。",
    keywords: ["Bonsoy Asia Super Series", "leader jersey", "series"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-012",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "Coming into this event, Kei Kobayashi and Cocona Kawase are the ones wearing that Bonsoy Asia Super Series leader jersey.",
    japanese: "現在このBonsoy Asia Super Seriesのリーダージャージーを着用しているのは、小林敬選手と河瀬心心奈選手です。",
    keywords: ["Bonsoy Asia Super Series", "leader jersey", "Kei Kobayashi", "Cocona Kawase"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-013",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "That leader jersey carries real stakes, a five thousand dollar bonus for whoever tops the Asia Regional Rankings at season's end.",
    japanese: "このリーダージャージーには実質的な賞金も懸かっていて、シーズン終了時にアジア地域ランキング首位の選手に5,000ドルのボーナスが用意されています。",
    keywords: ["Bonsoy Asia Super Series", "prize", "rankings", "season end"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "ei-siheung-014",
    category: "Event Information",
    subcategory: "Siheung Korea Open QS6000",
    english: "This event is presented with partners including O'Neill, Kia, LG gram and Pocari Sweat, among others.",
    japanese: "今大会はO'Neill、Kia、LG gram、Pocari Sweatなどのパートナー企業のもとで開催されています。",
    keywords: ["partners", "sponsors", "event information"],
    type: "Filler",
    length: "standard",
    gender: "neutral",
    favorite: false
  }
];
