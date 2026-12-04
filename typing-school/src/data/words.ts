/**
 * Words for the 60-second speed test and as the default practice text.
 * Common English, no punctuation — the test measures raw typing speed.
 */

export const WORDS: string[] = [
  "the", "of", "and", "to", "in", "is", "you", "that", "it", "he",
  "was", "for", "on", "are", "with", "as", "his", "they", "be", "at",
  "one", "have", "this", "from", "or", "had", "by", "not", "word", "but",
  "what", "some", "we", "can", "out", "other", "were", "all", "there", "when",
  "up", "use", "your", "how", "said", "an", "each", "she", "which", "do",
  "their", "time", "if", "will", "way", "about", "many", "then", "them", "would",
  "write", "like", "so", "these", "her", "long", "make", "thing", "see", "him",
  "two", "has", "look", "more", "day", "could", "go", "come", "did", "number",
  "sound", "no", "most", "people", "my", "over", "know", "water", "than", "call",
  "first", "who", "may", "down", "side", "been", "now", "find", "any", "new",
  "work", "part", "take", "get", "place", "made", "live", "where", "after", "back",
  "little", "only", "round", "man", "year", "came", "show", "every", "good", "me",
  "give", "our", "under", "name", "very", "through", "just", "form", "sentence", "great",
  "think", "say", "help", "low", "line", "differ", "turn", "cause", "much", "mean",
  "before", "move", "right", "boy", "old", "too", "same", "tell", "does", "set",
  "three", "want", "air", "well", "also", "play", "small", "end", "put", "home",
  "read", "hand", "port", "large", "spell", "add", "even", "land", "here", "must",
  "big", "high", "such", "follow", "act", "why", "ask", "men", "change", "went",
  "light", "kind", "off", "need", "house", "picture", "try", "us", "again", "animal",
  "point", "mother", "world", "near", "build", "self", "earth", "father", "head", "stand",
];

/**
 * Deterministic run of words, identical on the server and in the browser.
 * Used for the speed test's first render so hydration cannot mismatch.
 */
export function seededWords(
  seed: number,
  count: number,
  list: string[] = WORDS,
): string {
  let state = seed >>> 0;
  const picked: string[] = [];
  for (let i = 0; i < count; i += 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    picked.push(list[state % list.length]);
  }
  return picked.join(" ");
}

/** A random run of words, long enough that a fast typist won't run out. */
export function randomWords(count: number, list: string[] = WORDS): string {
  const picked: string[] = [];
  for (let i = 0; i < count; i += 1) {
    picked.push(list[Math.floor(Math.random() * list.length)]);
  }
  return picked.join(" ");
}
