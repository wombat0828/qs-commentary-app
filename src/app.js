// src/app.js
//
// このファイルが「アプリの司令塔」です。役割は3つだけ：
//   1. data/ からフレーズを読み込む
//   2. utils/ の関数（検索・お気に入り・pronoun変換など）を呼び出す
//   3. 結果をHTMLとして画面に描画し、クリックやキー入力を受け取る
//
// 「検索がおかしい」→ utils/search.js を見る
// 「保存が消える」  → utils/storage.js を見る
// 「文字の色や大きさ」→ styles.css を見る
// というふうに、直したい内容によって見るファイルを分けられるようにしています。

import { PHRASES } from "./data/phrases.js";
import { EVENT_NOTES } from "./data/eventNotes.js";
import { OPENING_TEMPLATES } from "./data/openingTemplates.js";
import { storage } from "./utils/storage.js";
import { applyPronoun } from "./utils/pronouns.js";
import { searchPhrases } from "./utils/search.js";
import { findSimilarPhrases, pickRandomAlternative } from "./utils/similar.js";

// ---------- アプリの状態（メモリ上） ----------
// state はページ状態、favorites/recent/customPhrases は localStorage と同期する
let state = storage.loadState();
let favorites = storage.loadFavorites();
let recent = storage.loadRecent();
let customPhrases = storage.loadCustomPhrases();

// 画面上で「似た表現」を開いているカードのID（保存はしない、一時的な状態）
let expandedSimilarId = null;

function allPhrases() {
  return [...PHRASES, ...EVENT_NOTES, ...customPhrases];
}

// ---------- DOM参照 ----------
const el = {
  searchInput: document.getElementById("search-input"),
  favoritesToggle: document.getElementById("favorites-toggle"),
  pronounToggle: document.getElementById("pronoun-toggle"),
  moreBtn: document.getElementById("more-btn"),
  moreMenu: document.getElementById("more-menu"),
  backToSearch: document.getElementById("back-to-search"),
  categoryTabs: document.getElementById("category-tabs"),
  subcategoryTabs: document.getElementById("subcategory-tabs"),
  searchPanel: document.getElementById("search-panel"),
  openingPanel: document.getElementById("opening-panel"),
  adminPanel: document.getElementById("admin-panel"),
  resultsGrid: document.getElementById("results-grid"),
  emptyState: document.getElementById("empty-state"),
  openingList: document.getElementById("opening-list"),
  phraseForm: document.getElementById("phrase-form"),
  customPhraseList: document.getElementById("custom-phrase-list"),
  categoryOptions: document.getElementById("category-options"),
  subcategoryOptions: document.getElementById("subcategory-options"),
  jsonImport: document.getElementById("json-import"),
  importBtn: document.getElementById("import-btn"),
  exportBtn: document.getElementById("export-btn"),
  importStatus: document.getElementById("import-status"),
  toast: document.getElementById("toast")
};

// ==================================================
//  初期化
// ==================================================

function init() {
  el.searchInput.value = state.search || "";
  el.favoritesToggle.setAttribute("aria-pressed", String(!!state.favoritesOnly));

  renderPronounToggle();
  renderActivePanel();
  renderCategoryTabs();
  renderSubcategoryTabs();
  renderResults();
  renderOpeningTalk();
  renderCustomPhraseList();
  renderDatalists();

  bindEvents();
  registerServiceWorker();
}

// ==================================================
//  上部: 検索 / He-She / タブ
// ==================================================

function bindEvents() {
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    storage.saveState(state);
    renderResults();
  });

  el.favoritesToggle.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    el.favoritesToggle.setAttribute("aria-pressed", String(state.favoritesOnly));
    storage.saveState(state);
    renderResults();
  });

  el.pronounToggle.addEventListener("click", (e) => {
    const btn = e.target.closest(".pronoun-btn");
    if (!btn) return;
    state.pronoun = btn.dataset.pronoun;
    storage.saveState(state);
    renderPronounToggle();
    renderResults();
  });

  el.moreBtn.addEventListener("click", () => {
    const isOpen = !el.moreMenu.hidden;
    el.moreMenu.hidden = isOpen;
    el.moreBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  el.moreMenu.addEventListener("click", (e) => {
    const btn = e.target.closest(".more-menu-item");
    if (!btn) return;
    state.activeTab = btn.dataset.tab;
    storage.saveState(state);
    el.moreMenu.hidden = true;
    el.moreBtn.setAttribute("aria-expanded", "false");
    renderActivePanel();
  });

  // メニューの外側をタップしたら閉じる
  document.addEventListener("click", (e) => {
    if (el.moreMenu.hidden) return;
    if (e.target === el.moreBtn || el.moreMenu.contains(e.target)) return;
    el.moreMenu.hidden = true;
    el.moreBtn.setAttribute("aria-expanded", "false");
  });

  el.backToSearch.addEventListener("click", () => {
    state.activeTab = "search";
    storage.saveState(state);
    renderActivePanel();
  });

  el.categoryTabs.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.value;
    state.subcategory = "All";
    storage.saveState(state);
    renderCategoryTabs();
    renderSubcategoryTabs();
    renderResults();
  });

  el.subcategoryTabs.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.subcategory = chip.dataset.value;
    storage.saveState(state);
    renderSubcategoryTabs();
    renderResults();
  });

  // カードのクリックはイベント委譲でまとめて拾う（カードを再描画してもイベント登録し直し不要）
  el.resultsGrid.addEventListener("click", handleResultsClick);

  el.phraseForm.addEventListener("submit", handlePhraseFormSubmit);
  el.customPhraseList.addEventListener("click", handleCustomPhraseListClick);
  el.importBtn.addEventListener("click", handleImportClick);
  el.exportBtn.addEventListener("click", handleExportClick);

  el.openingList.addEventListener("input", handleOpeningInput);
  el.openingList.addEventListener("click", handleOpeningClick);
}

