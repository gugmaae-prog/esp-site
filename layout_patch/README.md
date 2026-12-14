# Espacios public layout alignment

This checkpoint preserves the frontend additions used to align secondary Espacios pages with the public website header. It contains two served frontend modules and guarded integration operations, rather than a recovered application bundle.

## Files

- `secondary-layout.mjs` adds the shared page frame, header alignment, navigation controls, appearance handling and responsive member-card layout to full-page legacy surfaces. It serves its client code through a versioned, same-origin asset path.
- `public-surfaces.mjs` aligns the Portfolio and Newsroom headers while retaining their existing content, previews, forms and page scripts. Its response wrapper handles successful full HTML GET responses; API responses, assets, partial responses and embedded previews retain their existing handling.
- `patch-operations.json` records the exact import and wrapper changes for the live marketing entry module. Each operation requires one matching source anchor.

## Integration

These modules extend the existing live wrappers. They are not standalone page renderers and depend on the current website's shared styles, navigation definitions and assets.

1. Start from a freshly recovered copy of the complete live marketing module set in a private working environment. The older repository snapshots are historical references, not an assumption about current production bytes.
2. Preserve every existing module and its deployment configuration. Add `secondary-layout.mjs` and `public-surfaces.mjs` beside the marketing entry module.
3. Apply the operations to `index.js` only after checking each `expected_count`. Stop if an anchor is missing or ambiguous. If the replacement is already present exactly once, treat that operation as applied.
4. Keep the existing route dispatch, authentication, page renderers and service bindings. The changes add the secondary-layout asset handler and wrap selected HTML responses without replacing the existing application.
5. Verify desktop and mobile header alignment, navigation and theme controls, signed-out return links, Portfolio previews, and Newsroom pages before publishing through the established runtime process.

The pure `transformPublicSurfaceHtml` export can also be shared by an existing Newsroom wrapper. Its adoption must preserve that wrapper's other modules and routing.

## Source authority

This is a public frontend source checkpoint in `gugmaae-prog/esp-site`. Cloudflare remains the production runtime authority. This checkpoint does not enable automatic deployment and does not contain provider inventories, AI-router/backend code, credential fingerprints, account identifiers, private operational reports or recovered Worker bundles.
