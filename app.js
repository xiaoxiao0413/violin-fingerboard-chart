const SCALE_LENGTH_DEFAULT = 325;
const FINGERBOARD_LENGTH_DEFAULT = 270;
const MAX_SEMITONE = 24;
const STORAGE_KEY = "violin-formula-fingerboard-v3";

const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

const I18N = {
  "zh-Hans": {
    htmlLang: "zh-CN",
    pageTitle: "violin-fingerboard-chart",
    brandEyebrow: "小提琴指板图",
    appTitle: "violin-fingerboard-chart",
    circleTitle: "五度圈",
    circleCenter: "五度圈",
    circleSub: "大小调",
    languageLabel: "语言",
    modeLabel: "调式",
    majorMode: "大调",
    minorMode: "自然小调",
    tonicLabel: "主音",
    positionLabel: "把位",
    chartsEyebrow: "结果",
    allKeys: "全部调",
    allPositions: "全部把位",
    positionOption: (position) => `第${position.cnHans}把位`,
    positionSuffix: (position) => ` · 第${position.cnHans}把位`,
    none: "无",
    sharpCount: (count) => `${count}♯`,
    flatCount: (count) => `${count}♭`,
    keyLabel: (key, sig) => `${key.label}（${sig}）`,
    fingerboard: "指板",
    bridge: "琴码",
    chartName: "小提琴指板图",
    stringWord: "弦",
    scaleDegree: "音级",
    fingerWord: "指",
    openStringWord: "空弦",
    lowFirstFinger: "（低半音）",
    highFirstFinger: "（高半音）",
    distanceFromNut: "距弦枕",
    clickToZoom: "点击放大",
    close: "关闭",
  },
  "zh-Hant": {
    htmlLang: "zh-Hant",
    pageTitle: "violin-fingerboard-chart",
    brandEyebrow: "小提琴指板圖",
    appTitle: "violin-fingerboard-chart",
    circleTitle: "五度圈",
    circleCenter: "五度圈",
    circleSub: "大小調",
    languageLabel: "語言",
    modeLabel: "調式",
    majorMode: "大調",
    minorMode: "自然小調",
    tonicLabel: "主音",
    positionLabel: "把位",
    chartsEyebrow: "結果",
    allKeys: "全部調",
    allPositions: "全部把位",
    positionOption: (position) => `第${position.cnHant}把位`,
    positionSuffix: (position) => ` · 第${position.cnHant}把位`,
    none: "無",
    sharpCount: (count) => `${count}♯`,
    flatCount: (count) => `${count}♭`,
    keyLabel: (key, sig) => `${key.label}（${sig}）`,
    fingerboard: "指板",
    bridge: "琴碼",
    chartName: "小提琴指板圖",
    stringWord: "弦",
    scaleDegree: "音級",
    fingerWord: "指",
    openStringWord: "空弦",
    lowFirstFinger: "（低半音）",
    highFirstFinger: "（高半音）",
    distanceFromNut: "距弦枕",
    clickToZoom: "點擊放大",
    close: "關閉",
  },
  en: {
    htmlLang: "en",
    pageTitle: "violin-fingerboard-chart",
    brandEyebrow: "violin-fingerboard-chart",
    appTitle: "violin-fingerboard-chart",
    circleTitle: "Circle of Fifths for Violin",
    circleCenter: "Fifths",
    circleSub: "Major / minor",
    languageLabel: "Language",
    modeLabel: "Mode",
    majorMode: "Major",
    minorMode: "Natural minor",
    tonicLabel: "Tonic",
    positionLabel: "Position",
    chartsEyebrow: "Results",
    allKeys: "All Keys",
    allPositions: "All Positions",
    positionOption: (position) => `Position ${position.order}`,
    positionSuffix: (position) => ` · Position ${position.order}`,
    none: "None",
    sharpCount: (count) => `${count}♯`,
    flatCount: (count) => `${count}♭`,
    keyLabel: (key, sig) => `${key.label} (${sig})`,
    fingerboard: "Fingerboard",
    bridge: "Bridge",
    chartName: "Violin Fingerboard Chart",
    stringWord: "String",
    scaleDegree: "Scale Degree",
    fingerWord: "Finger",
    openStringWord: "Open string",
    lowFirstFinger: " (low)",
    highFirstFinger: " (high)",
    distanceFromNut: "from Nut",
    clickToZoom: "Click to zoom",
    close: "Close",
  },
};

