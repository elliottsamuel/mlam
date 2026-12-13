import { describe, expect, it } from "vitest";
import { claimModuleReload, isModuleLoadError } from "./module-load-recovery";

describe("module download recovery", () => {
  it.each([
    "Importing a module script failed.",
    "Failed to fetch dynamically imported module: /assets/practice.js",
    "error loading dynamically imported module: /assets/practice.js",
  ])("recognizes browser download failure: %s", message => {
    expect(isModuleLoadError(new TypeError(message))).toBe(true);
  });
  it("does not reload ordinary application errors", () => {
    expect(isModuleLoadError(new Error("Invalid goal"))).toBe(false);
  });
  it("allows exactly one automatic refresh for a failed module", () => {
    const values = new Map<string, string>();
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
    const error = new TypeError("Importing a module script failed.");
    expect(claimModuleReload(error, storage)).toBe(true);
    expect(claimModuleReload(error, storage)).toBe(false);
  });
  it("does not throw or loop when browser storage is blocked", () => {
    const storage = { getItem: () => { throw new Error("Storage denied"); }, setItem: () => {} };
    expect(claimModuleReload(new TypeError("Importing a module script failed."), storage)).toBe(false);
  });
});