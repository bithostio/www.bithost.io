# Sync compatibility

Verified `bin/sync` against the live dashboard marketing endpoints in an isolated copy of the redesign. Both the default network mode and local-file mode succeeded; a repeated sync left all five generated files unchanged. The synced site passed a production Jekyll build.

The homepage rate and price schema consume the generated summary correctly. Pricing interaction checks passed for all three providers and 38 category/subtype selections, including selection of each provider's cheapest plan. API sidebar anchors resolve. Comparing tracked files confirmed that sync preserves design templates, styles, palette, and screenshot assets.

Fixed one branding regression: the dashboard documentation still supplies “Bithost,” so the generator now normalizes rendered API prose to “BitHost.” Focused checks verified that code examples, inline code, URLs, email addresses, endpoint paths, and method styling remain intact. The original Markdown in `llms-full.txt` continues to mirror the upstream API reference. Live prices were used only in the temporary verification copy, not refreshed in this branch.

# Product fidelity and dashboard palette correction

The homepage now uses the original control-panel image and the existing top-up screenshot. The approximate HTML interfaces, interactive preview script, and generated mockup share image have been removed. The screenshot assets are unchanged, render at their intrinsic proportions, and link to their full-size originals.

All 27 light-mode color tokens in `assets/dashboard-palette.css` match the dashboard's `app/assets/tailwind/application.css` exactly. Primary blue is `#4f64e1`; hover is `#364ca1`. Page text, backgrounds, borders, links, and selected states use the corresponding dashboard tokens. Marketing typography remains separate from the product screenshots. The hero now offers the original 1784px PNG and is capped at 892 CSS pixels; the 812px top-up screenshot is capped at 406 CSS pixels. This supplies 2× density without altering the source images. A built-in imagegen trial was prompted to upscale the top-up screenshot 2× while preserving every word, color, position, size, shadow, and border. It was rejected because the output changed the currency underline color and element spacing. No generated asset is shipped.

Brand naming uses **BitHost** throughout copy and metadata, with **[bithost]** retained only as the navigation wordmark. URLs, paths, code identifiers, and original screenshot pixels are unchanged.

Verification for this correction:

- Jekyll production build passed.
- Compared all palette values directly with the dashboard source.
- Compared the four referenced product assets byte-for-byte with the original website commit `be6e3cc`; they are unchanged.
- Verified that built HTML includes the actual screenshots, original product share image, and palette stylesheet, and excludes the retired simulated controls and script.
- Inspected updated desktop (1440px), tablet (768px), and phone (390px and 320px) renders, including the funding section. The complete hero image may extend beyond the desktop fold; it is not cropped to force a one-screen hero.
- Git whitespace checks passed.

[Current mobile hero](validation/mobile-hero.jpg) · [Original control-panel image](../assets/bithost-control-panel-img.png)

The taste gate, performance numbers, interaction harness results, and image-related waivers below describe the initial redesign at `371a5c6`. They are historical and are not fresh test results for this correction. The full taste gate was not rerun for this focused update.

---

## Initial redesign report

GATE: OPEN 3 (rounds used up)

Reviewed on 2026-12-14 with taste-skill 2.5.1. The three required gate rounds reduced 30 open findings to 3. This is a reviewable implementation with documented exceptions, not a clean taste-gate pass.

## Open gate findings

| Check | Location | Result |
| --- | --- | --- |
| `neighbour` | `#payments`, 390px | The checker’s section crop includes 101px of the following developer section. Mobile sections use their natural content height rather than exact multiples of the viewport. |
| `neighbour` | `#questions`, 390px | The checker’s section crop includes 421px of the footer for the same reason. |
| `hero-maxchars` | Hero, 390px | A substituted 36-character stress-test headline makes the hero 882px tall in an 844px viewport. The actual headline and full preview fit, as shown in the mobile screenshot. A longer future headline needs another layout review. |

The full gate output, including targets and suggested fixes, is in [taste-gate.txt](validation/taste-gate.txt). This was the result at commit 371a5c6, before the product-fidelity correction.

## Five explicit waivers