const MODES = {
  major: {
    labelKey: "majorMode",
    formula: "{0, 2, 4, 5, 7, 9, 11}",
    intervals: [0, 2, 4, 5, 7, 9, 11],
    keys: [
      { id: "c", label: "C", pc: 0, letter: "C" },
      { id: "g", label: "G", pc: 7, letter: "G" },
      { id: "d", label: "D", pc: 2, letter: "D" },
      { id: "a", label: "A", pc: 9, letter: "A" },
      { id: "e", label: "E", pc: 4, letter: "E" },
      { id: "b", label: "B", pc: 11, letter: "B" },
      { id: "fs", label: "F♯", pc: 6, letter: "F" },
      { id: "cs", label: "C♯", pc: 1, letter: "C" },
      { id: "f", label: "F", pc: 5, letter: "F" },
      { id: "bb", label: "B♭", pc: 10, letter: "B" },
      { id: "eb", label: "E♭", pc: 3, letter: "E" },
      { id: "ab", label: "A♭", pc: 8, letter: "A" },
      { id: "db", label: "D♭", pc: 1, letter: "D" },
      { id: "gb", label: "G♭", pc: 6, letter: "G" },
      { id: "cb", label: "C♭", pc: 11, letter: "C" },
    ],
  },
  minor: {
    labelKey: "minorMode",
    formula: "{0, 2, 3, 5, 7, 8, 10}",
    intervals: [0, 2, 3, 5, 7, 8, 10],
    keys: [
      { id: "a", label: "a", pc: 9, letter: "A" },
      { id: "e", label: "e", pc: 4, letter: "E" },
      { id: "b", label: "b", pc: 11, letter: "B" },
      { id: "fs", label: "f♯", pc: 6, letter: "F" },
      { id: "cs", label: "c♯", pc: 1, letter: "C" },
      { id: "gs", label: "g♯", pc: 8, letter: "G" },
      { id: "ds", label: "d♯", pc: 3, letter: "D" },
      { id: "as", label: "a♯", pc: 10, letter: "A" },
      { id: "d", label: "d", pc: 2, letter: "D" },
      { id: "g", label: "g", pc: 7, letter: "G" },
      { id: "c", label: "c", pc: 0, letter: "C" },
      { id: "f", label: "f", pc: 5, letter: "F" },
      { id: "bb", label: "b♭", pc: 10, letter: "B" },
      { id: "eb", label: "e♭", pc: 3, letter: "E" },
      { id: "ab", label: "a♭", pc: 8, letter: "A" },
    ],
  },
};

const STRINGS = [
  { name: "G", openLabel: "G3", pc: 7, width: 4.2 },
  { name: "D", openLabel: "D4", pc: 2, width: 3.6 },
  { name: "A", openLabel: "A4", pc: 9, width: 3 },
  { name: "E", openLabel: "E5", pc: 4, width: 2.4 },
];

/* Position model: the 1st finger of a position sits at a fixed spot on the
   string, given here in semitones above the open string. Positions 1-7 use
   2/4/5/7/9/10/12 — on the G string that is A B C D E F G of C major, the
   classic position table — and every seven positions repeat an octave higher.
   Counting semitones straight off the position number drifts one semitone too
   high from the 6th position on (it would start the G string on F♯ and hide
   the F that is really under the hand), so the table stays explicit. */
const POSITION_ANCHORS = [2, 4, 5, 7, 9, 10, 12];

function positionAnchor(position) {
  const octave = Math.floor((position - 1) / POSITION_ANCHORS.length) * 12;
  return POSITION_ANCHORS[(position - 1) % POSITION_ANCHORS.length] + octave;
}

