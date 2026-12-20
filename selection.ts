import type {
  Position,
  Scrapbox,
  SelectionRange,
} from "./deps/scrapbox-std.ts";
declare const scrapbox: Scrapbox;

const zeroPosition = (): Position => ({ line: 0, char: 0 });

/** 現在のカーソル位置を取得する */
export const getCursorPosition = (): Position => {
  const cursor = scrapbox.Page.cursor;
  return cursor ? { line: cursor.line, char: cursor.char } : zeroPosition();
};

/** 現在の選択範囲を取得する
 *
 * 選択していないときは先頭の空範囲を返す
 */
export const getSelectionRange = (): SelectionRange =>
  scrapbox.Page.selection ?? {
    start: zeroPosition(),
    end: zeroPosition(),
  };

/** 選択範囲の始点が終点より後にないようにする */
export const normalizeSelectionRange = (
  range: SelectionRange,
): SelectionRange => {
  const { start, end } = range;
  const reversed = start.line > end.line ||
    (start.line === end.line && start.char > end.char);
  return reversed ? { start: end, end: start } : range;
};

/** 選択範囲の文字列を取得する */
export const getSelectedText = (
  range: SelectionRange,
  lines: readonly { text: string }[],
): string => {
  const { start, end } = normalizeSelectionRange(range);
  if (start.line === end.line && start.char === end.char) return "";
  if (start.line === end.line) {
    return lines[start.line]?.text.slice(start.char, end.char) ?? "";
  }
  return [
    lines[start.line]?.text.slice(start.char) ?? "",
    ...lines.slice(start.line + 1, end.line).map((line) => line.text),
    lines[end.line]?.text.slice(0, end.char) ?? "",
  ].join("\n");
};

/** ページ全体が選択されているか判定する */
export const hasSelectionAll = (
  range: SelectionRange,
  lines: readonly { text: string }[],
): boolean => {
  if (lines.length === 0) return false;
  const { start, end } = normalizeSelectionRange(range);
  const lastLineNo = lines.length - 1;
  return start.line === 0 && start.char === 0 &&
    end.line === lastLineNo &&
    end.char === lines[lastLineNo].text.length;
};
