import type { BaseLine, Scrapbox } from "./deps/scrapbox-std.ts";
declare const scrapbox: Scrapbox;

/** `base`の下に書き込む
 *
 * カーソル・選択の書き換えは公開APIにないため、ページの行編集APIで
 * 挿入位置を指定して書き込む。カーソル移動と選択解除は行わない。
 */
export const writeAfter = async (
  text: string,
  base: BaseLine,
  lineNo: number,
): Promise<number> => {
  const lines = scrapbox.Page.lines ?? [];

  // 挿入位置を探す

  // 1. baseのidと一致する行
  let insertNo = lines.findIndex((line) => line.id === base.id);
  if (insertNo < 0) {
    // 2. baseのtextと一致する行
    insertNo = lines.findIndex((line) => line.text === base.text);
  }
  if (insertNo < 0) {
    // 3. baseの行番号から推定する
    insertNo = Math.min(lineNo, Math.max(0, lines.length - 1));
  }

  // baseの次の行に書き込む
  scrapbox.Page.insertLine(text, insertNo + 1);
  await scrapbox.Page.waitForSave();

  return insertNo + text.split("\n").length;
};
