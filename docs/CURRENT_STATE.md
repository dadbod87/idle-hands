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

## Multi-day weekly projects — held, November 13

The earlier nine/fifteen weekly-stamp project could finish in one session. Shared progress now uses the first eligible actor/category contribution per Pacific date: base 36 contributions, three people and four active dates; stretch 60/five/six. All three conditions must pass. Personal weekly stamps, quick starter rewards, collection qualification and refill caps stay separate. Project records expose today's checks and contribution/people/date counters. The private project clock is SELECT now(); only disposable tests substitute time. The default-threshold suite rejects seven-player spam and a twelve-hour midnight rush, tests contributor/date/quantity gates, rewards and rollover without changing player rows. Exact candidate hashes and green checks belong to PR #56 and the updated release task. Nothing new is live.

## Release-time recording, effect choices and update notice — held, November 13

Nick replaced the midnight race delay with recording after the new Production release is confirmed live. The scheduler is prepared and verified with collection disabled before publication; separate post-publication activation sets the actual recording start. The database still rejects a start before Friday's reset and replay preserves the activation timestamp. The approved automatic release task starts at 16:01 Pacific only when normal rollover and all release gates pass. PR #56 carries exact candidate hashes and new CI results.

Customization now includes owned glow and atmosphere tiers: switch dust/shimmer/flames or glow intensity for free, hide effects, and preview/confirm paid colors. Aura materials use the shared renderer; glow is color-only and the server rejects invisible pattern purchases. Highest-tier ownership, saved styles and display choices survive reset. A build-specific What's new notice lists this package after sign-in and startup notices, remembers dismissal per player/browser and reopens from Help. Storage failure permits dismissal for the current session. No extra gameplay RPC is used for acknowledgement.

## Weekly Race — held, November 13

Adds periodic recorded weekly earnings/ranks and owner-only wallet history, partial/gap/offline labels, public event markers and saved weekly charts. Recording is disabled on installation and begins only after verified Production publication and explicit activation, replacing the earlier midnight gate under Nick's later instruction. Customization now consistently describes its retained base-production pricing. See [race contract](WEEKLY_RACE_CONTRACT.md) and [release preflight](RELEASE_PREFLIGHT_2026-11-13.md). The continuation requires its own complete exact-head gate in PR #56. No live mutation or scheduler installation occurred during preparation.

## Grouped customization and free unequip — held

The owner requested clearer item boundaries and empty hands. The native picker now groups desks, chairs, rugs, wall art, TVs, held items, outfits and pins, with type prefixes on each option. Free removal/restore keeps highest-tier ownership and saved finishes intact; basic desks/chairs remain available. Glow/aura/presence have optional hide/restore controls. Explicit empty-display preferences survive reload/reset and normal owned-item re-equip; buying a higher effect tier restores that slot. New actual-SQL, JWT API and responsive browser checks gate this continuation in PR #56. No new live migration or frontend release.

## Record book and cosmetic pack — implemented in held source

Adds private normal-rollover standings capture and an authenticated season record book, with honest winner-only older coverage, ties and personal bests. Two new 45-minute costumes, two participation outfits and four themed desk sets use the existing rig, permanent ownership and confirmed receipt-backed shop prices. See [contract](RECORDBOOK_AND_COSMETICS.md). Validation is running in PR #56. No gameplay release or real-player test; the separate private standings preservation stage is now live; see [receipt](SEASON_HISTORY_RELEASE_2026-11-12.md). All gameplay is still held. A reproduced startup race now keeps desk routing disabled until the floor supplies the real office; its delayed-floor browser regression retains the strict arrival/no-earnings checks. Shop art rules target root desk SVGs so nested character rigs retain their proportions and previews exclude pets/mounts.

## Office depth continuation — implemented / RELEASE HOLD

Nick authorized building the second-audit proposals into the same held package. [Depth contract](OFFICE_DEPTH_CONTRACT.md) specifies rotating three-category projects, dated mementos, two/four/six-week collections, capped earned resupply, Receipt Clip and a one-use purchased reflective shield. Backend and player controls are implemented. Initial actual-SQL checks passed both installation orders; final exact-head browser/concurrency evidence belongs to PR #56. This is not a live release. Stacking stays intact. Weekly shields use a separate current-week production peak so last week’s furniture prices cannot overcharge a fresh Friday economy; same-week restructuring still cannot discount them. Only the two separately recorded history-preservation stages are live. Friday daily activity is recorded separately for each week, with fresh refill eligibility after reset and one refill maximum across the shared Pacific date.

## History-only preservation LIVE — 2026-11-12

The separately authorized journal stage was applied once at 11:56:53 AM Pacific as migration `20261112195653_office_action_journal_history_only`. All 946 retained coworker actions were backfilled with zero missing/mismatched events; future capture is enabled and private. Public game functions and catalog are unchanged. Frontend remains build 194 / main `9d622b9`. **The rest of build 195 remains held for after verified Friday rollover.** See [live receipt](HISTORY_ONLY_RELEASE_2026-11-12.md). Do not reapply the journal.

## Second audit and staged fixes — 2026-11-12