/* Each spot also carries a letter: on the G string the 1st-position spot is the
   A spot, the 2nd-position spot B, the 3rd C — the open string's own major
   scale. The 1st finger follows that letter rather than the bare semitone, and
   the key signature can move it by two semitones (D♭ major turns the E-string
   G♯ spot of 2nd position into G♭, C♭ major's F♭ sits right on the open E).
   That is the whole low/high 1st finger story. Clamping the shift to one
   semitone drops real notes: a chart that skips the intended 1st finger begins
   one scale step too high and pushes every later note of that string up too. */
function positionLetter(string, position) {
  const degree = (position - 1) % POSITION_ANCHORS.length;
  return LETTERS[(LETTERS.indexOf(string.name) + 1 + degree) % LETTERS.length];
}

function handFrameForString(string, scale, scaleMap, position, maxSemitone) {
  /* The open string can belong to the key without ever being a 1st-finger note,
     so a frame always starts on a stopped semitone. */
  const inKey = (semitone) => semitone >= 1
    && semitone <= maxSemitone
    && scaleMap.has(mod12(string.pc + semitone));
  const fingers = new Map();
  const anchor = positionAnchor(position);
  const spotPc = mod12(string.pc + anchor);
  const letterNote = scale.find((note) => note.letter === positionLetter(string, position));
  let start = null;
  if (letterNote) {
    /* The 1st finger takes the key's note of the spot's letter, however far the
       signature moves it: D♭ major's E-string 2nd-position G spot is G♭, two
       semitones below that G♯ spot. Clamping to one semitone skipped the real
       note and started the frame on A♭ instead. inKey also rejects semitone 0,
       so a note that coincides with the open string is never a 1st finger. */
    const shifted = anchor + signedPitchDelta(letterNote.pc, spotPc);
    if (inKey(shifted)) start = shifted;
  }
  if (start === null) {
    /* C♭ major's F♭ on the E string is the open string itself, so this position
       has no stopped note for that letter. Keep the hand here and start on the
       spot (or its nearest key neighbour), never dropping to half position. */
    for (const candidate of [anchor, anchor + 1, anchor - 1]) {
      if (inKey(candidate)) { start = candidate; break; }
    }
  }
  if (start === null) return { fingers, shift: 0 };
  /* Fingers 1-4 take the next four notes of the key, so a badge can never
     disagree with the highlight. */
  let semitone = start;
  for (let finger = 1; finger <= 4; finger += 1) {
    while (semitone <= maxSemitone && !inKey(semitone)) semitone += 1;
    if (semitone > maxSemitone) break;
    fingers.set(semitone, finger);
    semitone += 1;
  }
  return { fingers, shift: start - anchor };
}

/* 一指比把位本位偏低（低一指）或偏高（高一指）时，在提示里标注 */
function firstFingerShiftWord(shift) {
  if (shift < 0) return t("lowFirstFinger");
  if (shift > 0) return t("highFirstFinger");
  return "";
}

/* Musical instrument palette: verdigris, violin-red, lapis, amber, forest,
   amethyst, copper, patina, rosewood, malachite, gold, slate, oxide, sage, plum */
const KEY_COLORS = [
  "#2e7d77", "#9c2836", "#4a7db5", "#c08010", "#4a7d42",
  "#8b4a9e", "#c0592a", "#1e5652", "#a84068", "#3a6d60",
  "#9b6b1a", "#4a6890", "#b0422c", "#547848", "#784060",
];

const KEY_SIGNATURES = {
  major: { c: 0, g: 1, d: 2, a: 3, e: 4, b: 5, fs: 6, cs: 7, f: -1, bb: -2, eb: -3, ab: -4, db: -5, gb: -6, cb: -7 },
  minor: { a: 0, e: 1, b: 2, fs: 3, cs: 4, gs: 5, ds: 6, as: 7, d: -1, g: -2, c: -3, f: -4, bb: -5, eb: -6, ab: -7 },
};

