/** Safari, Chromium, and Firefox use different messages for failed module downloads. */
export function isModuleLoadError(error: unknown): boolean {
  const message = error instanceof Error ? error.message
    : typeof error === "object" && error !== null && "message" in error ? String(error.message)
    : typeof error === "string" ? error : "";
  return /Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Loading chunk [\w-]+ failed/i.test(message);
}

/** Share the router's marker so a persistent failure never creates a reload loop. */
export function claimModuleReload(error: unknown, storage: Pick<Storage, "getItem" | "setItem">): boolean {
  if (!isModuleLoadError(error)) return false;
  const message = typeof error === "object" && error !== null && "message" in error ? String(error.message) : String(error);
  const key = `tanstack_router_reload:${message}`;
  try {
    if (storage.getItem(key)) return false;
    storage.setItem(key, "1");
    return true;
  } catch {
    // Private/embedded browsers may deny storage; keep the manual refresh available.
    return false;
  }
}