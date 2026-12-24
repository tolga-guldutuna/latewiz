import assert from "node:assert/strict";
import { test } from "node:test";
import { formatInTimezone, getTimezoneOptions, isValidTimezone } from "../src/lib/timezones.ts";

test("formats a UTC time in the selected timezone", () => {
  assert.equal(formatInTimezone("2024-01-15T22:30:00Z", "yyyy-MM-dd HH:mm", "Europe/Istanbul"), "2024-01-16 01:30");
});

test("follows daylight saving time", () => {
  const time = (iso) => formatInTimezone(iso, "HH:mm", "America/New_York");
  assert.equal(time("2024-01-15T14:00:00Z"), "09:00");
  assert.equal(time("2024-07-15T14:00:00Z"), "10:00");
});

test("lists UTC first, adds valid extra timezones once and ignores invalid ones", () => {
  const options = getTimezoneOptions("Asia/Tbilisi", "Asia/Tokyo", "Mars/Base", null);
  assert.equal(options[0], "UTC");
  assert.equal(options.filter((zone) => zone === "Asia/Tokyo").length, 1);
  assert.ok(options.includes("Asia/Tbilisi"));
  assert.ok(!options.includes("Mars/Base"));
  assert.equal(isValidTimezone("Mars/Base"), false);
});
