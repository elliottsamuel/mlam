// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";
import path from "node:path";

// MLAM_STATIC=1 builds a static copy served from midlife-mystic.com/mlam/ (no server).
const STATIC = process.env["MLAM_STATIC"] === "1";
// MLAM_BASE=/ builds the standalone site for marketlikeamystic.com (GitHub Pages).
const BASE = process.env["MLAM_BASE"] ?? "/mlam/";

export default defineConfig({
  vite: {
    ...(STATIC ? { base: BASE } : {}),
    ...(STATIC ? { define: { "import.meta.env.VITE_MLAM_STATIC": JSON.stringify("1") } } : {}),
    plugins: [...(STATIC ? [{
      // Lovable-hosted files are copied into the build by scripts/static-assets.mjs; point their URLs there.
      name: "mlam-static-assets",
      enforce: "pre" as const,
      transform(code: string, id: string) {
        if (id.endsWith(".asset.json") || /\.css($|\?)/.test(id)) return code.replaceAll("/__l5e/assets-v1/", `${BASE}l5e/`);
        return undefined;
      },
    }] : []), {
      name: "email-server-environment",
      config(_config, { mode }) {
        // Server values must never be added to the client define map.
        Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
      },
    }],
    resolve: {
      alias: [
        ...(STATIC ? [
          { find: /^@\/lib\/mlam-signup\.functions$/, replacement: path.resolve("src/static/mlam-signup.static.ts") },
          { find: /^@\/lib\/team-inquiry\.functions$/, replacement: path.resolve("src/static/team-inquiry.static.ts") },
          { find: "entities/decode", replacement: path.resolve("node_modules/htmlparser2/node_modules/entities/dist/esm/decode.js") },
        ] : []),
        { find: "entities/lib/decode.js", replacement: path.resolve("node_modules/entities/lib/decode.js") },
        { find: "entities/lib/encode.js", replacement: path.resolve("node_modules/entities/lib/encode.js") },
        { find: "entities", replacement: path.resolve("node_modules/entities") },
      ],
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(STATIC ? { prerender: { enabled: true, crawlLinks: false }, pages: [{ path: "/" }, { path: "/enroll" }, { path: "/curriculum" }, { path: "/group" }, { path: "/private" }] } : {}),
  },
});