const CN_NUM = [
  { cnHans: "一", cnHant: "一" },
  { cnHans: "二", cnHant: "二" },
  { cnHans: "三", cnHant: "三" },
  { cnHans: "四", cnHant: "四" },
  { cnHans: "五", cnHant: "五" },
  { cnHans: "六", cnHant: "六" },
  { cnHans: "七", cnHant: "七" },
  { cnHans: "八", cnHant: "八" },
  { cnHans: "九", cnHant: "九" },
  { cnHans: "十", cnHant: "十" },
];

const POSITIONS = CN_NUM.map((names, index) => {
  const p = index + 1;
  return { id: String(p), order: p, ...names };
});

const DEFAULT_LANG = "en";

const filters = document.querySelector("#filters");
const tonicSelect = document.querySelector("#tonic");
const positionSelect = document.querySelector("#position");
const resultTitle = document.querySelector("#result-title");
const results = document.querySelector("#results");
const lightbox = document.createElement("dialog");

function getLang() {
  return DEFAULT_LANG;
}

function t(key) {
  return I18N[getLang()][key];
}

function modeLabel(modeId) {
  return t(MODES[modeId].labelKey);
}

function updateStaticText() {
  const lang = getLang();
  const dict = I18N[lang];
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.pageTitle;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = dict[node.dataset.i18n];
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelector(".fifths-svg")?.setAttribute("aria-label", dict.circleTitle);
  filters.querySelector(".mode-segmented")?.setAttribute("aria-label", dict.modeLabel);
  lightbox.querySelector(".lightbox-close")?.setAttribute("aria-label", dict.close);
}

function fillPositionOptions(preferredValue = "1") {
  positionSelect.replaceChildren();

  for (const position of POSITIONS) {
    const option = document.createElement("option");
    option.value = position.id;
    option.textContent = t("positionOption")(position);
    positionSelect.append(option);
  }

  positionSelect.value = POSITIONS.some((position) => position.id === preferredValue) ? preferredValue : "1";
}

function getPositionFilter() {
  if (!positionSelect.value || positionSelect.value === "all") return null;
  return POSITIONS.find((position) => position.id === positionSelect.value) || null;
}

function mod12(value) {
  return ((value % 12) + 12) % 12;
}

function fingerDistanceMm(semitone, scaleLength) {
  return scaleLength * (1 - 2 ** (-semitone / 12));
}

function accidentalText(delta) {
  if (delta === -2) return "𝄫";
  if (delta === -1) return "♭";
  if (delta === 1) return "♯";
  if (delta === 2) return "𝄪";
  if (delta < -2) return "♭".repeat(Math.abs(delta));
  if (delta > 2) return "♯".repeat(delta);
  return "";
}

function signedPitchDelta(targetPc, naturalPc) {
  let delta = mod12(targetPc - naturalPc);
  if (delta > 6) delta -= 12;
  return delta;
}

function nextLetter(rootLetter, steps) {
  const start = LETTERS.indexOf(rootLetter);
  return LETTERS[(start + steps) % LETTERS.length];
}

function buildScale(key, mode) {
  return mode.intervals.map((interval, index) => {
    const letter = nextLetter(key.letter, index);
    const pc = mod12(key.pc + interval);
    const accidental = signedPitchDelta(pc, LETTER_PC[letter]);
    return { degree: index + 1, interval, pc, letter, label: `${letter}${accidentalText(accidental)}` };
  });
}

function getModeId() {
  const value = new FormData(filters).get("mode");
  return MODES[value] ? value : "major";
}

function getMode() {
  return MODES[getModeId()] || MODES.major;
}

function keySignatureText(key, modeId) {
  const count = KEY_SIGNATURES[modeId]?.[key.id] ?? 0;
  if (count === 0) return t("none");
  return count > 0 ? t("sharpCount")(count) : t("flatCount")(Math.abs(count));
}

function keyDisplayLabel(key, modeId) {
  return t("keyLabel")(key, keySignatureText(key, modeId));
}

