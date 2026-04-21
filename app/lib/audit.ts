import { zxcvbn, zxcvbnOptions } from "@zxcvbn-ts/core";
import * as zxcvbnCommonPackage from "@zxcvbn-ts/language-common";
import * as zxcvbnEnPackage from "@zxcvbn-ts/language-en";

let initialised = false;

function ensureInitialised() {
  if (initialised) return;
  zxcvbnOptions.setOptions({
    dictionary: {
      ...zxcvbnCommonPackage.dictionary,
      ...zxcvbnEnPackage.dictionary,
    },
    graphs: zxcvbnCommonPackage.adjacencyGraphs,
    translations: zxcvbnEnPackage.translations,
  });
  initialised = true;
}

export type CharClass = "lower" | "upper" | "digit" | "symbol";

export type AuditResult = {
  score: 0 | 1 | 2 | 3 | 4;
  scoreLabel: string;
  naiveEntropyBits: number;
  guessesLog10: number;
  crackTimes: {
    onlineThrottled: string;
    onlineUnthrottled: string;
    offlineSlowHash: string;
    offlineFastHash: string;
  };
  charClasses: Record<CharClass, boolean>;
  classCount: number;
  length: number;
  feedback: {
    warning: string;
    suggestions: string[];
  };
};

const SCORE_LABELS: Record<AuditResult["score"], string> = {
  0: "Very weak",
  1: "Weak",
  2: "Fair",
  3: "Strong",
  4: "Excellent",
};

const CHAR_SETS: Record<CharClass, RegExp> = {
  lower: /[a-z]/,
  upper: /[A-Z]/,
  digit: /[0-9]/,
  symbol: /[^A-Za-z0-9]/,
};

const CHAR_SET_SIZES: Record<CharClass, number> = {
  lower: 26,
  upper: 26,
  digit: 10,
  symbol: 33,
};

export function auditPassword(password: string): AuditResult {
  ensureInitialised();

  const charClasses: Record<CharClass, boolean> = {
    lower: CHAR_SETS.lower.test(password),
    upper: CHAR_SETS.upper.test(password),
    digit: CHAR_SETS.digit.test(password),
    symbol: CHAR_SETS.symbol.test(password),
  };

  let charsetSize = 0;
  for (const k of Object.keys(charClasses) as CharClass[]) {
    if (charClasses[k]) charsetSize += CHAR_SET_SIZES[k];
  }

  const naiveEntropyBits =
    charsetSize > 0 ? password.length * Math.log2(charsetSize) : 0;

  const z = zxcvbn(password);
  const score = z.score as AuditResult["score"];
  const guessesLog10 = z.guessesLog10;

  const cts = z.crackTimesDisplay;

  const classCount = Object.values(charClasses).filter(Boolean).length;

  return {
    score,
    scoreLabel: SCORE_LABELS[score],
    naiveEntropyBits,
    guessesLog10,
    crackTimes: {
      onlineThrottled: String(cts.onlineThrottling100PerHour),
      onlineUnthrottled: String(cts.onlineNoThrottling10PerSecond),
      offlineSlowHash: String(cts.offlineSlowHashing1e4PerSecond),
      offlineFastHash: String(cts.offlineFastHashing1e10PerSecond),
    },
    charClasses,
    classCount,
    length: password.length,
    feedback: {
      warning: z.feedback.warning ?? "",
      suggestions: z.feedback.suggestions ?? [],
    },
  };
}
