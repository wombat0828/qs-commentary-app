// src/data/phrases.js
//
// これは「フレーズの中身」だけを持つファイルです。画面の見た目やロジックは一切書きません。
// こうしておくと、将来PDFからJSON化したフレーズを丸ごと差し替えても、
// アプリのコード（app.jsなど）は一切触らずに済みます。
//
// 各フレーズの形（フィールド）は以下の通りです：
//   id            : 他と絶対に被らない文字列。検索結果の重複判定やお気に入り保存に使う。
//   category      : 大カテゴリー（例 "Technical Commentary"）
//   subcategory   : 小カテゴリー（例 "Carving"）
//   english       : 実況で読み上げる英文（heを主語にして書いておき、表示時にHe/She/Theyへ変換する）
//   japanese      : 日本語訳（意味の確認用）
//   keywords      : 検索に引っかかるキーワードの配列
//   type          : Action / Quality / Effect / Situation / Analysis / Transition / Opening / Filler
//   length        : "short" | "standard" | "technical" | "narrative"（実況としての長さ分類）
//   gender        : "neutral" のみ使用（英文自体はheで統一し、変換で対応するため）
//   favorite      : 初期値は必ずfalse（お気に入りはユーザーがアプリ内で切り替える）
//
// genderVariants を持たせると、自動変換ではなく「決め打ちの英文」を使えます。
// （機械変換だと不自然になる文だけ、ここに書けばOK）