function fillTonicOptions(modeId, preferredValue) {
  const keys = MODES[modeId].keys;
  tonicSelect.replaceChildren();

  for (const key of keys) {
    const option = document.createElement("option");
    option.value = key.id;
    option.textContent = keyDisplayLabel(key, modeId);
    tonicSelect.append(option);
  }

  tonicSelect.value = keys.some((key) => key.id === preferredValue) ? preferredValue : keys[0].id;
}

function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return null;
    const modeId = ["naturalMinor", "harmonicMinor", "melodicMinor"].includes(saved.mode)
      ? "minor"
      : MODES[saved.mode] ? saved.mode : "major";
    return {
      lang: DEFAULT_LANG,
      mode: modeId,
      // 主音/把位不持久化，每次打开页面都固定为默认值（大调 C · 第一把位）
      tonic: modeId === "minor" ? MODES.minor.keys[0].id : "c",
      position: "1",
    };
  } catch {
    return null;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      lang: DEFAULT_LANG,
      mode: getModeId(),
    }));
  } catch {
    /* Ignore unavailable localStorage. */
  }
}

function selectedKeys(modeId) {
  const keys = MODES[modeId].keys;
  if (tonicSelect.value === "all") return keys;
  return keys.filter((key) => key.id === tonicSelect.value);
}

function scaleByPitchClass(scale) {
  return new Map(scale.map((note) => [note.pc, note]));
}

