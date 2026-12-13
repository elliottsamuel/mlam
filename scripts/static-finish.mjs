// Static build finish (npm run build:static): copies the Lovable-hosted files the site uses into the build, under <base>l5e/.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";

const ORIGIN = "https://marketlikeamystic.com";
const OUT = ".output/public/l5e";
// Kept in the repo so builds don't depend on Lovable's hosting.
const CACHE = "static-assets/l5e";
// MLAM_LIVE=1: the real marketlikeamystic.com site, so search engines may index it.
const LIVE = process.env.MLAM_LIVE === "1";
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const used = new Set(walk("src").filter((f) => !f.endsWith(".json")).flatMap((f) => readFileSync(f, "utf8").match(/[\w.-]+\.asset\.json/g) ?? []));
const urls = new Set(walk("src").filter((f) => f.endsWith(".asset.json") && used.has(f.split("/").pop())).map((f) => JSON.parse(readFileSync(f, "utf8")).url));
for (const f of walk("src").filter((f) => f.endsWith(".css"))) for (const u of readFileSync(f, "utf8").match(/\/__l5e\/assets-v1\/[^'")\s]+/g) ?? []) urls.add(u);
for (const url of urls) {
  const rel = url.replace(/^\/__l5e\/assets-v1\//, "");
  const cached = join(CACHE, rel), dest = join(OUT, rel);
  if (!existsSync(cached)) {
    const res = await fetch(ORIGIN + url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    mkdirSync(dirname(cached), { recursive: true });
    writeFileSync(cached, Buffer.from(await res.arrayBuffer()));
  }
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(cached, dest);
  console.log("copied", dest);
}

// Each page: keep search engines on marketlikeamystic.com (this is a copy), and count visits in the
// midlife-mystic.com PostHog project (cookieless; no names or emails are sent).
const POSTHOG = `<script>!function(t,e){var o,n,p,r;e.__SV||(window.posthog&&window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset set_config".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
if(!/^(localhost|127\\.)/.test(location.hostname)){posthog.init("phc_mdjgWfGZWMyprfHCdDmA6xRMRrBnrfAeQSL5723iyooc",{api_host:"https://us.i.posthog.com",cookieless_mode:"always",person_profiles:"identified_only",capture_pageview:"history_change",capture_pageleave:true,autocapture:true,disable_session_recording:true});posthog.register({site_env:"live",site:"mlam"});}</script>`;
for (const f of walk(".output/public").filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(f, "utf8");
  if (html.includes("posthog.init")) continue;
  writeFileSync(f, html.replace("<head>", `<head>${LIVE ? "" : '<meta name="robots" content="noindex">'}${POSTHOG}`));
  console.log("finished", f);
}
for (const f of [".output/public/_headers"]) { try { (await import("node:fs")).rmSync(f); } catch { /* none */ } }
