import { err, ok, type Result } from "@lucid-softworks/result";
import { describe, expect, expectTypeOf, it } from "vitest";

import { JsonParseError, safeJsonParse } from "../src/index.js";

describe("safeJsonParse", () => {
  it.each([
    ['{"ready":true}', { ready: true }],
    ["[1,2]", [1, 2]],
    ["null", null],
    ['"value"', "value"],
    ["42", 42],
  ])("parses %s", (input, expected) => {
    expect(safeJsonParse(input)).toEqual(ok(expected));
  });

  it("returns a stable error containing the input and cause", () => {
    const input = "{broken";
    const result = safeJsonParse(input);

    if (result.ok) {
      throw new Error("Expected malformed JSON to fail");
    }

    expect(result.error).toBeInstanceOf(Error);
    expect(result.error).toBeInstanceOf(JsonParseError);
    expect(result.error).toMatchObject({
      name: "JsonParseError",
      message: "Invalid JSON",
      input,
    });
    expect(result.error.cause).toBeInstanceOf(SyntaxError);
  });

  it("returns a Result rather than throwing", () => {
    const result = safeJsonParse("");

    expect(result).toEqual(err(expect.any(JsonParseError) as JsonParseError));
    expectTypeOf(result).toEqualTypeOf<Result<unknown, JsonParseError>>();
  });
});