export const PHRASES = [
  // ---------------- Technical Commentary : Ripping / Top Turn ----------------
  {
    id: "tc-top-001",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "He drives straight up into the lip and takes it head on.",
    japanese: "リップへまっすぐ向かい、正面から当てにいく",
    keywords: ["top turn", "lip", "vertical", "ripping"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-002",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "That is about as vertical as you will see through this section.",
    japanese: "このセクションでは、これ以上ないほど垂直に近いターン",
    keywords: ["vertical", "top turn", "section"],
    type: "Quality",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-003",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "He redirects hard off the top and throws a heavy fan of spray.",
    japanese: "トップで強く切り返し、重いスプレーを飛ばす",
    keywords: ["redirect", "spray", "top turn", "power"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-004",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english:
      "The key there was staying low into the pocket, which gave him the compression to explode off the top.",
    japanese: "ポケットで低い姿勢を保てたことで、トップでの爆発的な動きにつながった",
    keywords: ["compression", "pocket", "top turn", "explode"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-top-005",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "Full extension off the top there.",
    japanese: "トップで体を大きく伸ばしきる",
    keywords: ["top turn", "extension", "vertical"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-006",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "That is a hack, not a carve.",
    japanese: "弧を描くのではなく、鋭く切り込むターン",
    keywords: ["hack", "top turn", "sharp"],
    type: "Quality",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-007",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "He is picking his spot on the lip before he commits to the turn.",
    japanese: "ターンに入る前に、リップの当てる位置を見極めている",
    keywords: ["top turn", "lip", "positioning"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-008",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english: "The board almost stalls at the top before he redirects it back down the face.",
    japanese: "トップで一瞬板が止まりかけてから、フェイスへ切り返す",
    keywords: ["top turn", "stall", "redirect"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-009",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english:
      "He slows his rotation through the middle of the turn, which buys him the extra half second he needs to project off the top.",
    japanese: "ターン中盤で回転を意図的に緩めることで、トップでの押し出しに必要な余分な時間を作っている",
    keywords: ["rotation", "timing", "top turn"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-top-010",
    category: "Technical Commentary",
    subcategory: "Ripping / Top Turn",
    english:
      "Every top turn in this sequence has carried more commitment than the last, and it feels like he is building toward something bigger.",
    japanese: "このシークエンスのトップターンは徐々に踏み込みが強くなっていて、この先さらに大きな一撃に向かっている印象",
    keywords: ["sequence", "commitment", "top turn", "build"],
    type: "Analysis",
    length: "narrative",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Acceleration / Speed ----------------
  {
    id: "tc-speed-001",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "He is really starting to build speed through the middle of the face.",
    japanese: "フェイスの中間でスピードを乗せ始めている",
    keywords: ["speed", "build", "acceleration", "face"],
    type: "Situation",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-002",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "No loss of pace through that transition at all.",
    japanese: "その繋ぎでスピードを一切失っていない",
    keywords: ["speed", "maintain", "transition", "pace"],
    type: "Quality",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-003",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "He is pumping down the line, but not overdoing it, just enough to hold the speed.",
    japanese: "ラインを走りながらポンピングしているが、やりすぎずスピード維持に留めている",
    keywords: ["pump", "speed", "control", "line"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-004",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "There is more push behind these sets now, and he is using every bit of it.",
    japanese: "セットに以前より力が出てきていて、それをうまく使えている",
    keywords: ["push", "power", "set", "speed"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-speed-005",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "He is generating his own speed there, not just riding the wave's.",
    japanese: "波任せではなく、自分でスピードを生み出している",
    keywords: ["speed", "generate", "pump"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-006",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "Speed straight into the pocket.",
    japanese: "スピードを保ったままポケットへ",
    keywords: ["speed", "pocket"],
    type: "Effect",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-007",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "He is trimming high on the face right now, just banking speed for later.",
    japanese: "今はフェイスの高い位置でトリムして、後半のためにスピードを蓄えている",
    keywords: ["trim", "high line", "speed", "banking"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-008",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "That is a controlled pump, not a desperate one, he still has room to accelerate.",
    japanese: "焦ったポンピングではなく、まだ加速の余地を残したコントロールされたもの",
    keywords: ["pump", "control", "speed"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-009",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english:
      "He is reading the bump in the face two or three moves ahead, using each one to add speed rather than just survive it.",
    japanese: "フェイスの起伏を2〜3手先まで読み、それを生き残るためではなくスピードを加えるために使っている",
    keywords: ["reading", "bump", "speed", "anticipation"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-speed-010",
    category: "Technical Commentary",
    subcategory: "Acceleration / Speed",
    english: "He has not stopped accelerating since the takeoff, and the wave keeps giving him room to keep building.",
    japanese: "テイクオフからずっと加速を止めておらず、波もそれに応えるようにスペースを与え続けている",
    keywords: ["acceleration", "takeoff", "momentum"],
    type: "Situation",
    length: "narrative",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Carving ----------------
  {
    id: "tc-carve-001",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "He draws a long, committed arc through the open face.",
    japanese: "オープンフェイスで長く思い切った弧を描く",
    keywords: ["carve", "arc", "rail", "open face", "long turn"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-002",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "He leans hard into the rail and holds that line all the way through.",
    japanese: "レールに強く体重を預け、そのラインを最後まで保つ",
    keywords: ["rail", "hold", "carve", "line"],
    type: "Action",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-003",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "There is real stretch at the back end of that turn.",
    japanese: "ターン後半でしっかりと伸びが出ている",
    keywords: ["stretch", "carve", "turn", "finish"],
    type: "Quality",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-004",
    category: "Technical Commentary",
    subcategory: "Carving",
    english:
      "He redirects with control there, keeping his body close to the board through the whole arc.",
    japanese: "コントロールを保ちながら切り返し、弧を描く間ずっと身体を板に近づけている",
    keywords: ["redirect", "control", "carve", "body position"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-carve-005",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "Rail to rail, no hesitation.",
    japanese: "レールからレールへ、迷いなく",
    keywords: ["carve", "rail", "transition"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-006",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "That turn has real depth to it.",
    japanese: "深みのあるターン",
    keywords: ["carve", "depth"],
    type: "Quality",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-007",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "He buries the rail and the board just keeps drawing that line.",
    japanese: "レールを深く沈み込ませても、板はそのままラインを描き続ける",
    keywords: ["rail", "bury", "carve", "line"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-008",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "He is choosing to draw this one out rather than snap it off early.",
    japanese: "早めに切り上げず、あえてターンを長く引き延ばす選択",
    keywords: ["carve", "draw out", "choice"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-009",
    category: "Technical Commentary",
    subcategory: "Carving",
    english:
      "He keeps his weight centered over the back foot through the whole arc, which is what lets the rail hold that late in the turn.",
    japanese: "弧を描く間ずっと後ろ足に体重を残していることで、ターン終盤までレールが効き続けている",
    keywords: ["weight distribution", "back foot", "carve", "rail hold"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-carve-010",
    category: "Technical Commentary",
    subcategory: "Carving",
    english: "That is the same carve he has been building on all heat, just a little further this time.",
    japanese: "このヒートを通して磨いてきたのと同じカービングを、今回はさらに一歩踏み込んで見せた",
    keywords: ["carve", "heat", "progression"],
    type: "Quality",
    length: "narrative",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Cutback ----------------
  {
    id: "tc-cutback-001",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english: "That brings him straight back to the power source.",
    japanese: "パワーソースへまっすぐ戻ってくるカットバック",
    keywords: ["cutback", "power source", "reposition"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-cutback-002",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english: "A round-house there, and he keeps every bit of the speed he built into it.",
    japanese: "ラウンドハウスカットバック、そこまでのスピードを一切失っていない",
    keywords: ["roundhouse", "cutback", "speed"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-cutback-003",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english: "He drifted a little too far from the pocket, so that cutback is really a correction.",
    japanese: "ポケットから少し離れすぎたため、このカットバックは修正の意味合いが強い",
    keywords: ["cutback", "correction", "pocket", "drift"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-cutback-004",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english: "Quick cutback, straight back to work.",
    japanese: "手早くカットバックして、すぐに次の展開へ",
    keywords: ["cutback", "quick", "reposition"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-cutback-005",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english: "He is not chasing the whitewater there, just resetting his position for the next section.",
    japanese: "ホワイトウォーターを追いかけるのではなく、次のセクションのために位置を整えている",
    keywords: ["cutback", "whitewater", "reposition"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-cutback-006",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english: "That cutback throws enough spray to remind you how much speed he still had.",
    japanese: "そのカットバックで飛んだスプレーの量が、まだ十分なスピードが残っていたことを物語る",
    keywords: ["cutback", "spray", "speed"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-cutback-007",
    category: "Technical Commentary",
    subcategory: "Cutback",
    english:
      "He starts the cutback earlier than you would expect, which means he arrives back in the pocket exactly as the next section stands up.",
    japanese: "予想より早めにカットバックを始めることで、次のセクションが立ち上がるタイミングにちょうど合わせてポケットへ戻ってきている",
    keywords: ["timing", "cutback", "section", "pocket"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Tube ----------------
  {
    id: "tc-tube-001",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "He stalls right there, reading the section before he commits.",
    japanese: "セクションを見極めながら、そこでストールを入れる",
    keywords: ["tube", "stall", "read section"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-tube-002",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "He is deep, and he is out clean.",
    japanese: "深い位置に入り、クリーンに出てくる",
    keywords: ["tube", "deep", "clean exit"],
    type: "Effect",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-tube-003",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "That is a lot of time spent out of sight, and he emerges still in control.",
    japanese: "かなり長い時間見えなかったが、コントロールを保ったまま出てきた",
    keywords: ["tube", "invisible time", "control", "exit"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-tube-004",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "Spat out clean.",
    japanese: "きれいにスピットされて出てきた",
    keywords: ["tube", "spit", "exit"],
    type: "Effect",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-tube-005",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "Tucked right under the lip.",
    japanese: "リップの下にしっかり潜り込んでいる",
    keywords: ["tube", "tuck", "lip"],
    type: "Situation",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-tube-006",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "He is not fighting for speed in there, he already had enough coming in.",
    japanese: "中でスピードを稼ごうと無理をしていない、入る前から十分な速さを持っていた",
    keywords: ["tube", "speed", "entry"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-tube-007",
    category: "Technical Commentary",
    subcategory: "Tube",
    english: "He adjusts his line the moment the tube starts to throw, staying just ahead of where it is closing down.",
    japanese: "チューブが巻き始めた瞬間にラインを調整し、閉じていく場所より常に一歩先を走っている",
    keywords: ["tube", "line adjustment", "closing section"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Floater ----------------
  {
    id: "tc-floater-001",
    category: "Technical Commentary",
    subcategory: "Floater",
    english: "He climbs over that close-out section rather than fighting through it.",
    japanese: "クローズしたセクションを、無理に押し通さず乗り越えていく",
    keywords: ["floater", "close-out", "climb"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-floater-002",
    category: "Technical Commentary",
    subcategory: "Floater",
    english: "A clean landing there, and straight back into the flow of the wave.",
    japanese: "クリーンな着地から、そのまま波の流れへ戻っていく",
    keywords: ["floater", "landing", "flow"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-floater-003",
    category: "Technical Commentary",
    subcategory: "Floater",
    english: "Straight over the top of it.",
    japanese: "そのセクションの上をそのまま越えていく",
    keywords: ["floater", "over section"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-floater-004",
    category: "Technical Commentary",
    subcategory: "Floater",
    english: "Board stays flat the whole way across.",
    japanese: "板を平らに保ったまま最後まで通過",
    keywords: ["floater", "flat", "control"],
    type: "Effect",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-floater-005",
    category: "Technical Commentary",
    subcategory: "Floater",
    english: "He picks the floater because there is nothing left to work with underneath.",
    japanese: "下に使えるフェイスが残っていないため、フローターを選択",
    keywords: ["floater", "decision", "section"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-floater-006",
    category: "Technical Commentary",
    subcategory: "Floater",
    english: "He keeps his weight forward through the float, which is what lets him drop back onto the face without stalling.",
    japanese: "フローター中に体重を前寄りに保つことで、失速せずにフェイスへ着地できている",
    keywords: ["floater", "weight", "landing", "stall"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Ups and Downs ----------------
  {
    id: "tc-ups-001",
    category: "Technical Commentary",
    subcategory: "Ups and Downs",
    english: "He is using the whole face, up and down, to keep building speed.",
    japanese: "フェイス全体を上下に使い、スピードを積み重ねている",
    keywords: ["up and down", "speed", "face"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-ups-002",
    category: "Technical Commentary",
    subcategory: "Ups and Downs",
    english: "Small movements there, just enough to keep the board planing through the flat section.",
    japanese: "小さな上下動で、平坦なセクションでも板を走らせ続けている",
    keywords: ["pump", "flat section", "planing"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-ups-003",
    category: "Technical Commentary",
    subcategory: "Ups and Downs",
    english: "Working the whole face, top to bottom.",
    japanese: "フェイス全体を上から下まで使っている",
    keywords: ["up and down", "whole face"],
    type: "Action",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-ups-004",
    category: "Technical Commentary",
    subcategory: "Ups and Downs",
    english: "Those small pumps are adding up to real speed by the time he reaches the section.",
    japanese: "小さなポンピングの積み重ねが、セクションに到達する頃には十分なスピードになっている",
    keywords: ["pump", "speed accumulation"],
    type: "Effect",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-ups-005",
    category: "Technical Commentary",
    subcategory: "Ups and Downs",
    english: "There is not much wave to work with here, so every up and down matters.",
    japanese: "波自体に余裕がないため、一つ一つの上下動が重要になる",
    keywords: ["flat section", "up and down", "importance"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-ups-006",
    category: "Technical Commentary",
    subcategory: "Ups and Downs",
    english: "He times each down-turn just before the flat spot, using gravity rather than the wave to keep the board moving.",
    japanese: "平坦な部分の直前にダウンターンを合わせ、波ではなく重力を利用して板を走らせ続けている",
    keywords: ["timing", "gravity", "flat spot"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Technical Commentary : Combination / Flow ----------------
  {
    id: "tc-combo-001",
    category: "Technical Commentary",
    subcategory: "Combination / Flow",
    english: "He connects that turn straight into the next section without losing any speed.",
    japanese: "スピードを落とさずに、そのままターンを次のセクションへ繋げる",
    keywords: ["combination", "connect", "flow", "speed"],
    type: "Transition",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-combo-002",
    category: "Technical Commentary",
    subcategory: "Combination / Flow",
    english:
      "That ride had everything, speed, power and flow, right through to the final section.",
    japanese: "スピード、パワー、フローの全てが、最後のセクションまで揃ったライド",
    keywords: ["speed", "power", "flow", "combination"],
    type: "Analysis",
    length: "narrative",
    gender: "neutral",
    favorite: false
  },

  {
    id: "tc-combo-003",
    category: "Technical Commentary",
    subcategory: "Combination / Flow",
    english: "Never once looks rushed.",
    japanese: "一度も慌てた様子を見せない",
    keywords: ["flow", "composure"],
    type: "Effect",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-combo-004",
    category: "Technical Commentary",
    subcategory: "Combination / Flow",
    english: "Each turn is setting up the next one rather than standing alone.",
    japanese: "一つ一つのターンが独立せず、次のターンへの準備になっている",
    keywords: ["combination", "setup", "flow"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-combo-005",
    category: "Technical Commentary",
    subcategory: "Combination / Flow",
    english: "He varies the size of each turn to match what the wave gives him, rather than repeating the same maneuver down the line.",
    japanese: "同じマニューバーを繰り返すのではなく、波の変化に合わせてターンの大きさを変えている",
    keywords: ["variation", "combination", "wave matching"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },
  {
    id: "tc-combo-006",
    category: "Technical Commentary",
    subcategory: "Combination / Flow",
    english: "That is a ride built section by section, with nothing forced and nothing wasted.",
    japanese: "無理も無駄もなく、セクションごとに丁寧に組み立てられたライド",
    keywords: ["combination", "ride", "composition"],
    type: "Analysis",
    length: "narrative",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Heat Commentary : Heat Development ----------------
  {
    id: "hc-dev-001",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english: "That ride changes the tone of the heat completely.",
    japanese: "このライドでヒートの流れが大きく変わる",
    keywords: ["heat", "momentum", "turning point"],
    type: "Situation",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-dev-002",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english:
      "He now has two usable scores on the board, so he can afford to be more selective with priority.",
    japanese: "使えるスコアが2つ揃ったことで、プライオリティの使い方に余裕が出てくる",
    keywords: ["priority", "score", "selective", "heat development"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-dev-003",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english: "This is turning into a real battle for priority.",
    japanese: "プライオリティを巡る本格的な駆け引きになってきている",
    keywords: ["priority", "battle", "heat development"],
    type: "Situation",
    length: "short",
    gender: "neutral",
    favorite: false
  },

  {
    id: "hc-dev-004",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english: "Priority just changed hands.",
    japanese: "プライオリティがちょうど入れ替わった",
    keywords: ["priority", "heat development"],
    type: "Situation",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-dev-005",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english: "He is sitting deeper now, clearly hunting for the one wave that changes everything.",
    japanese: "より奥のポジションに座り、流れを変える一本を明確に狙っている",
    keywords: ["positioning", "priority", "heat development"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-dev-006",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english: "This heat has gone quiet for a few minutes, but that usually means someone is about to make a move.",
    japanese: "ここ数分静かな展開だが、こういう時こそ誰かが動き出すことが多い",
    keywords: ["lull", "heat development", "anticipation"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-dev-007",
    category: "Heat Commentary",
    subcategory: "Heat Development",
    english: "With this little time left, the required score changes the calculation entirely, he cannot afford to wait for the perfect wave anymore.",
    japanese: "残り時間がここまで少なくなると、必要スコアの計算が根本的に変わり、完璧な波を待つ余裕はなくなる",
    keywords: ["required score", "time pressure", "heat development"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Heat Commentary : Athlete Introduction ----------------
  {
    id: "hc-intro-001",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "He tends to do his best work when the wave offers a clear power section.",
    japanese: "パワーセクションがはっきりある波で、最も力を発揮するタイプ",
    keywords: ["style", "introduction", "power surfer"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-intro-002",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "His surfing is built around speed and quick direction changes.",
    japanese: "スピードと素早い方向転換を軸にしたサーフィンが持ち味",
    keywords: ["style", "speed", "introduction"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-intro-003",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "He is not forcing the issue here, he is waiting for the wave that suits his approach.",
    japanese: "無理をせず、自分のスタイルに合う波を待っている",
    keywords: ["patience", "wave selection", "introduction"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  {
    id: "hc-intro-004",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "When the waves get smaller, that is usually when he starts to look most comfortable.",
    japanese: "波が小さくなるほど、むしろ本領を発揮するタイプ",
    keywords: ["small wave", "style", "comfort"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-intro-005",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "He has built a reputation on finishing what he starts, even on an average wave.",
    japanese: "平凡な波でも最後までライドを完成させることに定評がある",
    keywords: ["completion", "reputation", "style"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-intro-006",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "Priority situations tend to bring out his more patient side.",
    japanese: "プライオリティの場面になると、より我慢強い一面が出てくる",
    keywords: ["priority", "patience", "style"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-intro-007",
    category: "Heat Commentary",
    subcategory: "Athlete Introduction",
    english: "His scoring tends to come in one big wave rather than a steady accumulation, which makes his heats harder to predict.",
    japanese: "コツコツ積み上げるより一本の大きな波でスコアを取るタイプなので、ヒートの展開が読みにくい",
    keywords: ["scoring pattern", "unpredictability", "style"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Heat Commentary : Scoring ----------------
  {
    id: "hc-score-001",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "The difficulty was there, but the completion may hold the score back a little.",
    japanese: "難易度はあったが、完成度がスコアを少し抑える可能性がある",
    keywords: ["score", "difficulty", "completion"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-score-002",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "That should improve the backup, but it may not replace the higher score.",
    japanese: "バックアップとしては上がるが、上位スコアを入れ替えるほどではないかもしれない",
    keywords: ["backup", "score", "replace"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-score-003",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "He still needs a score in the six-point range to be through in second.",
    japanese: "2位通過には、6点台のスコアがまだ必要な状況",
    keywords: ["needs a score", "required score", "advance"],
    type: "Situation",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  {
    id: "hc-score-004",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "That is a clear improvement on his first score.",
    japanese: "最初のスコアから明確に上がっている",
    keywords: ["score", "improvement"],
    type: "Situation",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-score-005",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "The variety in that ride is what should separate it from his earlier waves.",
    japanese: "そのライドの多彩さが、これまでの波との差を生むはず",
    keywords: ["variety", "score", "differentiation"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-score-006",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "It was a clean ride, but the judges may want to see one more committed maneuver for it to threaten the excellent range.",
    japanese: "クリーンなライドだったが、エクセレント帯に届くにはもう一つ踏み込んだマニューバーが欲しいところ",
    keywords: ["judging", "excellent range", "commitment"],
    type: "Analysis",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-score-007",
    category: "Heat Commentary",
    subcategory: "Scoring",
    english: "The speed and power were both there, the question is whether the finish carried enough flow to match them.",
    japanese: "スピードとパワーは十分にあったが、フィニッシュがそれに見合うフローを伴っていたかが焦点",
    keywords: ["speed", "power", "flow", "judging criteria"],
    type: "Analysis",
    length: "technical",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Heat Commentary : General Conversation / Fillers ----------------
  {
    id: "hc-filler-001",
    category: "Heat Commentary",
    subcategory: "General Conversation / Fillers",
    english: "Let us take a look at the conditions out there right now.",
    japanese: "ここで現在のコンディションを確認してみましょう",
    keywords: ["filler", "conditions", "transition"],
    type: "Filler",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-filler-002",
    category: "Heat Commentary",
    subcategory: "General Conversation / Fillers",
    english: "We will keep an eye on the priority situation as we head into the back half.",
    japanese: "後半戦に入るにあたり、プライオリティの状況を引き続き見ていきましょう",
    keywords: ["filler", "priority", "transition"],
    type: "Filler",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  {
    id: "hc-filler-003",
    category: "Heat Commentary",
    subcategory: "General Conversation / Fillers",
    english: "Plenty of heat left to work with.",
    japanese: "まだヒートには十分な時間が残っている",
    keywords: ["filler", "time remaining"],
    type: "Filler",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-filler-004",
    category: "Heat Commentary",
    subcategory: "General Conversation / Fillers",
    english: "Let's check in on the rest of the lineup.",
    japanese: "ここで他の選手の様子も見てみましょう",
    keywords: ["filler", "lineup", "transition"],
    type: "Filler",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-filler-005",
    category: "Heat Commentary",
    subcategory: "General Conversation / Fillers",
    english: "While we wait for the next set, worth looking back at how this heat has developed so far.",
    japanese: "次のセットを待つ間に、ここまでのヒートの流れを振り返ってみましょう",
    keywords: ["filler", "recap", "transition"],
    type: "Filler",
    length: "standard",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-filler-006",
    category: "Heat Commentary",
    subcategory: "General Conversation / Fillers",
    english: "It has been a fairly even heat up to this point, nothing separating them yet.",
    japanese: "ここまでは拮抗した展開で、まだ両者に大きな差はついていない",
    keywords: ["filler", "even heat", "recap"],
    type: "Filler",
    length: "standard",
    gender: "neutral",
    favorite: false
  },

  // ---------------- Heat Commentary : Anchor Opening Talk (regular short phrases, separate from templates) ----------------
  {
    id: "hc-open-001",
    category: "Heat Commentary",
    subcategory: "Anchor Opening Talk",
    english: "Welcome back, we have got a good one coming up here.",
    japanese: "お帰りなさい、ここからいいヒートが始まります",
    keywords: ["opening", "welcome back"],
    type: "Opening",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-open-002",
    category: "Heat Commentary",
    subcategory: "Anchor Opening Talk",
    english: "Let's get back into the water.",
    japanese: "それでは中継を再開します",
    keywords: ["opening", "welcome back"],
    type: "Opening",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-open-003",
    category: "Heat Commentary",
    subcategory: "Anchor Opening Talk",
    english: "Good morning, and welcome to day two.",
    japanese: "おはようございます、2日目へようこそ",
    keywords: ["opening", "day", "welcome"],
    type: "Opening",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-open-004",
    category: "Heat Commentary",
    subcategory: "Anchor Opening Talk",
    english: "Straight into the action as we return.",
    japanese: "中継再開後、すぐに試合が動き出しています",
    keywords: ["opening", "action", "return"],
    type: "Opening",
    length: "short",
    gender: "neutral",
    favorite: false
  },
  {
    id: "hc-open-005",
    category: "Heat Commentary",
    subcategory: "Anchor Opening Talk",
    english: "Clock is running, and we are back live.",
    japanese: "時計は動いており、ここからライブ中継再開です",
    keywords: ["opening", "clock", "live"],
    type: "Opening",
    length: "short",
    gender: "neutral",
    favorite: false
  }
];
