// Typesetting for every page (redesign, Dec 2026): no widows (one word alone on a paragraph's
// last line), no sentence that starts with its first word stranded at the end of a line, no one- or
// two-letter word ("a", "an", "to") or short joining word ("and", "the", "with") ending a line, and no hyphenated word split at its hyphen.
// `text-wrap: pretty` in app.css does most of the widow work in Chromium; this pass makes the
// rules hold everywhere:
//   - a sentence's first word is joined to the next word (". New domains" never breaks after "New"),
//     also when the sentence starts after a line break or runs into a styled word;
//   - a one- or two-letter word, or a short conjunction, article or preposition ("and", "the",
//     "with"), is joined to the next word ("emails a / month" or "and / Lettr" never happens);
//   - a number is joined to the word after it ("50 MB", "3,000 emails", "$15 a month");
//   - hyphenated words get a word joiner after each hyphen ("drag-and-drop" stays whole);
//   - a block's last two words are joined ("goes out." never leaves "out." alone).
// Joins use non-breaking spaces, so nothing changes visually. Product mockups and code are left
// alone. Idempotent, so it can re-run as content appears.

const skip = 'pre, code, script, style, textarea, [contenteditable], [data-markdown="skip"]';
const blocks = "p, li, dd, dt, td, th, h1, h2, h3, h4, h5, h6, summary, figcaption, blockquote";
/** The element a run of text belongs to; joins never cross from one of these into the next. */
const container = `${blocks}, button, a, div, section, ul, ol, td, th, label`;
const nbsp = " ";
const joiner = "⁠";
/** Regular, breakable whitespace (a non-breaking space is already a join). */
const breakable = /^[ \t\n\r\f]+$/;
/** Short words that read wrong at the end of a line, on top of every one- or two-letter word. */
const joining =
  /^(and|but|nor|yet|the|for|via|per|its|our|any|with|from|into|onto|than|that|your|each)$/i;
/** A bare number or price, which reads wrong apart from its unit or noun. */
const number = /^[$€£]?\d(?:[\d,.]*\d)?[kKM]?[+%]?$/;

/**
 * Whitespace between two children of a flex or grid box is never drawn. Made non-breaking, it would
 * become a box of its own (an empty line in a flex column), so a join never lands on it.
 */
function isLayoutGap(node: Text): boolean {
  const parent = node.parentElement;
  if (!parent || !breakable.test(node.nodeValue ?? "")) return false;
  const display = getComputedStyle(parent).display;
  return display.includes("flex") || display.includes("grid");
}

function textNodes(root: Node): Text[] {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

function joinWords(root: HTMLElement) {
  let previousWord = "";
  let previousBlock: Element | null = null;
  // A word that needed joining ended its text node; the next node's leading space is the join.
  let carry = false;

  for (const node of textNodes(root)) {
    const block = node.parentElement?.closest(container) ?? null;
    if (block !== previousBlock) {
      previousWord = "";
      carry = false;
      previousBlock = block;
    }

    const tokens: string[] = [...((node.nodeValue ?? "").match(/\s+|[^\s]+/g) ?? [])];
    const first = tokens[0];
    if (carry && first !== undefined && breakable.test(first) && !isLayoutGap(node))
      tokens[0] = nbsp;
    carry = false;

    for (const [i, token] of tokens.entries()) {
      if (/^\s+$/.test(token)) continue;
      tokens[i] = token.replace(/([A-Za-z])-(?=[A-Za-z0-9])/g, `$1-${joiner}`);
      const startsSentence = /[.!?]$/.test(previousWord);
      // An opening bracket or quote doesn't change the word: "(up to" joins like "up to".
      const word = token.replace(/^[("'“‘]+/, "");
      const isShort = /^[A-Za-z]{1,2}$/.test(word) || joining.test(word) || number.test(word);
      previousWord = token;
      if (!startsSentence && !isShort) continue;
      const next = tokens[i + 1];
      if (next === undefined) carry = true;
      else if (breakable.test(next)) tokens[i + 1] = nbsp;
    }

    const value = tokens.join("");
    if (value !== node.nodeValue) node.nodeValue = value;
  }
}

function joinLastWords(root: HTMLElement) {
  for (const block of root.querySelectorAll<HTMLElement>(blocks)) {
    if (block.closest(skip)) continue;
    // A heading of three words or fewer is left free (owner, 2 Dec 2026): joining its last two
    // words strands the first one ("Email / deliverability checklist").
    if (/^H[1-6]$/.test(block.tagName) && (block.textContent ?? "").trim().split(/\s+/).length <= 3)
      continue;
    const last = textNodes(block).findLast((node) => node.nodeValue?.trim());
    if (!last?.nodeValue) continue;
    // Only when the last word is short enough that joining it can't push the line out of its box.
    const match = last.nodeValue.match(/ ([^\s]{1,16}\s*)$/);
    if (!match || match.index === undefined) continue;
    last.nodeValue = last.nodeValue.slice(0, match.index) + nbsp + match[1];
  }
}

export function typeset(root: HTMLElement) {
  joinWords(root);
  joinLastWords(root);
}

/** Typesets `root` now and again whenever new content is rendered into it (accordions, tabs). */
export function watchTypeset(root: HTMLElement) {
  typeset(root);
  let frame = 0;
  const observer = new MutationObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => typeset(root));
  });
  observer.observe(root, { childList: true, subtree: true });
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  };
}