- **Provider imagery:** the three original provider marks are the visual material for the comparison. The checker does not count them as a feature visual.
- **Developer imagery:** the terminal is rendered HTML containing real documented commands. Its text remains selectable and accessible.
- **Text-only FAQ:** all five answers remain visible; an additional picture would not clarify the questions.
- **Heading nouns:** payments, balance, top-up, server configuration, and terminal are concrete product concepts verified in the source. The category-word matcher does not recognize these nouns.
- **Preview wordmark alignment:** the wordmark follows the application bar’s internal padding, independently of the outer marketing grid.

The exact waiver targets and reasons are saved in [waivers.json](validation/waivers.json). Separately, the kit’s runtime placeholder guard flags the established `[bithost]` wordmark because it contains brackets. A narrowly scoped site stylesheet suppresses that diagnostic outline on the four real wordmarks; the kit remains unchanged.

## Functional and content verification

- Jekyll production build passed. Both new JavaScript files passed syntax checks; Git whitespace checks passed.
- DOM interaction checks passed for provider selection, rate/region/link updates, menu Escape handling, focus restoration, background inertness, analytics opt-in, persisted rejection, reopening preferences, storage being unavailable, all three pricing deep links, cheapest-plan defaults, and provider switching. These are DOM-level checks using a temporary LinkeDOM harness, not a rendered end-to-end account test. [Result](validation/interactions.txt).
- All 58 built HTML files were checked; 93 JSON-LD blocks parse. Every shared skip link has exactly one main-content target. Visible homepage FAQ answers and their schema share the same source.
- Local route/asset checks found one pre-existing missing stylesheet in the archived Cloudflare email-protection page: `/cdn-cgi/styles/cf.errors.css`. The redesigned routes and assets resolved.
- The full browser audit passed focus visibility, control names, heading order, reduced motion, no-JavaScript content, loop pause, link checks, and 320px overflow/collision checks.
- Full browser review covered 1440×900, 1024×768, 820×1180, 768×1024, and 390×844, with a 320×640 narrow pass. Desktop/tablet/phone screenshots were inspected. Pricing was inspected at 1440px and 390px.
- The earlier full audit is retained in [consistency.txt](validation/consistency.txt). It preceded the final clipping and footer-spacing fixes, so its 38 findings are historical; the final gate above is the latest result. [Responsive layout output](validation/layout.txt) retains the exact-screen and longer-headline stress findings.
- Copy lint had no FAIL and one retained `copy-stat-strip` warning: the three region counts are useful comparison data generated from `_data/pricing.yml`.

## Performance

The final homepage measurement transferred **233.8 KiB at 1440px** and **232.2 KiB at 390px**, with **0.000 measured layout shift**, no broken requests, and one peak live WebGL context. This is a local CPU-rendered measurement, not production field data. [Full results](validation/performance.json).

One performance check remains FAIL at both widths: six rendered provider images use original 401px-wide assets at smaller display sizes. The three images are reused in the preview and comparison; the largest is 13.5 KiB and all page images together transfer 34.6 KiB. Original logo assets were retained.

Warnings remain for the three chosen font families, host CPU load reaching 52%, and the eagerly loaded fixed-header logo being classified as a below-fold image during the scroll measurement. The four below-fold currency images now load lazily.

## Design and source record

Software page for crypto-funded cloud VPS resale. The Bithost blue `#4f64e1`, off-white `#f5f6f8`, and ink `#171b2c` connect the marketing site with the dashboard. The dealt pairing is Funnel Display / Funnel Sans / DM Mono; centred hero, central navigation, column footer, wordmark close, surface pairs, solid buttons, and sharp radii. Fluted glass supplies the hero ground and static fallback. The one deployed moment is word-highlight in the funding section. No scene or additional photograph is used; the second dealt moment was dropped for the shorter page.

Voice: direct technical language, concrete setup and billing facts, and one main action—create an account.

No coined brand, invented customer figures, testimonials, address, opening hours, or contact details were added. “Since 2014” and “No ID required” are retained client-supplied claims, not independently verified business-history assertions. Product flow and minimum top-up were checked against the dashboard source. There are no stock-photo stand-ins, missing client image slots, placeholder forms, or pending canonical domains. The existing `https://bithost.io/` canonical remains.

The dashboard was read-only. Signup, real payments, server provisioning, production analytics, authenticated API requests, and deployment were not exercised. Existing long-form and legal content was not comprehensively rewritten.

[Desktop hero / share image](../assets/bithost-control-panel-img.png) · [Mobile hero](validation/mobile-hero.jpg) · [Review and decisions](design-review.md)
