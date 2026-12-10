const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const store=new Map();
function element(){return {innerHTML:'',hidden:true,textContent:'',open:false,classList:{toggle(){},add(){}},addEventListener(){},showModal(){this.open=true},close(){this.open=false},append(){},querySelector(){return null}}}
function setup(search=''){
  let click,message;const nodes=Object.fromEntries(['#screen','#modal','#modal-content','#close-modal','#notice','#settings'].map(id=>[id,element()]));
  nodes['#ege-frame']={contentWindow:{}}; const w={scrollTo(){},addEventListener(t,cb){if(t==='message')message=cb}};const context={window:w,document:{querySelector:id=>nodes[id]||element(),querySelectorAll:()=>[],addEventListener:(type,cb)=>{if(type==='click')click=cb},createElement:()=>element()},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},location:{search,origin:'https://example.test',href:'https://example.test/app/'+search},URLSearchParams,URL,Date,Math,JSON,Number,Array,Object,Set,String,Promise,Error,clearTimeout:()=>{},setTimeout:()=>1,btoa,atob,navigator:{}};
  vm.createContext(context);vm.runInContext(fs.readFileSync('content.js','utf8'),context);vm.runInContext(fs.readFileSync('art.js','utf8'),context);vm.runInContext(fs.readFileSync('app.js','utf8'),context);
  return {nodes,message:e=>message(e),click:data=>click({target:{closest:()=>({dataset:data,disabled:false})}})};
}
const app=setup();const s=()=>JSON.parse(store.get('rik-v1-browser'));
assert.match(app.nodes['#screen'].innerHTML,/Привет, друг/);
app.click({tab:'shop'});assert.match(app.nodes['#screen'].innerHTML,/room-svg/);assert.match(app.nodes['#screen'].innerHTML,/room-shop/);
app.click({category:'outfit'});const before=store.get('rik-v1-browser');app.click({item:'o1'});assert.equal(store.get('rik-v1-browser'),before,'preview never writes');assert.match(app.nodes['#screen'].innerHTML,/try-badge/);assert.match(app.nodes['#screen'].innerHTML,/cat-redscarf.png/);
app.click({action:'cancel-preview'});assert.doesNotMatch(app.nodes['#screen'].innerHTML,/try-badge/);assert.equal(store.get('rik-v1-browser'),before);
app.click({item:'o1'});app.click({action:'confirm-item'});assert.equal(s().coins,200);assert.equal(s().room.outfit,'o1');
app.click({item:'o1'});app.click({action:'confirm-item'});assert.equal(s().coins,200,'repeat selection must not debit');
app.click({category:'bed'});app.click({item:'b3'});assert.match(app.nodes['#screen'].innerHTML,/try-badge/);assert.match(app.nodes['#screen'].innerHTML,/bed-royal.png/);assert.match(app.nodes['#screen'].innerHTML,/data-action="confirm-item" disabled/);app.click({action:'confirm-item'});assert.equal(s().coins,200);assert.equal(s().room.bed,'b0');
app.click({category:'hat'});app.click({item:'h1'});assert.equal(s().coins,200);app.click({action:'confirm-item'});assert.equal(s().coins,130);
app.click({category:'outfit'});app.click({item:'o2'});app.click({tab:'home'});app.click({tab:'room'});assert.doesNotMatch(app.nodes['#screen'].innerHTML,/try-badge/);assert.equal(s().room.outfit,'o1');
app.click({tab:'room'});assert.match(app.nodes['#screen'].innerHTML,/cat-redscarf.png/);app.click({action:'toggle-light'});assert.equal(s().lightOn,true);assert.match(app.nodes['#screen'].innerHTML,/room-svg cozy-light/);const restored=setup();restored.click({tab:'room'});assert.match(restored.nodes['#screen'].innerHTML,/room-svg cozy-light/);app.click({action:'toggle-light'});assert.equal(s().lightOn,false);assert.doesNotMatch(app.nodes['#screen'].innerHTML,/room-svg cozy-light/);app.click({action:'share'});let match=app.nodes['#modal-content'].innerHTML.match(/\?startapp=room_([\w-]+)/);assert.ok(match,'room link present');
const guest=setup('?room='+match[1]);assert.match(guest.nodes['#screen'].innerHTML,/Комната в гостях/);guest.click({action:'leave-guest'});assert.match(guest.nodes['#screen'].innerHTML,/Моя комната/);
app.click({tab:'home'});app.click({action:'check'});app.click({check:'0'});app.click({action:'check-back'});for(let i=0;i<7;i++)app.click({check:'0'});assert.match(app.nodes['#screen'].innerHTML,/Ответы не сохраняются/);assert.equal(s().coins,130);
app.click({tab:'games'});const quiz=()=>{app.click({action:'quiz-start'});for(let i=0;i<3;i++){app.click({answer:'1'});app.click({action:'quiz-next'})}};quiz();assert.equal(s().coins,160);assert.match(app.nodes['#screen'].innerHTML,/3 из 3/);quiz();assert.equal(s().coins,160,'repeat quiz must not pay twice');
app.click({tab:'home'});app.click({action:'fortune'});assert.ok(s().fortuneDay);assert.match(app.nodes['#screen'].innerHTML,/fortune-reveal/);
assert.match(setup().nodes['#screen'].innerHTML,/160/);
const rich={...s(),coins:3500};store.set('rik-v1-browser',JSON.stringify(rich));const gaming=setup();gaming.click({tab:'room'});gaming.click({category:'tv'});gaming.click({item:'t1'});assert.match(gaming.nodes['#screen'].innerHTML,/television.png/);assert.equal(s().coins,3500);gaming.click({action:'confirm-item'});assert.equal(s().room.tv,'t1');assert.equal(s().coins,3180);
gaming.click({category:'console'});gaming.click({item:'g1'});gaming.click({action:'confirm-item'});assert.equal(s().room.console,'g1');assert.equal(s().coins,1380);
gaming.click({category:'game'});gaming.click({item:'a1'});gaming.click({action:'confirm-item'});assert.equal(s().room.game,'a1');assert.equal(s().coins,180);assert.match(gaming.nodes['#screen'].innerHTML,/game-case.png/);
gaming.click({action:'share'});const newLink=gaming.nodes['#modal-content'].innerHTML.match(/\?startapp=room_([\w-]+)/);assert.ok(newLink);const visit=setup('?room='+newLink[1]);assert.match(visit.nodes['#screen'].innerHTML,/game-case.png/);assert.doesNotMatch(visit.nodes['#screen'].innerHTML,/room-shop/);
const oldRoom=Object.values(rich.room).slice(0,12);const oldToken=btoa(JSON.stringify(oldRoom)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');assert.match(setup('?room='+oldToken).nodes['#screen'].innerHTML,/room-svg/);

gaming.click({tab:'audio'});assert.match(gaming.nodes['#screen'].innerHTML,/record-cover/);gaming.click({favorite:'p-focus'});assert.ok(s().favorites.includes('p-focus'));gaming.click({audioMode:'favorites'});assert.match(gaming.nodes['#screen'].innerHTML,/p-focus/);assert.doesNotMatch(gaming.nodes['#screen'].innerHTML,/p-brain/);gaming.click({favorite:'p-focus'});assert.equal(s().favorites.length,0);gaming.click({audioMode:'meditations'});assert.match(gaming.nodes['#screen'].innerHTML,/m-health/);gaming.click({audioFilter:'Ресурс'});assert.match(gaming.nodes['#screen'].innerHTML,/m-resource/);assert.doesNotMatch(gaming.nodes['#screen'].innerHTML,/m-health/);
gaming.click({tab:'games'});gaming.click({action:'garden'});for(let i=0;i<9;i++)gaming.click({flower:String(i)});assert.equal((gaming.nodes['#screen'].innerHTML.match(/garden-tile bloom/g)||[]).length,9);gaming.click({action:'garden-reset'});assert.doesNotMatch(gaming.nodes['#screen'].innerHTML,/garden-tile bloom/);gaming.click({action:'garden-end'});assert.match(gaming.nodes['#screen'].innerHTML,/game-feature/);

assert.equal(s().coins,200,'garden reward once');
gaming.click({action:'garden'});for(let i=0;i<9;i++)gaming.click({flower:String(i)});assert.equal(s().coins,200,'no repeat garden reward');
gaming.click({tab:'home'});gaming.click({action:'daily-gift'});assert.equal(s().coins,220);gaming.click({action:'daily-gift'});assert.equal(s().coins,220,'daily gift cannot be repeated');
const newApp=setup();newApp.click({action:'daily-gift'});assert.equal(s().coins,220);
newApp.click({tab:'room'});
newApp.click({category:'outfit'});newApp.click({item:'o0'});newApp.click({action:'confirm-item'});
newApp.click({category:'hat'});newApp.click({item:'h0'});newApp.click({action:'confirm-item'});
newApp.click({action:'cat-read'});assert.match(newApp.nodes['#screen'].innerHTML,/cat-read.png/);newApp.click({action:'cat-sleep'});assert.match(newApp.nodes['#screen'].innerHTML,/cat-sleep.png/);newApp.click({action:'pet'});assert.match(newApp.nodes['#screen'].innerHTML,/cat-happy.png/);
store.clear();const locked=setup();locked.click({tab:'room'});locked.click({category:'console'});assert.match(locked.nodes['#screen'].innerHTML,/1800/);locked.click({item:'g1'});assert.match(locked.nodes['#screen'].innerHTML,/console.png/);assert.match(locked.nodes['#screen'].innerHTML,/data-action="confirm-item" disabled/);locked.click({category:'game'});assert.match(locked.nodes['#screen'].innerHTML,/1200/);
locked.click({tab:'library'});assert.match(locked.nodes['#screen'].innerHTML,/Мой свод правил по фокусу/);locked.click({article:'a-focus'});assert.equal((locked.nodes['#screen'].innerHTML.match(/data-rule="/g)||[]).length,8);locked.click({favorite:'a-focus'});assert.ok(s().favorites.includes('a-focus'));locked.click({action:'article-back'});locked.click({articleMode:'favorites'});assert.match(locked.nodes['#screen'].innerHTML,/a-focus/);assert.doesNotMatch(locked.nodes['#screen'].innerHTML,/a-sleep/);locked.click({articleMode:'all'});locked.click({article:'a-sleep'});assert.equal((locked.nodes['#screen'].innerHTML.match(/data-article-image="/g)||[]).length,9);locked.click({articleImage:'0'});assert.match(locked.nodes['#modal-content'].innerHTML,/sleep-1.jpg/);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('content.js','utf8'),ctx);assert.equal(ctx.window.RIK_CONTENT.podcasts.length,13);assert.equal(ctx.window.RIK_CONTENT.meditations.length,5);for(const a of [...ctx.window.RIK_CONTENT.podcasts,...ctx.window.RIK_CONTENT.meditations])assert.ok(fs.statSync(a.url).size>0);
console.log('OK: shop, premium prices, cat poses, daily rewards, audio, quiz, persistence');


