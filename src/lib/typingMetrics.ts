/**
 * Core typing engine & scoring utilities:
 * - Unicode NFC normalization (for accurate Hindi Mangal matching)
 * - Word tokenization & paragraph Enter-boundary detection
 * - Seamless endless passage expansion (auto-loop)
 * - Banded Needleman-Wunsch DP word alignment (fast even on 60-minute tests)
 * - Full/Half mistake classification, Gross/Net WPM, Accuracy, and Qualification rules
 */
import {
  Language,
  QUALIFY_WPM,
  Track,
  TypingResult,
  BackspaceMode,
  WordComparisonItem,
} from "./types";

/**
 * Normalize Unicode string so Windows Language Bar / Microsoft Indic Input Tools
 * (Mangal Inscript or Remington Gail) produce consistent canonical sequences.
 */
export function normalizeUnicode(text: string): string {
  return text.normalize("NFC");
}

/** Split reference passage into clean Unicode words */
export function splitPassageWords(passage: string): string[] {
  return normalizeUnicode(passage)
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Split user's typed text into words.
 * Only space-terminated words count as completed words per requirement:
 * "ek word type krk space dabane par ek word count hona chahiye".
 */
export function splitCompletedTypedWords(rawInput: string): {
  completedWords: string[];
  currentWord: string;
  currentWordStartIndex: number;
} {
  const normalized = normalizeUnicode(rawInput);
  if (normalized.length === 0) {
    return { completedWords: [], currentWord: "", currentWordStartIndex: 0 };
  }

  const endsWithSpace = /[\s]$/.test(normalized);
  const lastSpaceMatch = normalized.match(/[\s][^\s]*$/);

  let currentWordStartIndex = 0;
  let currentWord = "";

  if (endsWithSpace) {
    currentWordStartIndex = normalized.length;
    currentWord = "";
  } else if (lastSpaceMatch && typeof lastSpaceMatch.index === "number") {
    currentWordStartIndex = lastSpaceMatch.index + 1;
    currentWord = normalized.slice(currentWordStartIndex);
  } else {
    currentWordStartIndex = 0;
    currentWord = normalized;
  }

  const completedSlice = normalized.slice(0, currentWordStartIndex);
  const completedWords = completedSlice
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return { completedWords, currentWord, currentWordStartIndex };
}

export interface TypedWordToken {
  word: string;
  terminator: "space" | "newline" | "none";
}

/**
 * Extract completed words along with the exact first whitespace character after each word.
 * Lets us enforce Typing Master's rule: pressing Space instead of Enter at a line/paragraph break
 * marks that word as a Full Mistake even if the user later presses Enter.
 */
export function extractCompletedWordTokens(rawInput: string): TypedWordToken[] {
  const normalized = normalizeUnicode(rawInput);
  if (normalized.length === 0) return [];

  const { currentWordStartIndex } = splitCompletedTypedWords(normalized);
  const completedSlice = normalized.slice(0, currentWordStartIndex);
  const tokens: TypedWordToken[] = [];
  const regex = /(\S+)(\s+)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(completedSlice)) !== null) {
    const ws = match[2];
    const isNewline = ws.startsWith("\n") || ws.startsWith("\r");
    tokens.push({
      word: match[1],
      terminator: isNewline ? "newline" : "space",
    });
  }

  return tokens;
}

/**
 * Build the set of 0-based reference word indices where the user must press Enter
 * immediately after that word (cyclically repeated for auto-looped passages).
 */
export function getExpectedEnterAfterIndices(
  passageText: string,
  totalWords: number
): Set<number> {
  const result = new Set<number>();
  if (totalWords <= 0) return result;

  const lineLengths = normalizeUnicode(passageText)
    .split(/\r?\n/)
    .map((line) => splitPassageWords(line).length)
    .filter((len) => len > 0);

  if (lineLengths.length === 0) return result;

  let cursor = 0;
  let idx = 0;
  while (cursor < totalWords) {
    const size = lineLengths[idx % lineLengths.length];
    const endWordIndex = cursor + size - 1;
    if (endWordIndex < totalWords) {
      result.add(endWordIndex);
    }
    cursor += size;
    idx++;
  }

  return result;
}

