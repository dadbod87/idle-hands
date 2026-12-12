# Build 209 — Christmas at the office · Dec 11, 2026

Original game only, based on 29a58e1. Winter Post opens with the release. The invite page, foyer, offices and UI use original cutout art. Regular floor and controls keep their updated finish after Jan 8. The chapter changes Friday at 4 PM Pacific on Dec 18, Dec 25, Jan 1 and closes Jan 8, 2027. Help → What's new and Office hub → Patch notes reopen the dated history. Acknowledgements are per browser/player/build/chapter. The first Friday is a partial chapter.

The new office_post RPC is independent of the earnings loop. Each chapter offers a parcel clue per Pacific date, a shared relay, changeable ballot, community reveals at 5/8/12 deliveries, and one three-question Wednesday-to-Friday contest with shared ranks. Personal cards persist, with a gold star at three dates. View earlier ballot results, desk compliments and a personal prior-week race sample in the album. Historical samples can be absent. No wallet data is shared. Project defaults for newly created weeks become 15/2/4 and 36/3/4. Existing thresholds and awards stay frozen. Resale discounts before rounding. HR shows the server’s four-hour wait. Today previews estimated contract payouts.

Release order: green regression jobs, install supabase/migrations/20261212040000_holiday_post.sql once, verify grants, defaults and unchanged current goal, then publish the frontend and verify the served page. For rollback restore the prior frontend and revert only new project defaults to 36/3/4 and 60/5/6. Keep the private records and already-created projects. Never reset live player data.

Checks during development: isolated Chromium at 390, 844 and 1440 widths, gallery and login, parcel and relay, vote and patch history. Disposable PostgreSQL-compatible local fixture covered postmarks, two actors, stale week rejection, quiz replay, project dates and archive. See the PR’s exact-revision checks for final results. No hosted player transactions or physical-phone testing.

# Build 208 — Busywork adds up

The running wallet estimate now uses the same shared office fund, streak, time-zone and event calculations as the earnings label. The next animation frame starts at the server receipt boundary. Balances continue to settle on the server.

The normal Friday rollover now settles eligible passive Busywork through 4 PM Pacific before picking the winner and capturing final standings. It uses the existing offline caps and the closing week's own boundary. The normal reset then runs once, with the final scores and lifetime earnings already recorded. The migration changes function definitions only, and completed weeks keep their recorded results.

# Build 207 — desk sets on display (candidate)

An owned boutique set could be saved in office_display but the world renderer recognized only earned-collection IDs, silently dropping all four desk themes. The shared resolver now recognizes Facilities, Accounting, IT and Office Chaos sets, retaining explicit hide choices and existing three-slot limits. Already-saved displayed sets render after refresh without another purchase.

Display now swaps automatically at capacity in both Boutique and Collection. It first replaces another desk set for a new set, otherwise the last tabletop decoration, keeping nameplates/corkboards where possible. The control names the replacement before the click; confirmed feedback names the stored item and makes permanent ownership explicit. One existing server RPC saves the complete selection, with no intermediate hide or economic action. Busy/unknown-state controls remain disabled; an uncertain save requires status refresh rather than automatic replay. No schema, migration, balance, prices, inventory or weekly-reset changes.

Validation: exact-head CI and screenshot review are required in the release PR. Synthetic cases cover every saved set, automatic full-slot swaps, Collection symmetry, hide/reload and accepted-save/lost-response recovery. Physical phones and hosted Auth remain unperformed. Baseline released build 206: main 8cb9bd1a3139a8caac081ada2651dc58feb16210, PR #67. Release receipts belong to PR metadata.

# Build 206 — your desk, on this device (candidate)

Email links can finish in a different browser from a home-screen app. The existing sign-in screen now offers a same-app option: copy the unopened sign-in button link from the requested email, paste it and explicitly verify it here. Only this project's HTTPS Auth verification URLs and sign-in token types are accepted; pasted redirects are never followed. The existing SDK verifies and persists the session in the current app. Tokens are not placed in application storage, logs or navigation URLs; only the SDK's normal saved session persists. Ordinary email-link sign-in remains available. No email template, Auth configuration or account creation policy changes.

A real SDK SIGNED_OUT event during play now reloads to the existing-account gate, discarding stale UI and pending client handlers without replaying purchases. A non-secret session notice explains what happened. The account button labelled “Sign out on this device” now explicitly uses local session scope rather than the SDK's global default. Hire/upgrade failures remain visible inside the desk with a balance-refresh action that never repeats a purchase; uncertain results are not described as uncharged.

The investigation established normal purchases at three phone sizes and saved-context restoration, and reproduced isolated-context sign-in separation plus stale purchase controls after SDK sign-out against the unchanged production source. This does not establish the reporting player's exact phone root cause. New synthetic browser tests cover same-app verification/reopen, invalid/expired links, local-only logout, lost-session recovery, persistent lost-reply feedback and no automatic purchase replay. Existing deleted-account and temporary-outage cases remain required. Exact-head CI, screenshot review and publication evidence belong to PR #67. Physical phones and hosted Auth email delivery remain unperformed. No backend, schema, economy or saved-player-data changes. Baseline build 205/main 92ab9b3da1974b35aea21e4000e40ed0914a4991.

# Build 205 — chair custody confirmed (candidate)

The floor chair, minimap dot and offscreen direction marker now share confirmed claim visibility. Your successful grab hides all three immediately; other claims are read from the existing RLS-protected chair_claims table every two seconds during active spawn windows and on return to the tab. Confirmed claims survive stale office snapshots and empty reads for that window. Polling pauses in hidden tabs and stops after a known claim; no overlapping reads. Failed claims trigger a check without inventing rewards or hiding an unclaimed chair. No schema, reward, economy or saved-progress changes. Release evidence belongs to the release PR.

# Build 204 — right where you left it (released, PR #65)

The phone contextual action prompt is always anchored to the bottom-right of the floor, and its Open/Grab/Change button stays at the right-hand end. Target-dependent left/right switching and row reversal are removed. Floor height, zoom, walking and deliberate interaction rules remain intact. Extended portrait/landscape walkthroughs sample the button's right and bottom offsets while walking, crossing reach boundaries and moving to both sides of a target. No backend, economy or saved-data changes. Release evidence belongs to the release PR.

# Build 203 — return to embarrassment (released, PR #64)

Confirmed reflected-action receipts now queue a persistent attacker-only roast, naming the intended defender. The notice is captured before subsequent refreshes, follows existing startup dialogs, survives ordinary browser reload, and acknowledges locally without another attack. Ordinary and toolkit attacks share this behavior; blocked actions do not create a reflection alert. Storage denial falls back to the current session. Historical attacks without a captured receipt are not reconstructed.

Weekly recaps and the record book celebrate Busywork Champion, Office Menace, Human Sunshine and Chief Prank Officer using the existing server's final standings and public action awards. Ties share titles, and one player can receive several. Hushed actions and blocked/reflected attempts are excluded from action awards. Empty categories, incomplete old history and unavailable reads are explicit. Recognition titles preserve existing trophy and payout rules. No backend, migration, economy or reset changes. Exact-head checks and publication evidence belong to the release PR.

# Build 202 — map your next move (released, PR #63)

The requested minimap update is distinct from build 201's camera fix. The minimap now starts visible on desktop and touch devices. More offers Hide/Show minimap and Map movement on/off on every input type. Both preferences are local to this browser and survive reload; storage failure still permits session controls. Movement is opt-in, and an inactive map absorbs taps without walking on the floor beneath it.

When enabled, click/tap coordinates use the actual rendered map bounds (including phone scaling), clamp to the walkable room and choose nearby floor for wall taps. Travel uses the existing doorway route, clears a previous contextual action and never auto-opens furniture, buys anything or claims the chair. Drag/cancel does not travel. Keyboard activation walks to the office center. No economy, backend, inventory or migration changes.

