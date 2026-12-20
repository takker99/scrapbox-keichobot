import { assertEquals } from "./deps/assert.ts";
import { writeAfter } from "./writeAfter.ts";

Deno.test("writeAfter() inserts text after the base line", async () => {
  const calls: { text: string; line: number }[] = [];
  let saved = false;
  Object.defineProperty(globalThis, "scrapbox", {
    configurable: true,
    value: {
      Page: {
        lines: [
          { id: "1", text: "title" },
          { id: "2", text: "base" },
          { id: "3", text: "tail" },
        ],
        insertLine: (text: string, line: number) => calls.push({ text, line }),
        waitForSave: () => {
          saved = true;
          return Promise.resolve();
        },
      },
    },
  });

  const result = await writeAfter(
    "first\nsecond",
    { id: "2", text: "base", userId: "", created: 0, updated: 0 },
    0,
  );

  assertEquals(result, 3);
  assertEquals(saved, true);
  assertEquals(calls, [{ text: "first\nsecond", line: 2 }]);
});

Deno.test("writeAfter() falls back to line number", async () => {
  const calls: { text: string; line: number }[] = [];
  Object.defineProperty(globalThis, "scrapbox", {
    configurable: true,
    value: {
      Page: {
        lines: [
          { id: "1", text: "title" },
          { id: "2", text: "base" },
        ],
        insertLine: (text: string, line: number) => calls.push({ text, line }),
        waitForSave: () => Promise.resolve(),
      },
    },
  });

  const result = await writeAfter(
    "text",
    { id: "missing", text: "missing", userId: "", created: 0, updated: 0 },
    0,
  );

  assertEquals(result, 1);
  assertEquals(calls, [{ text: "text", line: 1 }]);
});
