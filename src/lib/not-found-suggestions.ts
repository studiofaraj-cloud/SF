/**
 * "Forse cercavi" on the 404 page: the real pages whose words best match the
 * address that failed (/it/sito-veloce-padova → "Sviluppo siti web a Padova").
 * Old links from Google, other sites and chats usually point roughly at the
 * right topic, so a good guess turns a dead end into one click.
 *
 * Plain keyword matching, no AI. Each word of the address counts in
 * proportion to how rare it is among the candidates, so "padova" or "web"
 * (on many pages) weigh little and "ecommerce" or "geometri" decide.
 * Pure functions: the page passes the candidates, the browser passes its path.
 */

export type SuggestionKind = 'service' | 'sector' | 'guide' | 'page' | 'post' | 'project';

export type SuggestionCandidate = { href: string; label: string; kind: SuggestionKind };

const STOP = new Set([
  'it', 'en', 'www', 'html', 'htm', 'php', 'asp', 'aspx', 'index', 'amp',
  'di', 'del', 'della', 'delle', 'dei', 'degli', 'il', 'lo', 'la', 'le', 'gli', 'un', 'una', 'uno',
  'e', 'ed', 'a', 'al', 'alla', 'ai', 'in', 'con', 'per', 'su', 'da', 'tra', 'fra', 'che', 'come', 'non',
  'the', 'and', 'of', 'to', 'for', 'with', 'on', 'how', 'what', 'your', 'our',
]);

/** Lowercase words without accents, short endings trimmed so sito/siti and design/designer meet. */
export function words(text: string): string[] {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3 && !STOP.has(w) && !/^\d+$/.test(w))
    .map((w) => (w.length >= 4 ? w.replace(/(?:er|[aeios])$/, '') : w));
}

const ORDER: SuggestionKind[] = ['service', 'sector', 'guide', 'page', 'post', 'project'];

/** The words of a text plus its hyphenated compounds joined up, so "ecommerce" meets "e-commerce". */
const allWords = (text: string) => words(`${text} ${text.replace(/-/g, '')}`);

export function suggestPages(path: string, candidates: SuggestionCandidate[], max = 2): SuggestionCandidate[] {
  let decoded = path;
  try {
    decoded = decodeURIComponent(path);
  } catch {}
  const wanted = [...new Set(allWords(decoded))];
  if (wanted.length === 0) return [];
  const indexed = candidates.map((c) => ({ c, w: new Set(allWords(`${c.label} ${c.href}`)) }));
  const has = (set: Set<string>, w: string) => set.has(w) || (w.length >= 5 && [...set].some((x) => x.length >= 5 && (x.startsWith(w) || w.startsWith(x))));
  const weight = new Map(wanted.map((w) => [w, 1 / Math.max(1, indexed.filter((i) => has(i.w, w)).length)]));
  const ranked = indexed
    .map(({ c, w }) => ({ c, score: wanted.reduce((s, word) => s + (has(w, word) ? weight.get(word)! : 0), 0) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || ORDER.indexOf(a.c.kind) - ORDER.indexOf(b.c.kind) || a.c.label.length - b.c.label.length);
  // A further suggestion only when it matches nearly as well as the best one.
  return ranked
    .filter((r, i) => i === 0 || r.score >= ranked[0].score * 0.6)
    .slice(0, max)
    .map((r) => r.c);
}
