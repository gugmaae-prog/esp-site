/**
 * Header integration for the two static public surfaces that do not render the
 * marketing app's canonical header. Content, previews, forms and page scripts
 * stay with their existing renderer. No API or authentication behavior lives
 * in this module.
 */
export const PUBLIC_SURFACES_RELEASE = "20261214-01";

const STYLE_ID = "esp-public-surfaces-20261214-01";
const ASSISTANT_CSS = "/espacios-assistant.css";
const ASSISTANT_JS = "/__espacios/workspace-ui/20261212-portfolio-legacy-01/assistant.js";

export function publicSurfaceKind(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/portfolio") return "portfolio";
  if (/^\/news(?:\/|$)/.test(path) || /^\/es\/noticias(?:\/|$)/.test(path)) return "news";
  return null;
}

export const PUBLIC_SURFACES_CSS = String.raw`
/* The header uses the existing canonical 1200px frame and 40px/20px gutters.
   These selectors deliberately do not reach portfolio previews or news cards. */
@media screen {
  body[data-esp-public-surface] .esp-site-header {
    --esp-public-frame: min(1200px, calc(100% - 80px));
    --esp-public-font: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
    --esp-public-paper: var(--ep-paper, var(--paper, #f6f7f9));
    --esp-public-panel: var(--ep-panel, var(--surface, #fff));
    --esp-public-ink: var(--ep-ink, var(--ink, #17181a));
    --esp-public-muted: var(--ep-muted, var(--muted, #5d626b));
    --esp-public-line: var(--ep-line, var(--line, #d9dce1));
    --esp-public-raised: var(--ep-raised, var(--surface-raised, #eceef1));
    --esp-public-accent: var(--ep-accent, var(--accent, #344ec0));
    position: sticky !important;
    top: 0 !important;
    z-index: 102;
    width: 100% !important;
    max-width: none !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    background: var(--esp-public-paper) !important;
    color: var(--esp-public-ink) !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    font: 400 13px/1.4 var(--esp-public-font);
  }
  body[data-esp-public-surface] .esp-site-header-inner {
    box-sizing: border-box;
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    justify-content: flex-start !important;
    width: var(--esp-public-frame) !important;
    max-width: none !important;
    min-width: 0 !important;
    min-height: 64px !important;
    margin: 0 auto !important;
    padding: 0 !important;
    gap: 18px !important;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-brand {
    display: flex;
    align-items: center;
    flex: 0 0 92px;
    width: 92px !important;
    min-width: 92px !important;
    max-width: 92px !important;
    min-height: 44px;
    margin: 0 !important;
    padding: 0 !important;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-logo {
    display: block;
    content: normal !important;
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    aspect-ratio: 2122 / 741;
    object-fit: contain;
    object-position: center;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-nav,
  body[data-esp-public-surface] .esp-site-header .esp-site-actions {
    display: flex !important;
    align-items: center;
    flex-wrap: nowrap;
    gap: 2px;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-nav {
    flex: 1 1 auto;
    min-width: 0;
    margin-right: auto;
    justify-content: flex-start !important;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-actions, .esp-site-preferences, .esp-site-access, .ep-language) {
    flex: 0 0 auto;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-nav a, .esp-site-actions a) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 10px;
    color: var(--esp-public-muted);
    font: 400 13px/1.25 var(--esp-public-font);
    letter-spacing: 0;
    white-space: nowrap;
    text-decoration: none;
    border-radius: 6px;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-nav a:is(:hover, :focus-visible, .is-active, [aria-current]) {
    color: var(--esp-public-ink);
    background: var(--esp-public-raised);
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-actions .esp-site-cta {
    padding-inline: 13px;
    color: var(--esp-public-paper);
    background: var(--esp-public-ink);
    border-radius: 7px;
    font-size: 12px;
    font-weight: 500;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-theme {
    display: flex;
    align-items: center;
    flex: 0 0 88px;
    width: 88px !important;
    min-width: 88px !important;
    height: 44px;
    min-height: 44px;
    margin: 0;
    padding: 0;
    gap: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-theme-option {
    display: grid;
    place-items: center;
    flex: 0 0 44px;
    width: 44px;
    min-width: 44px;
    height: 44px;
    min-height: 44px;
    padding: 0;
  }
  body[data-esp-public-surface] .esp-site-header .esp-site-mobile-menu {
    display: none !important;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu, .esp-site-access) {
    position: relative;
    flex: 0 0 auto;
    margin: 0;
  }
  body[data-esp-public-surface] .esp-site-header:has(:is(.esp-site-mobile-menu, .esp-site-access)[open]) {
    z-index: 450;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu, .esp-site-access) > summary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 50px;
    min-height: 44px;
    padding: 0 8px;
    font: 400 13px/1.25 var(--esp-public-font);
    color: var(--esp-public-ink);
    border: 0;
    border-radius: 6px;
    background: transparent;
    box-shadow: none;
    cursor: pointer;
    list-style: none;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu, .esp-site-access) > summary::-webkit-details-marker {
    display: none;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu > nav, .esp-site-access > .esp-site-links) {
    position: absolute !important;
    inset: calc(100% + 4px) 0 auto auto !important;
    box-sizing: border-box;
    width: min(320px, calc(100vw - 40px)) !important;
    max-height: calc(100dvh - 88px - env(safe-area-inset-bottom));
    overflow: auto;
    overscroll-behavior: contain;
    padding: 10px;
    gap: 2px;
    color: var(--esp-public-ink);
    background: var(--esp-public-panel);
    border: 1px solid var(--esp-public-line);
    border-radius: 12px;
    box-shadow: 0 20px 70px #0004;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu, .esp-site-access):not([open]) > nav {
    display: none !important;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu, .esp-site-access)[open] > nav {
    display: grid !important;
  }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-mobile-menu > nav, .esp-site-access > nav) > a {
    display: flex;
    align-items: center;
    min-height: 46px;
    padding: 6px 12px;
    font: 400 14px/1.3 var(--esp-public-font);
  }
  body[data-esp-public-surface] .esp-site-header :is(a, summary):focus-visible,
  body[data-esp-public-surface] .esp-site-header .esp-site-theme-option:has(input:focus-visible) {
    outline: 2px solid var(--esp-public-accent);
    outline-offset: 2px;
  }
}
@media screen and (max-width: 1100px) {
  body[data-esp-public-surface] .esp-site-header-inner { gap: 10px !important; }
  body[data-esp-public-surface] .esp-site-header :is(.esp-site-nav, .esp-site-actions) { display: none !important; }
  body[data-esp-public-surface] .esp-site-header .esp-site-brand { margin-right: auto !important; }
  body[data-esp-public-surface] .esp-site-header .esp-site-mobile-menu { display: block !important; }
}
@media screen and (max-width: 760px) {
  body[data-esp-public-surface] .esp-site-header { --esp-public-frame: calc(100% - 40px); }
  body[data-esp-public-surface] .esp-site-header-inner { gap: 4px !important; }
  body[data-esp-public-surface] .esp-site-header .esp-site-brand {
    flex-basis: 88px;
    width: 88px !important;
    min-width: 88px !important;
    max-width: 88px !important;
  }
}
@media screen and (max-width: 520px) {
  body[data-esp-public-surface] .esp-site-header-inner { gap: 0 !important; }
  body[data-esp-public-surface] .esp-site-header .ep-language { padding-inline: 6px; }
}
@media print {
  body[data-esp-public-surface="portfolio"] #espacios-assistant-root { display: none !important; }
}
`;