function noteMarkersForString(string, scaleMap, maxSemitone, scaleLength) {
  const markers = [];
  for (let semitone = 0; semitone <= maxSemitone; semitone += 1) {
    const pc = mod12(string.pc + semitone);
    const note = scaleMap.get(pc);
    if (!note) continue;
    markers.push({ ...note, semitone, distanceMm: fingerDistanceMm(semitone, scaleLength), isOpen: semitone === 0 });
  }
  return markers;
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function markerStyleForSemitone(semitone, label) {
  const longLabelAdjust = label.length > 2 ? 0.7 : 0;
  if (semitone >= 19) return { radius: 5.8, fontSize: 6.2 - longLabelAdjust, textOffset: 2.1 };
  if (semitone >= 14) return { radius: 6.8, fontSize: 7 - longLabelAdjust, textOffset: 2.4 };
  if (semitone >= 9) return { radius: 8.2, fontSize: 7.9 - longLabelAdjust, textOffset: 2.7 };
  return { radius: 10.5, fontSize: 9.5 - longLabelAdjust, textOffset: 3.2 };
}

function makeFingerboardSvg(key, keyIndex, mode, maxSemitone, scaleLength) {
  const modeId = getModeId();
  const positionFilter = getPositionFilter();
  const scale = buildScale(key, mode);
  const scaleMap = scaleByPitchClass(scale);
  const width = 420;
  const top = 112;
  const stringGap = 62;
  const left = 116;
  const boardHeight = 780;
  const bridgeY = top + boardHeight;
  const fingerboardEndY = top + (FINGERBOARD_LENGTH_DEFAULT / scaleLength) * boardHeight;
  const height = bridgeY + 44;
  const boardLeft = 82;
  const boardRight = left + stringGap * (STRINGS.length - 1) + 34;
  const boardTop = top - 28;
  const boardBottom = fingerboardEndY + 24;
  const xMax = scaleLength;
  const keyColor = KEY_COLORS[keyIndex % KEY_COLORS.length];
  const xs = STRINGS.map((_, index) => left + index * stringGap);

  const yFor = (semitone) => top + (fingerDistanceMm(semitone, scaleLength) / xMax) * boardHeight;
  const parts = [];

  parts.push(`<svg class="fingerboard-svg" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(`${keyDisplayLabel(key, modeId)} ${modeLabel(modeId)} violin fingerboard chart with notes, scale patterns, and positions`)}">`);
  parts.push(`<title>${escapeXml(`${keyDisplayLabel(key, modeId)} ${modeLabel(modeId)} ${t("chartName")}`)}</title>`);
  parts.push(`<rect x="0" y="0" width="${width}" height="${height}" rx="18" fill="#f8efda"/>`);
  parts.push(`<rect x="${boardLeft}" y="${boardTop}" width="${boardRight - boardLeft}" height="${boardBottom - boardTop}" rx="28" fill="#2a211d"/>`);
  parts.push(`<rect x="${boardLeft + 8}" y="${boardTop + 8}" width="${boardRight - boardLeft - 16}" height="${boardBottom - boardTop - 16}" rx="21" fill="#3b2c25"/>`);
  parts.push(`<line x1="${boardLeft + 12}" y1="${top}" x2="${boardRight - 12}" y2="${top}" stroke="#f4ead9" stroke-width="9" stroke-linecap="round"/>`);
  parts.push(`<line x1="${boardLeft + 16}" y1="${fingerboardEndY.toFixed(2)}" x2="${boardRight - 16}" y2="${fingerboardEndY.toFixed(2)}" stroke="#1c1512" stroke-width="5" stroke-linecap="round"/>`);
  parts.push(`<text x="${boardLeft - 18}" y="${(boardTop + (boardBottom - boardTop) / 2).toFixed(2)}" text-anchor="middle" font-size="13" font-weight="900" fill="#4b3d32" transform="rotate(-90 ${boardLeft - 18} ${(boardTop + (boardBottom - boardTop) / 2).toFixed(2)})">${escapeXml(t("fingerboard"))}</text>`);
  parts.push(`<line x1="${boardLeft + 10}" y1="${bridgeY}" x2="${boardRight - 10}" y2="${bridgeY}" stroke="#d9a45f" stroke-width="10" stroke-linecap="round"/>`);
  parts.push(`<text x="${boardRight + 8}" y="${bridgeY + 4}" text-anchor="start" font-size="13" font-weight="900" fill="#8a5a20">${escapeXml(t("bridge"))}</text>`);

  for (let semitone = 0; semitone <= maxSemitone; semitone += 1) {
    const y = yFor(semitone);
    const strong = semitone % 12 === 0;
    parts.push(`<line x1="${boardLeft + 14}" y1="${y.toFixed(2)}" x2="${boardRight - 14}" y2="${y.toFixed(2)}" stroke="#f8efe2" stroke-opacity="${strong ? 0.34 : 0.15}" stroke-width="${strong ? 2 : 1}"/>`);
  }

  for (let i = 0; i < STRINGS.length; i += 1) {
    const string = STRINGS[i];
    const x = xs[i];
    const markers = noteMarkersForString(string, scaleMap, maxSemitone, scaleLength);
    const frame = positionFilter
      ? handFrameForString(string, scale, scaleMap, positionFilter.order, maxSemitone)
      : null;

    parts.push(`<text x="${x}" y="${top - 52}" text-anchor="middle" font-size="22" font-weight="900" fill="#16202a">${string.name}</text>`);
    parts.push(`<text x="${x}" y="${top - 34}" text-anchor="middle" font-size="12" font-weight="800" fill="#7a6b5e">${string.openLabel}</text>`);
    parts.push(`<line x1="${x}" y1="${top}" x2="${x}" y2="${bridgeY}" stroke="#e8d8bf" stroke-width="${string.width}" stroke-linecap="round"/>`);

    markers.forEach((marker) => {
      const y = yFor(marker.semitone);
      const isTonic = marker.degree === 1;
      const markerStyle = markerStyleForSemitone(marker.semitone, marker.label);
      const fill = isTonic ? "#14191f" : keyColor;
      const textColor = isTonic ? "#ffffff" : "#fffdf6";
      /* An open string is playable in any position; a stopped note qualifies
         when it is one of the four scale notes under the hand. Both the frame
         and the finger number come from the same table built per string, so
         the badge can never disagree with the highlight. */
      const inPosition = positionFilter
        ? (marker.isOpen || frame.fingers.has(marker.semitone))
        : null;
      const finger = inPosition && !marker.isOpen ? frame.fingers.get(marker.semitone) : null;
      const dotClass = inPosition === null ? "note-dot" : inPosition ? "note-dot note-in-position" : "note-dot note-dim";
      const titleText = `${string.name} ${t("stringWord")} · ${marker.label}, ${t("scaleDegree")} ${marker.degree}, n=${marker.semitone}, ${marker.distanceMm.toFixed(1)} mm ${t("distanceFromNut")}`
        + (finger ? `, ${t("fingerWord")} ${finger}${finger === 1 ? firstFingerShiftWord(frame.shift) : ""}` : "")
        + (marker.isOpen ? `, ${t("openStringWord")}` : "");

      parts.push(`<g class="${dotClass}">`);
      parts.push(`<title>${escapeXml(titleText)}</title>`);
      if (inPosition && !marker.isOpen) parts.push(`<circle cx="${x}" cy="${y.toFixed(2)}" r="${(markerStyle.radius + 3.4).toFixed(2)}" fill="none" stroke="#ffce45" stroke-width="2.6"/>`);
      parts.push(`<circle cx="${x}" cy="${y.toFixed(2)}" r="${markerStyle.radius}" fill="${fill}" stroke="#fff7ec" stroke-width="1.8"/>`);
      parts.push(`<text x="${x}" y="${(y + markerStyle.textOffset).toFixed(2)}" text-anchor="middle" font-size="${markerStyle.fontSize.toFixed(1)}" font-weight="900" fill="${textColor}">${escapeXml(marker.label)}</text>`);
      if (finger) {
        const badgeX = x + markerStyle.radius + 4;
        parts.push(`<rect x="${badgeX.toFixed(2)}" y="${(y - 7).toFixed(2)}" width="22" height="14" rx="7" fill="#f4bd27" stroke="#9b6b20" stroke-width="0.9"/>`);
        parts.push(`<text x="${(badgeX + 11).toFixed(2)}" y="${(y + 3.5).toFixed(2)}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#36240f">${finger}</text>`);
      }
      parts.push("</g>");
    });
  }

  parts.push("</svg>");
  return parts.join("");
}

function makeCard(key, keyIndex, mode, maxSemitone, scaleLength) {
  const modeId = getModeId();
  const scale = buildScale(key, mode);
  const keyColor = KEY_COLORS[keyIndex % KEY_COLORS.length];
  const card = document.createElement("article");
  card.className = "diagram-card formula-card";
  card.style.setProperty("--key-color", keyColor);
  card.style.animationDelay = `${Math.min(keyIndex * 38, 480)}ms`;

  const header = document.createElement("div");
  header.className = "formula-card-head";

  const scaleLine = document.createElement("p");
  scaleLine.className = "scale-notes";
  scale.forEach((note) => {
    const span = document.createElement("span");
    span.className = `scale-note${note.degree === 1 ? " scale-note-tonic" : ""}`;
    span.textContent = note.label;
    scaleLine.append(span);
  });

  const media = document.createElement("div");
  media.className = "fingerboard-media";
  media.innerHTML = makeFingerboardSvg(key, keyIndex, mode, maxSemitone, scaleLength);
  media.tabIndex = 0;
  media.setAttribute("role", "img");
  media.setAttribute("aria-label", `${key.label} ${modeLabel(modeId)} violin fingerboard chart with notes, scale patterns, and positions`);
  media.title = t("clickToZoom");
  media.addEventListener("click", () => openLightbox(key, keyIndex, mode, maxSemitone, scaleLength));
  media.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(key, keyIndex, mode, maxSemitone, scaleLength);
    }
  });

  header.append(scaleLine);
  card.append(header, media);
  return card;
}

