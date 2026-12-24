import assert from "node:assert/strict";
import { test } from "node:test";
import { getCharCountStatus, PLATFORM_PREVIEW } from "../src/lib/platform-preview.ts";

test("warns close to the limit and reports text above it", () => {
  const limit = PLATFORM_PREVIEW.twitter.charLimit;
  assert.equal(getCharCountStatus(252, limit), "ok");
  assert.equal(getCharCountStatus(253, limit), "warning");
  assert.equal(getCharCountStatus(280, limit), "warning");
  assert.equal(getCharCountStatus(281, limit), "over");
});
