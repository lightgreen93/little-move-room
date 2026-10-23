import {MOVEMENTS,SOURCES,poolFor,makeRound} from './movements.js?v=20261023-19';
import {ARTWORK} from './artwork.js?v=20261023-19';
import {sanitizeSaved,validateRange,Countdown} from './core.js';

const $=id=>document.getElementById(id);
// Draw immediately with system fonts; apply the web font when its stylesheet arrives.
const webFont=$('web-font');if(webFont){const activate=()=>{webFont.media='all';};if(webFont.sheet)activate();else webFont.addEventListener('load',activate,{once:true});}
let preparedRound=null;const upcomingImages=[];
function prepareNextRound(){
 preparedRound=makeRound(settings,excluded,current?.movement.id);upcomingImages.length=0;
 if(!preparedRound||navigator.connection?.saveData)return;
 const artwork=ARTWORK[preparedRound.movement.id];
 for(const file of [artwork.file,artwork.neutralFile].filter(Boolean)){const img=new Image();img.fetchPriority='low';img.decoding='async';img.src=file;upcomingImages.push(img);}
}

let saved;try{saved=JSON.parse(localStorage.getItem('little-move-room-v1'));}catch{}
let {settings,excluded}=sanitizeSaved(saved);
if(settings.min>settings.max){settings.min=1;settings.max=20;}
let current=null,roundNumber=0,inGame=false,rollLock=false,animationEnabled=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let frame=0,animationInterval=null,countdown=null,timerInterval=null,libraryLevel=settings.level,libraryInterval=null,libraryActive=null,toastTimeout=null,renderToken=0;
function save(){try{localStorage.setItem('little-move-room-v1',JSON.stringify({settings,excluded}));}catch{}}
// User-selected wooden impact clip; playback is initiated by the user's draw action.
const rollSound=$('roll-sound');rollSound.volume=.65;
let soundEnabled=true;try{soundEnabled=localStorage.getItem('little-move-room-sound')!=='off';}catch{}
function syncSound(){const b=$('sound-toggle');b.textContent=soundEnabled?'音效：開':'音效：關';b.setAttribute('aria-pressed',String(soundEnabled));b.setAttribute('aria-label',soundEnabled?'關閉骰子音效':'開啟骰子音效');}
function playRollSound(){if(!soundEnabled)return;try{rollSound.pause();rollSound.currentTime=0;rollSound.play()?.catch(()=>{});}catch{}}
$('sound-toggle').addEventListener('click',()=>{soundEnabled=!soundEnabled;if(!soundEnabled)rollSound.pause();syncSound();try{localStorage.setItem('little-move-room-sound',soundEnabled?'on':'off');}catch{}});
syncSound();
function selected(container,key,value){container.querySelectorAll(`[data-${key}]`).forEach(b=>{const on=b.dataset[key]===String(value);b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});}
function toast(message){clearTimeout(toastTimeout);$('toast').textContent=message;$('toast').hidden=false;toastTimeout=setTimeout(()=>$('toast').hidden=true,4000);}
function syncSettings(){
 selected(document.querySelector('.difficulty-options'),'level',settings.level);selected($('mode-picker'),'mode',settings.mode);selected($('dice-picker'),'count',settings.dice);selected($('type-picker'),'type',settings.type);
 $('count-min').value=settings.min;$('count-max').value=settings.max;$('standing-only').checked=settings.standing;
 $('dice-settings').hidden=settings.mode!=='dice';$('number-settings').hidden=settings.mode!=='number';$('dice-range').textContent=`每回合 ${settings.dice}～${settings.dice*6} 下`;
 updatePool();
}
function updatePool(){const count=poolFor(settings,excluded).length;$('pool-count').textContent=count?`${count} 種動作準備好了`:'目前沒有可抽的動作，請到圖鑑恢復勾選。';$('start-game').disabled=!count;}
document.querySelectorAll('.difficulty').forEach(b=>b.addEventListener('click',()=>{settings.level=b.dataset.level;syncSettings();save();}));
for(const [id,key,dataset] of [['mode-picker','mode','mode'],['dice-picker','dice','count'],['type-picker','type','type']])$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;settings[key]=key==='dice'?Number(b.dataset[dataset]):b.dataset[dataset];syncSettings();save();});
$('standing-only').addEventListener('change',e=>{settings.standing=e.target.checked;updatePool();save();});
function readRange(showError=false){const min=Number($('count-min').value),max=Number($('count-max').value);const valid=validateRange(min,max);$('setup-error').textContent=showError&&!valid?'請輸入 1～20 的整數，最少次數不能大於最多次數。':'';if(valid){settings.min=min;settings.max=max;save();}return valid;}
for(const id of ['count-min','count-max'])$(id).addEventListener('change',()=>readRange(true));

