# Idle Hands — Required pre-production release gate

## Before code
- [ ] Read AGENTS.md, CURRENT_STATE.md and CHANGELOG.md.
- [ ] Fetch newest main, confirm Vercel/Supabase targets, inspect affected RPCs.
- [ ] Create short-lived branch, document scope and rollback.
- [ ] Confirm no production-player reset or destructive test.

## Automated gate
- [ ] Keep the browser job on Ubuntu 24.04 while Playwright is pinned at 1.56.1; Ubuntu 26.04 is unsupported by this version.
- [ ] Run `npm install --no-save --no-package-lock @babel/parser@7` then `node tests/economy-and-office.test.cjs`.
- [ ] PR created to main; GitHub `Idle Hands regression gate` jobs **economy-and-office**, **browser-smoke**, **isolated-postgres** all completed **success**, not just started.
- [ ] Test any altered economy formula both client and server; SQL hypothetical samples must be read-only on prod.
- [ ] Confirm NPC maximum, schedule determinism and no broken popup behavior for any NPC/office features.
- [ ] Confirm desktop/mobile layout in browser if graphical browser available; if not, report as unverified.

## Review and publish
- [ ] Update state and history documents with actual implementation and testing.
- [ ] Verify no secret or private employee data in repo.
- [ ] Merge PR only when checks green and no known blocking errors.
- [ ] Confirm Vercel Production `READY`, actual build SHA and relevant app behavior.
- [ ] Keep working fallback URL; custom domain requires independent DNS/HTTPS check.
- [ ] Record release SHA, limitations and follow-ups for the next AI chat.

## Do not overclaim
Passing this CI gate does NOT mean the browser or real RPC flows were tested. Never claim “full end-to-end QA” until an authenticated isolated test suite exists and has actually run.

## Visual releases
- [ ] Read `docs/ART_DIRECTION.md` for palette, character constraints and CSS/SVG asset families.
- [ ] CI browser-smoke produces desktop/mobile art gallery and wardrobe screenshots; review screenshots visually before merge.
- [ ] Check no overlapping labels/buttons in hiring, approvals, costumes, personnel, bar, and Seniority screens in an authenticated test session when available.
- [ ] If actual in-game navigation cannot be verified, mark it unverified explicitly, not 'passed'.

## Active-effect HUD presentation
- [ ] Run `node tests/active-effects.test.cjs` and `tests/active-effects.spec.cjs`; inspect desktop, narrow-phone and short-landscape screenshots.
- [ ] Check zero-income expiry, future starts (including timestamp-valued legacy `from`), multiple benefits/penalties, full long-name details, keyboard/tap/hover, no duplicate status badges and retained settlement/notification controls.
- [ ] Preserve build 174 TV/four-screen and prop/camera tests.
- [ ] Confirm the served production HTML matches the merged artifact, capture production desktop/mobile in-game screenshots, and disclose intercepted fixture data.

## Stable purchases and custom faces
- [ ] Repeatedly click a fixed purchase coordinate across receipt arrival/expiry; verify target/neighbor bounds and no unintended purchase on desktop, phone and short landscape.
- [ ] Test custom face selection, preview, invalid/decode/upload failure, retry, save/reload, HUD/world rendering, illustrated/photo switching and unchanged progress using intercepted fixtures.
- [ ] Execute the photo extension through the isolated wardrobe SQL suite; verify the guarded additive migration live before frontend deployment.
- [ ] Inspect head-picker and in-game screenshots at phone/desktop and preserve prior HUD, wardrobe, TV and prop gates.

## Transparent custom photos
- [ ] Sample fully transparent, half-alpha and opaque pixels before upload and after reload in HUD/world at desktop/phone sizes; fixture storage must serve actual uploaded bytes.
- [ ] Verify PNG MIME/path, opaque JPEG inputs, existing JPG URLs, upload failure/retry and no progress mutation; review screenshots before merge.

## Per-planter watering
- [ ] Activate Dave’s planter by keyboard/touch, then the couch-side planter; verify exact actor/effect anchors and independent rotations across reload.
- [ ] Test desktop/phone/short landscape, bubble/actor/prop clearance or caption fallback, preserved field-guide destination and unchanged player progress/shared plant activity.

## Frameless faces and weekly secret
- [ ] Check photo-head computed border/shadow/padding/clipping and alpha in preview/HUD/world; review desktop/phone screenshots.
- [ ] Execute actual scheduler/claim SQL with 1,000 draws, reset/DST/year boundaries, stable same-week time, stale pins, one shared claim and unchanged progress/grants.
- [ ] Verify the guarded function migration and existing claim remain intact before frontend release; never trigger a real secret claim for QA.