lightbox.className = "lightbox";
lightbox.innerHTML = '<button class="lightbox-close" type="button"></button><figure><div class="lightbox-media"></div><figcaption></figcaption></figure>';
document.body.append(lightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.closest(".lightbox-close")) lightbox.close();
});

document.querySelector(".fifths-svg").addEventListener("click", (event) => {
  const text = event.target.closest("text[data-key]");
  if (!text) return;
  /* 等音名（F♯ 的 (G♭) 等）是独立字母，点它就选那个调，而不是扇形的主名 */
  const alias = event.target.closest("[data-alias]");
  const key = alias ? alias.dataset.alias : text.dataset.key;
  const isMajor = text.closest(".fifths-major") !== null;
  const neededMode = isMajor ? "major" : "minor";
  const modeInputs = filters.querySelectorAll('input[name="mode"]');
  modeInputs.forEach((input) => { input.checked = input.value === neededMode; });
  fillTonicOptions(neededMode, key);
  fillPositionOptions(positionSelect.value);
  render();
});

function openLightbox(key, keyIndex, mode, maxSemitone, scaleLength) {
  const media = lightbox.querySelector(".lightbox-media");
  media.innerHTML = makeFingerboardSvg(key, keyIndex, mode, maxSemitone, scaleLength);
  lightbox.querySelector("figcaption").textContent = `${keyDisplayLabel(key, getModeId())} ${modeLabel(getModeId())}`;
  lightbox.showModal();
}

