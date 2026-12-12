// Runs the unmodified game UI and real Supabase client against intercepted HTTP.
// Every Supabase request is fulfilled locally. No production credentials or writes.
const fixtureId='00000000-0000-4000-8000-000000000001';
const releaseNotesId=require('node:fs').readFileSync(require('node:path').join(__dirname,'../tools/release-notes-ui.jsx'),'utf8').match(/id: "([^"]+)"/)[1];

function makeOfficePlayFixture(){
 const votes={},nominations={},actions={},people={};
 const state=id=>{const entries=Object.values(votes),counts=[0,1,2].map(i=>entries.filter(v=>v===i).length),totals={},contributors=new Set();for(const [key,a] of Object.entries(actions)){totals[a.kind]=(totals[a.kind]||0)+a.n;contributors.add(a.id);}
 const grouped={};for(const [key,recipient] of Object.entries(nominations)){const category=key.split('|')[1],k=category+'|'+recipient;grouped[k]??={category,recipient,name:people[recipient]||'QA Pal',votes:0};grouped[k].votes++;}
 return {week:'2026-43',ends_at:'2026-10-23T23:00:00Z',poll:{question:'Who gets custody of the thermostat?',options:['The Cold Coalition','The Sweater Lobby','The plastic plant'],counts,total:entries.length,mine:votes[id]??null},previous_poll:{question:'The printer needs a name. Legal insists.',options:['Jamothy','Print Eastwood','Out of Office'],counts:[0,0,0],total:0},nominations:Object.values(grouped),my_nominations:Object.fromEntries(Object.entries(nominations).filter(([k])=>k.startsWith(id+'|')).map(([k,v])=>[k.split('|')[1],v])),actions:totals,contributors:contributors.size,my_actions:Object.fromEntries(Object.values(actions).filter(a=>a.id===id).map(a=>[a.kind,a.n])),hydrators:Object.values(actions).filter(a=>a.kind==='plant').map(a=>({id:a.id,name:people[a.id],visits:a.n}))};};
 return {people,state,vote:(id,c)=>{votes[id]=c;return state(id);},nominate:(id,c,r)=>{nominations[id+'|'+c]=r;return state(id);},perform:(id,k)=>{const key=id+'|'+k,a=actions[key];if(!a)actions[key]={id,kind:k,n:1,t:Date.now()};else if(a.n<6&&Date.now()-a.t>=15000){a.n++;a.t=Date.now();}return state(id);}};
}