Validation: local JSX/economy gate passed; dedicated desktop/phone/landscape walkthroughs and exact-head CI are required before publication. Physical Android and hosted Auth remain untested. Rollback is the previous frontend artifact; preferences are non-economic browser settings. Baseline live build 201 is merge a59698f82431687a47833db5227b29c36751af0e, deployed READY at 11:52 AM Pacific November 14 (PR #62, successful regression run 43632061430).

# Build 201 — steady on your feet (candidate)

A nearby Open prompt used to add/remove a footer row, resize the floor and recalculate phone zoom while walking. The phone prompt is now a single compact overlay anchored inside the floor, outside the room transform and footer layout. Its single-line label and fixed 48px height cannot grow the page, and it stays clear of the feedback rail. The floor uses non-scrolling clipping on phones so browser focus cannot pan its transformed room. Desktop retains its footer prompt. Passive short-floor target framing eases across the reach boundary; explicit object selection, nearby desk/chair taps, hub access and all server actions remain intact. Browser breakpoint changes move the same prompt between phone and desktop placements.

New real-touch synthetic walkthroughs cross the cabinet reach boundary, return, select and open it at 390×640, 393×851 and 844×390 during a fixed live meeting. Per-frame samples require unchanged floor/footer geometry and camera scale, no page scrolling and unchanged balances/actions. Complete exact-head CI, screenshot review and actual publication evidence belong to the new PR. Physical Android and hosted Auth remain unperformed. No backend, economy, saved-data or migration changes. Baseline live build 200: PR #61 / merge 7be5fb8e3a14df1920e4cea8b370a3ace80accfe.

# Build 200 — hub, front and center (candidate)

Office hub now has a large, named button beside Work in the persistent bottom controls, with a Projects · Tools subtitle. It opens all six sections directly from anywhere, without clicking a player name or walking. The easy-to-miss top clipboard icon is replaced by this button. Phone controls retain one row and the existing viewport/floor budget: Places opens the directory and Emotes moves into More. The short-screen camera also scales further when a live meeting and contextual controls shrink the floor, keeping nearby wall targets visible. Opening the hub cancels an older walk-to-station request so arrival cannot replace its panel. No economy, backend, inventory or saved-data changes. Build-specific release notes explain the new entry point.

Release gate and actual publication evidence belong to the new release PR. Required checks include direct footer navigation before opening More, desktop/phone/landscape bounds, internally scrolling panels and unchanged emote/directory access. Physical phones and hosted Auth remain unperformed.

# Build 199 — facilities approved (released, PR #60)

Phone follow-up: Margarita Friday and event information start collapsed in a single expandable Office bulletins row. The live game uses a dynamic-viewport flex shell with no outer page scrolling, including Android-sized portrait/landscape and browser resize. Expanded bulletins and dialogs retain internal scrolling; urgent action notices stay visible. Phone footer controls share one row; empty-effect and flavor copy no longer take up floor space. Contextual Open and Emotes remain available, with the same compact menu in landscape. Short phone floors also use a slightly wider centered view with contextual framing for the nearby target and character so wall fixtures and desk-front nameplates remain visible. The narrowest HUD reserves enough width for all four utility controls in one row without overlapping the balance. Desktop bulletins remain expanded. Physical Android testing remains unperformed.

Two visible interchangeable toolkit slots now save direct replacement/removal via the existing server API. Cards explain active/passive tools and charges, uncertain saves require a status refresh, and unavailable actions explain the missing requirement. Shared notices have close controls and focus styling, panels explain their purpose, social selection has instructions, and restructure uses a themed confirmation with visible errors and unchanged reset/survival rules. Invite service failure preserves entered digits for retry. New-hire Start precedes optional appearance controls. Fictional/local/shared records are labeled.

Owner follow-up: Office hub is always visible in the HUD, its six section tabs remain visible when scrolling, and it is also linked from the directory. Whiteboard profile links open the clearly named hub and preserve the return origin and ranking filter. Employee of the Week is a distinct current-leader spotlight, not a second leaderboard. Earned/displayed nameplates replace the generic desk label with the player name; Incident Corkboards are wall-mounted; desk collectibles avoid legacy span positioning and respect hidden display choices.

Explicit owner-requested pacing exception: `sql/margarita_pacing.sql` guards and replaces only `set_week_target` and updates the office goal policy metadata. Future targets use at least 150% of the previous completed, reset-based season and a benchmark-relative production cap instead of the obsolete fixed floor ceiling. Existing weekly targets, wins, streaks and prizes remain unchanged. Normal rollover sets the next target; no forced reset or retroactive revocation. This requires a provider migration and installed-source/ACL/data verification before release. No other economy, inventory, schema, history, privacy or saved-player changes.

Validation and release state: see PR #60 for the exact candidate/head, CI jobs, screenshot review and migration/deployment receipt. The package remains staged until its complete gate passes. Physical-phone and hosted Production Auth testing remain unperformed; synthetic fixtures do not establish those checks.

## Build 198 — paperwork pileup (November 13, 2026)

New Confetti Incidents reduce output by 35% for ten minutes before Systems/Thick Skin defenses, cost their existing toolkit charge/cooldown and add one heat/notoriety. Spam Filter blocks them; Return to Sender reflects without chains; IT Rescue or free cleanup removes their matching penalty and pile. Confetti does not stack on an already decorated desk, while other sabotage stacking remains. Saved BW is never drained. New harmful incidents count as sabotage in history while qualifying for the playful project category; older cosmetic records remain unchanged. Existing cosmetic-only piles are not converted on installation. Restructuring keeps its existing buff-clearing behavior.

A read-only synthetic comparison exposed over-escaped timestamp patterns in the existing offline integrator. The guarded forward patch recognizes actual start/expiry timestamps so unsettled intervals are split correctly; no previously settled earnings or history are rewritten. Installation replaces six guarded functions and changes no player rows. Actual SQL contracts run on both installer paths; JWT API and desktop/phone/landscape UI checks cover the new rules and cleanup. Source, exact-head checks, migration hash and live verification belong to the release PR. Physical phones and hosted Auth remain untested.

## Build 197 — within reach (November 13, 2026)

On touch devices, tapping your own desk or the good chair within the existing reach radius now opens the desk or attempts the chair claim immediately. A distant tap only walks, and arrival never automatically opens or claims anything. Drag/cancel suppression, other fixture controls and keyboard/mouse behavior remain unchanged. The chair still validates its current timed spawn and server claim outcome. No database or economy changes. Responsive tests cover direct desk taps, drag suppression, far-chair walking without claims, nearby claim/refusal/retry and unchanged balances. Build 196 is live at b1290010; exact build 197 checks and publication evidence belong to its release PR.

## Build 196 — confetti catastrophe (November 13, 2026)

Replaces twelve tiny flecks with a desk-sized outlined paper mound, trailing streamers and a continuous local shower. The incident renders independently of collectible placement, remains pointer-transparent and becomes static with reduced motion. Existing ten-minute server expiry, cleanup, charges and income rules remain unchanged. The safe art gallery includes the actual desk effect; responsive fixture checks cover severity, input passthrough, expiry/cleanup and reduced motion. Build 195 was released as merge 8f06fa7a; its migration/deployment and first scheduled recording evidence is recorded in PR #56. Build 196 publication and exact-head checks are recorded in its release PR.

## Weekly project pacing — held, November 13

Replaces the one-session nine/fifteen-stamp project with shared daily contributions: base 36 contributions from three people across four Pacific dates; stretch 60 from five across six dates. Count each actor/category/date once and require quantity, people and dates together. Reuse private daily activity while preserving weekly personal stamps, quick starter rewards and existing collection/refill rules. Add today's checklist, separate date progress and explicit tomorrow feedback. A normal Friday start cannot finish the base before Monday or stretch before Wednesday, even with coordinated play. Default-threshold SQL and responsive/API checks cover rush/spam refusal, exact stretch quantity, privacy, archived rewards and weekly isolation. Older green candidates do not certify this continuation; the PR/release task pins current evidence. No new live changes.

## Release-time recording, effect customization and What's new — held, November 13

Replaces the earlier midnight recording delay at Nick's request. Prepare and verify the five-minute scheduler while collection is disabled; confirm the reviewed frontend live in Production, then activate at the actual release-time timestamp. Preserve the Friday reset lower bound, no retroactive samples and idempotent activation. The owner-approved 16:01 Pacific release task must use the new exact candidate, all three green checks and all three reviewed SQL payload hashes.

Adds Glows and Atmospheres to grouped owned-item customization. Free earlier-tier equip fixes the highest-tier flames lock-in while preserving ownership. Aura colors/patterns use the shared material renderer and glow colors use the existing tier intensity; server quotes reject non-solid glow designs. Existing confirmed eight-hour color pricing and reset persistence apply. Adds a build-specific, replayable What's new notice after sign-in and completed startup notices, with local per-player/browser dismissal and current-session fallback if storage fails. Updated actual SQL, scheduler, responsive purchase and notice lifecycle checks gate the continuation; exact evidence belongs to PR #56.

## Weekly Race — held, November 13

Adds periodic recorded weekly earnings/ranks and owner-only wallet history, partial/gap/offline labels, public event markers and saved weekly charts. Recording is disabled on installation. The later release-time recording instruction above supersedes the initial Saturday midnight delay. Customization now consistently describes its retained base-production pricing. See [race contract](WEEKLY_RACE_CONTRACT.md) and [release preflight](RELEASE_PREFLIGHT_2026-11-13.md). The continuation requires its own complete exact-head gate in PR #56. No live mutation or scheduler installation occurred during preparation.

## Grouped customization and free unequip — held

The owner requested clearer item boundaries and empty hands. The native picker now groups desks, chairs, rugs, wall art, TVs, held items, outfits and pins, with type prefixes on each option. Free removal/restore keeps highest-tier ownership and saved finishes intact; basic desks/chairs remain available. Glow/aura/presence have optional hide/restore controls. Explicit empty-display preferences survive reload/reset and normal owned-item re-equip; buying a higher effect tier restores that slot. New actual-SQL, JWT API and responsive browser checks gate this continuation in PR #56. No new live migration or frontend release.

## Record book and cosmetic pack — implemented in held source

Adds private normal-rollover standings capture and an authenticated season record book, with honest winner-only older coverage, ties and personal bests. Two new 45-minute costumes, two participation outfits and four themed desk sets use the existing rig, permanent ownership and confirmed receipt-backed shop prices. See [contract](RECORDBOOK_AND_COSMETICS.md). Validation is running in PR #56. No gameplay release or real-player test; the separate private standings preservation stage is now live; see [receipt](SEASON_HISTORY_RELEASE_2026-11-12.md). All gameplay is still held. A reproduced startup race now keeps desk routing disabled until the floor supplies the real office; its delayed-floor browser regression retains the strict arrival/no-earnings checks. Shop art rules target root desk SVGs so nested character rigs retain their proportions and previews exclude pets/mounts.

## Office depth continuation — implemented, held for review

Adds the explicit depth contract and held backend for rotating projects, immutable dated scrapbook rewards, multi-week collections, bounded daily resupply, Receipt Clip, quoted one-use reflection and idempotent social resolution. Ordinary and reflected theft transfer only the actual available debit. Passive defenses and repeated sabotage stacking remain. The same package includes responsive collection/scrapbook/display controls, free previews, supply progress, server-clock cooldowns and a confirmed-price shield review with protected retries. Sender and recipient feedback distinguish reflected/blocked attempts; profile totals never invent a second initiated action. A short dismissible route points at existing activities. The weekly output-perk note now discloses Friday reset. Weekly shield prices retain a separate per-week production peak, while permanent furnishings retain their lifetime peak, avoiding a cost overhang after reset. Final exact-head results are recorded in PR #56. No new live installation, player action or frontend release. Friday daily activity is recorded separately for each week, with fresh refill eligibility after reset and one refill maximum across the shared Pacific date.

## History-only preservation LIVE — 2026-11-12

The separately authorized journal stage was applied once at 11:56:53 AM Pacific as migration `20261112195653_office_action_journal_history_only`. All 946 retained coworker actions were backfilled with zero missing/mismatched events; future capture is enabled and private. Public game functions and catalog are unchanged. Frontend remains build 194 / main `9d622b9`. **The rest of build 195 remains held for after verified Friday rollover.** See [live receipt](HISTORY_ONLY_RELEASE_2026-11-12.md). Do not reapply the journal.

## Second audit — held build 195, November 12

Adds a reviewable second audit and repeatable-content plan. Prepares `sql/office_action_journal.sql`, an optional private journal-only installation before Friday: captures/backfills retained deeds, preserves hush and survives the existing normal reset without changing any player field or public economy/reset function. The complete package creates the same core when absent or validates/reuses it when already installed; its capture function is then extended with project credit. Reinstall/downgrade guards protect stored history. Both installation orders remain held and require a release decision.

Fitting Buy controls wait for valid server prices; free previews remain available during missing/failed quotes, with a visible retry. Office profiles retain their own loading errors when a project read completes later. Open records refresh every 30 seconds while visible, on return, or by explicit refresh, preserving unsaved tool choices and resetting weekly supplies from the server. Accepted action receipts refresh current player/status before display instead of restoring an old week's state. Existing vending/card/secret refresh callbacks now use the defined sync method instead of an undefined getMe method.

The eight local logic suites, additional synthetic browser cases, both disposable database installation orders, normal rollover and concurrency/refusal tests gate the candidate. Exact-head results belong to PR #56. No Production migration, reset, private export or frontend release is part of this preparation. This entry records the initial preparation; the subsequent depth pack above implements those proposals under the later authorization.

## Next-week office package - candidate only / RELEASE HOLD (2026-11-12)

Build 195 is being prepared on `feat/next-week-office`: durable targeted-action history/profiles, earned-versus-spendable weekly Seniority, bounded Cover help and reset-resistant permanent prices, deliberate phone interaction, weekly verified projects, three earned cosmetics and a two-slot toolkit. Production remains main `9d622b9`, build 194. No migration, live player mutation or merge is authorized before the reviewed post-reset release. See [release contract](NEXT_WEEK_RELEASE.md). Tests and review are in progress; do not call this ready or released until exact-head evidence is recorded. Private snapshots remain outside this public repository.

## Separate sequel private source — 2026-11-09

The sequel source/history is now private at [dadbod87/idle-hands-2](https://github.com/dadbod87/idle-hands-2), with independent CI defined/reviewed in its PR #1. [SEQUEL_SOURCE](idle-hands-2/SEQUEL_SOURCE.md) and current discovery handoff point there; copied plans here are historical snapshots. Feedback includes accepted continuous movement, door-click entry and exit placement directly outside the door. Authoritative status/checks/evidence live in the separate source; no hosted sequel/backend/account migration. GitHub private branch protection requires an unapproved paid upgrade, so project checks remain manually gated. No 1.0 runtime/data/config change; build remains 194. This pointer merge requires the existing three CI jobs.

## Sequel pilot source pointer — 2026-11-09

IH2-010 is complete in a separate local repository; [SEQUEL_SOURCE](idle-hands-2/SEQUEL_SOURCE.md) records source authority, exact branch/commit, four domain/four viewport walkthrough/ten tracker checks, screenshots and performance-method limits. No sequel remote/backend/hosting or real accounts. Next IH2-015 establishes private GitHub/CI before the visual kit. User clarified slower long-term progression, humor/deep systems/teamwork, personal home plots/upgrades/decoration, preferred GitHub/Vercel/Supabase and willingness to consider modest extra hosting after a concrete estimate. No paid assets. This repository receives discovery/decision/tracker snapshots only; no 1.0 code/data/config change, live build remains 194. All three required CI jobs gate this bridge merge.

## Sequel build system — 2026-11-09

Nick delegated routine design/technology choices and requested no paid assets. Source/documentation review selects Phaser 4 + TypeScript/Vite/DOM UI as the working separate-game path, with a desktop/phone pilot gate and a balanced RPGJS comparison. No engine benchmark is claimed. Added first-session/content/persistence brief, free-assets/cost policy, dated decision log, nine dependency-gated tasks through separately authorized launch, read-only tracker/continuation prompt, ten tracker failure/selection tests, current handoff and pinned source/package observations. Future local sequel source will remain outside the current deploy root, with its authority pointer here. No sequel runtime, asset import, cloud resource, current-game behavior or data change; build stays 194. Tracker validation and required current-game regression checks gate the merge; exact CI/merge evidence is recorded in the PR closeout.

## Development toolkit — 2026-11-09

Added pinned, repository-local OpenAI Game Studio skills with complete references/scripts, upstream provenance/license notices and an offline integrity verifier. Added an isolated, lockfile-pinned Playwright/axe accessibility and browser diagnostic tool for synthetic desktop/mobile states. Default audit mode collects findings rather than declaring accessibility compliance; strict mode is explicit. Dated GitHub metadata and fit decisions distinguish installed tools from engine/framework candidates, including RPGJS. Root README, AGENTS and 2.0 planning home link to the toolkit. No game runtime, production data, engine, root dependency/build configuration or server changes; build remains 194. Required release checks gate the setup merge.

# Planning documentation — Idle Hands 2.0 (2026-11-09)

Added a discoverable [2.0 planning home](idle-hands-2/README.md), vision/first-neighborhood brief, explicit approved decisions versus proposals, gradual work queue and dated primary-source art/system shortlist with licensing and evaluation notes. Root README, AGENTS and current state link to it. 2.0 is a separate future game; town and creative work persist across renewable competitions. No sequel implementation, assets, spending, infrastructure, account import, migration or runtime change. Current game build remains 194. Required existing regression checks gate the merge. CI exposed a scheduled-chair refresh colliding with the performance fixture’s quiet hidden-tab window; the fixture now fixes game time to a quiet period while real intervals/heartbeat and every refresh/purchase assertion continue to run. A second affordability fixture was earning the one-BW shortfall while walking; its synthetic player now has zero income and quiet game time, retaining the strict disabled/no-purchase checks. No runtime scheduling, price or earnings changes.

---

# Build 194 — less paperwork (2026-11-09)

Reduces a measured refresh storm: realtime player/deed notifications previously triggered eight reads per event, including full personal prices and unrelated award lists. Notifications now coalesce for two seconds into one floor/office refresh, with one request group in flight and a trailing refresh when changes arrive during it. Personal server responses schedule their own coalesced price refresh; heartbeat remains ten seconds. Pins, spender list and beta roster load on entry and refresh once per visible minute. Birthday-card quotes stay scoped to the open Office Fund panel. Hidden tabs suppress notification, price and list reads; returning refreshes them. The existing ten-second earnings/claim heartbeat continues in the background, preserving open-tab earning behavior and offline-cap semantics. Pending staff/approval purchases disable those purchase controls until the server responds and cannot queue duplicate requests; failures release the controls. No optimistic awards or mutation retries are added.

The guarded all_prices migration calculates calc_rate × live_mult once and reuses it for identical deed, costume and action prices. Actual action/payment functions, timers, offline rules, data and all economy formulas are unchanged. Original helper hashes guard against pricing drift. Isolated PostgreSQL compares 126 full baseline/new price snapshots and checks one rate/mult evaluation each. Synthetic desktop/phone tests cover 100-event bursts, delayed repeated clicks, failure/retry and hidden/resume with continuing earnings sync; no real account writes. Required full CI and live artifact/fixture verification gate release.

Read-only production diagnostics for 17:00–18:10 UTC found 24,506 all_prices requests versus 768 buy_item requests; all_prices origin p95 was about 3.07 seconds. Accumulated database statistics since August are historical, not a current CPU measurement. This release targets proven excess requests/calculations; browser frame-time profiling, real-device testing and sustained post-release multi-player load remain follow-ups. Existing tabs must refresh for the client improvements; the server optimization also benefits older clients. Rollback: revert frontend first; the compatible read-only price optimization can remain. No data rollback is needed.

---

# Build 193 — woven identity (2026-11-09)

Custom rug finishes preserve the original tier motifs: r1 stays plain, r2 retains its diamonds, r3 its medallion and r4 its woven lines. Color/pattern applies to the fabric beneath those motifs; motif accents adapt for contrast on custom colors while borders, fringe and geometry remain intact. The shared renderer covers owned-item preview, catalogue art and office floors, including previously saved customizations. No prices, ownership, styles, payments or server rules change. Browser verification compares native motif geometry across all tiers and finishes, and checks the shared preview/world rendering at desktop and phone sizes. Production artifact and fixture screenshots are recorded in the release report.

---

# Build 192 — silver lining (2026-11-09)

Quick Hands now keeps the shared chair visible and clickable for its server-granted extra eight seconds per level (40/48/56 seconds); the announcement follows the actual remaining duration. Silver Tongue now controls the client cooldown for deeds, blame and coworker costumes: five/four/three/two minutes at levels zero through three. Countdown messages show remaining seconds and refresh once a second while cooling down, including zero-income players. The guarded dress migration aligns its coworker check with do_deed; self-costumes remain exempt. Nickname cooldown and Seniority spending/output rules remain unchanged. Help now shows the player’s real offline cap including Deep Pockets and Property, and notes that temporary bonuses can expire. The Office Directory adds Bulletin Board using its existing bulletin/wire walking destination; twelve destinations remain. Vending copy now makes uncertain odds and no guaranteed payout/profit explicit with an unreliable-machine joke. Odds, prizes and charges are unchanged.

Validation includes all four expiry boundaries, actual migrated costume RPC behavior in disposable PostgreSQL, and desktop/phone controls. No real player actions are used. Required full CI must pass before the guarded migration and publication; release evidence is recorded separately.

---

# Build 191 — until friday (2026-11-06)

Completes build 190’s weekly-raise wording: the success feedback now says “+2% until Friday, 4 PM Pacific” instead of “+2% forever”. The action, rate calculation, cooldown, reset and player data are unchanged. The existing synthetic raise walkthrough checks the wording both before a request and after a fixture approval. Required Node checks and the complete exact-head release gate must pass before merge; production artifact/commit and screenshot evidence are recorded in the release report and PR. No real account request or currency change is used for QA. CI exposed a fixture teardown race from reading browser time inside a pending RPC callback. Its synthetic server now owns an independent clock; the skew/expiry test advances both clocks explicitly and preserves every timing/no-spend assertion.

---

# Build 190 — room for improvement (2026-11-06)

Corrects raises to +2% until Friday at 4 PM Pacific in Dave’s Office and the HUD. The actual raise action/reset rules are unchanged. Office Fund now uses the server’s weekly total and authoritative milestone thresholds, matching the real weekly +3%-per-tier bonus rather than the old lifetime/static display. Its weekly reset is explicit; an exhausted ladder says all milestones are unlocked rather than pointing at a completed goal.

Preserves all eight real server fund thresholds and appends twelve milestones through 250 duodecillion BW. At the read-only audit total (~13.15 undecillion weekly BW), the new ladder has 13 of 20 unlocked and the next goal is 25 undecillion. The complete list is collapsible so the machine stays easy to reach on phones. No prior bonus is removed, no earned totals are rewritten, and no reset/backfill is executed. Existing live multiplier/accrual and Margarita target/streak rules remain unchanged; additional tiers use the existing +3% formula and accrual behavior.

All compact number displays extend beyond octillions through vigintillions, then use scientific notation. Boundary formatting uses decimal decomposition so local and release runtimes agree at scale boundaries. Customization totals, fees, available balance, shortfall and confirmation buttons share those abbreviations; expanded amounts and a label key are optional. Twelve natural presets (woods, warm neutrals, greens and muted blue/rose) join the twelve playful presets.

Paid color/design changes now each cost eight hours of current output (28,800 seconds), or sixteen hours for both, with the existing 1,000 BW floor per paid component. Preview/equip/unchanged choices/design removal stay free. Only the quote coefficient changes; atomic payment, ownership, idempotency and reset persistence remain intact. Unconfirmed old-price quotes expire during migration; payment validation also rejects an old-price quote that finishes late after the change. Accepted receipts and saved items are preserved. The UI also requires the server’s eight-hour pricing marker before showing a confirmation, so an older backend cannot supply a higher-priced quote under the new wording.

Vending Machine now reads authenticated server status, anchors its mm:ss countdown to server time, disables Pull while pending/on cooldown, and refreshes after attempts/reopen/visibility changes. Errors remain beside the machine; status failure blocks pulling until retry. A saved prize survives a balance-refresh failure. The server’s ten-minute cooldown, price and prize table are unchanged.

Validation uses actual migration/action/reset bodies in disposable PostgreSQL, synthetic browser requests, formatter/timer boundary tests, desktop/phone/short walkthroughs, huge quote and natural-tone checks, and the complete exact-head regression gate. No real player pull, purchase, currency grant or reset is used for QA. Apply guarded migration 20261106221939 before frontend deployment; verify unchanged core functions, original tier prefix, quote invalidation and grants. Production SHA/artifact/screenshots are recorded in the release report/PR.

CI found a legacy mobile pin test depending on held-key focus after reload. Its navigation now uses the real Office Directory/HR walking route; all equip, persistence, containment and unchanged-progress assertions remain. Game movement and pin behavior are unchanged. A further full run exposed the existing 180px floor minimum on crowded 640px phones; portrait-height windows now retain at least 240px of office, with page scrolling when the HUD/status area needs extra room. The hierarchy test pins the reproducing scheduled-status time. Fixed-coordinate purchase checks first establish the initial target is visible/stable/enabled before measuring, retaining every repeated-click and neighboring-target assertion.

Rollback must retain saved styles/accepted receipts and already earned higher tiers. Prefer a forward fix; do not remove unlocked bonuses or restore expired higher-price quotes. A frontend revert retains compatible additive server metadata and the lower quote price.

---

# Build 189 — interior affairs (2026-11-06)

Adds Catalogue → Customize owned items. Owned desks, chairs, rugs, frames, TV casings, carried accessories, wardrobe tops (including Standard Issue) and owned pins support twelve presets, a custom color picker, and solid/stripe/check/dot/static sparkle/confetti finishes. The full-item preview uses the same material renderers as the world. Desks repaint tops and drawer cabinets. Screens, photos, artwork contents, hardware, actor geometry and existing chair/rug placement stay intact. A read-only gallery renders every physical tier and the editor.

Color changes cost one day of current server output; adding or changing a non-solid design costs a separate day. Both together cost two days. Each paid component has a 1,000 BW floor, matching the catalogue's minimum-price convention. Removing a design is free. Exact line items and total appear before confirmation; previews, cancellation and keeping a choice are free. Reapplying an older choice is charged as a new change. Rate is calc_rate × live_mult, including current boosts/penalties/work hours, as for existing catalogue quotes. Two-minute quotes reject changed rates, revisions or weeks. Accepted-request retries are idempotent and payments/styles commit atomically.

New player JSON fields separate equipped physical items/styles from highest-tier unlocks. Earlier owned tiers may be equipped free; original purchase progression and prices are unchanged. A material-only trigger restores automatic display of a newly bought higher tier, including old clients. All styles/selections survive restructuring and weekly resets. Nonphysical effects, living companions/mounts and prank costumes are not repainted.

Migration 20261106213809 is additive and must be applied/read-only verified before frontend publication. The quote table is RLS-enabled with no client grants; helpers are internal and three authenticated RPCs enforce ownership. Installation performs no player backfill, currency grant or reset. SQL coverage runs actual RPC/migration/reset bodies in disposable PostgreSQL, with synthetic rate/accrual dependencies; browser gameplay is intercepted fixtures, not real-account purchases. Required Node suites, full exact-head CI, local concurrency test, phone/desktop/short walkthroughs and art QA gate the release. Exact production commit, migration verification and screenshots are recorded in the release report/PR.

CI caught a pre-existing desk-helper assumption during Doug’s scheduled 60-second phone pause. The helper now waits through that real pause, with a focused clock-controlled regression; all walking, appearance and unchanged-progress assertions remain. Game phone behavior is unchanged.

Rollback: revert frontend first; keep additive style columns/records and migration to preserve paid purchases. Do not drop styles or replay test SQL on Production. Full pricing/ownership details: CUSTOMIZATION_PROPOSAL.md (now implementation contract).

---

# Build 188 — room to sit (2026-11-06)

Chairs now stand fully behind the desk rather than being swallowed by its monitors. Owned rugs fill more of the office floor, leaving a visible border at the front and sides of the desk. Desk positions, clickable bounds, walking routes, office walls, TV slot/screens, inventory, prices and server state remain unchanged. The chair depth follows its new visual position; actors still share world depth sorting.

The revised offline customization concept covers owned physical furniture, clothing and accessories, with bright pink/purple/neon palettes, patterns and static sparkle. Proposed applied-change pricing is one day of output (86,400 seconds), with free previews. Desk examples recolor both top and drawers. Paid recoloring remains a proposal, not a deployed economy feature; see CUSTOMIZATION_PROPOSAL.md.

Validation: required Node suites, focused desktop/phone/short-view furniture and gallery checks, and exact-head regression CI must pass before merge. Production artifact and fixture screenshots are recorded in the release report. All browser game data is intercepted; no real player writes or purchases. Rollback: revert this presentation release.

---

# Build 187 — cold storage (2026-11-06)

Office directory removes Your desk and Suggestion Box, and adds The Fridge using the existing drink icon, walking route and drink panel. Eleven destinations remain, including Meeting Room. The work shortcut and owned desk remain available outside the directory; the suggestion-box floor fixture is preserved. No costs, drinks, timers, room geometry or player progress change.

Existing browser fixtures now open the owned desk through the work shortcut/floor desk instead of its removed directory entry. The directory walkthrough checks missing entries, keyboard/touch Fridge routing and arrival, Meeting Room, desk access and unchanged progress at desktop/phone sizes. Required Node and exact-head full regression checks must pass before merge; production SHA/screenshots are recorded in the release PR/report. Browser game data is intercepted fixtures.

Read-only catalogue audit and a concrete paid-recolor design proposal are recorded in CATALOGUE_AUDIT_2026-11-06.md. The largest coefficient is 10.85 days, with other long items at 6.67 and 6 days. Dynamic quote rates, prior permanent ownership, minimum prices and offline caps prevent treating the duration label as a guaranteed waiting time. The audit flags normal-play affordability and proposes balance changes; this release does not alter live catalogue prices or add paid recoloring. Rollback: revert this frontend release.

---

# Build 186 — read the fine print (2026-11-04)

Corrects contradictory Seniority wording. Department Restructure no longer calls Seniority permanent or promises a bonus forever: it distinguishes keeping existing Seniority/lifetime BW/weekly score during a restructure from clearing Seniority and purchased perks at Friday 4 PM Pacific weekly reset. The reset warning appears before the action, in its confirmation, in the perks explanation, in the HUD tooltip and in onboarding paperwork. The stale Compounding Interest catalog note is corrected for display without changing the stored catalog or its numbers. Agent guidance now makes the same distinction.

The current production season_wipe clears equity/perks and the season configuration enables weekly wipes; restructure preserves existing equity/perks and adds the earned amount. These rules were verified read-only. This release changes copy and documentation only: no formulas, reset timing, migrations, agreement version, stored signatures or player progress change. Rollback: revert frontend copy/docs.

CI setup correction: the moving ubuntu-latest label became Ubuntu 26.04, which the pinned Playwright 1.56.1 cannot install on. Pin only the browser job to supported Ubuntu 24.04; retain all suites and assertions.

Validation: required Node and exact-head regression gate must pass before merge. Focused desktop/phone fixture walkthroughs check the restructure warning, amounts, perks text, confirmation/cancel and unchanged progress/no restructure RPC; live artifact and screenshots are recorded in the release PR/report. Browser Supabase data is intercepted fixtures; no real restructure is executed.

---

# Build 185 — meeting on the map (2026-10-23)

Adds the existing Meeting Room to Office directory using the established paper/agenda icon and card style. Selecting it uses the existing walking route and opens the existing Meeting room actions panel on arrival. The directory now has twelve destinations. No room geometry, game actions, economy, timers, account data or backend changes. The initial CI run stalled at spawn in the existing secret-entry test after reload. Its held-key gesture now focuses the page and sends keyboard repeats, preserving the same movement deadline and server-claim/replay assertions; secret-level game code is unchanged.

Validation: extend the existing desktop/mobile directory walkthrough to activate Meeting Room by keyboard/touch, confirm walking and the correct destination panel, then return to the desk with unchanged player progress. Review directory and arrival screenshots plus the existing art gallery. Required Node and final-head regression checks must pass before merge. Production artifact, screenshots and release evidence are recorded in the release PR/report; browser Supabase data is intercepted fixtures. Rollback: revert this frontend release.

---

# Build 184 — signed and seen (2026-10-23)

Fixes silent Birthday Card failures in Office fund. The server requires four minutes of current earnings (minimum 50 BW); the old UI hid that contribution and displayed errors at the top of a scrolled modal. The card now shows the read-only server quote and any shortfall, disables unaffordable/duplicate/pending actions, and keeps persistent success/error feedback beside the button. A failed balance refresh after a saved signature does not report signing as failed. The quote refreshes on entry and every ten seconds while open.

The guarded additive card_state migration uses the same Pacific week_key as sign_card and exposes its existing contribution formula. It changes no card/player rows, signing costs, payout/cake calculations, timers or grants. The unchanged deployed sign_card body is captured for isolated contract tests and rollback reference. Install the projection before deploying this frontend; older clients accept the extra field. Rollback: revert frontend and restore only card_state from the captured baseline if needed; never replay test signatures or reset cards/players.

Validation: six focused browser fixtures cover insufficient funds, signing/pending, keyboard activation, saved state on reopen/reload, visible rejection/retry, network failure, post-save refresh failure and final cake at desktop/phone/short sizes. SQL tests execute the actual sign_card body and replacement projection with synthetic accrual/rate dependencies: current-week routing, matching quote/charge, 50 BW minimum, insufficient/duplicate no-charge behavior, payout/cake, no-player quote, unchanged data on install and grants. No production signing is used for QA. Required Node suites, final-head CI, migration verification, production SHA and live screenshots are recorded in the release PR/report. Browser data is intercepted; it does not certify a real-player signature.

---

# Build 183 — paper badge (2026-10-23)

Replaces the browser-tab and saved-shortcut icon with the existing Paper bag head shown beside the player's name. The gold bag silhouette uses a transparent background and a tighter viewBox for legibility at 16/32px. Regenerates SVG, PNG, ICO and Apple assets; versioned head URLs refresh the previous icon cache. No character component, game layout, Auth, economy or player-data change.

Validation: inspect the actual 16/32px icon and enlarged render; check asset types, dimensions, decoding, head links and desktop/phone art gallery. Required Node suites and regression jobs must pass before merge. Production SHA, exact asset matches and screenshots are recorded in the release PR/report. Browser gameplay uses intercepted fixtures only. Rollback: revert this assets/head-link release.

---

# Build 182 — badge on the tab (2026-10-23)

Adds an Idle Hands browser-tab icon instead of the generic globe. The static SVG reuses the existing Office original illustrated head on a warm-paper tile. Raster PNG fallbacks at 16/32/48px, a multi-size ICO and a 180px Apple touch icon support browser tabs and saved shortcuts. Explicit head links select the new assets. No avatar component, player appearance, game state, economy, Auth or database change.

Validation: inspect icon silhouettes at actual 16/32px sizes and enlarged preview; verify asset HTTP types, PNG/ICO dimensions and Chrome image decoding; render the existing art gallery at desktop/phone. Required Node suites and full regression checks must pass before merge. Production commit, deployed asset checks and screenshots are recorded in the release PR/report. No real player data is used for QA. Rollback: revert this frontend/assets release.

---

# Build 181 — fresh badge (2026-10-23)

Fixes character creation using a cached session whose Auth account was removed by the owner-authorized launch reset. Startup and intake now verify the account with Auth rather than trusting the user embedded in local session storage. Confirmed missing accounts clear only this browser’s Auth session and return to the sign-in/new-character choices. Auth recovery events are validated outside the SDK callback lock before booting. Intake checks again before uploading or creating a character; a deletion racing the player insert is verified before recovering. Network/service errors preserve saved sessions and offer retry. No automatic account creation on page load, database migration, economy change or progress mutation.

Validation: isolated browser fixtures cover old cached accounts, explicit fresh signup with a different identity, deletion during intake, the exact players_id_fkey race, valid-account continuity and temporary Auth failure/retry at desktop/phone sizes. All Supabase requests in these tests are intercepted. Required Node/browser/PostgreSQL checks, final merge and production artifact evidence are recorded in the release PR/report; these fixtures do not certify real email delivery.

Owner-authorized launch reset earlier on October 23 removed 3 accounts/characters after a restricted database recovery snapshot, with independent zero-count checks. Capacity 12, invite code, weekly full resets and Friday 4 PM Pacific boundary were preserved. The owner has since created the first new character; a read-only check confirmed administrator points to that character and an existing Auth account. Eight old badge image objects remain in Storage. No account reset is part of this release.

Rollback: revert the frontend only. Do not replay the one-time reset or restore deleted account sessions.

---

# Build 180 — out of the box (2026-10-22)

Removes the border, padding, corner clipping and shadow from custom-photo heads in world avatars, HUD and previews. PNG transparency and existing uploaded images remain supported; picker selection outlines remain visible controls. The head keeps its existing dimensions and wardrobe/body placement.

The server now draws and persists one random secret-level unlock time per office week, between one hour after Friday 4 PM Pacific reset and one hour before the next reset. Calendar arithmetic uses the actual Pacific week, including 167/169-hour daylight-saving weeks. Legacy pin_next timestamps no longer override a new week’s random draw. Same-week requests retain the draw and the existing global once-per-week claim/locking behavior. Installation only replaces the guarded cow_arm body; current claims, player data, reward calculations, cow_try/cow_finish and permissions remain intact. This week’s completed claim is preserved.

Validation includes isolated SQL using the actual scheduler and claim RPCs: 1,000 random draws over regular/DST/year boundaries, stable draws on repeated calls, ignored stale overrides, claim eligibility/duplicate/other-player/anonymous handling, unchanged grants and player data. Browser fixtures cover frameless transparent faces and server-only secret entry. All browser Supabase traffic is intercepted; no real player progress is changed. Production migration, CI, merge/deployment and live evidence are recorded in the release PR/report.

Rollback: revert frontend; restore the reviewed scheduler body from tests/fixtures/cow_arm-baseline.sql if needed. Do not clear current claims or edit players to roll back.

---

# Build 179 — local watering (2026-10-22)

Fixes the planter beside Dave’s office sending the player to the couch-side plant. Scenery inspection now preserves the selected object ID through routing, arrival, watering-can placement and punchline/camera framing. Dave’s planter has a distinct inspection label/description and independent persisted joke rotation. Existing field-guide/default destinations and their saved rotations remain compatible. Both plants still report the same existing server-authoritative cosmetic `plant` activity; no new rewards, cooldowns, RPCs or database changes.

Fixture browser checks cover keyboard/touch activation, both planters in succession, independent rotation before/after reload, exact actor/effect locations, bubble clearance and short-viewport caption fallback at desktop, phone and short landscape. No production-player data changes. CI browser setup now uses Ubuntu’s standard HTTPS archive when the runner mirror list points at the Azure mirror; repeated Azure font/library download timeouts prevented tests from starting. Every existing test and gate remains. Final CI, merge/deployment SHA and live screenshot evidence are tracked in the release PR/report. Rollback: revert frontend only.

---

# Build 178 — clearly you (2026-10-22)

Custom faces now retain transparent and translucent pixels: the existing 256px square crop is encoded/uploaded as PNG with a matching `.png` path and MIME type, and the shared ink frame has a transparent background. Existing JPG avatar URLs continue rendering; JPEG and other accepted inputs remain supported. Previously flattened photos need to be uploaded again from the original to recover transparency. No storage policy, database, economy or player-progress change.

Browser fixtures now serve the actual captured upload bytes on reload. Tests sample alpha values (0, 128, 255) in preview and persisted HUD/world images at desktop/phone sizes, verify opaque JPEG compatibility and old `.jpg` URLs, and retain failure/retry and stable-purchase coverage. All Supabase HTTP/WebSocket/storage traffic is intercepted; no real photos or player records are changed. Required checks, production SHA and live screenshot evidence are recorded in the release PR/report. Rollback: revert frontend only; retain uploaded PNGs.

---

# Build 177 — badge approved (2026-10-22)

Completes the build 176 custom-photo flow by passing the selected image into the onboarding ID-badge preview as well as the body preview. The final visual review caught the missing image binding; upload/save/world rendering and stable purchase targets remain unchanged. The browser validation now checks the actual badge image has loaded. No database or progress change. Build 176 feature release: PR #32, merge db3679df5c234d18b0fbf8d3ea2a4ddf92940cb2; additive photo validation installed and independently read back with unchanged grants. Rollback this frontend correction only. Final checks, deployment and screenshot evidence are recorded in the release PR/report.

---

# Build 176 — hold that pose (2026-10-22)

Fixes purchase click targets shifting when temporary confirmations appear/disappear. Every panel keeps a fixed 56px receipt slot above its scrollable content; shop/mirror dialogs have stable viewport-sized frames. Requisitions and Approvals retain fixed row/price-column geometry and reserve summary height so changing earnings, unlocked descriptions or repeated clicks cannot re-center the panel or move neighboring rows. Full row text remains accessible even when visually clamped. Existing confirmations and server purchase rules remain.

Restores custom uploaded faces alongside the nine illustrated heads. “Custom photo” is the first head choice in Mirror and onboarding. JPG/PNG/WebP/GIF input is validated, center-cropped locally to a 256px JPEG, previewed immediately and selected explicitly. File/decode/upload errors are visible and retryable. Existing uploaded photos can be selected without uploading again; choosing a cartoon keeps the photo available. HUD, world avatars and shared identity cards honor the saved photo head. Clothing, costumes, pins and body choices remain intact. Legacy profiles without a stored illustrated look retain their uploaded face. Photos continue using the existing public badges bucket; no upload/access policy change.

Migration `20261022192506_custom_photo_head.sql` extends only the existing set_look head allowlist with `photo`. It checks the exact reviewed function-body hash and aborts on drift. Installation changes no player rows, grants, storage policies, tables, economy or inventory. Apply and independently verify this additive validation before deploying the frontend. The isolated wardrobe SQL suite executes the actual migration and verifies unchanged rows, grants, photo persistence, old-client retention, illustrated switching and invalid-input rejection.

Validation includes all mandatory Node suites plus actual browser fixtures for fixed-coordinate repeat purchases, confirmation expiry, long descriptions, Approvals, desktop/mobile/short-landscape layout; photo preview/upload failure/retry/save/reload, HUD/world rendering, switching both ways, unchanged progress and onboarding file validation. Supabase requests/uploads are intercepted during browser tests; no real photos/accounts/progress are modified. Production deployment/SHA, final CI and screenshots are recorded in the release PR. Physical devices and real authenticated production uploads are not claimed. Baseline: build 175 merge e2957b7c61c7dce16567a62e825bdf27423066e5.

Rollback: revert the frontend; leave the additive photo head validation and uploaded image data intact. Older clients keep working; advise refreshing for the new renderer. Read-only advisory checks show existing project-wide findings; this release preserves existing access rules.

---

# Build 175 — status report (2026-10-22)

Consolidates active effects in the top HUD between identity and Busywork on wide screens. The bounded badge row moves below identity on narrow screens and stays inline in short landscape views. Scroll horizontally or tab to reach every effect; no fixed two-effect limit. Names, actual multiplier benefit/penalty, remaining time and provenance are available on hover, focus and tap, including a dismissible detail card. Positive triangle/solid border and negative down-triangle/dashed border distinguish effects beyond color. Long names truncate only on the badge; details and accessible names retain the full text.

Read-only live function/catalog inspection confirmed player buffs (including legacy delayed starts), frenzy_until (7× for 77 seconds), heat review (0.75×), Jess's four-minute 1.2× window and shared event schedule. The display projection never mutates player state; a separate one-second clock also refreshes on focus/visibility, so expiry works even with zero earnings. All existing earning calculations, RPCs, timers, progress and server authority remain unchanged. Permanent Seniority/raise summaries, pre-review heat warnings, Dave's settlement action, event explanation and alert controls remain. Duplicate temporary tags in the balance and toolbar are removed. TV slot/screens and prop/camera behavior are unchanged.

Validation: existing parser/economy/name/sound/social/chair/comedy checks and new projection boundary/immutability contract. Browser fixture coverage includes empty, single, multiple positive/negative, delayed crash and legacy starts, expiry, Jess/event windows, keyboard/hover/tap details, long names, no overlap and office height at 1440×900, 1024×768, 390×844, 320×568 and 844×390. Supabase HTTP/WebSocket traffic is intercepted for browser testing; no real player, currency or progress is changed. Physical devices and real authenticated production writes are not tested. Exact final checks, merge SHA, production artifact and screenshots are recorded in the release PR/report.

Baseline: current main f12464baca13184271e09c7ddc7b9f91c455f897 (PR #30/build 174); supersedes the old blocked-recovery notes below. GitHub main was observed without branch protection; release is manually held for all three regression jobs on the final PR commit. Vercel connector team scope returned 403, but the documented CLI fallback independently verified the exact project/team and current production deployment. No database migration needed. Rollback: revert this frontend release.

---

# Build 174 — conflict-resolution training (2026-10-22, candidate)

Adds The Productivity Flatscreen in Your Desk → Catalogue → Your Office, with its own permanent TV slot. Original inked TV art is shared by the purchase thumbnail, free preview and office wall. Four self-hosted Springer stills rotate every 10 seconds only while visible and the tab is active; reduced motion holds the still, and tap/keyboard advances it without a popup or currency effect. Existing desk, chair, rug, wall art and paths are preserved. Source credits/third-party provenance: assets/tv/SOURCES.md.

Price is server-authoritative: max(50,000,000 BW, three days of current effective output). Migration 20261022170845_premium_springer_tv changes only the existing fitting quote/purchase formula to honor optional per-item min_cost, then appends tv1 to office_kit. Existing items have no min_cost and retain exactly their old prices. No player writes, schema, grants, multiplier, reset or capacity changes. TV uses existing kit persistence through restructuring and weekly rollover. SQL guard aborts if function implementations have changed unexpectedly or tv1 conflicts.

Local parser/name checks and all eight isolated PostgreSQL fixture suites passed, including actual TV quote/purchase bodies. Eight focused desktop/Pixel 7 browser checks passed: previews, failure/success charging, all screens, reload/old decor, affordability, four WebP responses, automatic rotation, reduced motion and hidden-tab pause. World/gallery screenshots visually reviewed. Required CI and production evidence belong in the release PR. No production test accounts or purchases. Physical-phone gameplay remains unverified. CLI generated the migration filename, then automatic approval review rejected its PostHog analytics contact; no retry/bypass. Deployment uses the existing native database connection.

Rollback: revert frontend; additive catalog TV can remain installed. Avoid removing a purchased TV's catalog ID; retain stored kit.tv. SQL price changes are no-ops for pre-existing items.

---

# Build 173 — you found nothing (2026-10-22)

The invite-door joke now has its own warm-gold, readable line instead of disappearing into 10px low-opacity fine print. Supporting copy is 12px opaque text. Invite validation, account creation and gameplay are unchanged. Frontend rollback: revert this release.

The owner separately authorized a fresh-launch production account reset. Executed once through the connected Supabase SQL tool against project wbakpxbvqxppqbrwuokp: four Auth accounts and three characters removed, along with refresh tokens, sessions, player/social history, suggestions, seasonal winners and shared participation. Independent read-back confirmed accounts/characters/sessions/refresh tokens/event claims/shared activity all zero. Hash guards preserved all 26 catalog rows, public game-function definitions and door settings except the now-empty admin pointer; the existing first-new-player admin assignment remains. No schema, RPC, invite-code or schedule change. This is an explicit administrative operation, not a regression test or weekly rollover. The guarded one-time SQL is archived under ops/ and must never run automatically. Six legacy uploaded badge photos remain in Storage; connected tools expose no Storage deletion API. Clean them through Supabase Storage → badges, retaining the bucket and policies. No claim of complete uploaded-file erasure.

Canonical game address is now https://idlehands.thepatrongrp.com/ (same Vercel project and Supabase database); https://game.thepatrongrp.com/ is the separately hosted hub. These user-confirmed DNS/TLS changes supersede the old-domain notes below. Old address forwarding has not been enabled.

Validation: local JSX/economy and approved-name checks passed. After installing missing Chromium, both desktop and 390px entry browser tests passed; screenshots visually reviewed for legibility and clipping. No production account was created. Required CI gates and live deployment verification pending; exact evidence belongs in PR.

---

# Idle Hands — Development history

This is a concise human-readable chronology, not a substitute for Git history or SQL migrations. Update this in every behavior-changing PR with date, outcome, PR/commit and test evidence.

## 2026-10-22: Build 172 — above the paperwork
- Restored visible prop punchlines as compact text-only speech bubbles matching the cigar-lounge style, positioned above prop and character.
- Measure actual text height and retain feedback-strip fallback when camera headroom is insufficient; no large illustrated cards return.
- Desktop/phone/landscape regression coverage, no player data or backend changes; release evidence in PR.

## 2026-10-22: Build 171 — let the office perform
- Removed the obstructing illustrated popup from all prop actions; jokes use the feedback strip below the floor. Confirmation/error messages remain visible alongside the caption.
- Watering can sits beside the plant; couch shows the seated character without a card. Small world effects, saved jokes, reduced motion and shared participation remain.
- Desktop/phone/landscape and paperwork/lounge/printer browser checks guard against popup recurrence; release evidence in PR. No backend/player-data change.

## 2026-10-22: Build 170 — a little more headroom
- Fixed camera-edge clipping caught in the hosted desktop smoke after build 169. Full scene cards stay in the current viewport; short landscape views use compact text beside the actor. No backend/data/economy change.
- Replaced the blue-box watering can with one shared illustrated can: open loop handle, rounded reservoir, fill opening, angled spout, brass shower rose and droplets. Both world effect and scene card use it.
- Explicit scene bounds checks added for desktop, phone portrait and short landscape; required CI and deployment evidence in release PR.

## 2026-10-22: Build 169 — questionable responsibilities
- Fixed ambient/partner bingo collection, memo failure draft retention/pending sends, and chair approach interaction.
- Added free original animated prop performances, rotating punchlines, sitting/watering poses, optional field guide, Help discoveries, and 36 non-adjacent-repeat log gags. Successful real printer fixes get a confirmed visual joke.
- Added persistent weekly office votes, named cosmetic commendations/certificates with honest ties and past results, actual watering leaders, and shared lounge milestones. Pacific Friday 4pm cycle; no Busywork rewards or player-row changes.
- Additive restricted/RLS migration, actual SQL contracts and desktop/phone/two-player fixtures cover data preservation and failure cases. Acceptance and evidence in COMEDY_RELEASE_2026-10-22.md and release PR.

## 2026-10-21: Build 168 — musical chairs
- Good chair can appear throughout usable map space, with equally weighted safe locations outside all private offices, fixtures and solid scenery. Shared deterministic window selection preserves one location for every client.
- Timing/claims/rewards unchanged; backend inspected read-only, no migration/player writes. Distribution, geometry, connectivity and desktop/phone fixture interaction evidence tracked in PR.

## 2026-10-21: Build 167 — room for nonsense
- Fixed clipped Office Nonsense navigation: all six buttons, including Awards after Lounge, fit in two rows with wrapping labels and selected-state accessibility.
- Feedback notifications stay below open dialogs instead of painting over their controls.
- Responsive browser checks activate every section and verify the joke award without changing player progress. No data, economy or reward changes; exact CI/release evidence in PR.

## 2026-10-21: Build 166 — a place for everything
- Corrected oversized apology/notice art, tiny water cooler framing and printer-label planter overlap.
- Shelf, couch and break notice now open free illustrated readings; couch/notice connect to actual break-table activities.
- HUD Sound opens Sound & feel without muting; removed directory footer shortcut. Saved preferences/defaults preserved.
- Keyboard movement restored after scenery readings. Browser coverage checks new interactions, retained progress, direct sound access and saved settings; release evidence in PR. No database or economy changes.

## 2026-10-21: Build 165 — familiar faces
- Owner explicitly reversed anonymization: original first-name cast, roles, lounge, brand/mascot, catalog, memo and raise-message names restored. Internal IDs and all player data remain intact. Active agent rule and CI guard now protect approved original names; historical records remain unchanged.
- Calendar/plant rotas/printer apology open accessible, free illustrated readings. Apology moved beside printer and explained. Printer joins walking directory; decorative scenery still passes movement clicks.
- Node regression passes; focused and full desktop/mobile browser, isolated SQL and deployment evidence recorded in release PR. No physical-phone or authenticated production writes claimed.

## 2026-10-21: Build 164 — sound on
- Sound defaults to enabled at 100%, as requested. Saved mute/volume choices still apply.
- Existing sound contract covers fresh defaults and preference reload; no data or economy changes. CI/deployment evidence in release PR.

## 2026-10-21: Build 163 — the coffee has a subplot (candidate)
- Implemented the four requested polish stages: lived-in office zones, confirmed action reactions and office sound cues, compact measured mobile controls, opt-in coffee breaks and recurring social/prop humor.
- Volume/mute persist locally; hidden tabs and rapid repeats stay quiet. Existing sound control preserved; new Sound & feel auditions added. No voice service credits used or new third-party assets imported.
- Kindness notes use existing server deeds; live invitations/waves are transient cosmetics. Existing office status gets an initial/visible refresh. No database migration, balance change or player reset.
- Stage tests: environment desktop/phone; sound graph and purchase failure/success; seven mobile/dialog/scroll checks; two-player isolated broadcast/deed flow. Exact full regression, screenshots and live deployment in release PR. Physical-phone and authenticated production E2E remain unverified.

## 2026-10-21: Build 162 — find your people (candidate)
- Reviewed original concept direction, actual gameplay and read-only server contracts; prioritized environment composition, outcome feedback, mobile hierarchy and social comedy in `POLISH_REVIEW_2026-10-21.md`.
- Illustrated/labeled emotes, labeled utility controls and ten-stop walking directory. Existing movement, economy and social actions retained; fictional-office changes preserved.
- Migration preserves permanent desk/vanity purchases and spending through seasonal rollover; revokes direct client access to internal reset helper. No production reset executed. Actual function tested only in isolated PostgreSQL.
- New desktop/phone fixture flow; fictional-name guard joins CI. Local parser/helper/name checks and focused browser checks pass; full CI/migration/live evidence in PR. Physical-device and authenticated production checks remain unverified.

## 2026-10-21: Fictional office — public game uses no real people or company
- Every character, role, brand, place and joke target in the game is now fictional (Example Property Co.; Wes, Hal, Nora, Gus,
  Rory, Theo, Iris, Bramblewick, Pip, Wren, Lena). The nameplate job list matched against players' first names is empty.
- New logo and a logo-free entry background (the previous artwork carried a real company's mark).
- Migration `20261021200000_fictional_office_catalog.sql`: catalog **text** in six rows and one server message; ids, prices,
  numbers and catalog keys unchanged (asserted in the migration). Dry-run on Production read-only before applying.
- Persistent identifiers kept on purpose: catalog keys `chance_extra` / `dave_extra`, item / achievement / deed ids, storage keys.
- Player accounts, names, progress, purchases and relationships are untouched (no player table is written).
- New guard test `tests/fictional-names.test.cjs` (hashed deny-list, words and identifier parts). Run it with `node tests/fictional-names.test.cjs`; adding it to the CI workflow is a follow-up (needs a token with the GitHub `workflow` scope).

## 2026-10-20 and earlier: core product
- React/Babel one-page game built with Supabase-backed auth, BW idle production, hire/upgrade catalogs, Seniority restructuring, social actions, gifts, collectibles, events, office exploration, achievements, leaderboards and weekly recap.
- Product reset authorized for beta; legacy accounts/progress wiped. Beta badge granted to new records created through Nov 20, 2026 PT. Never run reset without explicit authorization.
- Characters expanded: Wes, Hal and Nora/Gus/Rory/Theo/Iris/Bramblewick/Pip/Wren. Equal-probability shuffled guest turns replaced alphabetical/scheduled priority; max three NPCs. Wren's construction joke and Theo–Bramblewick bingo exchanges added.
- Nora's Mericans/slushies boosts and Wes's poison-oak dialogue added. Server economy strengthened around temporary modifiers.
- Audit fixes: Resale discounts reflected in UI, price quotes refreshed after sync/restructure, restructure clears active buffs/frenzy and resets last_tick, server accrual integrates historical timed events and 77-second chair frenzy.
- Vercel project linked to requested custom domain, but public DNS unverified.

## 2026-10-20: Office Nonsense, PR #1
- Merged as `a2bb5ce4` following successful GitHub Actions regression check.
- Added six optional comedy features, not additional BW currency or new forced modal.
- Existing While You Were Out and targeted incident notifications deliberately preserved.

## 2026-10-20: CI/handoff hardening, this PR
- Strengthens executable regression assertions for cost growth, reset-at-zero pricing, resale discount, NPC casts and 100 shuffle rounds, deterministic log and UTC daily rollover.
- Makes agent-specific context documents and release checklist mandatory for next chats.
- Follow-ups: add real browser/playwright visual smoke tests and a dedicated non-production Supabase economy fixture, then enforce required CI as GitHub branch protection. Do not claim these are implemented unless verified.

## 2026-10-20: Browser and isolated Postgres regression gate
- Added Chromium page-load tests at 1440px and 390px, and temporary PostgreSQL synthetic pricing/reset assertions in CI. No production player data accessed.
- Mandatory status-check branch protection and an authenticated test Supabase project are still separate follow-ups until configured/verified.

## 2026-10-20: Cutout art integration
Original vector-cutout illustrations integrated into existing hiring rows, approvals and cosmetic catalogue with consistent outlines, palette and no new hitboxes or economy impact. Rotating NPCs gain heavier ink lines, sleepy expressions and role props. Iris hair blonde and Pip brunette. Current generated art-direction posters remain concept art; hand-coded SVGs are production visuals, not automatic sprite exports. No authenticated full-world visual QA yet.

## 2026-10-20: Cutout character, costume, office kit and UI art — PR #4
- Added original vector menu art with ink outlines and semantic category grouping across existing catalogs, without new items or changed prices.
- Unified ten office characters' cutout silhouettes and props. Iris is blonde, Pip brunette.
- Refreshed player wardrobe strokes and office desk/chair/rug levels, and flattened familiar office fixtures.
- Added read-only `?art-preview=1` and Chromium screenshot artifacts for art QA with phone, desktop, tabs and overflow checks.
- Concept artwork was used as visual guidance, not copied as bitmap assets. A full authenticated in-office visual playthrough has not been completed.

## 2026-10-20: Character builder & permanent wardrobe (PR #5)
- Builds free first-day character creator using cutout sprite head, selectable body style, hair, eyes, expression, skin color and starter shirt; no mandatory uploaded photo.
- Adds free mirror appearance changes for existing players, permanent BW-priced outfit collection, own-and-equip restrictions and cross-device server save.
- Adds actual RPC isolation tests for wardrobe purchase/ownership and Playwright creator preview at phone/desktop. Database changes are additive and intended to preserve Seniority and inventory through resets.

## 2026-10-20: Avatar overlap fix and closer cutout art — PR #8
- Removed the inherited round badge layer from character creator heads; unified the actual game renderer and previews.
- Redrew the small avatar face/hair shapes and enlarged the onboarding preview for visibility on phones.
- Replaced flat rectangle desk props with illustrated tier-aware desk SVGs and differentiated permanent clothing thumbnails.
- Added browser checks for old-mask regression and non-authenticated real onboarding layout, plus archived phone/desktop screenshots.
- No economy RPCs, item ownership IDs or production player records changed.

## Build 154 candidate: unified cutout world

- Recovered and visually compared original/updated concept sheets, with source identities and acceptance gaps in `VISUAL_REDESIGN.md`.
- Unified all ten NPCs with the player avatar rig; improved face, body proportions, clothing/role details, hand skin tones and emote expressions. Removed legacy head mask from custom HUD/list faces too.
- Illustrated five desk/four chair tiers, kitchen and service fixtures, companions and scenery; unified floors/cubicle/nameplate/HUD surfaces and improved phone target sizes and sprite readability.
- Corrected depth sorting so actors can stand behind their desks. Kept map geometry, collisions, paths, items, prices, timers and server API unchanged.
- Self-hosted pinned browser dependencies after reproducing a CDN startup failure. Added full game UI tests with isolated HTTP fixtures and touch emulation; kept existing PostgreSQL contract jobs.
- No production player data or SQL changed. Live authenticated and physical-device verification remain outstanding; exact concept-art fidelity not claimed.
- CI follow-up: restricted Playwright discovery to browser spec files; kept the Node helper regression in its own dependency/job boundary. All six local browser tests passed after the correction.

## 2026-10-21: Build 155 mobile onboarding help scroll fix

- Restores vertical scrolling on shared card dialogs after the cutout-world CSS accidentally overrode it with hidden overflow.
- Keeps cards within the current mobile viewport, enables touch panning, and preserves separate panel-body scrolling.
- Adds portrait/landscape touch-swipe regression coverage reaching and tapping Start earning at the bottom of Help. Node regression passed locally; local Chromium installation was blocked by download errors. Require all three CI jobs green before release. No player data, APIs or economy changes.

## 2026-10-21: Build 156 body style fix and illustrated head collection

- Fixes the unused body-style setting by giving every style/build combination its own torso path in the shared player/NPC rig.
- Adds nine free head shapes, including alien intern, robot employee, cyclops, frog accountant and paper bag; keeps familiar human faces and existing player looks.
- Adds a visual head picker, Surprise me, pants colors and accessible selected swatches. Special heads explain their fixed silhouette; hidden hair choices are retained.
- Extends the authenticated appearance RPC with a validated head field. Installation does not rewrite players, spend BW or reset inventory; older clients keep a stored head when omitted.
- Expands desktop/phone browser playthrough and actual isolated Postgres RPC contracts. Release, migration and exact verification evidence are recorded in the PR; physical phone and authenticated production gameplay are not claimed.

## 2026-10-21: Build 157 supply-closet try-on previews

- Replaces repeated category icons with actual rendered costume/character miniatures for all 11 supply-closet items.
- Adds free, expandable previews on the selected person's appearance, with an explicit purchase hint on the existing buy row.
- Uses shared Body/Hat/CostumeSuit rendering so the preview and equipped floor appearance stay consistent; pauses animation within the preview only.
- Adds actual Wardrobe gallery and desktop/phone fixture tests for every costume, recipient changes, preview without spending and purchase/equip continuity. No economy, inventory, SQL or production-player changes.

## 2026-10-21: Build 158 office personality

- All 34 catalog items get specific previews, with shared equipped artwork for furniture, held items, rugs, wall art and personal effects. Free expanded previews work before an item unlocks.
- Corrects desk material finishes and adds chair mesh/lumbar/leather details. Replaces break table's ambiguous tray with donuts, mugs, chairs and a napkin.
- Adds eight goal-based cosmetic Personnel commendations emphasizing kindness, reciprocity and collaboration alongside collection and streak milestones, plus eight light office memos.
- New award claims derive from stored server stats; new IDs cannot be asserted by a client. Existing awards/progress are merged and retained. No currency or productivity reward changes.
- Adds isolated PostgreSQL eligibility/auth/retention tests and phone/desktop actual UI/catalog/awards verification. Deployment and exact test evidence are recorded in the PR.

## 2026-10-21: Build 159 weekly scoring countdown

- Adds a live countdown and exact cutoff to the wall whiteboard and This week leaderboard, with office timezone and viewer-local time in the expanded panel.
- Reads the existing server boundary (Friday 17:00 America/New_York currently) through a new authenticated, read-only schedule RPC; no changes to points, resets, purchases or stored players.
- Keeps daylight-saving calendar weeks accurate and never uses a wrong device clock as the countdown anchor. Resynchronizes while visible/on return and waits for the server at the cutoff.
- Adds isolated SQL boundary/DST/auth tests, countdown helper checks and actual whiteboard navigation tests at desktop/phone sizes. Exact gates and live release state are tracked in the PR.

## 2026-10-21: Build 160 Friday 4 PM Pacific

- Changes actual server week boundaries and week keys to Friday 16:00 America/Los_Angeles, following Pacific daylight saving automatically.
- Countdown RPC and read-only gallery use the Pacific deadline. This week ends Oct 23 at 4 PM PDT / 23:00 UTC.
- Migration guards the active season key and does not reset progress or shift unrelated office-hour earning bonuses.
- Adds isolated boundary/DST/year/unchanged-player contracts and updates desktop/phone countdown expectations. Final gate, migration and deployment evidence is tracked in the PR.

## 2026-10-21: Build 161 worn pin rendering

- Fixes equipped beta/weekly pins missing from character models by rendering the catalog pin on the chest inside the shared animated rig.
- Keeps pins visible over costumes and preserves existing leaderboard pins, ownership validation and stored selection.
- Improves HR pin buttons with accessible Wear/Remove names, selected state and Wearing feedback.
- Adds desktop/phone HR equip/reload/remove/replace checks and costume-layer gallery coverage. No server, economy or inventory changes.
# 2026-10-22: TV recovery camera correction (build 174 candidate)

- Frame the measured prop punchline, whole prop and actor together when the camera has room; preserve short-viewport feedback-strip fallback and strict clearance assertions.
- Remeasure bubbles on actual size changes, including font/layout changes.
- Add deterministic checks using the actual camera helper for tall props, varied text/viewport heights and impossible room-edge/short layouts.
- Recovery session verified the saved PR/main heads and failed CI logs. Local parser/economy/name/sound/social/chair/comedy checks passed. Production migration/release remain blocked by Supabase SQL approval denial and Vercel team-scope 403; live TV screenshots remain unperformed. No player data changed.


