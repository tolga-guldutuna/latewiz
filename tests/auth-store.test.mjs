import assert from "node:assert/strict";
import { test } from "node:test";

const saved = new Map([
  // An old, incomplete shape. It used to crash the dashboard while loading.
  ["latewiz-auth", JSON.stringify({ state: { apiKey: "synthetic", usageStats: { planName: "" } }, version: 0 })],
]);
globalThis.localStorage = {
  getItem: (name) => saved.get(name) ?? null,
  setItem: (name, value) => saved.set(name, value),
  removeItem: (name) => saved.delete(name),
};
globalThis.window = { localStorage: globalThis.localStorage };

const { useAuthStore } = await import("../src/stores/auth-store.ts");
const empty = { planName: "Free", limits: { uploads: 0, profiles: 0 }, usage: { uploads: 0, profiles: 0 } };

test("repairs incomplete saved usage data", () => {
  assert.equal(useAuthStore.getState().hasHydrated, true);
  assert.deepEqual(useAuthStore.getState().usageStats, empty);
});

test("replaces non-numeric usage values", () => {
  useAuthStore.getState().setUsageStats({ planName: "Pro", limits: { uploads: "10", profiles: NaN }, usage: { uploads: 3 } });
  assert.deepEqual(useAuthStore.getState().usageStats, { ...empty, planName: "Pro", usage: { uploads: 3, profiles: 0 } });
});

test("logout removes the key from memory and storage", () => {
  useAuthStore.getState().setApiKey("synthetic");
  useAuthStore.getState().logout();
  assert.equal(useAuthStore.getState().apiKey, null);
  assert.ok(!saved.get("latewiz-auth").includes("synthetic"));
});