function renderPronounToggle() {
  el.pronounToggle.querySelectorAll(".pronoun-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.pronoun === state.pronoun);
  });
}

function renderActivePanel() {
  el.searchPanel.hidden = state.activeTab !== "search";
  el.openingPanel.hidden = state.activeTab !== "opening";
  el.adminPanel.hidden = state.activeTab !== "admin";
  el.categoryTabs.hidden = state.activeTab !== "search";
  el.subcategoryTabs.hidden = state.activeTab !== "search";
  // 検索画面のときは「戻る」ボタンは不要
  el.backToSearch.hidden = state.activeTab === "search";
}

// ==================================================
//  カテゴリー / サブカテゴリー タブ
//  （固定リストではなく、実際にあるフレーズから自動生成する。
//    こうすると将来カテゴリーを増やしたときもコードを触らずに済む）
// ==================================================

function renderCategoryTabs() {
  const categories = ["All", ...new Set(allPhrases().map((p) => p.category))];
  el.categoryTabs.innerHTML = categories
    .map(
      (cat) =>
        `<button class="chip ${cat === state.category ? "active" : ""}" data-value="${escapeAttr(cat)}">${escapeHtml(cat)}</button>`
    )
    .join("");
}

function renderSubcategoryTabs() {
  const scoped =
    state.category === "All" ? allPhrases() : allPhrases().filter((p) => p.category === state.category);
  const subcats = ["All", ...new Set(scoped.map((p) => p.subcategory))];
  el.subcategoryTabs.innerHTML = subcats
    .map(
      (sub) =>
        `<button class="chip ${sub === state.subcategory ? "active" : ""}" data-value="${escapeAttr(sub)}">${escapeHtml(sub)}</button>`
    )
    .join("");
}

// ==================================================
//  検索結果の描画
// ==================================================

function getFilteredPhrases() {
  let list = allPhrases();

  if (state.favoritesOnly) {
    list = list.filter((p) => favorites.includes(p.id));
  }
  if (state.category !== "All") {
    list = list.filter((p) => p.category === state.category);
  }
  if (state.subcategory !== "All") {
    list = list.filter((p) => p.subcategory === state.subcategory);
  }
  if (state.search && state.search.trim()) {
    list = searchPhrases(list, state.search);
  }
  return list;
}

function renderResults() {
  const list = getFilteredPhrases();
  el.emptyState.hidden = list.length > 0;
  el.resultsGrid.innerHTML = list.map((p) => renderCard(p)).join("");
}

function renderCard(phrase) {
  const displayEnglish = applyPronoun(phrase, state.pronoun);
  const isFavorite = favorites.includes(phrase.id);
  const recentIndex = recent.indexOf(phrase.id);
  let recentBadge = "";
  if (recentIndex === 0) recentBadge = `<div class="recent-badge">Recently used</div>`;
  else if (recentIndex > 0) recentBadge = `<div class="recent-badge">Used ${recentIndex} phrase(s) ago</div>`;

  const showSimilar = expandedSimilarId === phrase.id;
  const similarHtml = showSimilar ? renderSimilarBox(phrase) : "";

  return `
    <article class="card" data-id="${escapeAttr(phrase.id)}">
      <div class="card-meta">
        <span class="tag">${escapeHtml(phrase.subcategory)}</span>
        <span class="tag tag-type">${escapeHtml(phrase.type || "")}</span>
      </div>
      <div class="card-english" data-action="copy">${escapeHtml(displayEnglish)}</div>
      <div class="card-japanese">${escapeHtml(phrase.japanese || "")}</div>
      ${recentBadge}
      <div class="card-actions">
        <button class="action-btn ${isFavorite ? "fav-active" : ""}" data-action="favorite" title="Favorite">${isFavorite ? "★" : "☆"}</button>
        <button class="action-btn" data-action="copy" title="Copy">⧉</button>
        <button class="text-btn" data-action="similar">Similar</button>
        <button class="text-btn" data-action="alt">Another phrase</button>
      </div>
      ${similarHtml}
    </article>
  `;
}