// The browser crops the two equal panels of each original AI-generated sheet.
// Both frames are decoded together, so playback never swaps image downloads.
function picture(m,{lazy=false,priority='auto'}={}){
 const a=ARTWORK[m.id],wrap=document.createElement('div');wrap.className='sprite-window';wrap.dataset.frame='0';
 const img=document.createElement('img');img.fetchPriority=priority;img.src=a.file;img.alt=m.name+'動作示意'+(a.sprite?'（兩張姿勢圖）':'');img.className=a.sprite?'sequence':'still';img.decoding='async';if(lazy)img.loading='lazy';img.width=a.width;img.height=a.height;wrap.append(img);if(a.neutralFile){const neutral=document.createElement('img');neutral.src=a.neutralFile;neutral.alt='';neutral.setAttribute('aria-hidden','true');neutral.className='neutral-frame';neutral.decoding='async';wrap.append(neutral);}return wrap;
}
function setFrame(next){frame=next;$('action-art').querySelector('.sprite-window')?.setAttribute('data-frame',String(frame));
 $('frame-controls').querySelectorAll('[data-frame]').forEach(b=>{const on=Number(b.dataset.frame)===frame;b.setAttribute('aria-pressed',String(on));b.classList.toggle('selected',on);});}
function stopAnimation(){clearInterval(animationInterval);animationInterval=null;}
function beginAnimation(){stopAnimation();if(!current||current.movement.yoga||!animationEnabled||document.hidden||document.querySelector('dialog[open]')||!$('action-art').querySelector('img')?.complete)return;const order=ARTWORK[current.movement.id].playback||[0,1];let step=Math.max(0,order.indexOf(frame));animationInterval=setInterval(()=>{step=(step+1)%order.length;setFrame(order[step]);},1100);}
$('frame-controls').addEventListener('click',e=>{const b=e.target.closest('[data-frame]');if(!b||!current)return;animationEnabled=false;stopAnimation();setFrame(Number(b.dataset.frame));});
function stopTimer(){clearInterval(timerInterval);timerInterval=null;if(countdown)countdown.pause();}
function refreshTimer(){if(!countdown)return;const seconds=countdown.tick();$('timer-seconds').textContent=seconds;$('timer-toggle').textContent=countdown.running?'Ⅱ 暫停倒數':seconds===0?'✓ 完成了':seconds===current.quantity?'▶ 開始倒數':'▶ 繼續倒數';$('timer-toggle').disabled=seconds===0;$('quantity-display').classList.toggle('timer-done',seconds===0);
 if(seconds===0){clearInterval(timerInterval);timerInterval=null;$('quantity-caption').textContent='做得很好，放鬆一下！';$('round-announcement').textContent='倒數完成，可以放鬆休息。';}}
