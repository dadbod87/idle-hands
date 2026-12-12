// Update this manifest for every player-facing release. Acknowledgement is local
// to this player/browser, never an economic action or a claim of cross-device sync.
const RELEASE_NOTES = {
 id: "209", title: "Christmas at the office",
 changes: [
  ["Four Fridays, four postcards", "One delivery earns this chapter’s card. Three different dates add a gold star. Your album survives the Friday reset."],
  ["Wednesday desk dash", "Answer three questions from Wednesday through Friday at 4 PM Pacific. No timer or Busywork advantage. Ties share first place."],
  ["A smaller crew", "The current project keeps its targets. From Dec 18, two people can finish a team project over four days."],
  ["Check your desk", "Send free compliments, compare your pace with last week, see the Seniority wait and preview contract payouts. Resale now rounds prices once."]
 ]
};
const LEGACY_NOTES = {
 id: "208",
 title: "Busywork adds up",
 changes: [
  ["A steadier Busywork balance", "The running balance now includes the same office fund, streak and event bonuses as the earnings rate."],
  ["Friday earnings count through closing", "The weekly results include eligible passive Busywork through Friday at 4 PM Pacific, even when you are away at the cutoff."],
  ["Owned desk sets actually display", "Facilities, Accounting, IT and Office Chaos sets now appear on your desk when displayed. Full decoration slots no longer block Display: one click swaps an existing decoration, explains which one and keeps both permanently owned. Hiding and switching remain free."],
  ["Sign in inside your home-screen app", "If an email opens another browser, copy its unopened sign-in link and use the new option on the sign-in screen. The session is saved in the app where you play. Lost sessions return to sign-in, and purchase errors stay visible with a balance-refresh option."],
  ["No more ghost chair", "The floor, minimap and direction marker clear together after a confirmed grab. Other players’ claims are checked every two seconds while the chair window is open."],
  ["Open stays on the right", "The phone action prompt now stays in the bottom-right corner. Open, Grab and Change keep the same right-hand position as you walk or select another target."],
  ["Return to embarrassment", "A reflected attacker gets a clear, dismissible roast naming the intended target. The notice waits its turn behind startup reports and stays saved until acknowledged."],
  ["More ways to win the week", "Busywork Champion, Office Menace, Human Sunshine and Chief Prank Officer now headline the weekly recap and record book. Ties share titles. Awards use existing recorded results and public action counts."],
  ["Your minimap, ready to use", "The minimap starts visible on phones and computers. In More, enable Map movement to click or tap a destination and walk there. Visibility and movement preferences are saved in this browser. Map travel never opens objects or claims the chair."],
  ["Steadier phone walking", "Nearby Open controls now float inside the floor instead of resizing it. Walking past objects no longer makes the screen shrink, grow or briefly change zoom."],
  ["Office hub, beside Work", "The large Office hub button in the bottom controls opens projects, player profiles, toolkit, collection, boutique and records directly. No player-name click or walking required. On phones, Emotes are in More and Places opens the office directory."],
  ["Your rewards belong in your office", "Displayed nameplates now show your actual name in a readable desk plate. Incident Corkboards are mounted on the cubicle wall, and other collectibles sit on the desk."],
  ["One visible Office hub", "Use the always-visible Office hub button for This week, Player profiles, Toolkit, Collection, Boutique and Record book. The whiteboard keeps the full rankings; Employee of the Week opens a distinct current-leader spotlight."],
  ["More room on phones", "Margarita Friday and event banners start collapsed under Office bulletins. Expand them when needed; the game fits the browser screen while panels scroll inside."],
  ["A harder Margarita Friday", "Future weekly targets use at least 150% of the previous completed week instead of the old fixed ceiling. Already-set targets and earned rewards are preserved. The 24-hour prize itself stays the same."],
  ["A toolkit you can read", "Two visible slots show equipped tools, remaining charges and automatic defenses. Change or remove a tool directly; changes save immediately and never refill charges. Unavailable actions explain what is needed."],
  ["Less confusing paperwork", "Panels explain their purpose, notices share a close control, coworker actions guide you through choosing a recipient, and restructuring uses an in-game confirmation. Invite connection failures now let you retry the same code. Onboarding puts Start the shift before optional appearance controls."],
  ["Confetti hurts output", "New Confetti Incidents cut output by 35% for ten minutes before Systems and Thick Skin defenses. Cleanup or IT Rescue restores the rate. Spam Filter blocks it and Return to Sender can reflect it. Sending one adds heat. Saved Busywork is never drained, and earlier cosmetic-only confetti stays harmless."],
  ["Tap nearby desks and the good chair", "On phones, walk up to your desk or the good chair and tap it directly. No separate action button is required when you are in reach. Distant taps still walk without automatically opening or claiming anything."],
  ["Confetti catastrophe", "Confetti Incidents now bury the desk in a bright mound, hang streamers over the edges and keep showering paper until cleared or expired. The ten-minute prank is removable from Toolkit; new incidents now carry the output penalty described above."],
  ["Lifetime profiles and charts", "Helping, sabotage and playful actions now have lasting records, including received actions and coworker relationships. Recorded history survives Friday. Older gaps stay labelled."],
  ["Weekly Race", "Compare recorded weekly earnings and leaderboard positions over time. Your spendable-balance history is private to you. Five-minute recording starts after release activation; earlier points are not reconstructed."],
  ["Seniority that stays useful", "Your 3% output bonus uses Seniority earned this week. Spending points on perks no longer removes that earned bonus. Both weekly points and perks still reset Friday."],
  ["Fairer prices and Cover", "Cover gives a coworker +15% output for 20 minutes instead of transferring cash. Permanent cosmetic prices retain your highest tracked base production, so restructuring cannot make the whole catalogue cheap."],
  ["Phone movement", "Tap to walk. Tap your own desk or the good chair directly when nearby; other fixtures retain their nearby action button. Minimap and emotes can collapse."],
  ["New ways to help and prank", "IT Rescue removes an eligible negative effect. Confetti adds a temporary desk prank with the output penalty described above. Normal sabotage stacking stays."],
  ["Tools and reflection", "Choose two toolkit items. Earn limited refills through varied activity. Receipt Clip reduces one eligible theft; the separately purchased Return to Sender shield reflects one eligible sabotage without reflection chains."],
  ["Projects and lasting collections", "Add one project contribution per listed category per person per Pacific date. The shared goal needs 36 contributions, three people and four active dates; stretch needs 60, five people and six dates. Personal starter rewards stay quick. Earn dated plaques and multi-week terrarium, duck and lamp rewards; qualifying weeks need not be consecutive."],
  ["Costumes, outfits and desk sets", "Try Budget Wizard and Walking Filing Cabinet costumes. Earn Emergency Coffee Technician and Meeting Survivor outfits, plus Facilities, Accounting, IT and Chaos desk sets."],
  ["Your look, your choice", "Owned items are grouped by type. Switching owned glows or atmospheres, hiding effects and choosing empty hands are free. Recolor effects with the existing confirmed-price customization flow. Ownership and saved finishes survive removal and Friday resets."],
  ["Season records and safer purchases", "The record book keeps complete final standings from preserved seasons, ties and personal bests. Quotes, errors and retries are clearer, and repeated requests do not duplicate confirmed purchases."]
 ]
};
const CHAPTERS=[
 {short:"Dec 11–18",date:"December 11, 2026",title:"Christmas at the office",body:"The printer is running for mayor. Find Winter Post in Office hub or at the printer. Solve today’s clue, cast a ballot and leave a parcel for someone else."},
 {short:"Dec 18–25",date:"December 18, 2026 · 4 PM Pacific",title:"Operation Secret Santa",body:"A suspicious gift just arrived. Vote on who opens it and collect the stocking. New team projects now need 15 contributions, two people and four Pacific dates. Stretch takes 36, three and four."},
 {short:"Dec 25–Jan 1",date:"December 25, 2026 · 4 PM Pacific",title:"The Great Chair Heist",body:"The good chair has a passport. Decide where it went and earn the Golden Caster. Check the album for the Secret Santa verdict."},
 {short:"Jan 1–8",date:"January 1, 2027 · 4 PM Pacific",title:"New Year, Same Mug",body:"Our last winter chapter starts today. Vote on the mug’s demands, collect its postcard and finish the last relay before January 8."},
 {short:"Jan 8",date:"January 8, 2027 · 4 PM Pacific",title:"Winter Post results",body:"The decorations have come down. Find your postcards, stars and the final vote in Office hub → Postcard album. Desk compliments and personal race comparisons stay open."}
];
function patchIndex(ep){return Math.max(0,Math.min(ep,CHAPTERS.length-1));}
function patchId(ep){return RELEASE_NOTES.id+(patchIndex(ep)?'.'+patchIndex(ep):'');}
function releaseNotesSeen(player,id){
 try{return JSON.parse(localStorage.getItem('ih_release_notes_'+player))===id;}catch{return false;}
}
function ReleaseNotes({onClose,episode}){
 const n=patchIndex(episode),current=CHAPTERS[n];
 return <Modal label="What's new" onClose={onClose}><section className="patch-body" data-testid="release-notes">
  <div className="patch-head"><PostArt ep={Math.min(n,3)} star={n===4}/><div>PATCH NOTES · BUILD {RELEASE_NOTES.id}<h2>{current.title}</h2></div></div>
  <p><b>Effective {current.date}</b></p><p>{current.body}</p>
  {n<4&&<p>Next change · {CHAPTERS[n+1].date}</p>}
  {n===0&&<ul className="pg-helplist">{RELEASE_NOTES.changes.map(([t,b])=><li key={t}><b>{t}</b><br/>{b}</li>)}</ul>}
  <p>Reopen anytime from Help → What's new or Office hub → Patch notes.</p>
  <button className="pg-btn primary" onClick={onClose}>Got it · back to the office</button>
  <h3>Earlier patch notes</h3>
  {CHAPTERS.slice(0,n).reverse().map(c=><details key={c.date}><summary>{c.date} · {c.title}</summary><p>{c.body}</p>{c===CHAPTERS[0]&&RELEASE_NOTES.changes.map(([t,b])=><p key={t}><b>{t}</b> {b}</p>)}</details>)}
  <details><summary>Nov 18, 2026 · Build 208 · Busywork adds up</summary>{LEGACY_NOTES.changes.slice(0,2).map(([t,b])=><p key={t}><b>{t}</b> {b}</p>)}</details>
  <details><summary>Nov 17, 2026 · Builds 206–207 · Desks and sign-in</summary>{LEGACY_NOTES.changes.slice(2,4).map(([t,b])=><p key={t}><b>{t}</b> {b}</p>)}</details>
  <details><summary>Through Nov 15, 2026 · Earlier releases</summary>{LEGACY_NOTES.changes.slice(4).map(([t,b])=><p key={t}><b>{t}</b> {b}</p>)}</details>
 </section></Modal>;
}