function renderSimilarBox(phrase) {
  const similar = findSimilarPhrases(phrase, allPhrases());
  if (similar.length === 0) {
    return `<div class="similar-box"><span class="hint-text">No close matches yet.</span></div>`;
  }
  return `
    <div class="similar-box">
      ${similar
        .map(
          (s) =>
            `<div class="similar-item" data-action="jump" data-id="${escapeAttr(s.id)}">${escapeHtml(
              applyPronoun(s, state.pronoun)
            )}</div>`
        )
        .join("")}
    </div>
  `;
}

function handleResultsClick(e) {
  const card = e.target.closest(".card");
  if (!card) return;
  const id = card.dataset.id;
  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;

  if (action === "copy") {
    copyPhraseById(id);
  } else if (action === "favorite") {
    toggleFavorite(id);
  } else if (action === "similar") {
    expandedSimilarId = expandedSimilarId === id ? null : id;
    renderResults();
  } else if (action === "alt") {
    swapCardForAlternative(card, id);
  } else if (action === "jump") {
    // 似た表現をタップしたら、その表現をコピーする
    copyPhraseById(actionEl.dataset.id);
  }
}

function findPhraseById(id) {
  return allPhrases().find((p) => p.id === id);
}

function copyPhraseById(id) {
  const phrase = findPhraseById(id);
  if (!phrase) return;
  const text = applyPronoun(phrase, state.pronoun);
  copyToClipboard(text);
  pushRecent(id);
  renderResults();
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showToast).catch(() => legacyCopy(text));
  } else {
    legacyCopy(text);
  }
}

// クリップボードAPIが使えない古い環境向けの保険
function legacyCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast();
  } catch (err) {
    console.warn("Copy failed", err);
  }
  document.body.removeChild(textarea);
}

function showToast() {
  el.toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.toast.hidden = true;
  }, 1200);
}

function pushRecent(id) {
  recent = recent.filter((r) => r !== id);
  recent.unshift(id);
  recent = recent.slice(0, 20);
  storage.saveRecent(recent);
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
  } else {
    favorites.push(id);
  }
  storage.saveFavorites(favorites);
  renderResults();
}

function swapCardForAlternative(cardEl, id) {
  const phrase = findPhraseById(id);
  if (!phrase) return;
  const alt = pickRandomAlternative(phrase, allPhrases(), recent);
  if (!alt) return;
  expandedSimilarId = null;
  cardEl.outerHTML = renderCard(alt);
}

// ==================================================
//  アンカー用オープニングトーク（テンプレート穴埋め）
// ==================================================

// { "opening-01": { HEAT_NUMBER: "3", ROUND: "Round 1" } } のように値を覚えておく
const openingValues = {};

function renderOpeningTalk() {
  el.openingList.innerHTML = OPENING_TEMPLATES.map((tpl) => renderOpeningCard(tpl)).join("");
}

function fillTemplate(text, values) {
  return text.replace(/\[([A-Z0-9_]+)\]/g, (match, varName) => {
    const value = values[varName];
    return value && value.trim() ? value : match;
  });
}

function renderOpeningCard(tpl) {
  const values = openingValues[tpl.id] || {};
  const previewEnglish = fillTemplate(tpl.english, values);

  const inputs = tpl.variables
    .map(
      (v) =>
        `<input type="text" data-tpl="${tpl.id}" data-var="${v}" placeholder="${v}" value="${escapeAttr(values[v] || "")}" />`
    )
    .join("");

  return `
    <div class="opening-card" data-tpl-id="${tpl.id}">
      <div class="opening-situation">${escapeHtml(tpl.situation)}</div>
      <div class="opening-preview" data-preview>${escapeHtml(previewEnglish)}</div>
      <div class="opening-vars">${inputs}</div>
      <button class="action-btn" data-action="copy-opening" data-tpl-id="${tpl.id}">Copy</button>
    </div>
  `;
}

function handleOpeningInput(e) {
  const input = e.target;
  if (!input.dataset.tpl) return;
  const tplId = input.dataset.tpl;
  const varName = input.dataset.var;
  openingValues[tplId] = openingValues[tplId] || {};
  openingValues[tplId][varName] = input.value;

  const card = input.closest(".opening-card");
  const tpl = OPENING_TEMPLATES.find((t) => t.id === tplId);
  card.querySelector("[data-preview]").textContent = fillTemplate(tpl.english, openingValues[tplId]);
}