[Second audit](SECOND_AUDIT_2026-11-12.md) records the repeatability gap, dominant credit theft, proposed project/memento/collection/resupply improvements, and concrete build order. Those initial proposals are now implemented in the held depth pack above; the original audit remains a historical design record. The separate history-only stage is now live under Nick’s later explicit authorization; the full feature package remains held, with compatible installation after verified rollover.

The audit fixes unconfirmed fitting-price purchases, independent profile/status errors, bounded visible project refresh, unsaved toolkit selection, stale state from an older action receipt, and three missing `api.getMe` calls (now the existing authoritative sync). Exact validation and remaining limits are recorded in PR #56. The journal-only path is tested against synthetic players before the full package; no actual player records are exported or mutated.

## Next-week office package - candidate only / RELEASE HOLD (2026-11-12)

Build 195 is being prepared on `feat/next-week-office`: durable targeted-action history/profiles, earned-versus-spendable weekly Seniority, bounded Cover help and reset-resistant permanent prices, deliberate phone interaction, rotating verified projects, six earned cosmetics, a dated scrapbook, earned refills, a two-slot/four-tool toolkit and one-use reflection. Production remains main `9d622b9`, build 194. The action and standings preservation migrations are the sole live exceptions; no full-package migration, live player mutation or frontend merge is authorized before the reviewed post-reset release. See [release contract](NEXT_WEEK_RELEASE.md). Verification includes actual SQL contracts, concurrent receipt/project/defense scenarios and deliberate touch walkthroughs. Exact candidate results and remaining limits are recorded in draft PR #56; no readiness claim is valid without its complete successful gate. Private snapshots remain outside this public repository.

## Separate sequel private source — 2026-11-09