/** Strip common English & Hindi punctuation marks from start/end of a word */
function stripEdgePunctuation(word: string): string {
  return word.replace(
    /^[\s"'“”‘’()[\]{},.;:!?।॥\-–—_]+|[\s"'“”‘’()[\]{},.;:!?।॥\-–—_]+$/g,
    ""
  );
}

/** Normalize minor Hindi Mangal IME variance (nukta, chandrabindu vs anusvara, ZWJ/ZWNJ) */
function normalizeHindiLoose(word: string): string {
  return word
    .normalize("NFD")
    .replace(/\u093C/g, "") // strip nukta
    .replace(/\u0901/g, "\u0902") // chandrabindu -> anusvara
    .replace(/[\u200C\u200D]/g, "") // strip ZWNJ/ZWJ
    .normalize("NFC");
}

function classifyPair(
  expected: string,
  typed: string,
  language: Language
): { kind: "correct" | "half-mistake" | "full-mistake"; reason?: string } {
  const expNorm = normalizeUnicode(expected);
  const typNorm = normalizeUnicode(typed);

  if (expNorm === typNorm) {
    return { kind: "correct" };
  }

  const expNoPunct = stripEdgePunctuation(expNorm);
  const typNoPunct = stripEdgePunctuation(typNorm);

  if (language === "english") {
    if (expNorm.toLowerCase() === typNorm.toLowerCase()) {
      return { kind: "half-mistake", reason: "Capitalization" };
    }
    if (expNoPunct && expNoPunct === typNoPunct) {
      return { kind: "half-mistake", reason: "Punctuation" };
    }
    if (expNoPunct && expNoPunct.toLowerCase() === typNoPunct.toLowerCase()) {
      return { kind: "half-mistake", reason: "Case / Punctuation" };
    }
    return { kind: "full-mistake", reason: "Spelling mismatch" };
  }

  // Hindi (Unicode / Mangal)
  if (expNoPunct && expNoPunct === typNoPunct) {
    return { kind: "half-mistake", reason: "विराम चिह्न (Punctuation)" };
  }

  const expLoose = normalizeHindiLoose(expNorm);
  const typLoose = normalizeHindiLoose(typNorm);
  if (expLoose === typLoose) {
    return { kind: "half-mistake", reason: "नुक्ता / चंद्रबिंदु" };
  }

  if (
    expNoPunct &&
    normalizeHindiLoose(expNoPunct) === normalizeHindiLoose(typNoPunct)
  ) {
    return { kind: "half-mistake", reason: "विराम चिह्न / मात्रा रूप" };
  }

  return { kind: "full-mistake", reason: "शब्द अशुद्धि (Wrong word)" };
}

/**
 * Seamlessly repeat base passage words so any test duration (1m to 60m)
 * always has enough reference text ahead of the user.
 */
export function expandRefWords(
  baseRefWords: string[],
  requiredLength: number
): string[] {
  if (baseRefWords.length === 0 || requiredLength <= 0) return [];
  if (requiredLength <= baseRefWords.length) return baseRefWords;

  const result: string[] = new Array(requiredLength);
  const len = baseRefWords.length;
  for (let i = 0; i < requiredLength; i++) {
    result[i] = baseRefWords[i % len];
  }
  return result;
}

/**
 * Align typed words against reference words using free-end-gap banded Needleman-Wunsch DP.
 * Banded DP stays fast and low-memory even on 60-minute marathon tests (3,000+ words).
 * Untouched reference words past the user's stopping point are NOT penalized as omissions.
 */
function alignWords(
  refWords: string[],
  typedWords: string[],
  language: Language
): WordComparisonItem[] {
  const n = typedWords.length;
  const maxRef = Math.min(refWords.length, n + 40);
  const ref = refWords.slice(0, maxRef);
  const m = ref.length;

  if (n === 0) return [];
  if (m === 0) {
    return typedWords.map((t) => ({
      kind: "extra",
      typed: t,
      reason: "Extra word",
    }));
  }

  // Use generous band around diagonal so normal typos/omissions align optimally
  // while keeping memory & CPU O(n * band) even for huge marathon sessions.
  const BAND = n <= 120 ? m : 36;
  const stride = Math.min(m, 2 * BAND + 1) + 1;
  const useFull = stride >= m + 1;

  const OMIT_COST = 2.05;
  const EXTRA_COST = 2.05;
  const INF = 1e12;

  if (useFull) {
    const fullStride = m + 1;
    const dp = new Float64Array((n + 1) * fullStride);
    // 0 = diag (match/sub), 1 = left (omission / skip ref), 2 = up (extra typed word)
    const back = new Uint8Array((n + 1) * fullStride);

    for (let i = 1; i <= n; i++) {
      dp[i * fullStride] = i * EXTRA_COST;
      back[i * fullStride] = 2;
    }
    for (let j = 1; j <= m; j++) {
      dp[j] = j * OMIT_COST;
      back[j] = 1;
    }

    for (let i = 1; i <= n; i++) {
      const tWord = typedWords[i - 1];
      const rowOff = i * fullStride;
      const prevRowOff = (i - 1) * fullStride;

      for (let j = 1; j <= m; j++) {
        const pair = classifyPair(ref[j - 1], tWord, language);
        const subCost =
          pair.kind === "correct" ? 0 : pair.kind === "half-mistake" ? 1 : 2;

        const diag = dp[prevRowOff + (j - 1)] + subCost;
        const omit = dp[rowOff + (j - 1)] + OMIT_COST;
        const extra = dp[prevRowOff + j] + EXTRA_COST;

        let best = diag;
        let dir = 0;

        if (omit < best) {
          best = omit;
          dir = 1;
        }
        if (extra < best) {
          best = extra;
          dir = 2;
        }

        dp[rowOff + j] = best;
        back[rowOff + j] = dir;
      }
    }

    const lastRow = n * fullStride;
    let bestJ = 0;
    let bestScore = dp[lastRow];
    for (let j = 1; j <= m; j++) {
      const score = dp[lastRow + j];
      if (score < bestScore) {
        bestScore = score;
        bestJ = j;
      }
    }

    const comparison: WordComparisonItem[] = [];
    let i = n;
    let j = bestJ;

    while (i > 0 || j > 0) {
      const dir = back[i * fullStride + j];
      if (i > 0 && j > 0 && dir === 0) {
        const pair = classifyPair(ref[j - 1], typedWords[i - 1], language);
        comparison.push({
          kind: pair.kind,
          expected: ref[j - 1],
          typed: typedWords[i - 1],
          reason: pair.reason,
        });
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dir === 1)) {
        comparison.push({
          kind: "omission",
          expected: ref[j - 1],
          reason: "Skipped word",
        });
        j--;
      } else {
        comparison.push({
          kind: "extra",
          typed: typedWords[i - 1],
          reason: "Extra word",
        });
        i--;
      }
    }

    comparison.reverse();
    return comparison;
  }

  // Banded path for long marathon tests (n > 120)
  const bandWidth = 2 * BAND + 1;
  const dp = new Float64Array((n + 1) * bandWidth);
  dp.fill(INF);
  const back = new Uint8Array((n + 1) * bandWidth);

  const colIndex = (row: number, j: number) => j - (row - BAND);

  // Row 0 initialization
  for (let j = 0; j <= Math.min(m, BAND); j++) {
    const c = colIndex(0, j);
    if (c >= 0 && c < bandWidth) {
      dp[c] = j * OMIT_COST;
      back[c] = 1;
    }
  }

  for (let i = 1; i <= n; i++) {
    const tWord = typedWords[i - 1];
    const rowOff = i * bandWidth;
    const prevRowOff = (i - 1) * bandWidth;
    const jStart = Math.max(0, i - BAND);
    const jEnd = Math.min(m, i + BAND);

    for (let j = jStart; j <= jEnd; j++) {
      const c = colIndex(i, j);
      if (j === 0) {
        dp[rowOff + c] = i * EXTRA_COST;
        back[rowOff + c] = 2;
        continue;
      }

      let best = INF;
      let dir = 0;

      // Diag (i-1, j-1)
      const prevC = colIndex(i - 1, j - 1);
      if (prevC >= 0 && prevC < bandWidth) {
        const pair = classifyPair(ref[j - 1], tWord, language);
        const subCost =
          pair.kind === "correct" ? 0 : pair.kind === "half-mistake" ? 1 : 2;
        const cand = dp[prevRowOff + prevC] + subCost;
        if (cand < best) {
          best = cand;
          dir = 0;
        }
      }

      // Omit (i, j-1)
      const leftC = colIndex(i, j - 1);
      if (leftC >= 0 && leftC < bandWidth) {
        const cand = dp[rowOff + leftC] + OMIT_COST;
        if (cand < best) {
          best = cand;
          dir = 1;
        }
      }

      // Extra (i-1, j)
      const upC = colIndex(i - 1, j);
      if (upC >= 0 && upC < bandWidth) {
        const cand = dp[prevRowOff + upC] + EXTRA_COST;
        if (cand < best) {
          best = cand;
          dir = 2;
        }
      }

      dp[rowOff + c] = best;
      back[rowOff + c] = dir;
    }
  }

  // Free end-gap within last row's band
  const lastRow = n * bandWidth;
  let bestJ = Math.max(0, n - BAND);
  let bestScore = INF;
  const endLimit = Math.min(m, n + BAND);
  for (let j = Math.max(0, n - BAND); j <= endLimit; j++) {
    const c = colIndex(n, j);
    const score = dp[lastRow + c];
    if (score < bestScore) {
      bestScore = score;
      bestJ = j;
    }
  }

  const comparison: WordComparisonItem[] = [];
  let i = n;
  let j = bestJ;

  while (i > 0 || j > 0) {
    const c = colIndex(i, j);
    const dir = c >= 0 && c < bandWidth ? back[i * bandWidth + c] : i > j ? 2 : 1;
    if (i > 0 && j > 0 && dir === 0) {
      const pair = classifyPair(ref[j - 1], typedWords[i - 1], language);
      comparison.push({
        kind: pair.kind,
        expected: ref[j - 1],
        typed: typedWords[i - 1],
        reason: pair.reason,
      });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dir === 1)) {
      comparison.push({
        kind: "omission",
        expected: ref[j - 1],
        reason: "Skipped word",
      });
      j--;
    } else {
      comparison.push({
        kind: "extra",
        typed: typedWords[i - 1],
        reason: "Extra word",
      });
      i--;
    }
  }

  comparison.reverse();
  return comparison;
}