function handleOpeningClick(e) {
  const btn = e.target.closest('[data-action="copy-opening"]');
  if (!btn) return;
  const tplId = btn.dataset.tplId;
  const tpl = OPENING_TEMPLATES.find((t) => t.id === tplId);
  const values = openingValues[tplId] || {};
  copyToClipboard(fillTemplate(tpl.english, values));
}

// ==================================================
//  管理画面: 追加 / 編集 / JSONインポート・エクスポート
// ==================================================

function renderDatalists() {
  const categories = [...new Set(allPhrases().map((p) => p.category))];
  const subcategories = [...new Set(allPhrases().map((p) => p.subcategory))];
  el.categoryOptions.innerHTML = categories.map((c) => `<option value="${escapeAttr(c)}">`).join("");
  el.subcategoryOptions.innerHTML = subcategories.map((s) => `<option value="${escapeAttr(s)}">`).join("");
}

function renderCustomPhraseList() {
  if (customPhrases.length === 0) {
    el.customPhraseList.innerHTML = `<p class="hint-text">You haven't added any phrases yet.</p>`;
    return;
  }
  el.customPhraseList.innerHTML = customPhrases
    .map(
      (p) => `
      <div class="custom-phrase-row">
        <span>${escapeHtml(p.english)}</span>
        <button data-action="delete" data-id="${escapeAttr(p.id)}">Delete</button>
      </div>`
    )
    .join("");
}

function handlePhraseFormSubmit(e) {
  e.preventDefault();
  const english = document.getElementById("f-english").value.trim();
  const japanese = document.getElementById("f-japanese").value.trim();
  const category = document.getElementById("f-category").value.trim();
  const subcategory = document.getElementById("f-subcategory").value.trim();
  const type = document.getElementById("f-type").value;
  const keywords = document
    .getElementById("f-keywords")
    .value.split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  if (!english || !category || !subcategory) return;

  const newPhrase = {
    id: `custom-${Date.now()}`,
    category,
    subcategory,
    english,
    japanese,
    keywords,
    type,
    length: "standard",
    gender: "neutral",
    favorite: false
  };

  customPhrases.push(newPhrase);
  storage.saveCustomPhrases(customPhrases);

  el.phraseForm.reset();
  renderCategoryTabs();
  renderSubcategoryTabs();
  renderResults();
  renderCustomPhraseList();
  renderDatalists();
}

function handleCustomPhraseListClick(e) {
  const btn = e.target.closest('[data-action="delete"]');
  if (!btn) return;
  const id = btn.dataset.id;
  customPhrases = customPhrases.filter((p) => p.id !== id);
  storage.saveCustomPhrases(customPhrases);
  favorites = favorites.filter((f) => f !== id);
  storage.saveFavorites(favorites);

  renderCategoryTabs();
  renderSubcategoryTabs();
  renderResults();
  renderCustomPhraseList();
  renderDatalists();
}

function handleImportClick() {
  const raw = el.jsonImport.value.trim();
  if (!raw) return;

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    el.importStatus.textContent = "That is not valid JSON. Check for a missing comma or bracket.";
    return;
  }

  if (!Array.isArray(parsed)) {
    el.importStatus.textContent = "Expected a JSON array of phrase objects, e.g. [ {...}, {...} ].";
    return;
  }

  let added = 0;
  let updated = 0;

  for (const item of parsed) {
    if (!item.english) continue; // englishが無いデータは取り込まない
    const id = item.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const normalized = {
      id,
      category: item.category || "Technical Commentary",
      subcategory: item.subcategory || "Uncategorized",
      english: item.english,
      japanese: item.japanese || "",
      keywords: Array.isArray(item.keywords) ? item.keywords : [],
      type: item.type || "Action",
      length: item.length || "standard",
      gender: "neutral",
      favorite: false,
      genderVariants: item.genderVariants || undefined
    };

    const existingIndex = customPhrases.findIndex((p) => p.id === id);
    if (existingIndex >= 0) {
      customPhrases[existingIndex] = normalized;
      updated++;
    } else {
      customPhrases.push(normalized);
      added++;
    }
  }

  storage.saveCustomPhrases(customPhrases);
  el.importStatus.textContent = `Imported: ${added} new, ${updated} updated.`;
  el.jsonImport.value = "";

  renderCategoryTabs();
  renderSubcategoryTabs();
  renderResults();
  renderCustomPhraseList();
  renderDatalists();
}

function handleExportClick() {
  const blob = new Blob([JSON.stringify(customPhrases, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "qs-phrases-export.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ==================================================
//  ユーティリティ: HTMLエスケープ（自分やユーザーが入力した文字をそのままタグとして解釈させない）
// ==================================================

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, "&quot;");
}

// ==================================================
//  PWA: オフラインで使えるようにする
// ==================================================

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Service worker registration failed", err);
    });
  }
}

init();
