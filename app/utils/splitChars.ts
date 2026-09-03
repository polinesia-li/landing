/** Разделителями слов считаем только обычные пробелы: `&nbsp;` должен склеивать слова. */
const SEPARATOR = /([ \t\n\r]+)/;
const IS_SEPARATOR = /^[ \t\n\r]+$/;

/**
 * Оборачивает слова и символы элемента в span'ы, проставляя каждому символу
 * инлайновую переменную `--i` — его позицию от 0 до 1.
 *
 * Слова обёрнуты отдельно и получают `white-space: nowrap`, иначе браузер
 * вправе перенести строку между любыми двумя символами.
 */
export function splitChars(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  const total = nodes.reduce(
    (sum, node) => sum + node.data.replace(/[ \t\n\r]+/g, "").length,
    0,
  );
  if (!total) return;

  const denominator = Math.max(total - 1, 1);
  let index = 0;

  for (const node of nodes) {
    const fragment = document.createDocumentFragment();

    for (const part of node.data.split(SEPARATOR)) {
      if (!part) continue;

      if (IS_SEPARATOR.test(part)) {
        fragment.append(part);
        continue;
      }

      const word = document.createElement("span");
      word.className = "fill_word";

      for (const character of part) {
        const span = document.createElement("span");
        span.className = "fill_char";
        span.textContent = character;
        span.style.setProperty("--i", String(index / denominator));
        index += 1;
        word.append(span);
      }

      fragment.append(word);
    }

    node.replaceWith(fragment);
  }
}
