const {test,expect}=require('@playwright/test');
const {installGameFixture,openOwnDesk}=require('./game-fixture.cjs');
const url='http://127.0.0.1:8765/';
for(const viewport of [{width:390,height:844},{width:1440,height:900},{width:844,height:390}]){
test('Winter Post on '+viewport.width,async({browser})=>{
 const ctx=await browser.newContext({viewport,reducedMotion:'reduce'}),page=await ctx.newPage(),errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.clock.setFixedTime(new Date('2026-12-12T19:00Z'));
 const state={episode:0,period:'2026-51/2026-12-12',votes:{},cards:{},vote:null,starred:[],marks:5,pass:'empty',sent:[],cheers:0,puzzle:0,previous:1234};
 const f=await installGameFixture(page,{handleRpc:(name,a)=>{
  if(name!=='office_post')return;
  if(a.p_action==='solve'){state.done=a.p_choice===0;if(state.done)state.cards[0]=1;}
  if(a.p_action==='pass')state.pass='waiting';
  if(a.p_action==='vote'){state.vote=a.p_choice;state.votes[0]=[1,0,0];}
  return {body:state};
 }});
 await page.goto(url);await expect(page.locator('.winter-floor')).toBeVisible();
 await page.waitForTimeout(650);await page.screenshot({path:'test-results/winter-floor-'+viewport.width+'.png'});
 await page.locator('.pg-hub-button').click();await page.locator('.post-link').click();
 const panel=page.locator('.post-page');await expect(panel).toBeVisible();
 await expect(panel).toContainText('The printer runs for mayor');
 await expect(panel.getByText('Earn a postmark to join')).toBeDisabled();
 await panel.getByRole('button',{name:'Coffee Bar',exact:true}).click();await expect(panel).toContainText('Returned to sender');
 await panel.getByRole('button',{name:'The Printer',exact:true}).click();await expect(panel).toContainText('Campaign button earned');
 await panel.getByText('Leave a parcel').click();await expect(panel).toContainText('different coworker');
 await panel.getByText('Four more reams').click();await expect(panel.locator('[aria-pressed=true]')).toContainText('Four more reams');
 await panel.locator('header').scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/winter-panel-'+viewport.width+'.png'});
 expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBeTruthy();
 await page.locator('.pg-panel .pg-x').click();await page.locator('.pg-hub-button').click();await page.getByRole('button',{name:'Patch notes'}).click();
 const notes=page.getByTestId('release-notes');await expect(notes).toContainText('Effective December 11, 2026');
 await page.screenshot({path:'test-results/winter-notes-'+viewport.width+'.png'});
 await notes.getByText('Got it · back to the office').click();
 expect(errors).toEqual([]);expect(f.calls.some(c=>c.rpc==='restructure')).toBe(false);await ctx.close();
});}
test('New chapter login, one untimed quiz entry, results and archived patch dates',async({page})=>{
 await page.clock.setFixedTime(new Date('2026-12-23T19:00Z'));
 const state={episode:1,period:'2026-52/2026-12-23',votes:{0:[0,2,1]},cards:{0:3},starred:[],marks:1,pass:'empty',sent:[],cheers:0,puzzle:1,quiz_open:true,rounds:{}};
 const f=await installGameFixture(page,{releaseNotes:true,handleRpc:(name,args)=>{
  if(name!=='office_post')return;
  if(args.p_action==='quiz')state.rounds[1]={place:1,players:2,score:3};
  return {body:state};
 }});
 await page.addInitScript(id=>{const k='ih_release_notes_'+id;if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify('209'));},f.player.id);
 await page.goto(url);
 const notes=page.getByTestId('release-notes');await expect(notes).toContainText('Effective December 18, 2026');
 await notes.locator('summary').first().click();await expect(notes.getByText('Four Fridays, four postcards')).toBeVisible();
 await notes.getByText('Got it · back to the office').click();
 await page.reload();await expect(page.locator('.pg-stage')).toBeVisible();
 await page.locator('.pg-hub-button').click();await page.locator('.post-link').click();
 const panel=page.locator('.post-page');
 await expect(panel).toContainText('Office pick · A toner future');
 const submit=panel.getByText('Submit my one entry');await expect(submit).toBeDisabled();
 for(const label of ['20','Blitz','A gift card'])await panel.getByRole('radio',{name:label,exact:true}).check();
 await submit.click();await expect(panel).toContainText('Place 1 of 2');
 expect(f.calls.filter(x=>x.args?.p_action==='quiz').map(x=>x.args.p_choice)).toEqual([21]);
});
test('Resale third intern at 25 and HR wait before confirmation',async({page})=>{
 const f=await installGameFixture(page,{items:[{id:'intern',cost:15,rate:.25,name:'Office Intern'}]});
 Object.assign(f.player,{dept:'resale',cycle:1e12,last_restructure:new Date().toISOString(),pp:25});
 await page.goto(url);await openOwnDesk(page);
 const hire=page.getByRole('button',{name:/Office Intern/});await expect(hire).toContainText('Hire · 25 BW');await expect(hire).toBeEnabled();
 await page.getByRole('button',{name:'Seniority',exact:true}).click();
 await expect(page.getByRole('button',{name:'Restructure the department'})).toBeDisabled();
 await expect(page.locator('.pg-panel')).toContainText('HR processing');
});