async function installGameFixture(page,options={}) {
 const now=new Date().toISOString();
 const player={id:options.id||fixtureId,name:options.name||'QA Employee',created_at:'2026-01-01T00:00:00Z',signed_at:now,last_tick:now,
 pp:500000,week_pp:500000,lifetime:500000,equity:2,raises:0,heat:0,owned:{intern:2},upgrades:[],buffs:[],perks:[],achievements:[],
 wardrobe_owned:['hoodie','cardigan','blazer','hawaiian','hoodie_gold','friday'],pet:'pig',pets:['pig','calf','moth','pigeon','balloon','dragon'],
 look:{build:'regular',bottom:'trousers',gender:'neutral',hair:'messy',hairColor:1,skin:0,eyes:'tired',expression:'deadpan',top:0,legs:0,clothing:'starter'},
 extras:options.ownedPins||[],pin:options.pin||null,vanity:{},kit:{desk:'d3',chair:'c2',rug:'r2'},streak:0,goodwill:0,notoriety:0};
 const uploads=[];const storedPhotos=new Map();const calls=[];const officePlay=options.playStore||makeOfficePlayFixture();officePlay.people[player.id]=player.name;for(const p of options.coworkers||[])officePlay.people[p.id]=p.name;
 await page.addInitScript(({id,releaseNotesId,releaseNotes,seedSession})=>{
  const exp=Math.floor(Date.now()/1000)+3600;
  const token=btoa(JSON.stringify({alg:'HS256',typ:'JWT'}))+'.'+btoa(JSON.stringify({sub:id,role:'authenticated',exp}))+'.fixture';
  if(seedSession)localStorage.setItem('sb-wbakpxbvqxppqbrwuokp-auth-token',JSON.stringify({access_token:token,refresh_token:'isolated-fixture',expires_at:exp,expires_in:3600,token_type:'bearer',user:{id,is_anonymous:false,aud:'authenticated',role:'authenticated'}}));
  if(localStorage.getItem('ih_muted')===null)localStorage.setItem('ih_muted','1');
  const chapter=Math.max(0,Math.min(4,Math.floor((Date.now()-Date.parse('2026-12-12T00:00Z'))/604800000)));
  if(!releaseNotes)localStorage.setItem('ih_release_notes_'+id,JSON.stringify(releaseNotesId+(chapter?'.'+chapter:'')));
 },{id:player.id,releaseNotesId,releaseNotes:!!options.releaseNotes,seedSession:options.seedSession!==false});
 await page.routeWebSocket('**/wbakpxbvqxppqbrwuokp.supabase.co/**', ws=>options.liveBus?options.liveBus.connect(ws):ws.close());
 await page.route('https://wbakpxbvqxppqbrwuokp.supabase.co/**',async route=>{
  const req=route.request(),url=new URL(req.url());
  let result=null;
  if(url.pathname.startsWith('/storage/v1/object/')){
   if(req.method()==='GET'){const image=storedPhotos.get(url.pathname.replace('/public/','/'));await route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},contentType:image?.contentType||'image/png',body:image?.bytes||require('node:fs').readFileSync(require('node:path').join(__dirname,'fixtures/custom-face.png'))});return;}
   if(options.failRpcs?.includes('badge_upload')){await route.fulfill({status:400,contentType:'application/json',body:JSON.stringify({statusCode:400,error:'Fixture upload declined',message:'Fixture upload declined'})});return;}
   // Store the actual multipart image, so reload tests verify uploaded pixels.
   const body=req.postDataBuffer(),boundary=req.headers()['content-type'].match(/boundary=(?:"([^"]+)"|([^;]+))/);
   const parts=body.toString('latin1').split('--'+(boundary[1]||boundary[2]));
   const part=parts.find(p=>/filename=/.test(p)),split=part.indexOf('\r\n\r\n');
   const image={bytes:Buffer.from(part.slice(split+4,-2),'latin1'),contentType:part.slice(0,split).match(/Content-Type: ([^\r\n]+)/i)[1]};
   storedPhotos.set(url.pathname,image);uploads.push({path:url.pathname,body,...image});result={Key:url.pathname.replace('/storage/v1/object/','')};
  }else if(url.pathname.includes('/auth/'))result={id:player.id,is_anonymous:false};
  else if(url.pathname.includes('/rpc/')){
   let rpc=url.pathname.split('/').pop();const wireRpc=rpc,args=req.postDataJSON()||{};
   calls.push({rpc,args});
   if(options.handleRpc){const handled=await options.handleRpc(rpc,args,player);if(handled!==undefined){await route.fulfill({status:handled.status||200,contentType:'application/json',body:JSON.stringify(handled.body)});return;}}
   // Simulate the new authoritative receipt wrapper delegating to the old deed body.
   if(rpc==='office_deed'){rpc='do_deed';calls.push({rpc,args});}
   if(options.failRpcs?.includes(rpc)){await route.fulfill({status:400,contentType:'application/json',body:JSON.stringify({message:'Fixture request declined',code:'P0001'})});return;}
   if(rpc==='cow_try')result=options.onCowTry?options.onCowTry(player):null;
   else if(rpc==='upsert_player'){player.name=args.p_name;if(args.p_avatar)player.avatar_url=args.p_avatar;result=player;}
   else if(rpc==='set_pin'){if(args.p_id!==null&&!player.extras.includes(args.p_id))throw Error('Fixture ownership violation');player.pin=args.p_id;result=player;}
   else if(rpc==='set_look'){player.look=args.p_look;result=player;}
   else if(rpc==='dress'){player.outfit={id:args.p_outfit,until:new Date(Date.now()+2700000).toISOString()};player.pp-=120;result=player;}
   else if(rpc==='do_deed'){if(options.onDeed)options.onDeed(player,args);else{player.pp-=100;player.goodwill=(player.goodwill||0)+1;}result=player;}
   else if(rpc==='fix_printer'){if(!options.onFixPrinter)throw Error('Printer fixture requires an explicit outcome');options.onFixPrinter(player,args);result=player;}
   else if(rpc==='grab_chair'){if(!options.onGrabChair)throw Error('Chair fixture requires an explicit outcome');options.onGrabChair(player,args);result=player;}
   else if(rpc==='do_work'){player.pp+=args.p_clicks;result=player;}
   else if(rpc==='buy_upgrade'){player.upgrades=[...player.upgrades,args.p_up];player.pp-=100;result=player;}
   else if(rpc==='buy_item'){player.owned[args.p_item]=(player.owned[args.p_item]||0)+1;player.pp-=100;result=player;}
   else if(['sync','check_in'].includes(rpc))result=player;
   else if(rpc==='save_achievements'){player.achievements=args.p_list;result=player;}
   else if(rpc==='weekly_schedule')result=options.weekSchedule||{timezone:'America/Los_Angeles',server_now:new Date().toISOString(),starts_at:'2026-10-16T23:00:00Z',ends_at:'2026-10-23T23:00:00Z'};
   else if(rpc==='office_play_state')result=officePlay.state(player.id);
   else if(rpc==='office_vote')result=officePlay.vote(player.id,args.p_choice);
   else if(rpc==='office_nominate')result=officePlay.nominate(player.id,args.p_category,args.p_recipient);
   else if(rpc==='office_perform')result=officePlay.perform(player.id,args.p_kind);
   else if(rpc==='office_state')result=options.officeState||{total:0,target:10000000,tiers:0,streak:0,tz:'America/Los_Angeles'};
   else if(rpc==='vending_state')result={server_now:new Date().toISOString(),last_vend:player.last_vend||null,ready_at:player.last_vend?new Date(Date.parse(player.last_vend)+600000).toISOString():null,price:100,balance:player.pp};
   else if(rpc==='all_prices')result={vending:100,deeds:{},fittings:{}};
   else if(rpc==='fitting_prices')result={prices:Object.fromEntries(Object.values(options.fittings||{}).flat().map(x=>[x.id,options.fittingPrices?.[x.id]??Math.max(1000,x.min_cost||0)]))};
   else if(rpc==='buy_fitting'){const item=(options.fittings?.[args.p_key]||[]).find(x=>x.id===args.p_id);const key=args.p_key==='vanity'?'vanity':'kit';player[key]={...player[key],[item.slot]:item.id};player.pp-=options.fittingPrices?.[item.id]??Math.max(1000,item.min_cost||0);result=player;}
   else if(rpc==='claim_office_awards'){player.achievements=[...new Set([...player.achievements,...(options.officeAwards||[])])];result=player;}
   else if(['claim_incoming','weekly_pins','spend_board','beta_testers'].includes(rpc))result=[];
   if(wireRpc==='office_deed')result={player:result,outcome:null,reflected:false};
  }else if(url.pathname.endsWith('/catalog'))result=Object.entries({items:options.items||[{id:'intern',name:'Office Intern',cost:100,rate:1,desc:'An isolated test hire.'}],upgrades:options.upgrades||[],deeds:{},tuning:{growth:1.35},drinks:[],costumes:options.costumes||[],special_pins:[{id:'beta',name:'Beta Tester',hue:'#8A6A2A',glyph:'β',note:'Here before it worked.'}],weekly_pins:[{id:'p01',name:'Five Year Pin',hue:'#C9A253',glyph:'★',note:'Nobody can confirm the five years.'}],office_kit:options.fittings?.office_kit||[],vanity:options.fittings?.vanity||[]}).map(([key,data])=>({key,data}));
  else if(url.pathname.endsWith('/players'))result=url.searchParams.has('id')?player:[player,...(options.coworkers||[])];
  else if(url.pathname.endsWith('/chair_claims')){const w=Number((url.searchParams.get('window_id')||'').replace('eq.',''));result=options.chairClaims?await options.chairClaims(w):options.officeState?.chair?.by&&options.officeState.chair.window===w?[{window_id:w,name:options.officeState.chair.by,taker:options.officeState.chair.mine?player.id:'00000000-0000-4000-8000-000000000002'}]:[];}
  else if(url.pathname.endsWith('/deeds'))result=options.deeds||[];
  else if(['seasons','suggestions'].some(x=>url.pathname.endsWith('/'+x)))result=[];
  await route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(result)});
 });
 return {player,calls,uploads};
}
// At most one real 60-second Doug pause can occur during any of these short tests.
// Do not extend a long loop's global timeout on every visit to the same desk.
const deskTimeoutAllowance=new WeakSet();
// Use the persistent work shortcut and actual owned desk instead of a directory entry.
async function openOwnDesk(page){
 const {expect,test}=require('@playwright/test');
 const work=page.locator('.pg-bar>.pg-work'),info=test.info();
 // Doug's real 60-second pause may start before navigation or during the walk.
 // The stable away class distinguishes navigation from earning a work point.
 if(!deskTimeoutAllowance.has(info)){info.setTimeout(info.timeout+65000);deskTimeoutAllowance.add(info);}
 await expect(work).toBeEnabled({timeout:65000});
 const go=page.locator('.pg-bar>.pg-work.away');
 if(await go.isVisible())await go.click({timeout:65000});
 await expect(work).not.toHaveClass(/\baway\b/,{timeout:25000});
 await expect(work).toBeEnabled({timeout:65000});
 await expect(page.getByRole('button',{name:/Do actual work/})).toBeVisible();
 await page.locator('.pg-officedesk.mine').click();
 await expect(page.locator('.pg-panelhead')).toContainText('Your desk',{timeout:25000});
}

async function toggleEmotes(page){
 const button=page.getByRole('button',{name:'Emotes',exact:true});
 if(!await button.isVisible())await page.getByRole('button',{name:'More',exact:true}).click();
 await button.click();
}
module.exports={installGameFixture,makeOfficePlayFixture,openOwnDesk,toggleEmotes};