export interface ComputeResultInput {
  language: Language;
  track: Track;
  level: number;
  levelTitle: string;
  passageText: string;
  rawTypedText: string;
  durationMinutes: number;
  elapsedSeconds: number;
  backspaceMode: BackspaceMode;
  wordHighlight: boolean;
  backspaceCount: number;
  loopWithNewline?: boolean;
}

/**
 * Enforce Typing Master's Enter rule on aligned comparison items:
 * when a reference word ends a line/paragraph and requires Enter, pressing Space
 * immediately after that word counts as a Full Mistake.
 */
function applyEnterTerminatorRule(
  comparison: WordComparisonItem[],
  typedTokens: TypedWordToken[],
  expectedEnterAfter: Set<number>
): WordComparisonItem[] {
  if (expectedEnterAfter.size === 0) return comparison;

  let refIdx = 0;
  let typedIdx = 0;

  return comparison.map((item) => {
    if (item.kind === "omission") {
      refIdx++;
      return item;
    }
    if (item.kind === "extra") {
      typedIdx++;
      return item;
    }

    const currentRefIdx = refIdx;
    const token = typedTokens[typedIdx];
    refIdx++;
    typedIdx++;

    if (
      expectedEnterAfter.has(currentRefIdx) &&
      token &&
      token.terminator === "space" &&
      item.kind === "correct"
    ) {
      return {
        kind: "full-mistake",
        expected: item.expected,
        typed: item.typed,
        reason: "Expected Enter ↵ (pressed Space)",
      };
    }

    return item;
  });
}