## Deleted-account session recovery
- [ ] Test stale cached JWTs, account deletion during intake and the exact players_id_fkey race without production writes.
- [ ] Confirm the fresh signup uses its newly issued identity; retain invite and sound preferences.
- [ ] Temporary Auth/network failure must preserve the saved session and retry the same account.
- [ ] Confirm normal signed-in/magic-link behavior still boots after validating Auth events outside the SDK callback lock.

## Birthday Card feedback
- [ ] Run six card browser fixtures at desktop, phone and short sizes; inspect the cost, shortfall and persistent feedback beside the button.
- [ ] Execute the actual sign_card body and guarded projection in isolated PostgreSQL; verify quote/charge, Pacific week, minimum, insufficient/duplicate no-charge, final payout/cake, unchanged installation data/grants.
- [ ] Apply and independently verify the read-only card_state projection before frontend deployment; confirm sign_card hash remains unchanged. Never sign or spend real player Busywork for QA.

## Owned-item styles
- [ ] Run actual customization SQL contract through the permanent cosmetics suite in disposable PostgreSQL; test auth/ownership/atomic split charges/minimum/replay/stale quotes and both real reset bodies.
- [ ] Run concurrent duplicate application in two isolated sessions; verify one payment.
- [ ] Check exact review amounts, free preview/cancel/equip, expiry/shortfall/decline/retry, save/reload and full desk material at desktop/phone/short sizes.
- [ ] Review all physical tier/material gallery images, preserve TV screens and prop/camera regressions.
- [ ] Verify additive migration, RLS/grants and unchanged economy/reset function hashes before frontend publication. Never spend/grant real player BW for QA.

## Weekly progression and vending
- [ ] Execute actual vending/status/quote functions in disposable PostgreSQL: ten-minute boundary, no-charge cooldown/insufficient rejection, read-only status, eight-hour split fee and invalidation of old unconfirmed quotes.
- [ ] Verify the original eight fund thresholds are unchanged, twenty boundary counts and weekly reset behavior, and office_state exposes matching thresholds.
- [ ] Check no permanent raise/fund copy; desktop/phone/short cooldown, reopen/reload, clock skew, errors, double clicks, saved prize refresh failure and all-unlocked state.
- [ ] Check huge money values across scales, short quote/available/shortfall/confirm, optional expanded amounts and both natural/playful palettes.
- [ ] Record full exact-head CI, migration/core-function checks, Vercel commit/served artifact and disclosed live fixture screenshots.

## Refresh load and purchase responsiveness
- [ ] Run `node tests/refresh-queue.test.cjs` and desktop/phone `tests/performance.spec.cjs` for bursts, slow requests, trailing refresh, errors, cleanup, hidden/resume and pending purchase suppression.
- [ ] Run actual baseline/new price RPCs in isolated PostgreSQL via `tests/efficient-prices-contract.sql`; preserve grants and existing action functions.
- [ ] Verify the guarded migration and served production artifact, and distinguish fixture request reductions from sustained real-player performance. Never reset production statistics or load-test real mutations.

## Development tooling
- [ ] Run `python3 tools/verify-game-skills.py` after any bundled skill change; preserve upstream provenance and license notices.
- [ ] New QA tools must use isolated fixture data, pinned development dependencies and local-only defaults. Keep them out of the game runtime/build detection.
- [ ] Diagnostic completion is not an accessibility or performance pass; disclose findings, incomplete results, browser emulation and scope.

## Sequel planning / continuity updates
- [ ] Run `python3 tools/idle-hands-2.py check` and `python3 tests/idle-hands-2-tracker.test.py`; inspect the generated continuation prompt and evidence links.
- [ ] Reconcile roadmap, decisions, current handoff and next task; source-review statements must not become runtime/device claims.
- [ ] Keep separate-game/free-assets boundaries; no new runtime under the current deploy root, no billing or player-data operations.
- [ ] Existing three CI jobs must pass before merging planning changes; verify unchanged current-game artifact after auto-deployment.

## Season records and cosmetic pack
- [ ] Exercise standalone private standings capture, direct full installation and preservation-first reuse without changing player rows or public economy functions.
- [ ] Preserve final game-recorded weekly earnings before normal wipe; test ties, immutable names/results, partial older coverage, personal bests and hush-safe public awards.
- [ ] Execute actual boutique quotes/payments, existing costume/appearance bodies, actor-bound retries, participation gates, insufficient/stale/expired refusal and normal-reset ownership persistence.
- [ ] Run signed synthetic JWTs through pinned disposable PostgREST and actual RPCs/RLS; reject missing, forged, expired and unknown-user tokens, foreign quotes and direct protected access.
- [ ] Review new costumes, outfit equip/world reload, all desk sets and record/boutique panels at desktop, narrow portrait and short landscape. Browser emulation is not physical-phone verification.
- [ ] Keep hosted Supabase Auth sign-in and physical device checks explicit if unavailable; never use unrelated Patron Platform environments or real accounts for tests.