The sequel source/history is now private at [dadbod87/idle-hands-2](https://github.com/dadbod87/idle-hands-2), with independent CI defined/reviewed in its PR #1. [SEQUEL_SOURCE](idle-hands-2/SEQUEL_SOURCE.md) and current discovery handoff point there; copied plans here are historical snapshots. Feedback includes accepted continuous movement, door-click entry and exit placement directly outside the door. Authoritative status/checks/evidence live in the separate source; no hosted sequel/backend/account migration. GitHub private branch protection requires an unapproved paid upgrade, so project checks remain manually gated. No 1.0 runtime/data/config change; build remains 194. This pointer merge requires the existing three CI jobs.

## Sequel pilot source pointer — 2026-11-09

IH2-010 is complete in a separate local repository; [SEQUEL_SOURCE](idle-hands-2/SEQUEL_SOURCE.md) records source authority, exact branch/commit, four domain/four viewport walkthrough/ten tracker checks, screenshots and performance-method limits. No sequel remote/backend/hosting or real accounts. Next IH2-015 establishes private GitHub/CI before the visual kit. User clarified slower long-term progression, humor/deep systems/teamwork, personal home plots/upgrades/decoration, preferred GitHub/Vercel/Supabase and willingness to consider modest extra hosting after a concrete estimate. No paid assets. This repository receives discovery/decision/tracker snapshots only; no 1.0 code/data/config change, live build remains 194. All three required CI jobs gate this bridge merge.

## Sequel build system — 2026-11-09

Nick delegated routine design/technology choices and requested no paid assets. Source/documentation review selects Phaser 4 + TypeScript/Vite/DOM UI as the working separate-game path, with a desktop/phone pilot gate and a balanced RPGJS comparison. No engine benchmark is claimed. Added first-session/content/persistence brief, free-assets/cost policy, dated decision log, nine dependency-gated tasks through separately authorized launch, read-only tracker/continuation prompt, ten tracker failure/selection tests, current handoff and pinned source/package observations. Future local sequel source will remain outside the current deploy root, with its authority pointer here. No sequel runtime, asset import, cloud resource, current-game behavior or data change; build stays 194. Tracker validation and required current-game regression checks gate the merge; exact CI/merge evidence is recorded in the PR closeout.

## Development toolkit — 2026-11-09

Added pinned, repository-local OpenAI Game Studio skills with complete references/scripts, upstream provenance/license notices and an offline integrity verifier. Added an isolated, lockfile-pinned Playwright/axe accessibility and browser diagnostic tool for synthetic desktop/mobile states. Default audit mode collects findings rather than declaring accessibility compliance; strict mode is explicit. Dated GitHub metadata and fit decisions distinguish installed tools from engine/framework candidates, including RPGJS. Root README, AGENTS and 2.0 planning home link to the toolkit. No game runtime, production data, engine, root dependency/build configuration or server changes; build remains 194. Required release checks gate the setup merge.

## Future-game planning — 2026-11-09

[Idle Hands 2.0 planning home](idle-hands-2/README.md) records the approved separate-game direction, persistent town/creative-work principle, gradual roadmap and researched reuse candidates. This is planning documentation; the live game remains build 194 with no runtime, data, economy or deployment-configuration changes in this update.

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

Recovery follow-up (2026-10-22): original PR head 618141b failed desktop plant-bubble visibility in regression run 39821613924 (48 browser tests passed, one failed). The actor-centered camera can exclude the space above a tall prop. The camera now uses measured punchline height to frame bubble, prop and actor together only when all fit; short/room-edge views retain the feedback-strip fallback. ResizeObserver keeps text measurement current after fonts/layout change. Existing browser clearance assertions remain unchanged. Local parser/economy/name/sound/social/chair/comedy suites and new actual-helper camera geometry checks passed; final CI must pass before release.

Release blocked in the recovery session: Supabase migration listing succeeds and has no premium_springer_tv entry, but even SELECT current_timestamp is denied by the session approval policy. Actual catalog/function installation therefore cannot be independently determined. No migration was attempted without that readback. Vercel project/team deployment listing returns scope 403; its suggested authorize_team_access tool is unavailable. Session listing fails, so earlier-session activity is unconfirmed. Local sandbox rejects server socket binding and Chrome launch. GitHub create_tree also returns the same approval-policy denial, so this correction is local only and final CI could not start. No production writes, merge, release, real-account purchase or live TV screenshot is claimed. Production branch remains 0b41803; the canonical live game was independently opened and its served script reports build 173 · you found nothing. Existing changes were recovered through GitHub into an isolated workspace; the old local checkout was left untouched.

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

# Build 172 — above the paperwork (2026-10-22)

Prop jokes now also appear in a small text-only bubble matching the existing cigar-lounge/desk speech style. Its bottom stays above both the prop and character; its horizontal position stays inside the camera. Actual text height is measured before showing it. When a short viewport has no headroom, keep the bubble hidden and retain the readable feedback-strip caption instead of moving text over the action. No illustration card returns. Couch pose, can beside the plant, small effects, saved scripts, shared participation and all gameplay remain. No backend/data/economy change. Rollback: revert this frontend release.

Focused desktop/phone tests explicitly check that plant/couch bubbles contain no art and clear both prop and actor; short landscape checks the unobstructed fallback. CI/deployment evidence is recorded in the PR; physical-phone gameplay remains unverified.

---

# Build 171 — let the office perform (2026-10-22)

Removed the large illustrated world popup from every prop performance, including couch, plant, paperwork, printer and lounge. Rotating punchlines now appear as plain text in the existing feedback strip below the floor, alongside any confirmation/error message. The floor shows only character poses and small prop effects. The watering can sits beside the plant rather than over it. Inspection dialogs remain deliberate actions; illustration gallery/certificates remain intact. No data, inventory, economy, RPC or sound changes. Rollback: revert this frontend release.

Desktop/phone/short-landscape checks assert no scene popup or joke text inside the floor, retain actual world effects, couch pose, script rotation and progress. Release CI/deployment evidence is recorded in the PR. Physical-device and real production gameplay writes remain unverified.

---

# Build 170 — camera-safe joke cards (2026-10-22)

Post-deployment review of build 169 found that a world-bounded scene card could still clip above the *camera* at the bottom of the map. Cards now clamp to the visible camera rectangle; short landscape views use a compact text card beside the actor. Prop effects remain anchored to the prop. The watering can now has a large open handle, rounded reservoir, fill opening, angled spout and brass shower rose; the world effect and card share the same SVG artwork. No database, inventory or economy change. Desktop/portrait/landscape tests explicitly check scene-card bounds. Build 169 feature release evidence is PR #25; this frontend correction follows its full gate in its own PR.

---

# Build 169 — questionable responsibilities (2026-10-22)

Repairs ambient/partner bingo credit (cloned progress arrays, progress stamps, saved progress resumes), memo-draft loss on failure and duplicate pending sends, and good-chair UI reach (distant click routes toward it; a nearby second click claims). Existing chair timing/rewards unchanged; no server position tracking or anti-cheat claim.

Free prop performances: couch sitting, plastic-plant watering, printer apologies, meeting scheduling, urgent filing, mug amnesty and lounge planning. Six rotating punchlines each, original scene SVGs, sit/water poses, reduced-motion art, map-edge card clamping, and normal movement cancellation. Successful real printer fixes trigger a separate joke only after the server confirms the fix. No invented earnings. Optional field guide and Help introduce existing coffee invitations, costume previews, suggestions and bingo. Log expanded to 36 gags in deterministic shuffled bags without immediate repeats.

Shared additions use new dedicated RPC-only tables: one changeable weekly poll ballot/player, one changeable commendation/category/player for another real signed-in coworker, and bounded prop participation. Old-week ballots are rejected. Pacific Friday 4pm periods use existing week_key/week_started, including DST. Real aggregate counts, honest ties, last-week poll and honors, screenshot-ready certificates, actual plant-watering leaders, and four lounge milestones from real activity. All are cosmetic, without currency/ownership/player-row changes. The lounge remains closed and existing secrets stay functional. Missing service and failed filings show explicit errors/last confirmed records.

Migration: `20261022135640_shared_office_stories.sql` is additive. Tables have RLS and no direct anon/authenticated access; four public RPCs authenticate and require a signed-in player. Private aggregation/config helpers are not executable by anon/authenticated. Existing player rows, RPCs and economics are untouched. Frontend rollback can leave these additive tables/functions safely in place.

Validation/acceptance tracked in `COMEDY_RELEASE_2026-10-22.md` and release PR. Isolated actual migration contracts verify access, bad inputs, replay limits, changing ballots, previous-week separation and unchanged player snapshots. Browser fixtures verify real UI on desktop/phone, including two-player persistence and failure cases. No production test votes/claims/nominations or player resets. Physical phone and authenticated real Supabase gameplay writes remain unverified. Baseline Supabase advisory follow-ups are documented, separate from this feature. Release commit/CI/deployment evidence belongs in PR.

---

# Build 168 — map-wide good chair (2026-10-21)

Good-chair placement now selects an equally weighted point from a dense, cached pool across the entire usable map, replacing the east/central rectangle (x1150–3049, y700–1219). Every point excludes the full chair footprint plus clearance around all nine offices (including Chance's), fixture art/labels, scenery and solid decorative props; actual wall collision is also checked. Open floor/background zones remain eligible. A stable window hash selects the same point for everyone. Chair depth follows its floor position and its button has an accessible name.

Read-only production inspection confirmed chair_window supplies timing only and grab_chair does not accept coordinates. No server migration is needed; 7-minute schedule, 40-second visibility, claim behavior, Quick Hands grace, reward chances and rewards are unchanged. No player data was modified. Validation: parser/economy and approved-name contracts pass; chair contract verifies all 1,527 points and 20,000 windows for determinism, distribution, bounds, office exclusion and walkable connectivity. Two Chromium tests pass (desktop and Pixel 7 emulation): walk to opposite map edges, render the chair, reject a fixture claim without awarding anything, then apply an explicit successful server fixture response. Screenshots reviewed. CI/deployment evidence in release PR. Physical phone and real production claiming are unverified. Rollback: frontend revert; advise open clients to refresh to use the same placement version.

---

# Build 167 — all Office Nonsense sections visible (2026-10-21)

The six Office Nonsense buttons now use a scoped three-column/two-row grid instead of an overflowing catalog switch row. The hidden sixth button was Awards (the cosmetic Employee of the Minute joke). All labels wrap and targets remain at least 44px tall; selected state is exposed with aria-pressed. Other catalog/tab layouts are unchanged. Feedback toast flex items no longer retain a high z-index above open dialogs.

Frontend-only; no database, player progress, economy, awards qualification, localStorage or server behavior changed. Focused desktop, narrow phone and landscape tests activate all six sections without horizontal scrolling and verify Awards content and unchanged fixture progress. Required CI/deployment evidence is recorded in the release PR. Physical phone and authenticated production writes are not claimed. Rollback: revert this frontend change.

---

# Build 166 — prop scale and direct sound settings (2026-10-21)

Frontend-only correction to build 165: smaller unmounted apology sheet, smaller break-room noticeboard, properly filled/larger water cooler, and printer-area planter moved clear of its label. All seven substantial scenery props now open free readings (including Misc. Urgent shelf, couch and break notice). Couch/notice offer the existing walk to break-table social activities. Arrow movement remains available after an inspection closes; Enter/Space do not also open a nearby fixture.

The top-right Sound button opens the existing Sound & feel panel. Opening it does not change mute/volume. The redundant directory footer shortcut is removed; mobile More still offers sound settings. Default on/100% and explicit saved choices are unchanged. No SQL, RPC, player data, economy, catalog ID, schedule or ownership changes. Original names/brand remain intact.

Validation: local logic/name/sound contracts pass; focused desktop/phone checks and final required CI/release evidence recorded in the PR. Actual game uses isolated HTTP/WebSocket fixtures, not production player writes. Physical phone remains unverified. Rollback: frontend revert only.

---

# Build 165 — approved original names and readable scenery (2026-10-21)

This section supersedes earlier anonymization instructions below. The owner explicitly approved public use of the original first names and lounge/company names. Preserve these names; do not anonymize them again. Current display cast: Jess, John, Kyle, Matt, Avah, Nick, Rilie, Joey, plus Chance and owner Dave. Server memo resale references restore Angelica; Gwen was already unchanged. Internal cast aliases (nora/gus/etc.), player IDs, catalog IDs and storage keys intentionally stay stable. Original roles, first-name job plates, company branding/logo/background, mascot name, cigar lounge/humidor copy, notifications, achievements and server catalog text restored. Surnames stay omitted.

Calendar, two plastic-plant rotas and the printer apology are labeled world buttons opening free, keyboard-accessible inspection dialogs. The apology moves beside the printer with explicit context. Other scenery stays pointer-transparent; collision walls are unchanged. Printer added to the walking directory.

Migration `20261021203552_restore_original_names.sql` changes six exact-hash-guarded catalog text rows and only the existing ask_raise exception wording. No player table writes, reset, price, ownership, reward or schedule changes. Synthetic SQL checks actual migration, IDs/numbers and unchanged player snapshots. Local Node checks pass; full browser/SQL CI and production evidence belong in the release PR. Phone browser emulation is not a physical-phone test. Rollback frontend through Git; keep original-name catalog text unless the owner requests otherwise. Build 164 sound defaults remain on/100%, with saved preferences respected.

---

# Idle Hands — Current State / new-chat handoff

Updated: 2026-10-20 (America/Los_Angeles). Recheck deployed SHA and live configuration at the beginning of every session.

## Mission and product
A satirical multiplayer office idle game with the user-approved original first-name cast and The Patron Group branding. Users badge in, earn Busywork (BW), purchase staff, upgrades and cosmetics, interact and compete, then restructure for permanent Seniority. Intent: funny, approachable and rewarding to revisit; not demanding minute-by-minute attention.

## Runtime & ownership
- GitHub `dadbod87/idle-hands` / `main`; most application code in `index.html` (React 18 JSX transpiled by Babel at runtime).
- Vercel project `idle-hands`; known working https://idle-hands-one.vercel.app.
- Supabase ID `wbakpxbvqxppqbrwuokp` (production data, Auth, SQL RPCs). Do not embed new secrets.
- A custom domain attached earlier in Vercel is not in use; the public address is the Vercel URL.

## Economy
- Earn BW passively with server `accrue(uuid)`; click via `do_work`, purchases via `buy_item`, `buy_upgrade`; `restructure` exchanges cycle BW for Seniority.
- Ownership-based hire price growth (catalog tuning, observed 1.35); Resale department has 10% price discount; client must match server `ceil(...)`.
- Staff and upgrades reset on restructure; cycle/PP reset; temporary buffs, frenzy, heat cleared and `last_tick` reset; Seniority, perks, lifetime BW persist.
- Server `live_mult` and `live_mult_at`; idle `accrual_interval_gain` partitions time at event windows, Nora drinks, buffs, frenzy and hours. Offline cap remains 8 hours plus relevant perk/department modifiers.
- Caution: time-varying office-wide fund tiers/streak levels aren't fully historically reconstructed. Full authenticated economy regression suite remains to be built against a non-production DB.
- Rate-dependent cosmetic/action prices are computed on server by `all_prices` / `fitting_prices`; UI quotes refresh periodically and after restructure. Manual click capped by server and blocked by Doug call on UI.
- Nora drinks/slushies: office-wide +20% BW for 4-minute windows every 2 hours, backed by server. UI badge displays.

## NPCs and jokes
- Rotating shuffle-bag of eight visitors Nora, Gus, Rory, Theo, Iris, Bramblewick, Pip and builder Wren: 4-minute slots, 46-second visit, shuffled once per 8 opportunities.
- Wes (former employee) and Hal (owner) have independent schedules; at most 3 NPCs. Theo/Bramblewick occasionally exchange Buzzword Bingo bait.
- Wren leaves temporary wood scraps and talks about the endlessly unfinished rooftop lounge. Theo has a line about updating the operating agreement again. Wes teases Bramblewick about poison oak.
- Many dialogue exchanges and special overlaps; review `officeVisitorNow`, `visitorOrdinal`, tick effect and `OfficeVisitorBody` before editing.

## Existing returning-player UI
1. `While you were out`: away duration + accrued BW.
2. `Incident report`: direct actions by other players.
3. Weekly `Recap`: previous season summary.
Do not remove/duplicate these.

## Office Nonsense suite (added PR #1)
Optional button opens six tabs:
1. Rumor Mill: deterministically scheduled jokes.
2. Corporate Buzzword Bingo: 3×3 phrases heard during NPC visits, **per-browser localStorage** and UTC-day reset.
3. Daily HR assignments: work, encounter NPC, hire, **local-only**, joking title but no gameplay rewards.
4. Wren's Rooftop Lounge: intentionally futile rotating construction status/progress.
5. Employee of the Minute: meaningless award, changes every 30 min.
6. Office Incident Log: 8 recent **simulated** NPC rumors; not real historical logs and not the offline BW popup.
All six are cosmetic/optional; no BW economy effects.

## Visual tone
Warm retro workplace satire, desk/floor sprite world, stamp-like HR forms, funny copy; prioritize clarity on phone and desktop and avoid modal stacking. Accessibility/reduced motion should be considered for future UI changes.

## QA and release
- GitHub Actions `.github/workflows/regression.yml` runs `tests/economy-and-office.test.cjs` on PRs to main and pushes to main.
- CI verifies JSX parse and targeted helpers/invariants. It is not a full Playwright or Supabase E2E test.
- Mandatory release steps in `docs/RELEASE_CHECKLIST.md`. Read `AGENTS.md` first.

## Testing infrastructure update
CI additionally runs Playwright Chromium entry smoke tests at desktop/mobile sizes and ephemeral PostgreSQL contract tests. Neither exercises live authenticated Supabase RPCs. No Supabase test branch currently exists, and domain DNS remains independently unverified. Branch protection status needs explicit repository settings verification.

## 2026-10-20: Cutout art integration
Original vector-cutout illustrations integrated into existing hiring rows, approvals and cosmetic catalogue with consistent outlines, palette and no new hitboxes or economy impact. Rotating NPCs gain heavier ink lines, sleepy expressions and role props. Iris hair blonde and Pip brunette. Current generated art-direction posters remain concept art; hand-coded SVGs are production visuals, not automatic sprite exports. No authenticated full-world visual QA yet.

## Cutout art gallery & visual gate
Render `?art-preview=1` on the game URL to see a read-only, non-authenticated gallery of eight rotating NPCs plus Wes and Hal, palette, prop and icon samples. GitHub Actions Playwright tests desktop and phone gallery rendering and horizontal overflow; PNG artifacts archived seven days. This gallery is not a replacement for authenticated game-world navigation QA.

## Cutout-art implementation candidate (PR #4)
An original cutout SVG/CSS system adds 30px classed purchase icons across hire, approvals, vanity, office_kit, costume, staff, drink and perk lists, and updates all 10 NPCs with unified expressive silhouettes and props. Paper-doll body strokes and five office-kit furniture tiers are refreshed without altering stored ownership. Full test evidence and exact release state in PR #4. Read `docs/ART_DIRECTION.md`. Authenticated gameplay visually unverified; do not call the redesign complete until verified.

## Character creator / permanent wardrobe (PR #5)
- New employees create a cartoon employee rather than uploading a head photo. Build, body style, hair style/color, eyes/expression, skin tone, glasses, shirt/pants selectable free. All values persist in existing `players.look` JSONB via extended authenticated `set_look` RPC.
- Mirror allows existing players to update for free, preserving their prior BW, Seniority, vanity and office kit.
- Six permanent, cosmetic-only `wardrobe_owned` purchases paid in Busywork; separate from temporary coworker prank costumes. Purchase validations and outfit authorization are server-side. No player-account resets.
- Character rendering uses same cutout `AvatarHead` in onboarding, floor and player UI. Runtime backend migration `sql/character_wardrobe.sql` must be applied before production merge.

## 2026-10-20: Avatar and office art polish (PR #8)
The newer shared player avatar is rendered inside `.pg-avatar-head` rather than the legacy circular `.pg-face`, eliminating the duplicated oval behind hair. Eyes, facial expression and hair silhouettes are redrawn and the onboarding preview is enlarged. Actual `pg-officedesk` tiers now use the `OfficeDeskArt` SVG with tier-specific screens and clutter; all six permanently purchasable outfits use individual `WardrobeIcon` illustrations. The read-only art gallery includes an actual Onboard component for responsive tests. These production vector components approximate the original concept-art styling but are not literal raster sprites extracted from those boards. Authenticated full-office visual walkthrough remains outstanding.

## Build 154 candidate: unified world (feature branch)

See `docs/VISUAL_REDESIGN.md` for recovered concept sheets, acceptance status, limits and rollback. Shared player/NPC rig; angular heads and unmasked custom profile faces; tiered SVG furniture, illustrated kitchen fixtures, outlined companions, floor/cubicle/HUD materials; corrected actor/desk depth. Local versioned browser libraries remove the reproduced CDN boot failure. No database mutations, economy changes or inventory resets.

`tests/gameplay.spec.cjs` exercises the actual game with desktop and Pixel 7 touch emulation against intercepted Supabase HTTP/WebSocket responses. Walk, six emotes, desk/work, bingo, mirror equip/save/reload and retained fixture progress covered. This is not live Supabase E2E or physical-phone evidence. Vercel team access returned 403 and CLI has no credentials; Git integration release must be independently verified. Overall exact-art redesign is not complete.

## Build 155: mobile help dialog scrolling

Fixes the build 154 CSS regression that applied `overflow:hidden` to `.pg-card`, clipping onboarding help after Hal's office and hiding Start earning. Cards again scroll vertically, with touch panning, contained overscroll and a dynamic-viewport height cap. `.pg-panel` retains its separate clipped shell and scrolling body. `tests/modal-scroll.spec.cjs` sends touch swipes in 390x640 portrait and 844x390 landscape, verifies scrolling and the final button position, then taps Start earning to dismiss. No auth, economy or data changes. Local Node regression passed; local Chromium download was unavailable, so the required browser/SQL/logic CI gates must verify the candidate before merge. Rollback is a revert of this visual-only PR.

## 2026-10-21: Build 156 character personalities (candidate)

Body style now changes the shared torso silhouette (angular masculine, shaped feminine, original neutral) independently of slim/regular/broad build, clothing and movement. All nine combinations are distinct. New free `look.head` choices: classic, round, square, pear, alien, robot, cyclops, frog and paper bag. Existing looks default to classic. Shared `AvatarHead` renders these in the badge, mirror, HUD and office, with expressions and single-lens cyclops glasses. Special heads keep their fixed silhouette and preserve hidden hair choices. Creator/mirror get illustrated head buttons, selected color checkmarks, pants colors and a Surprise me control that preserves equipped clothing and purchases.

The additive `supabase/migrations/20261021151041_character_heads.sql` replaces only `set_look`: validates/persists head, keeps auth/ownership checks and preserves a saved head when older clients omit it. It performs no row updates during installation. Apply before frontend release and verify the live function definition. Original wardrobe migration stays unchanged. Browser tests cover creator choices on phone/desktop, actual mirror save/reload, retained fixture progress and emotes. The isolated Postgres contract tests every head and invalid values against the actual migration. No real-player tests or physical phone verification. Local Node regression passed; final CI evidence and live release are tracked in the PR. Rollback frontend first; keep the additive backend support to preserve new choices.

## 2026-10-21: Build 156 production observation

User reported manual deployment after Vercel connector access failures. Independently refreshed the public art gallery and observed `BUILD 156 · FACES WITH PERSONALITY`. Source merge `4b8dcffe88e35725bd87a20ebd8931dea68eb2ab`, all three PR #11 CI jobs green, Supabase character_heads migration applied/read-only verified. Vercel deployment metadata/READY still unavailable through the connector; physical-device gameplay not independently tested.

## Build 157: faithful supply-closet previews (candidate)

All 11 costume rows use `CostumePreview`, a read-only miniature of the existing `Body` rig with the selected recipient's normalized appearance and requested temporary costume. No duplicated generic hat/shirt/mascot pictograms. A separate Preview button expands a larger try-on without spending BW or equipping; it remains available when the purchase is disabled. The existing row purchase action, server quotes, target, duration, cooldown and price calculations remain intact. Unknown future costume IDs retain a safe fallback.

The actual Wardrobe component is also in `?art-preview=1`. Browser coverage opens every preview in the actual desktop/phone game with isolated HTTP/WebSocket fixtures, checks no dressing RPC/balance changes from previews, switches recipients to verify face and coworker pricing, then purchases and checks the real world rig. No production player data, SQL or RPC implementation changes. Local/CI evidence and deployed status are recorded in the PR. Rollback by reverting this visual-only change.

## Build 158: desk previews, shared break table and office commendations (candidate)

`FittingPreview` replaces generic category icons across all 34 Yourself/Your Office catalog items and provides free larger previews even for locked items. Desks/chairs reuse their actual office SVGs; rugs, wall art, held objects and atmosphere now share SVGs between the catalog and floor. Desk surfaces follow their material names (glass/walnut/marble/black). Existing IDs, tier order, server quotes and purchase calls are unchanged. The break table now visibly holds a pink donut box, mugs and a napkin with mismatched chairs, replacing the unclear grey oval. Eight friendly memos added.

Eight new cosmetic commendations in Personnel: Welcome Committee, Office Glue, What Goes Around, Cross-Department Collaboration, Dress for the Job You Invented, Facilities Have Questions, Recurring Calendar Invite, HR-Approved Menagerie. Each shows a real unlock goal. `claim_office_awards()` validates the signed-in player's stored stats; `office_award_ids(players)` is an internal helper. `save_achievements` keeps existing IDs, merges legacy submissions, ignores client-submitted new `oa_` IDs and adds only server-qualified new ones. Already earned awards persist when current stats fall. No award grants BW, boosts or inventory. Opening Personnel merges only returned award IDs into UI state, preserving the earning-display anchor.

Apply `supabase/migrations/20261021163031_office_recognition.sql` after isolated PostgreSQL checks and before frontend merge. Installation changes functions/grants only, not player rows. Existing legacy achievement predicates remain the old system; new commendations are server-qualified. Dedicated contracts exercise all eight thresholds, distinct collection counts, forged IDs, legacy retention, auth, cross-player isolation and unchanged economy. Browser tests exercise actual catalog/purchase and Personnel with isolated fixtures; read-only gallery includes both. Local parser/helper checks passed; final browser/SQL/CI evidence and live release state belong in the PR. Physical-device and authenticated production gameplay remain unverified. Rollback frontend first, retain additive backend support so earned IDs survive.

## Build 159: weekly scoring deadline (candidate)

The wall whiteboard shows the exact scoring cutoff and a live countdown; the expanded This week leaderboard also shows the office timezone and the viewer's local date/time. All time retains its permanent-total explanation. The timer comes from the read-only, authenticated `weekly_schedule()` RPC, using existing `week_started()` and `office_door.tz`. Production was read-only verified as America/New_York: Friday 17:00 Eastern (Oct 23, 2026 at 21:00 UTC / 14:00 Pacific for this week). No schedule, scoring, reset or player-data behavior is changed. Calendar arithmetic in office time handles DST weeks. UI anchors to server time, refreshes the schedule every 30 seconds while visible and on return, and shows Closing this week at zero until a new schedule arrives. RPC errors leave the last known schedule or an unavailable message; the browser never triggers a rollover.

Apply `supabase/migrations/20261021170311_weekly_deadline.sql` after isolated SQL verification and before frontend merge. It creates only the read-only schedule function/grants, with no player writes. Tests cover Friday boundary, weekend, both DST transitions, year rollover, auth/grants, server/client clock skew and retained points. Two focused desktop/Pixel 7 emulation browser checks passed locally and screenshots were reviewed. Full regression/CI/migration/release evidence belongs in the PR. Physical-device and authenticated production gameplay remain unverified. Rollback frontend first; the additive read-only RPC can remain.

## Build 160: Friday 16:00 Pacific scoring close (candidate)

User changed the weekly close to Friday 4 PM Pacific. `week_key(ts)` and `week_started(ts)` now use America/Los_Angeles and a Friday 16:00 wall-clock boundary; `weekly_schedule()` reports the same zone and next deadline. Existing office_door.tz is deliberately retained because it also controls earning bonuses. Current week 2026-43 remains active and closes Oct 23, 2026 at 23:00 UTC (16:00 PDT), two hours after the previous cutoff. Pacific standard time closes at 00:00 UTC Saturday while still Friday 16:00 locally.

`supabase/migrations/20261021171655_pacific_week_close.sql` first refuses a week-key mismatch against season_state, then replaces only the three scheduling functions. No rollover/reset calls, player-row writes or office timezone changes. Apply after isolated tests; verify current key and synthetic boundary samples read-only before/after. Existing season rollover consumers use the changed week_key/week_started automatically. The countdown UI remains server-anchored; QA fixtures and build label are updated. SQL tests use the actual migration and cover the former cutoff, before/exact boundary, weekends, both DST changes, ISO year crossing, RPC consistency, preserved player snapshots and office settings. Browser tests verify the Pacific date/time and timer at desktop/phone sizes. Final evidence is in the PR; physical-device and authenticated production gameplay remain unverified.

Rollback needs review before changing schedule functions near a cutoff: a different computed key could trigger the existing rollover on the next normal sync. Do not roll back by wiping progress. Keep the current season key intact and verify the intended boundary first.

## Build 161: worn pins on the character (candidate)

Reported beta pin equip saved successfully but was invisible on the floor. Root cause: Body never rendered players.pin; only leaderboard names used it. WornPin now draws the catalog's color/glyph as an outlined chest badge inside the animated/flipped rig, above clothing and costume layers. All owned catalog pins share this rendering. A beta metadata fallback keeps the known beta pin legible before catalog loading; it does not grant ownership. HR collection pin controls are real buttons with pressed state, Wear/Remove names and a saved Wearing status.

Existing set_pin RPC inspected read-only: validates stored extras ownership and returns the updated player. No SQL or purchase changes. Browser coverage uses the actual HR collection action with isolated fixtures: equip beta, visible chest placement/emote, reload retention, remove, replace with a regular pin, unchanged progress. QA includes normal and T-Rex costume pin layers. Exact checks/release are tracked in the PR; physical phone and signed-in production player writes remain unverified. Rollback is a frontend revert; saved pin and inventory IDs remain intact.


## Build 162: office polish review and navigation (candidate)

Review, priorities and acceptance: `POLISH_REVIEW_2026-10-21.md`. Six illustrated/labeled emote buttons preserve existing actions; utility buttons gain consistent SVGs/text; the ten-stop directory uses actual walking and panel opening. Lucide paths are pinned/licensed locally, while emote art is original SVG. Public game stays fictional; privacy guard now runs in CI.

Read-only production review found normal seasonal helper clearing permanent kit/vanity/spent, and directly callable by anon/authenticated. `20261021193821_preserve_permanent_cosmetics.sql` removes only those assignments and revokes direct client execution, retaining server-owner rollover access and existing seasonal reset behavior. Installation replaces the function/grants only; never invoke a live reset to test it. Isolated SQL contract checks preservation and grants using synthetic players. Apply only after all CI jobs pass, then inspect definition/grants read-only. Do not roll back this retention/access fix by restoring the old public destructive helper.

Local parser/economy and fictional-name checks pass; focused desktop/Pixel 7 browser flow passes. Exact full CI and release evidence belong in the PR. Physical phone, authenticated production gameplay and full art-direction acceptance remain unverified/unfinished; see review backlog. Base includes fictional-office main `64f12e7`.


## Build 163: the coffee has a subplot (candidate)

User authorized all four polish stages and deployment. Based on main `9ce6532` (build 162), branch `feat/lived-in-office`. Full staged acceptance and evidence in `POLISH_STAGES_163.md`; final CI/merge/deployment evidence in the release PR.

1. Three composed office zones, seven decorative props, consistent original SVG bench/shelf/notice/calendar/plant art. Decorations never intercept movement or change wall/fixture geometry. Break room tested and visually reviewed at desktop/phone.
2. Short rig/panel reactions distinguish drafting, confirmed filing/purchases, kindness, costumes and mishaps. Purchases require successful server return. Web Audio gets quiet stamp/keyboard/costume/coffee cues, saved master volume, immediate mute, hidden-tab silence and repetition caps. Sound & feel is in the directory and mobile More. No external audio/voice assets, credits, API keys or dependencies added.
3. Mobile primary row keeps work/directory/More, all six emotes remain visible; secondary tools move into More. Feedback has a reserved row. Camera measures actual controls rather than a fixed allowance. Shared dialogs trap focus, close with Escape and restore focus. Short phone/landscape, touch help scrolling and controls passed.
4. Break room has opt-in live coffee invitations (45 seconds), walking and shared waves; ephemeral channel signals cannot award anything. Kindness board derives only existing server deed records and respects hush. Three shared clock-based prop stories have illustrated inspections/punchlines. Existing office goal drives progress/celebration; office state now loads on entry and refreshes while visible. Normal kind actions/prices/RPCs unchanged.

Two-player browser test relays the actual Supabase client's broadcast protocol in memory, with isolated HTTP responses; verified invitation, walking, peer wave, a real UI deed request and note retention on reload. This is not production multiplayer or database E2E. Node audio graph and invite validation contracts pass. No SQL migration, schema, ownership, reset or economy changes. Real physical-phone and authenticated production interaction remain unverified. Rollback: revert frontend changes; all saved inventory/progress uses existing fields unchanged. Full regression and live production gallery must be verified before claiming release.


## Build 164: sound on at 100%

User requested sound enabled at full volume by default. Fresh browsers now start with muted=false and soundLevel=1. Existing explicit ih_muted/ih_sound_level settings still take precedence; an untouched former 35% default was never stored and becomes 100% on reload. No database/player changes. Existing sound contract verifies fresh defaults and saved-setting reload. Parser/name/audio/social checks and required CI must pass before merge; deployment evidence in release PR. Frontend-only rollback.