function escapeAttribute(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function addHeaderLinks(header, kind) {
  return header.replace(/<nav\b([^>]*)>([\s\S]*?)<\/nav>/gi, (full, attrs, links) => {
    const primary = /aria-label\s*=\s*["']Primary navigation["']/i.test(attrs) || /\besp-site-nav\b/.test(attrs);
    const publicMenu = primary || /aria-label\s*=\s*["']Mobile navigation["']/i.test(attrs) || /\besp-site-links\b/.test(attrs);
    if (!publicMenu) return full;
    if (!/\bhref\s*=\s*["']\/about\/?["']/i.test(links)) {
      links = links.replace(/<a\b[^>]*\bhref\s*=\s*["']\/insights\/?["'][^>]*>[\s\S]*?<\/a>/i, '<a href="/about">About</a>$&');
    }
    if (kind === "news" && primary) {
      links = links.replace(/<a\b([^>]*\bhref\s*=\s*["']\/insights\/?["'][^>]*)>/i, (anchor, anchorAttrs) => {
        // Resources is the parent section; News remains the actual page.
        if (/\baria-current\s*=/i.test(anchorAttrs)) return anchor;
        return `<a${anchorAttrs} aria-current="location">`;
      });
    }
    return `<nav${attrs}>${links}</nav>`;
  }).replace(/<a\b([^>]*\bdata-esp-account\b[^>]*)>/gi, (anchor, attrs) => {
    // The existing account client owns authenticated state and return URLs.
    if (/\bdata-esp-return\b/.test(attrs)) return anchor;
    return `<a${attrs} data-esp-return>`;
  });
}

function sameOriginAsset(path, fallback) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//") && !/[\\\r\n<>"']/.test(path) ? path : fallback;
}

/** Pure transform, also usable by the directly-routed Newsroom worker. */
export function transformPublicSurfaceHtml(html, kind, options = {}) {
  if (!["portfolio", "news"].includes(kind) || html.includes(`id="${STYLE_ID}"`)) return html;
  const headerPattern = /<header\b[^>]*\bclass\s*=\s*(["'])[^"']*\besp-site-header\b[^"']*\1[^>]*>[\s\S]*?<\/header>/i;
  if (!headerPattern.test(html) || !/<body\b/i.test(html) || !/<\/head\s*>/i.test(html)) return html;

  let updated = html.replace(headerPattern, (header) => addHeaderLinks(header, kind));
  updated = updated.replace(/<body\b([^>]*)>/i, (body, attrs) => {
    if (/\bdata-esp-public-surface\s*=/.test(attrs)) return body;
    return `<body${attrs} data-esp-public-surface="${kind}">`;
  });
  let assets = `<style id="${STYLE_ID}">${PUBLIC_SURFACES_CSS}</style>`;

  if (kind === "portfolio") {
    const existingLauncher = /<[^>]+\bdata-espacios-floating-assistant(?:\s|=|>)/i.test(html)
      || /<[^>]+\bid\s*=\s*["']espacios-assistant-root["']/i.test(html)
      || /<button\b[^>]*\bclass\s*=\s*["'][^"']*\bfloating-assistant-trigger\b/i.test(html);
    const existingScript = /<script\b[^>]*(?:data-espacios-assistant-script|\bsrc\s*=\s*["'][^"']*\/assistant\.js(?:[?"']))/i.test(html);
    if (!existingLauncher && !existingScript) {
      const css = sameOriginAsset(options.assistantCss, ASSISTANT_CSS);
      const js = sameOriginAsset(options.assistantJs, ASSISTANT_JS);
      if (!/<link\b[^>]*\bhref\s*=\s*["'][^"']*\/espacios-assistant\.css(?:[?"'])/i.test(html)) {
        assets += `<link rel="stylesheet" href="${escapeAttribute(css)}" data-espacios-assistant-theme="shared">`;
      }
      assets += `<script defer src="${escapeAttribute(js)}" data-espacios-assistant-script></script>`;
    }
  }
  return updated.replace(/<\/head\s*>/i, assets + "</head>");
}

/**
 * Wrap only full HTML GET responses. API, feed, asset, RSC, partial, iframe
 * preview URLs, writes, other hosts and all page content pass through intact.
 */
export async function enhancePublicSurfaces(request, response, options = {}) {
  const url = new URL(request.url);
  const kind = publicSurfaceKind(url.pathname);
  if (url.hostname !== "espacios.me" || !kind || request.method !== "GET"
    || request.headers.has("Range") || url.pathname.endsWith(".rsc")
    || request.headers.get("RSC") === "1" || response.status !== 200
    || !/^text\/html(?:;|$)/i.test(response.headers.get("content-type") || "")) return response;

  const html = await response.clone().text();
  const updated = transformPublicSurfaceHtml(html, kind, options);
  if (updated === html) return response;
  await response.body?.cancel();
  const headers = new Headers(response.headers);
  for (const name of ["content-encoding", "content-length", "etag", "last-modified", "content-md5", "digest", "content-digest", "repr-digest"]) headers.delete(name);
  headers.set("x-espacios-public-surfaces", PUBLIC_SURFACES_RELEASE);
  return new Response(updated, { status: response.status, statusText: response.statusText, headers });
}
