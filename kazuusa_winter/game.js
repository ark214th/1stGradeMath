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
function view(name,html,s=''){
 scene=name;main.innerHTML='<section>'+html+'</section>';say(s)
}
const head=(left,right)=>'<header>'+left+right+'</header>';
const card=s=>'<div class="card">'+s+'</div>';
const nextGift=()=>S.paint[d].length<Math.floor(S.n[d]/5);
function home(){
 document.body.dataset.d=d;S.d=d;save();review=-1;n=S.n[d];const count=S.paint[d].length;
 const text=notice||(count===10?'かんせい！ おうちを さわってみて':count?'つぎは '+things[count]+'！':'ほしを ５こ あつめて<br>おうちを たてよう！');
 let land=S.paint[d].map((c,k)=>{
 const [x,y]=places[k];
 return `<button aria-label="${things[k]}" data-id="item${k}" class="house ${k===fresh?'land':''}" style="left:${x}%;top:${y}%;z-index:${Math.floor(y/10)};width:min(${k===9?22:k===4?11:16}cqw,${k===9?21:k===4?14:19}cqh)">${icon(d,k,c)}</button>`
 }).join('');
 view('home',head(btn('map','🗺 まちの ちず'),btn('settings','⚙ せってい'))+
 '<h1><small>かずうさの</small>ゆきまつり</h1><div class="row region">'+btn('prev','◀')+'<div class="pill">'+districts[d]+'　'+count+'/10</div>'+btn('next','▶')+'</div>'+trail(d,count)+land+
 (count?'<div class="pal">'+rabbit+'</div>':'<div class="host">'+rabbit+'<div class="speech">'+text+'</div></div>')+
 '<footer>'+ (count?'<div class="pill">'+text+'</div>':'')+
 btn('play',nextGift()?'🎁 あける':n===50?(total()===200?'おまつりへ！':'つぎの まちへ'):`<span class="stage">${n?'つづきから':'あそぶ'} ▶<small>${label(d)} ${num(n+1)}</small></span>`,'go')+'</footer>',text.replace('<br>',' '));
 notice='';fresh=-1
}
function map(){
 view('map',head(btn('home','◀ もどる'),'<div class="pill">⭐ '+total()+' / 200</div>')+card('<h2>ゆきの まち</h2><div class="grid">'+arr(4,i=>btn('district'+i,icon(i,S.paint[i].length===10?9:0,S.paint[i][0]??i)+districts[i]+'<small>'+label(i)+'　'+S.n[i]+'/50</small>',i===d?'chosen':''))+'</div><p>すきな まちを えらんでね</p>'))
}
function settings(){
 view('settings',head(btn('home','◀ もどる'),'<a href="../">ゲームいちらん</a>')+card('<h2>せってい</h2><div class="row">'+btn('sound','おと '+(S.sound?'あり':'なし'))+btn('voice','こえ '+(S.voice?'あり':'なし'))+'</div><p>'+label(d)+'　'+S.n[d]+' / 50</p>'+btn('list','ばんごうを みる')+'<small>おうちの方へ<br>紙に書いて「かいたよ！」で１問ずつ保存します。<br>同じ端末・ブラウザで続きを遊べます。</small>'))
}
function list(){
 view('list',head(btn('home','◀ まちへ'),'')+card('<h2>'+label(d)+'</h2><div class="review">'+arr(50,i=>i<=S.n[d]?btn('review'+i,i+1,i===S.n[d]?'go chosen':'blue'):'<span>'+(i+1)+'</span>')+'</div><p>おわった もんだいも できるよ</p>'))
}
function begin(i=-1){
 review=i; n=i<0?S.n[d]:i;q=sheets[d][n];step=miss=0;helped=false;
 skill=(q.sub?'s':'a')+(q.sub?q.b:Math.max(q.a,q.b));
 if(review<0&&S.writing[d])written();else problem()
}
const title=()=>head(btn('home','◀ まちへ'),'<div class="pill">'+(review>=0?'もういちど　':'')+label(d)+'　'+num(n+1)+'</div>'+btn('repeat','🔊 こえ'));
const eq=(ans='？')=>`<div class="eq"><span class="pink">${q.a}</span>${q.sub?'−':'＋'}<span class="cyan">${q.b}</span>＝${ans}</div>`;
const meter=()=>'<div class="stars">'+arr(5,i=>i<n%5?'<span class="gold">★</span>':'☆')+'</div>';
const phrase=()=>q.a+(q.sub?' ひく ':' たす ')+q.b+' は、いくつかな？';
function problem(msg=''){
 const guide=msg||((S.skill[skill]||0)>1?'ひとりで できるかな？':'いっしょに やってみよう！');
 view('quiz',title()+'<div class="card board">'+meter()+eq()+'<div class="guide">'+rabbit+btn('help','いっしょに やる','blue')+'</div><div class="keys">'+arr(10,i=>btn('ans'+(i+(q.sub?0:10)),i+(q.sub?0:10)))+'</div><div id="hint">'+guide+'</div></div>',msg||phrase())
}
function answer(v,el){
 if(v===q.result){
 if(!helped)S.skill[skill]=(S.skill[skill]||0)+1;
 if(review<0)S.writing[d]=true;
 save();written();sparkle();beep(960,.28)
 }else{
 miss++;helped=true;S.skill[skill]=0;
 if(miss>=2){step=0;blocks();return}
 el.disabled=true;el.classList.add('wrong');$('#hint').textContent='おしい！ もういちど やってみよう';say($('#hint').textContent)
 }
}
function written(){
 const praise=['やったね！','すてき！','ばっちり！','すごいね！','はなまる！'][n%5];
 view('write',title()+'<div class="card board">'+meter().replace('☆','<span class="gold">★</span>')+'<h2 class="pink">'+praise+' ★</h2><div class="hop">'+rabbit+'</div>'+eq('<span class="pink">'+q.result+'</span>')+'<p>✎ '+label(d)+' の '+num(n+1)+' に かこう</p>'+btn('written','かいたよ！','go')+'</div>',praise+' '+(n+1)+'ばんに かこう！')
}
function complete(){
 if(review>=0){list();return}
 S.writing[d]=false;S.n[d]++;save();
 if(nextGift())paint(S.paint[d].length);else begin()
}
// Addition fills a ten-frame. Subtraction empties the ones before taking from ten.
function blocks(){
 helped=true;
 const {a,b,sub}=q,large=Math.max(a,b),small=Math.min(a,b);
 const pivot=sub?a-10:10-large, goal=sub?b:pivot;
 const done=step===goal;
 const left=sub?10-Math.max(0,step-pivot):large+step;
 const right=sub?Math.max(0,pivot-step):small-step;
 const fromLeft=sub&&step>=pivot;
 const line=done?(sub?'のこった かずは いくつ？':'10 と '+right+' で いくつ？'):
 sub?(fromLeft?'10 から あと '+(goal-step)+'こ とろう':'みぎから '+right+'こ とって 10 に しよう'):
 'みぎから あと '+(goal-step)+'こ うつして 10 に しよう';
 function frame(l){
 const size=l?left:right;
 return '<div><div>'+size+'</div><div class="frames">'+arr(10,i=>{
 const active=!done&&l===fromLeft&&i<size;
 const fill=i<size?(l&&(sub||i<large)?'rose':'ice'):sub&&i<(l?10:pivot)?'gone':'';
 return `<button class="${fill} ${active&&i===size-1?'tap':''}" ${active?'data-id="take"':'disabled'}>${i<size?'★':fill?'×':''}</button>`
 })+'</div></div>'
 }
 view('blocks',title()+'<div class="card board">'+eq()+'<div class="row">'+frame(true)+frame(false)+'</div><p>'+line+'</p><div class="row">'+btn('undo','↺ もどす')+btn('back','こたえる',done?'go':'blue')+'</div></div>',line)
}
function paint(k,init=true){
 which=k;
 const edit=k<S.paint[d].length;
 if(init)choice=S.paint[d][k]??((k+d)%6);
 view('paint',(edit?head(btn('home','◀ もどる'),''):'')+card('<h2>'+(edit?'いろを かえる':'★ '+things[k]+' を ゲット！')+'</h2><div class="preview">'+icon(d,k,choice)+'</div><div>'+names[choice]+'いろ</div><div class="row">'+arr(6,i=>`<button aria-label="${names[i]}" data-id="color${i}" class="swatch ${i===choice?'chosen':''}" style="background:${colors[i]}">${i===choice?'✓':''}</button>`)+'</div>'+btn('place',edit?'きめた！':'まちに かざる！','go')),init?'すきな いろを えらんでね':names[choice]+'いろ');
 if(!edit&&init)sparkle(undefined,undefined,true)
}
function festival(){
 view('festival',card('<h2 class="pink">200こ あつまったよ！</h2><div class="row">'+arr(4,i=>'<div style="width:5em">'+icon(i,9,S.paint[i][9])+'</div>')+'</div>'+rabbit+'<p>ゆきの まちが かんせい！<br>さいごまで よく がんばったね！</p>'+btn('home','まちで あそぶ','go')),'ゆきまつりの はじまりだよ！ さいごまで よく がんばったね！');
 sparkle(undefined,undefined,true);
 for(let i=1;i<=6;i++)setTimeout(()=>{if(scene==='festival'){sparkle(innerWidth*Math.random(),innerHeight*Math.random(),true);beep(400+i*100,.35)}},i*500)
}
main.addEventListener('click',e=>{
 const el=e.target.closest('[data-id]');if(!el||!main.contains(el))return;
 const id=el.dataset.id,v=Number(id.match(/\d+$/)?.[0]);beep();
 if(id.startsWith('district')){d=v;home();return}
 if(id.startsWith('item')){paint(v);return}
 if(id.startsWith('color')){choice=v;paint(which,false);return}
 if(id.startsWith('review')){if(v<S.n[d])begin(v);else if(nextGift())paint(S.paint[d].length);else begin();return}
 if(id.startsWith('ans')){answer(v,el);return}
 switch(id){
 case 'prev':case 'next':d=(d+(id==='next'?1:3))%4;home();break;
 case 'home':home();break;
 case 'map':map();break;
 case 'settings':settings();break;
 case 'list':list();break;
 case 'voice':case 'sound':S[id]=!S[id];save();settings();if(id==='voice'&&S.voice)say('いっしょに あそぼう！');break;
 case 'repeat':{let on=S.voice;S.voice=true;say(last);S.voice=on;break}
 case 'play':
 if(nextGift())paint(S.paint[d].length);
 else if(S.n[d]===50){
 const next=S.paint.findIndex(a=>a.length<10);
 if(next<0)festival();else{d=next;home()}
 }else begin();break;
 case 'help':step=0;blocks();break;
 case 'take':{
 const r=el.getBoundingClientRect();step++;blocks();
 if(!q.sub){
 const dest=document.querySelectorAll('.frames')[0].querySelectorAll('.ice');
 const end=dest[dest.length-1],b=end.getBoundingClientRect();
 end.animate([{transform:'translate('+(r.left-b.left)+'px,'+(r.top-b.top)+'px) scale(1.2)'},{transform:'none'}],{duration:340,easing:'ease-out'});
 }else sparkle(e.clientX,e.clientY);
 break}
 case 'undo':step=Math.max(0,step-1);blocks();break;
 case 'back':miss=0;problem();break;
 case 'written':complete();break;
 case 'place':{
 const added=which===S.paint[d].length;
 S.paint[d][which]=choice;save();
 if(added&&S.paint.every(a=>a.length===10)){festival();break}
 fresh=which;home();
 const r=$('.land').getBoundingClientRect();sparkle(r.x+r.width/2,r.y+r.height/2,true);beep(840,.35);break
 }
 }
});
for(const ev of ['touchmove','gesturestart','contextmenu'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchstart',e=>{const x=e.touches[0].clientX;if(x<7||x>innerWidth-7)e.preventDefault()},{passive:false});
home();
