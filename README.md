# `@lucid-softworks/safe-json-parse`

Parse JSON into `@lucid-softworks/result` without throwing.

```ts
import { safeJsonParse } from "@lucid-softworks/safe-json-parse";

const input = '{"name":"Ada"}';
const result = safeJsonParse(input);
```

Valid JSON produces `Ok<unknown>`. Invalid input produces `Err<JsonParseError>`;
the error retains both the original input and parser error as `cause`.