assert.equal(ctx.window.RIK_CONTENT.articles.length,7);for(const article of ctx.window.RIK_CONTENT.articles.filter(x=>x.blocks)){locked.click({article:article.id});assert.match(locked.nodes['#screen'].innerHTML,/reading-block/);assert.match(locked.nodes['#screen'].innerHTML,/Слушать аудиолекцию/);assert.ok(article.blocks.length>0);assert.ok(ctx.window.RIK_CONTENT.podcasts.some(p=>p.id===article.audio));}for(const p of ctx.window.RIK_CONTENT.podcasts.filter(x=>x.article))assert.ok(ctx.window.RIK_CONTENT.articles.some(a=>a.id===p.article));console.log('OK: seven library articles and audio links');

const ege=setup();ege.click({tab:'games'});assert.equal((ege.nodes['#screen'].innerHTML.match(/data-ege="/g)||[]).length,11);for(const g of ctx.window.RIK_CONTENT.games){ege.click({ege:g.id});assert.match(ege.nodes['#screen'].innerHTML,new RegExp('games/'+g.file));assert.ok(fs.statSync('games/'+g.file).size>1000000);const game=fs.readFileSync('games/'+g.file,'utf8');assert.match(game,/rik-ege-complete/);assert.ok(game.includes('function result()'));ege.click({action:'ege-back'});assert.equal((ege.nodes['#screen'].innerHTML.match(/data-ege="/g)||[]).length,11)}ege.click({ege:'10'});const prior=s().coins;ege.message({source:{},origin:'https://example.test',data:{type:'rik-ege-complete',id:'10'}});assert.equal(s().coins,prior,'reject untrusted source');const frame=ege.nodes['#ege-frame'];ege.message({source:frame.contentWindow,origin:'https://evil.test',data:{type:'rik-ege-complete',id:'10'}});assert.equal(s().coins,prior,'reject wrong origin');ege.message({source:frame.contentWindow,origin:'https://example.test',data:{type:'rik-ege-complete',id:'11'}});assert.equal(s().coins,prior,'reject wrong game');store.set('rik-v1-browser',JSON.stringify({...s(),rewardDay:''}));const rewarded=setup();rewarded.click({tab:'games'});rewarded.click({ege:'10'});const msg={source:rewarded.nodes['#ege-frame'].contentWindow,origin:'https://example.test',data:{type:'rik-ege-complete',id:'10'}};rewarded.message(msg);assert.equal(s().coins,prior+30,'award on completion');rewarded.message(msg);assert.equal(s().coins,prior+30,'once daily');ege.click({tab:'home'});ege.click({tab:'games'});assert.doesNotMatch(ege.nodes['#screen'].innerHTML,/ege-frame/);console.log('OK: eleven EGE games, frame navigation, rejected spoofed reward');

