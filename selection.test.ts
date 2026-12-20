import { assertEquals, assertStrictEquals } from "./deps/assert.ts";
import {
  getSelectedText,
  hasSelectionAll,
  normalizeSelectionRange,
} from "./selection.ts";

Deno.test("normalizeSelectionRange()", () => {
  const forward = {
    start: { line: 1, char: 2 },
    end: { line: 2, char: 1 },
  };
  assertStrictEquals(normalizeSelectionRange(forward), forward);

  const reversed = {
    start: { line: 2, char: 1 },
    end: { line: 1, char: 2 },
  };
  assertEquals(normalizeSelectionRange(reversed), forward);
});

Deno.test("getSelectedText()", () => {
  const lines = [{ text: "title" }, { text: "abcdef" }, { text: "ghijkl" }];
  assertEquals(
    getSelectedText({
      start: { line: 1, char: 2 },
      end: { line: 1, char: 5 },
    }, lines),
    "cde",
  );
  assertEquals(
    getSelectedText({
      start: { line: 1, char: 2 },
      end: { line: 2, char: 3 },
    }, lines),
    "cdef\nghi",
  );
  assertEquals(
    getSelectedText({
      start: { line: 2, char: 3 },
      end: { line: 1, char: 2 },
    }, lines),
    "cdef\nghi",
  );
  assertEquals(
    getSelectedText({
      start: { line: 1, char: 2 },
      end: { line: 1, char: 2 },
    }, lines),
    "",
  );
});

Deno.test("hasSelectionAll()", () => {
  const lines = [{ text: "title" }, { text: "abc" }, { text: "defg" }];
  assertEquals(
    hasSelectionAll({
      start: { line: 0, char: 0 },
      end: { line: 2, char: 4 },
    }, lines),
    true,
  );
  assertEquals(
    hasSelectionAll({
      start: { line: 2, char: 4 },
      end: { line: 0, char: 0 },
    }, lines),
    true,
  );
  assertEquals(
    hasSelectionAll({
      start: { line: 0, char: 0 },
      end: { line: 2, char: 3 },
    }, lines),
    false,
  );
});
