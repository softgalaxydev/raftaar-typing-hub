import { Language, PassageLevel, Track } from "@/lib/types";
import { englishBeginnerPassages } from "./englishBeginner";
import { englishAdvancePassages } from "./englishAdvance";
import { hindiBeginnerPassages } from "./hindiBeginner";
import { hindiAdvancePassages } from "./hindiAdvance";

/**
 * Returns the full 20-level passage list for the selected language & track.
 */
export function getPassages(language: Language, track: Track): PassageLevel[] {
  if (language === "english") {
    return track === "beginner" ? englishBeginnerPassages : englishAdvancePassages;
  }
  return track === "beginner" ? hindiBeginnerPassages : hindiAdvancePassages;
}

/**
 * Returns a single passage level by number (falls back to level 1 if not found).
 */
export function getPassage(
  language: Language,
  track: Track,
  level: number
): PassageLevel {
  const list = getPassages(language, track);
  const found = list.find((item) => item.level === level);
  return found ?? list[0];
}