export function computeTypingResult(input: ComputeResultInput): TypingResult {
  const baseRefWords = splitPassageWords(input.passageText);
  const { completedWords, currentWord } = splitCompletedTypedWords(
    input.rawTypedText
  );
  const typedTokens = extractCompletedWordTokens(input.rawTypedText);

  const typedWords = [...completedWords];
  // Expand base passage cleanly in an infinite loop so marathon tests score accurately
  const loopedRefWords = expandRefWords(baseRefWords, typedWords.length + 40);

  // If user typed the next expected word cleanly right as they hit Submit without trailing space, include it.
  if (
    currentWord &&
    loopedRefWords[typedWords.length] &&
    normalizeUnicode(currentWord) ===
      normalizeUnicode(loopedRefWords[typedWords.length])
  ) {
    typedWords.push(currentWord);
    typedTokens.push({ word: currentWord, terminator: "none" });
  }

  const rawComparison = alignWords(loopedRefWords, typedWords, input.language);
  const expectedEnterAfter = input.loopWithNewline
    ? getExpectedEnterAfterIndices(input.passageText, loopedRefWords.length)
    : new Set<number>();

  const comparison = applyEnterTerminatorRule(
    rawComparison,
    typedTokens,
    expectedEnterAfter
  );

  let correctWords = 0;
  let fullMistakes = 0;
  let halfMistakes = 0;
  let omissions = 0;
  let extraWords = 0;

  for (const item of comparison) {
    switch (item.kind) {
      case "correct":
        correctWords++;
        break;
      case "half-mistake":
        halfMistakes++;
        break;
      case "full-mistake":
        fullMistakes++;
        break;
      case "omission":
        omissions++;
        break;
      case "extra":
        extraWords++;
        fullMistakes++;
        break;
    }
  }

  const totalWordsTyped = typedWords.length;
  const safeElapsedSeconds = Math.max(1, input.elapsedSeconds);
  const elapsedMinutes = safeElapsedSeconds / 60;

  const grossSpeed = totalWordsTyped / elapsedMinutes;
  const errorPenalty = fullMistakes + omissions + halfMistakes * 0.5;
  const netWpm = Math.max(0, (totalWordsTyped - errorPenalty) / elapsedMinutes);

  const denominator = totalWordsTyped + omissions;
  const accuracy =
    denominator > 0
      ? Math.max(
          0,
          Math.min(100, ((correctWords + halfMistakes * 0.5) / denominator) * 100)
        )
      : 0;

  const qualifyTargetWpm = QUALIFY_WPM[input.language];
  const roundedNetWpm = Number(netWpm.toFixed(1));
  const status =
    roundedNetWpm >= qualifyTargetWpm ? "QUALIFIED" : "NOT QUALIFIED";

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    language: input.language,
    track: input.track,
    level: input.level,
    levelTitle: input.levelTitle,
    durationMinutes: input.durationMinutes,
    elapsedSeconds: safeElapsedSeconds,
    backspaceMode: input.backspaceMode,
    wordHighlight: input.wordHighlight,
    totalWordsTyped,
    correctWords,
    omissions,
    fullMistakes,
    halfMistakes,
    extraWords,
    backspaceCount: input.backspaceCount,
    grossSpeed: Number(grossSpeed.toFixed(1)),
    netWpm: roundedNetWpm,
    accuracy: Number(accuracy.toFixed(1)),
    qualifyTargetWpm,
    status,
    comparison,
  };
}

/**
 * Compute live error count (full mistakes + half mistakes + omissions)
 * using the same alignment logic as final scoring.
 */
export function countLiveErrors(
  baseRefWords: string[],
  completedWords: string[],
  language: Language,
  options?: {
    passageText: string;
    loopWithNewline?: boolean;
    typedTokens: TypedWordToken[];
  }
): number {
  if (completedWords.length === 0) return 0;
  const loopedRefWords = expandRefWords(baseRefWords, completedWords.length + 40);
  const rawComparison = alignWords(loopedRefWords, completedWords, language);
  const comparison =
    options?.loopWithNewline
      ? applyEnterTerminatorRule(
          rawComparison,
          options.typedTokens,
          getExpectedEnterAfterIndices(
            options.passageText,
            loopedRefWords.length
          )
        )
      : rawComparison;

  let errors = 0;
  for (const item of comparison) {
    if (item.kind !== "correct") {
      errors++;
    }
  }
  return errors;
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

export function formatDateTime(iso: string): string {
  try {
    const date = new Date(iso);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return iso;
  }
}