## Weekly Race
- [ ] Exact-head isolated SQL, actual pg_cron background execution/concurrency, JWT API and responsive walkthroughs passed; inspect the saved race control/chart screenshots.
- [ ] Confirm Friday reset lower bound and recording disabled until Production is live; first activation sets its actual start and retries preserve it. No midnight delay, invented earlier points, mixed weeks, forced accrual or peer wallet disclosure.
- [ ] Re-read normal Friday rollover and complete closing standings, function guards, private history/grants and reviewed payload hashes at release time.
- [ ] Apply full backend, then sql/weekly_race_prepare.sql. Verify exactly one correctly scoped active job and a real successful zero-capture execution while recording stays disabled. Publish/verify Production, then apply sql/weekly_race_activate.sql and verify the first real scheduled samples at or after activation.
- [ ] Keep physical-phone and hosted Supabase Auth checks explicit. Disabling collection must preserve saved charts; never restore the gift exploit or erase archived history on rollback.

## Effect customization and What's new
- [ ] Execute actual owned glow/atmosphere equip, quote/payment/replay, unowned refusal, color-only glow validation and reset persistence in disposable SQL.
- [ ] Inspect world and preview colors, atmosphere tier changes, original outlines, free hide/equip and reload at desktop/phone/landscape; no highest-tier ownership loss.
- [ ] Keep release-notes manifest ID aligned to BUILD. Test first signed-in appearance, delayed startup/incident/recap ordering, no competing notice, dismissal/reload, older-version and other-player acknowledgement, blocked storage and Help replay. Acknowledgement is local and never mutates progress.

## Weekly project pacing
- [ ] Verify actual defaults 36 contributions / 3 people / 4 Pacific dates, stretch 60 / 5 / 6. Keep personal weekly stamps, starter rewards and collection/refill rules separate.
- [ ] Pass project-pacing-contract.sql on both installer paths: seven-player one-day spam and twelve-hour midnight crossing cannot complete; two leaders cannot replace a third contributor; future/outside-window rows do not count; exactly sixty with six dates/five people earns stretch; normal week changes preserve archived rewards without carrying progress.
- [ ] Review daily checkboxes, contribution/people/date counters, tomorrow feedback, completed/late-contributor behavior and weekly refresh at phone/landscape/desktop. Private project clock must remain SELECT now() with no client execution; fake clocks are isolated-test-only.

## Minimap navigation
- [ ] Default-visible desktop/phone/landscape map, opt-in movement, saved hide/show and movement preferences; storage failure remains usable.
- [ ] Verify actual map bounds under phone scaling, doorway arrival, no underlying floor click, drag/cancel suppression and keyboard center travel.
- [ ] Confirm map travel performs no economic/action RPC, never opens desks or claims chairs, and retains build 201's stable floor.
- [ ] Review minimap screenshots and pass all three exact-head CI jobs before publication; verify the served artifact matches the merge.

## Reflection notices and weekly winners
- [ ] Check ordinary and toolkit reflections, accepted receipts followed by failed refresh, retries without repeated attacks, acknowledgement/reload, per-player isolation and startup ordering.
- [ ] Review desktop/portrait/landscape winner cards, multiple categories and shared titles, zero scores, older incomplete coverage and read failure/retry. Keep real server counts, hush privacy and existing economic/trophy/reset rules.

## Busywork display and Friday settlement

- [ ] Verify the wallet animation and rate label share office bonuses, event timing and the current office timezone.
- [ ] Run the cutoff contract against the guarded SQL in a disposable database. Verify cap limits, final standings before wipe, no-wipe boundary splitting, repeat calls and a delayed rollover.
- [ ] Verify the installed function definitions and grants read-only. Installation must not call rollover or write to player rows.

## Build 209
- [ ] Preserve historical project-pacing tests on the legacy installer. Run winter-post.sql on both paths for the new defaults (15/2/4, 36/3/4), stale requests, privacy and archive.
- [ ] Verify chapter rollovers, re-opening dated patch notes, Resale, HR, correct and incorrect answers, one-entry quiz and all responsive widths.
- [ ] Install only the additive holiday migration, check current project unchanged, then merge and verify Vercel and live bytes.