for(const g of ctx.window.RIK_CONTENT.games){const html=fs.readFileSync('games/'+g.file,'utf8');for(const script of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(script[1],{filename:g.file});}console.log('OK: all six embedded scripts parse successfully');
const savedBeforeMigration=store.get('rik-v1-browser');
const previousState={...s(),coins:410,owned:[...s().owned,'h2','h3'],room:{...s().room,hat:'h3'},giftDay:''};
store.set('rik-v1-browser',JSON.stringify(previousState));
const migrated=setup();assert.match(migrated.nodes['#screen'].innerHTML,/680/,'cost of removed accessories returned');
migrated.click({tab:'room'});migrated.click({category:'hat'});assert.doesNotMatch(migrated.nodes['#screen'].innerHTML,/data-item="h[23]"/);
migrated.click({tab:'home'});migrated.click({action:'daily-gift'});assert.equal(s().coins,700);assert.equal(s().room.hat,'h0');assert.ok(!s().owned.includes('h2')&&!s().owned.includes('h3'));assert.equal(s().room.bed,previousState.room.bed);assert.match(setup().nodes['#screen'].innerHTML,/700/,'refund cannot repeat');
store.set('rik-v1-browser',savedBeforeMigration);
console.log('OK: retired accessories, one-time refunds, unchanged room inventory');

const startCoins=s().coins;
for(const [i,id] of ['16','17','19','20','21'].entries()){
 const game=setup();game.click({tab:'games'});game.click({ege:id});
 const event={source:game.nodes['#ege-frame'].contentWindow,origin:'https://example.test',data:{type:'rik-ege-complete',id}};
 game.message(event);game.message(event);
 assert.equal(s().coins,startCoins+(i+1)*100);
 assert.ok(s().punctuationRewards.includes(id));
}
const revisit=setup();revisit.click({ege:'16'});revisit.message({source:revisit.nodes['#ege-frame'].contentWindow,origin:'https://example.test',data:{type:'rik-ege-complete',id:'16'}});
assert.equal(s().coins,startCoins+500);console.log('OK: five independent punctuation rewards persisted');
