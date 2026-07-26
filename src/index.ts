import { err, ok, type Result } from "@lucid-softworks/result";

export class JsonParseError extends Error {
  public override readonly name = "JsonParseError";
  public override readonly cause: unknown;
  public readonly input: string;

  public constructor(input: string, cause: unknown) {
    super("Invalid JSON");
    this.input = input;
    this.cause = cause;
  }
}

/**
 * Parses JSON without throwing.
 */
export function safeJsonParse(input: string): Result<unknown, JsonParseError> {
  try {
    return ok(JSON.parse(input) as unknown);
  } catch (cause) {
    return err(new JsonParseError(input, cause));
  }
}