$('timer-toggle').addEventListener('click',()=>{if(!countdown)return;if(countdown.running)stopTimer();else{countdown.start();clearInterval(timerInterval);timerInterval=setInterval(refreshTimer,100);}refreshTimer();});
$('timer-reset').addEventListener('click',()=>{if(!countdown)return;stopTimer();countdown.reset();$('round-announcement').textContent=`已重設為 ${current.quantity} 秒，準備好再開始。`;$('quantity-caption').textContent=`這次維持 ${current.quantity} 秒`;$('quantity-display').classList.remove('timer-done');refreshTimer();});
function diceFace(n){const face=document.createElement('span');face.className='dice-face';face.setAttribute('role','img');face.setAttribute('aria-label',`骰子 ${n} 點`);const positions={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[n];for(const pos of positions){const p=document.createElement('i');p.style.gridArea=`${Math.floor((pos-1)/3)+1} / ${(pos-1)%3+1}`;face.append(p);}return face;}
function renderRound(){
 stopTimer();stopAnimation();countdown=null;const token=++renderToken;const m=current.movement,a=ARTWORK[m.id];
 $('round-label').textContent=`第 ${roundNumber} 回合`;$('game-meta').textContent=`${settings.level==='easy'?'簡單組 2～4 歲':'困難組 4～8 歲'}${settings.standing?' · 僅站姿':''}`;
 $('action-category').textContent=m.yoga?'瑜伽伸展':'活力運動';$('action-category').classList.toggle('yoga',m.yoga);$('action-floor').textContent=m.floor?'地板動作 · 準備軟墊':'站姿動作';
 $('action-name').textContent=m.name+(current.side?` · ${current.side}側`:'');$('action-instruction').textContent=m.instruction.replaceAll('{side}',current.side||'左');
 const art=picture(m);$('action-art').replaceChildren(art);const img=art.querySelector('img');$('art-error').hidden=true;img.addEventListener('error',()=>{if(token!==renderToken)return;stopAnimation();$('art-error').hidden=false;$('art-error').textContent='圖片暫時無法載入，請確認連線後重試。';});img.addEventListener('load',()=>{if(token===renderToken)beginAnimation();},{once:true});
 $('motion-controls').hidden=m.yoga;if(!m.yoga){setFrame(0);}
 $('quantity-display').replaceChildren();$('quantity-display').classList.remove('timer-done');$('timer-controls').hidden=!m.yoga;$('quantity-caption').hidden=!m.yoga&&current.dice.length>0;
 if(m.yoga){countdown=new Countdown(current.quantity);$('quantity-label').textContent='這次維持幾秒？';const number=document.createElement('div');number.className='big-number';number.innerHTML='<span id="timer-seconds" role="timer" aria-live="off"></span><span class="unit">秒</span>';$('quantity-display').append(number);$('quantity-caption').textContent=`這次維持 ${current.quantity} 秒`;refreshTimer();}
 else if(current.dice.length){$('quantity-label').textContent='這次做幾下？';current.dice.forEach(n=>$('quantity-display').append(diceFace(n)));$('quantity-caption').textContent='';}
 else{$('quantity-label').textContent='這次做幾下？';const number=document.createElement('div');number.className='big-number';number.textContent=current.quantity;const unit=document.createElement('span');unit.className='unit';unit.textContent='下';number.append(unit);$('quantity-display').append(number);$('quantity-caption').textContent='一起數一數';}
 $('round-announcement').textContent=`${m.name}${current.side?'，'+current.side+'側':''}，${current.quantity}${m.yoga?'秒':'下'}。${m.rule}`;
 beginAnimation();prepareNextRound();
}
function nextRound(){if(rollLock)return;const next=preparedRound||makeRound(settings,excluded,current?.movement.id);preparedRound=null;if(!next){toast('目前沒有可抽的動作，請回到設定調整。');return;}rollLock=true;playRollSound();stopTimer();stopAnimation();$('play-board').classList.add('rolling');const generation=renderToken;setTimeout(()=>{if(!inGame||generation!==renderToken){rollLock=false;$('play-board').classList.remove('rolling');return;}current=next;roundNumber++;renderRound();$('play-board').classList.remove('rolling');rollLock=false;},300);}
$('start-game').addEventListener('click',()=>{if(settings.mode==='number'&&!readRange(true))return;const next=makeRound(settings,excluded);if(!next){toast('請至少勾選一個符合設定的動作。');return;}save();playRollSound();current=next;roundNumber=1;inGame=true;$('setup-screen').hidden=true;$('game-screen').hidden=false;document.body.classList.add('playing');renderRound();window.scrollTo({top:0,behavior:'instant'});$('next-round').focus({preventScroll:true});});
$('back-setup').addEventListener('click',()=>{renderToken++;inGame=false;rollLock=false;preparedRound=null;stopTimer();stopAnimation();$('game-screen').hidden=true;$('setup-screen').hidden=false;document.body.classList.remove('playing');syncSettings();$('start-game').focus({preventScroll:true});});
$('play-board').addEventListener('click',e=>{if(e.target.closest('button,a,input,label'))return;nextRound();});$('next-round').addEventListener('click',nextRound);
document.addEventListener('keydown',e=>{if(!inGame||e.code!=='Space'||e.repeat||document.querySelector('dialog[open]')||e.target.closest('button,input,textarea,select,a,[contenteditable]'))return;e.preventDefault();nextRound();});
function stopLibrary(){clearInterval(libraryInterval);libraryInterval=null;libraryActive=null;}
function renderLibrary(){stopLibrary();selected($('library-level'),'level',libraryLevel);$('library-grid').replaceChildren();
 for(const m of MOVEMENTS.filter(x=>x.level===libraryLevel)){
  const card=document.createElement('article');card.className='movement-card';card.classList.toggle('excluded',excluded.includes(m.id));card.dataset.id=m.id;
  const meta=document.createElement('div');meta.className='card-meta';const pill=document.createElement('span');pill.className='pill'+(m.yoga?' yoga':'');pill.textContent=m.yoga?'維持 10～30 秒':'計次動作';const floor=document.createElement('span');floor.textContent=m.floor?'地板':'站姿';meta.append(pill,floor);
  const art=document.createElement('div');art.className='library-art';art.append(picture(m,{lazy:true}));const title=document.createElement('h3');title.textContent=m.name;const copy=document.createElement('p');copy.textContent=m.instruction.replaceAll('{side}','指定側');const rule=document.createElement('p');rule.className='rule';rule.textContent=m.rule;
  card.append(meta,art,title,copy,rule);
  if(!m.yoga){const play=document.createElement('button');play.className='preview-motion';play.textContent='▶ 看兩張動作圖';play.addEventListener('click',()=>{const wasActive=libraryActive===m.id;stopLibrary();$('library-grid').querySelectorAll('.preview-motion').forEach(b=>b.textContent='▶ 看兩張動作圖');if(wasActive)return;libraryActive=m.id;play.textContent='Ⅱ 暫停示範';let step=0;const order=ARTWORK[m.id].playback||[0,1],win=art.querySelector('.sprite-window');libraryInterval=setInterval(()=>{step=(step+1)%order.length;win.dataset.frame=String(order[step]);},1100);});card.append(play);}
  const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=!excluded.includes(m.id);input.setAttribute('aria-label','啟用'+m.name);label.append(input,document.createTextNode('加入隨機抽選'));input.addEventListener('change',()=>{excluded=input.checked?excluded.filter(id=>id!==m.id):[...excluded,m.id];card.classList.toggle('excluded',!input.checked);save();updatePool();});card.append(label);$('library-grid').append(card);
 }
}
$('library-level').addEventListener('click',e=>{const b=e.target.closest('button');if(b){libraryLevel=b.dataset.level;renderLibrary();}});
$('select-all').addEventListener('click',()=>{excluded=excluded.filter(id=>!MOVEMENTS.some(m=>m.id===id&&m.level===libraryLevel));save();renderLibrary();updatePool();});
function openDialog(id){stopAnimation();if(countdown?.running){stopTimer();refreshTimer();}$(id).showModal();}
$('library-open').addEventListener('click',()=>{libraryLevel=settings.level;renderLibrary();openDialog('library-dialog');});$('guide-open').addEventListener('click',()=>openDialog('guide-dialog'));$('guide-footer').addEventListener('click',()=>openDialog('guide-dialog'));$('sources-open').addEventListener('click',()=>openDialog('sources-dialog'));
document.querySelectorAll('.close-dialog').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('close',()=>{stopLibrary();beginAnimation();});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});});
for(const s of SOURCES){const item=document.createElement('div');item.className='source-item';const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.name+' ↗';const p=document.createElement('p');p.textContent=s.note;item.append(a,p);$('source-list').append(item);}
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('這個瀏覽器不支援全螢幕，可橫放手機或使用投影。');}catch{toast('無法切換全螢幕，可橫放手機或使用投影。');}});
document.addEventListener('fullscreenchange',()=>{$('fullscreen').setAttribute('aria-label',document.fullscreenElement?'離開全螢幕':'切換全螢幕');});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAnimation();stopLibrary();if(countdown?.running){stopTimer();refreshTimer();}}else beginAnimation();});
for(const id of ['e20','h19']){const el=document.createElement('div');el.className='hero-child';el.append(picture(MOVEMENTS.find(m=>m.id===id),{priority:'high'}));$('hero-art').append(el);}const flower=document.createElement('span');flower.className='hero-sticker';flower.textContent='✳';flower.setAttribute('aria-hidden','true');$('hero-art').append(flower);
syncSettings();
