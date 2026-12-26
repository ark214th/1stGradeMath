import {town} from './world.mjs?v=5';
import {palette} from './toys.mjs?v=5';
import {gifts,districts,isDress,buddy} from './village.mjs?v=5';
'use strict';
const $=s=>document.querySelector(s), main=$('main'), key='kazuusa_snow_2026_v1';
let S={d:0,n:[0,0,0,0],paint:[[],[],[],[]],sound:true,voice:false,writing:[false,false,false,false],skill:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(key))||{})}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{$('output').hidden=false}}
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rabbit='<img class="bunny" alt="かずうさ" src="bunny.svg">';
const btn=(id,t,cl='')=>`<button class="${cl}" data-id="${id}">${t}</button>`;
const label=d=>(d<2?'たしざん':'ひきざん')+'（'+(9+d%2)+'）';
const total=()=>S.n.reduce((a,b)=>a+b,0);
const num=n=>String.fromCodePoint(n<=20?9311+n:n<=35?12860+n:12941+n);
let audio,scene='home',choice=0,which,step=0,miss=0,helped=false,last='',fresh=-1,review=-1;
let d=S.d,n,q,skill,notice='';
function beep(f=640,t=.11){
 if(!S.sound||document.hidden)return;
 try{
 audio??=new (window.AudioContext||window.webkitAudioContext)();
 if(audio.state==='suspended')audio.resume();
 const o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime;
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.48,a+t);
 g.gain.setValueAtTime(.08,a);g.gain.exponentialRampToValueAtTime(.0001,a+t);
 o.connect(g).connect(audio.destination);o.start();o.stop(a+t);
 }catch{}
}
function say(s){
 last=s;
 if('speechSynthesis' in window){
 speechSynthesis.cancel();
 if(S.voice&&s&&!document.hidden){const u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';u.rate=.95;speechSynthesis.speak(u)}
 }
}
function hush(){window.speechSynthesis?.cancel();audio?.suspend()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
window.addEventListener('pagehide',hush);
$('#snow').innerHTML=arr(35,i=>`<i style="left:${Math.random()*100}%;font-size:${8+Math.random()*16}px;animation-duration:${6+Math.random()*10}s;animation-delay:-${Math.random()*20}s">${i%5?'•':'❄'}</i>`);
function sparkle(x=innerWidth/2,y=innerHeight/2,big=false){
 const fx=$('#fx');
 for(let j=0;j<(big?60:16);j++){
 const i=document.createElement('i'),a=Math.random()*6.28,r=Math.random()*(big?58:21)+7;
 i.style.cssText=`left:${x}px;top:${y}px;--x:${Math.cos(a)*r}vmin;--y:${Math.sin(a)*r}vmin;color:${['#ff6099','#ffc52b','#56d6ed','#ae71ff'][j%4]}`;
 i.textContent=['♥','★','✦','❄'][j%4];fx.append(i);i.onanimationend=()=>i.remove()
 }
}
// Version one kept one paint array per worksheet. Keep the original indices.
S.order??=gifts.map(a=>a.map((_,i)=>i));S.design??=[[],[],[],[]];
S.color??=0;S.suit??=0;S.night??=false;
const music=$('#music'),toast=$('#toast'),stage=$('#stage');
let world,selected=null,design=0,slot=0,wear=0,open=true,phase=0,level=0,alertId,hideTimer,lights,chapter,stageToken=0;
const special=['🍰','🎀','⛄','🎡'],outfits=['リボン','パティシエ','プリンセス','イヤーマフ','アイドル'];
const colors=['いちご','ミント','ぶどう','みかん','メロン','ソーダ'];
const pending=()=>S.paint[d].length<Math.floor(S.n[d]/5);
const built=()=>S.paint.flat().length;
const row=s=>'<div class="row">'+s+'</div>',pill=s=>'<span class="pill">'+s+'</span>',card=s=>'<div class="card">'+s+'</div>';
const head=(a,b,c='')=>'<header>'+a+(c||'')+b+'</header>';
const back=()=>btn('home','◀ まちへ');
const stars=(a)=>'<span class="star">'+'★'.repeat(a)+'<span class="empty">'+'★'.repeat(5-a)+'</span></span>';
function hint(s,ms=2300){
 clearTimeout(alertId);toast.textContent=s;toast.hidden=false;alertId=setTimeout(()=>toast.hidden=true,ms);say(s)
}
function show(page,html,line=''){
 clearTimeout(hideTimer);clearInterval(lights);stageToken++;
 if(scene==='live'&&page!=='live'){music.pause();music.currentTime=0}
 toast.hidden=true;scene=page;document.body.dataset.page=page;
 document.body.classList.toggle('night',page==='home'&&S.night);main.innerHTML='<section>'+html+'</section>';say(line);world.resize()
}
function home(keep=false){
 review=-1;n=S.n[d];S.d=d;save();selected=null;
 if(!keep)world.home();
 world.night(S.night);
 const i=S.paint[d].length;
 let next=i===10?'まちの かんせい！':gifts[d][i][0];
 const play=pending()?'🎁 あける':n===50?(built()===40?'ライブへ ♪':'つぎの まちへ'):S.writing[d]?'かみに かく':n?'つづきから ▶':'あそぶ ▶';
 show('home',head(btn('map','📖 プリント'),row(btn('night',S.night?'☀':'☾','icon')+btn('settings','⚙','icon')))+
 '<h1 class="brand"><small>かずうさの</small>きらきらスノータウン</h1>'+
 '<div class="stack tools">'+btn('plus','＋','icon')+btn('minus','−','icon')+btn('wide','🗺','icon')+btn('center','⌂','icon')+'</div>'+
 '<div class="pill guide">'+(i===10?'★ '+next:stars(n%5)+'　'+(pending()?'できたよ！':'つぎは')+' '+next)+'</div>'+
 '<footer>'+btn('dress','🎀<small>きせかえ</small>','corner stack')+
 btn('play',play+'<small>'+label(d)+' '+(n===50?'★':num(n+1))+'</small>','start stack go')+
 btn('album','🎁 '+built()+'/40<small>たからもの</small>','next stack')+'</footer>');
}
function map(){
 world.home(true);
 show('map',head(back(),pill('⭐ '+total()+' / 200'))+card('<h2>どこで あそぶ？</h2><div class="grid">'+arr(4,i=>btn('district'+i,'<b>'+special[i]+'</b>'+districts[i]+'<small>'+label(i)+'　'+S.n[i]+'/50</small>','stack '+(d===i?'focus':'')))+'</div><small>どの まちも つづきから あそべるよ</small>'))
}
function settings(){
 show('settings',head(back(),'<a href="../">ゲームいちらん</a>')+card('<h2>せってい</h2>'+row(btn('sound','おと '+(S.sound?'あり':'なし'))+btn('voice','こえ '+(S.voice?'あり':'なし')))+
 '<p>'+label(d)+'　'+S.n[d]+' / 50</p>'+btn('list','ばんごうを みる','aqua')+
 '<small>おうちの方へ<br>「かいたよ！」で１問ずつ、このブラウザに保存します。<br>「ちず」でプリントを切り替えられます。<br>町は指で移動、２本指で拡大できます。</small>'))
}
function list(){
 show('list',head(back(),'')+card('<h2>'+label(d)+'</h2><div class="list">'+arr(50,i=>i<=S.n[d]?btn('review'+i,i+1,i===S.n[d]?'go':'aqua'):'<span>'+(i+1)+'</span>')+'</div><p>おわった もんだいも できるよ</p>'))
}
function album(){
 show('album',head(back(),pill('🎁 '+built()+' / 40'))+
 card(row(btn('prev','◀')+'<b>'+districts[d]+'</b>'+btn('next','▶'))+
 '<div class="grid sizes">'+arr(10,i=>i<S.paint[d].length?btn('edit'+i,gifts[d][i][0],'sheet'):pill(i===S.paint[d].length?'★ '+gifts[d][i][0]:(i+1)*5+'もん'))+'</div>'+
 (S.paint[d].length>=10?btn('parade','おいわいを みる ★','go'):btn('home','あそびに いく','aqua'))))
}
const title=()=>head(back(),btn('repeat','🔊 こえ'),pill((review>=0?'もういちど　':'')+label(d)+'　'+num(n+1)));
const eq=(ans='？')=>'<div class="eq"><span class="'+(q.a>=q.b||q.sub?'pink':'cyan')+'">'+q.a+'</span>'+(q.sub?'−':'＋')+'<span class="'+(q.a>=q.b||q.sub?'cyan':'pink')+'">'+q.b+'</span>＝'+ans+'</div>';
const phrase=()=>q.a+(q.sub?' ひく ':' たす ')+q.b+' は いくつかな？';
function begin(i=-1){
 review=i;n=i<0?S.n[d]:i;q=sheets[d][n];step=miss=0;helped=false;
 skill=(q.sub?'s':'a')+(q.sub?q.b:Math.max(q.a,q.b));level=S.skill[skill]||0;
 if(review<0&&S.writing[d]){written();return}
 open=level<3;phase=level===0?1:level===1?2:0;quiz();
 if(level===2){const token=stageToken;hideTimer=setTimeout(()=>{if(token===stageToken&&!helped&&!step){open=false;world.lesson(q,0,false)}},1650)}
}
const goal=()=>q.sub?q.b:10-Math.max(q.a,q.b);
const pivot=()=>q.sub?q.a-10:goal();
function prompt(){
 if(phase===2)return q.sub?'いくつ とると 10 に なる？':'あと いくつで 10 に なる？';
 if(step===goal())return q.sub?'のこった クッキーは いくつ？':'10 と '+(Math.min(q.a,q.b)-step)+' で いくつ？';
 if(phase===1){
  if(!q.sub)return (q.a<q.b?'ひだり':'みぎ')+'の ほしを '+(goal()-step)+'こ うつして 10 に しよう';
  if(step<pivot())return 'みぎの クッキーを '+(pivot()-step)+'こ あげよう';
  return '10 から あと '+(goal()-step)+'こ あげよう'
 }
 return q.sub?'のこりは いくつ？':'あわせて いくつ？'
}
function quiz(animate=0){
 const practice=phase===1,ask=phase===2,full=step===goal();
 const keys='<div class="keys">'+arr(10,i=>{const v=i+(q.sub?0:10);return btn('ans'+v,v)})+'</div>';
 const choice=arr(q.sub?8:5,i=>btn('pick'+(i+1),i+1,'icon'));
 let line=prompt();
 show('quiz',title()+eq()+'<div class="row tip pill"><span id="line">'+line+'</span>'+
 (!practice?btn('help','いっしょに','aqua'):'')+'</div>'+
 (practice||ask?'<div class="stack tray">'+(ask?row(choice):row(btn('undo','↺ もどす')+btn('direct',full?'こたえる ▶':'すぐ こたえる',full?'go':'aqua')))+stars(n%5)+'</div>':keys),
 animate?line:phrase()+' '+line);
 world.lesson(q,step,open,animate)
}
function take(){
 if(scene!=='quiz'||step>=goal())return;
 helped=true;phase=1;open=true;step++;quiz(1);beep(410+step*55);
 if(step===goal())sparkle(innerWidth*.5,innerHeight*.39)
}
function answer(v,el){
 if(v!==q.result){
  miss++;helped=true;S.skill[skill]=0;save();
  if(miss>=2){step=0;open=true;phase=1;quiz();return}
  el.disabled=true;$('#line').textContent='もういちど やってみよう！';say($('#line').textContent);open=true;world.lesson(q,step,true);return
 }
 if(!miss)S.skill[skill]=helped&&level>=2?1:Math.min(4,level+1);
 if(review<0)S.writing[d]=true;save();written();sparkle();beep(990,.29)
}
function written(){
 const praise=['できたね！','すてき！','ばっちり！','すごいね！','はなまる！'][n%5];
 show('write',title()+eq('<span class="pink">'+q.result+'</span>')+
 '<div class="stack feedback"><h2>'+praise+'</h2>'+pill('✎ '+label(d)+' の '+num(n+1)+' に かこう')+
 btn('written','かいたよ！','go')+'</div>',praise+' '+(n+1)+'ばんに かこう！');
 world.lesson(q,goal(),true,2)
}
function complete(){
 if(review>=0){world.home();list();return}
 S.writing[d]=false;S.n[d]++;save();
 if(pending())paint(S.paint[d].length);else begin()
}
function places(k){
 if([0,4,7,9].includes(k))return [0,4,7,9];
 if([1,2,5,6].includes(k))return [1,2,5,6];
 return [k]
}
function paint(k,init=true){
 which=k;const edit=k<S.paint[d].length;
 if(init){choice=S.paint[d][k]??((k+d)%6);design=S.design[d][k]||0;slot=S.order[d][k]}
 const [name,kind]=gifts[d][k],dress=isDress(kind),locations=places(k);
 const homeType=['cake','ribbon','bread','boutique','ice','dome','ticket','castle'].includes(kind);
 show('paint',head(edit?back():pill('★ ５こ！'),btn('turn','↻ まわす'),pill((edit?'': '🎁 ')+name))+
 '<div class="stack picker">'+row((homeType?btn('roof',['さんかく','まるやね','でんしょく'][design%3])+btn('sign',['かざり','リボン','クッキー'][Math.floor(design/3)]):'')+
 (locations.length>1?btn('slot','ばしょ '+(['ひろば','みち','あかり','かど','おく','こみち','はし','ゆきみち','せんろ','おか'][slot])):'')+(dress?pill('きてみよう！'):'') )+
 swatches()+btn('place',dress?'きがえる！':edit?'きめた！':'まちに かざる！','go')+'</div>',init?name+'！ すきな いろを えらんでね':colors[choice]+'いろ');
 world.preview(kind,palette[choice],design);
 if(!edit&&init){sparkle(undefined,undefined,true);beep(880,.43)}
}
function swatches(){return '<div class="row">'+arr(6,i=>'<button aria-label="'+colors[i]+'" data-id="color'+i+'" class="sw '+(choice===i?'focus':'')+'" style="background:#'+palette[i].toString(16).padStart(6,'0')+'">'+(choice===i?'✓':'')+'</button>')+'</div>'}
function dress(init=true){
 if(init){wear=S.suit;choice=S.color}
 show('paint',head(back(),btn('turn','↻ まわす'),pill(outfits[wear]))+
 '<div class="stack picker">'+row(arr(5,i=>!i||S.paint[i-1].length>3?btn('suit'+i,['🎀','🍰','👑','❄','🎤'][i],'icon '+(wear===i?'focus':'')):pill('🔒')))+swatches()+btn('wear','きめた！','go')+'</div>');
 which=-1;world.preview('d'+wear,palette[choice],0)
}
function place(){
 const add=which===S.paint[d].length,order=S.order[d],other=order.indexOf(slot);
 [order[which],order[other]]=[order[other],order[which]];
 S.paint[d][which]=choice;S.design[d][which]=design;
 const kind=gifts[d][which][1];
 if(isDress(kind)){S.suit=+kind[1];S.color=choice}
 save();world.reward(d,which);home(true);
 sparkle(undefined,undefined,true);beep(890,.35);
 if(add&&built()===40){festival();return}
 if(add&&S.paint[d].length===10){parade();return}
 hint(gifts[d][which][0]+' が できたよ！')
}
function parade(){
 world.district(d);world.party(d);
 show('parade',head(back(),pill('★ 50もん ★'))+'<div class="stack"><h2 class="pill showtitle">'+districts[d]+' かんせい！</h2>'+btn('map','ちずを みる','go')+'</div>',districts[d]+' が できたね！');
 let j=0;
 lights=setInterval(()=>{if(document.hidden)return;beep(420+(j%4)*140);sparkle(innerWidth*(.21+.58*Math.random()),innerHeight*(.23+.41*Math.random()),true);if(++j===7)clearInterval(lights)},530)
}
function festival(short=false){
 chapter=short&&built()<40;world.play();
 show('live',head(btn('home','◀ まちへ'),pill(chapter?districts[d]+' かんせい！':'★ 200こ！ ゆきまつり ★'))+'<h2 class="pill showtitle">♪ きらきら スノーライブ ♪</h2>','やったね！ おまつりの はじまりだよ！');
 if(S.sound){music.currentTime=0;music.volume=.68;music.play().catch(()=>{})}
 let beats=0;lights=setInterval(()=>{if(document.hidden)return;beats++;sparkle(innerWidth*(.13+.74*Math.random()),innerHeight*(.15+.46*Math.random()),beats%3===0)},690)
}
function object(o){
 beep(810);sparkle(innerWidth*.5,innerHeight*.43);
 if(o.k!=null){
  d=o.d;S.d=d;save();home(true);selected=o;
  $('.guide').innerHTML=btn('custom','🎨 '+gifts[d][o.k][0]+' を かえる','grape');
  if(buddy(o.type))say('いっしょに あそぼう！');
  return
 }
 if(o.k===undefined&&o.d!=null){d=o.d;world.district(d);home(true);hint(districts[d]+' に ようこそ！');return}
}
function action(type,o){
 if(type==='finished'){
  world.home(true);show('end',card('<h2 class="pink">'+(chapter?districts[d]+' かんせい！':'200もん ぜんぶ できたね！')+'</h2><p>かずうさと つくった まち<br>とっても すてきだね！</p>'+btn('again','もういちど ♪','grape')+btn('home','まちで あそぶ','go')));return
 }
 if(scene==='quiz'){
  if(type==='take')take();
  if(type==='open'){phase=1;open=helped=true;quiz()}
  if(type==='point')say(prompt());return
 }
 if(scene!=='home')return;
 if(type==='hero'){beep();sparkle();hint('ぴょんっ！ どこに いこう？');return}
 if(type==='pet'){beep(1180);hint('スイスイ〜♪');return}
 if(type==='snack'){sparkle(innerWidth*.5,innerHeight*.49);hint(o,1500);beep(1230);return}
 if(type==='object'){
  if(o.d!=null){object(o);return}
  beep(740);if(o.type==='magic'){S.night=!S.night;home(true);sparkle(undefined,undefined,true)}
  else if(o.type==='home')dress();
  else hint(o.type==='snow'?'ゆきだるまさん こんにちは！':'ゆきが ふわふわ！',1200)
 }
}
main.addEventListener('click',e=>{
 const el=e.target.closest('[data-id]');if(!el||!main.contains(el))return;
 const id=el.dataset.id,v=Number(id.match(/\d+$/)?.[0]);beep();
 if(id.startsWith('district')){d=v;world.district(d);home(true);return}
 if(id.startsWith('color')){choice=v;which<0?dress(false):paint(which,false);return}
 if(id.startsWith('suit')){wear=v;dress(false);return}
 if(id.startsWith('review')){if(v<S.n[d])begin(v);else if(pending())paint(S.paint[d].length);else begin();return}
 if(id.startsWith('ans')){answer(v,el);return}
 if(id.startsWith('pick')){
  if(v!==pivot()){helped=true;el.disabled=true;say('ほしや クッキーを みてみよう');return}
  step=pivot();phase=step===goal()?0:1;quiz(0);sparkle();return
 }
 if(id.startsWith('edit')){paint(v);return}
 switch(id){
 case 'prev':case 'next':d=(d+(id==='next'?1:3))%4;album();break;
 case 'home':case 'center':home();break;
 case 'wide':world.home(true);home(true);break;
 case 'plus':case 'minus':world.zoom(id==='plus'?.78:1.35);break;
 case 'night':S.night=!S.night;home(true);break;
 case 'map':map();break;
 case 'settings':settings();break;
 case 'list':list();break;
 case 'album':album();break;
 case 'voice':case 'sound':S[id]=!S[id];save();settings();if(id==='voice'&&S.voice)say('いっしょに あそぼう！');break;
 case 'repeat':{let on=S.voice;S.voice=true;say(last);S.voice=on;break}
 case 'play':
 if(pending())paint(S.paint[d].length);
 else if(S.n[d]===50){
 const next=S.paint.findIndex(a=>a.length<10);
 if(next<0)festival();else{d=next;world.district(d);home(true)}
 }else begin();break;
 case 'help':step=0;phase=1;open=helped=true;quiz();break;
 case 'undo':step=Math.max(0,step-1);quiz();break;
 case 'direct':phase=0;miss=0;quiz();break;
 case 'written':complete();break;
 case 'dress':dress();break;
 case 'wear':S.suit=wear;S.color=choice;world.reset();home();sparkle();break;
 case 'slot':{let a=places(which);slot=a[(a.indexOf(slot)+1)%a.length];paint(which,false);break}
 case 'roof':design=Math.floor(design/3)*3+(design+1)%3;paint(which,false);break;
 case 'sign':design=(design+3)%9;paint(which,false);break;
 case 'place':place();break;
 case 'turn':world.turn();break;
 case 'custom':paint(selected.k);break;
 case 'again':festival();break;case 'parade':parade();break
 }
});
for(const ev of ['touchmove','gesturestart','contextmenu'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchstart',e=>{const x=e.touches[0].clientX;if(x<8||x>innerWidth-8)e.preventDefault()},{passive:false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause();else if(scene==='live'&&S.sound)music.play().catch(()=>{})});
window.addEventListener('pagehide',()=>music.pause());
try{world=town(stage,S,action);home()}catch(err){console.error(err);main.innerHTML='<section class="loading"><p class="card">まちを ひらけなかったよ<br>Safariで もういちど ひらいてね<a href="../">もどる</a></p></section>'}