function render() {
  updateStaticText();
  const modeId = getModeId();
  const mode = getMode();
  const keys = selectedKeys(modeId);
  const maxSemitone = MAX_SEMITONE;
  const scaleLength = SCALE_LENGTH_DEFAULT;
  const positionFilter = getPositionFilter();
  const positionSuffix = positionFilter ? t("positionSuffix")(positionFilter) : "";

  resultTitle.textContent = `${keys[0] ? keyDisplayLabel(keys[0], modeId) : ""} ${modeLabel(modeId)}` + positionSuffix;
  results.dataset.layout = keys.length === 1 ? "single" : "multi";
  results.replaceChildren(...keys.map((key, index) => makeCard(key, index, mode, maxSemitone, scaleLength)));

  // Sync circle of fifths selected state
  document.querySelectorAll(".fifths-svg text[data-key]").forEach((el) => el.removeAttribute("data-selected"));
  if (tonicSelect.value !== "all") {
    const circleGroup = modeId === "major" ? ".fifths-major" : ".fifths-minor";
    /* 等音调共用一个扇形：选中 F♯ 或 G♭ 都要点亮同一个位置 */
    const selectedEl = document.querySelector(`${circleGroup} text[data-key="${tonicSelect.value}"]`)
      || document.querySelector(`${circleGroup} [data-alias="${tonicSelect.value}"]`);
    if (selectedEl) selectedEl.closest("text[data-key]").setAttribute("data-selected", "true");
  }

  saveState();
}

const MODE_DEFAULTS = { major: "c", minor: "a" };

function handleModeChange() {
  const nextModeId = getModeId();
  const prevModeId = nextModeId === "major" ? "minor" : "major";
  /* 落在上一调式的默认主音（C 大调 / a 小调）时，跟随切到新调式的默认主音——
     两者是同调号的同名关系大小调（C 大调 ↔ a 小调）。其余主音尽量保留字母
     （E♭ 大调 → e♭ 小调）；新调式没有该字母时由 fillTonicOptions 回落。 */
  const preferred = tonicSelect.value === MODE_DEFAULTS[prevModeId]
    ? MODE_DEFAULTS[nextModeId]
    : tonicSelect.value;
  fillTonicOptions(nextModeId, preferred);
  render();
}

for (const modeInput of filters.querySelectorAll('input[name="mode"]')) {
  modeInput.addEventListener("change", handleModeChange);
}

tonicSelect.addEventListener("input", render);
tonicSelect.addEventListener("change", render);
positionSelect.addEventListener("input", render);
positionSelect.addEventListener("change", render);
filters.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

const saved = loadSavedState();
if (saved) {
  filters.elements.mode.value = saved.mode;
  updateStaticText();
  fillTonicOptions(saved.mode, saved.tonic);
  fillPositionOptions(saved.position);
} else {
  updateStaticText();
  fillTonicOptions("major", "c");
  fillPositionOptions("1");
}

render();
