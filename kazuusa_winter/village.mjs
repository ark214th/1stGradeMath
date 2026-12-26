import {T,group,part,ball,dot,box,tube,star,animal,pine,shadow,house,lamp,snowman,cake,ride,bow,palette,TAU,bar} from './toys.mjs?v=5';
export const districts=['おかしの まち','おしゃれどおり','ゆきあそびの もり','ゆめの ゆうえんち'];
export const gifts=[
 'ケーキやさん: cake,こねこの パティシエ:cat,いちごの がいとう:lamp,パティシエの ふく:d1,パンやさん:bread,こぐまの おきゃくさん:bear,キャンディの き:candy,ココアやさん:dome,おかしの くるま:cart,ケーキタワー:tower',
 'リボンの おうち:ribbon,おしゃれな きつね:fox,リボンの アーチ:arch,プリンセスドレス:d2,ようふくやさん:boutique,こねこの モデル:cat,おはなの き:flower,ぬいぐるみやさん:dome,おしゃれな くるま:cart,プリンセスじょう:castle',
 'ゆきだるま:snow,スケート ペンギン:penguin,ゆきの がいとう:lamp,イヤーマフの ふく:d3,こおりの おうち:ice,しろくまさん:bear,ゆきの ツリー:pine,スケートリンク:rink,ゆきの きしゃ:sled,こおりの おしろ:castle',
 'メリーゴーラウンド:ride,うさぎの アイドル:bun,ほしの アーチ:arch,アイドルドレス:d4,チケットやさん:ticket,ダンサーの こねこ:cat,きらきら ツリー:pine,ミニステージ:stage,にじいろ きしゃ:train,かんらんしゃ:wheel'
].map(s=>s.split(',').map(v=>v.replace(': ',':').split(':')));
export const isDress=k=>/^d\d$/.test(k),buddy=k=>['cat','fox','bear','penguin','bun'].includes(k);
export const centers=[[-6.5,-5],[6.5,-5],[-6.5,5],[6.5,5]];
const W=0xfffcfa,H=0xffca46,P=0xff70a1;
export function model(g,k,c,style=0,sign=0){
 if(isDress(k)||buddy(k)){
  const a=animal(g,buddy(k)?k:'bun',c,isDress(k)?Number(k[1]):k==='cat'?1:0);
  return (t,dance)=>a.pose(t,.44,dance)
 }
 if(['wheel','cart','sled','ride','train'].includes(k))return ride(g,c,k);
 if(k==='lamp')lamp(g,c);
 else if(k==='snow')snowman(g,c);
 else if(['pine','flower','candy'].includes(k)){
  pine(g,c,true);
  if(k!=='pine')for(let j=0;j<5;j++){let x=Math.cos(j*1.257),z=Math.sin(j*1.257);dot(g,k==='flower'?P:W,x*.83,.64,z*.83,.196);dot(g,H,x,.64,z,.09)}
 }else if(k==='tower')cake(g,c,4);
 else if(k==='arch'){
  for(let i of [-1,1])lamp(group(g,i*.88,0,0),c);
  bar(g,c,-.88,1.99,0,.88,1.99,0,.1);bow(g,c,0,2.13,0,1.06)
 }else if(k==='stage'||k==='rink'){
  tube(g,c,0,.1,0,1.46,.2);tube(g,k==='rink'?0x94e4ff:W,0,.21,0,1.38,.06);
  for(let i=-2;i<=2;i++)star(g,H,i*.54,.45,-.86,.17);
  const a=animal(g,k==='rink'?'penguin':'bun',c,3);a.scale.setScalar(.49);
  return t=>{a.pose(t,1,k==='stage');a.position.set(.8*Math.sin(t),.24,.53*Math.cos(t));a.rotation.y=.7*Math.cos(t)}
 }else house(g,c,k,style,k==='ribbon'&&!sign?1:sign);
}
function lots(d){
 const x=d%2?1:-1,z=d<2?-1:1;
 return [[5.25,4.03],[6.72,2.12],[2.42,6.16],[1.3,8.1],[9.02,3.69],[6.86,5.62],[9.9,1.3],[4.84,7.46],[7.83,8.89],[9.27,7.12]].map(([a,b])=>[a*x,b*z])
}
export function build(S){
 const world=group(),land=group(world),moving=group(world),units=[],motions=[],people=[],windows=[],smokes=[],bulbs=[];
 const count=S.paint.flat().length;
 let seed=123;const rand=()=>((seed=16807*seed%2147483647)/2147483647);
 function obj(x,z,s,k,meta={},r=1){
  const outer=group(land,x,.075,z,s),g=group(outer);shadow(outer,r);
  const o={outer,g,type:k,x,z,s,...meta};units.push(o);return o
 }
 function tree(x,z,s,c,lit=false){
  const o=obj(x,z,s,'tree');pine(o.g,c,lit);return o
 }
 // Snow globe base, frosted rim and cobble paths.
 for(let [y,s,c] of [[-.62,1,0x91b7e3],[-.32,1.005,0xffb2cb],[-.15,1,0xe2f3ff]]){
  part(land,'tube',c,0,y,0,15.4*s,.41,13.48*s)
 }
 for(let i=0;i<68;i++){
  const a=i*TAU/68;ball(land,0xeffaff,14.95*Math.cos(a),-.16,13.08*Math.sin(a),.96,.32,.98);
  if(i%2===0)tree(13.49*Math.cos(a),11.83*Math.sin(a),.56+rand()*.58,[0x2fbaaf,0x72bbdb,0xaa91dc][i%3])
 }
 for(let i=0;i<80;i++){
  const a=i*TAU/80;ball(land,0xffdac9,8.45*Math.cos(a),.055,5.64*Math.sin(a),.79,.028,.51)
 }
 for(let i=-16;i<=16;i++){
  ball(land,0xffdfd7,i*.691,.06,Math.cos(i*.44)*.4,.57,.025,.72);
  ball(land,0xffedd4,Math.sin(i*.58)*.56,.058,i*.615,.71,.024,.58)
 }
 for(let j=0;j<115;j++){
  let x=rand()*23-11.5,z=rand()*18-9;
  if(Math.hypot(x,z)<3)continue;
  dot(land,j%3?0xc0d9ee:W,x,.073,z,.098,.028,.068)
 }
 // The five lanterns fill immediately, even on days with just one problem.
 const row=[];
 for(let i=-2;i<=2;i++){
  let a=star(land,H,i*.36,.33+.052*i*i,3.37,.153);
  a.rotation.x=-.46;row.push(a)
 }
 const center=tree(0,-1.83,1.55,0x24ad96,true);center.type='magic';
 for(let i=0;i<40;i++){
  const a=i*2.41,y=.44+i*.051,r=1.02-(y-.42)*.325;
  bulbs.push(dot(center.g,i<count?H:0xe1f9ff,r*Math.cos(a),y,r*Math.sin(a),.068))
 }
 for(let i of [-1,1]){
  const o=obj(i*4.12,.18,1.03,i<0?'home':'snow');
  if(i<0){house(o.g,0xf5759e,'ribbon',0,1);smokes.push([-3.26,2.75,-.32])}
  else snowman(o.g,0x659fed);
  tree(i*5.6,.61,.86,i===1?0x53bba5:0x64c4de,true);
  tree(i*2.72,-1.51,.78,i===1?0x7bcaba:0x8da4da);
  lamp(obj(i*2.52,1.99,.78,'light').g,i===1?P:0x6c91d8);
  for(let j=0;j<5;j++){
   const x=i*(3.37+j*.48);box(land,0xf1af91,x,.385,1.93,.135,.65,.14);dot(land,W,x,.727,1.93,.116)
  }
  box(land,0xfdcbad,i*4.34,.41,1.92,2,.12,.11);
  for(let j=0;j<4;j++){let gift=group(land,i*(1+j*.32),.31,-.81+rand()*.55,.75);box(gift,palette[(j+2)%6],0,0,0,.53,.5,.5);box(gift,W,0,.01,0,.084,.51,.515);bow(gift,H,0,.31,0,.38)}
 }
 for(let i=0;i<14;i++){
  let a=TAU*i/14;ball(land,0xa0ddf6,3.86+1.78*Math.cos(a),.087,1.02*Math.sin(a),.32,.041,.32)
 }
 for(let d=0;d<4;d++){
  const spots=lots(d),order=S.order[d];
  for(let j=0;j<10;j++){
   const k=order.indexOf(j),[x,z]=spots[j];
   if(k<0||k>=S.paint[d].length){
    if([4,7,9].includes(j)){tree(x,z,.78+rand()*.39,[0x5cbbab,0x95b5f0,0xf1a0c1][j%3],j===7)}
    else if(j===0){
     const h=obj(x,z,.96,'lot',{d});tube(h.g,0xf7c4b0,0,.38,0,.088,.76);box(h.g,palette[d],0,.86,0,1.43,.71,.18);star(h.g,H,0,.87,.128,.3)
    }
    continue
   }
   const kind=gifts[d][k][1],c=palette[S.paint[d][k]],style=S.design[d][k]||0;
   let s=buddy(kind)?.59:isDress(kind)?.48:['train','cart','sled'].includes(kind)?.78:kind==='wheel'?.96:.89;
   const o=obj(x,z,s,kind,{d,k},buddy(kind)?.68:1.38);
   o.g.rotation.y=(d%2?-1:1)*.16;
   const fn=model(o.g,kind,c,style%3,Math.floor(style/3));
   if(fn)motions.push([o,fn]);
   if(buddy(kind)){people.push(o);o.goal=spots[order[0]]}
   if(['bread','cake','dome','ribbon','ice','boutique','ticket'].includes(kind))smokes.push([x+.71,2.4,z-.4]);
   if(!fn&&style>=3)for(let j=-1;j<=1;j++)dot(o.g,style>=6?H:P,j*.35,.26,1.26,.105)
  }
 }
 land.traverse(o=>{if(o.kind&&[0xffdf69,0xffdc64,0xffdf73].includes(o.tint))windows.push(o)});
 const lights=[];
 for(let o of units){
  if(!['light','lamp','home','arch','tree','magic','lot'].includes(o.type)&&o.d==null)continue;
  const glow=dot(o.outer,H,0,2.45,0,.23);glow.visible=false;lights.push({glow,x:o.x,z:o.z})
 }
 const hero=group(moving,0,.1,2.31,1.03),bunny=animal(hero,'bun',palette[S.color],S.suit);shadow(hero,.74);
 const friend=group(moving,1.56,.1,1.76,.47),pet=animal(friend,'penguin',0x83cbff);shadow(friend,.75);
 const clouds=smokes.map(([x,y,z])=>[group(moving,x,y,z),[0,1,2].map(()=>null)]);
 clouds.forEach(([p,a])=>a.forEach((_,i)=>a[i]=dot(p,0xfff3ec,0,0,0,.16)));
 const danceTeam=[];
 for(let j=0;j<6;j++){
  const a=animal(moving,['cat','bun','bear','penguin','fox','bun'][j],palette[j],j%4);a.scale.setScalar(.62);danceTeam.push(a)
 }
 function update(t,live,jump){
  const time=live?t*1.34:t;
  const collected=S.n[S.d]-5*S.paint[S.d].length;
  row.forEach((g,i)=>{g.tint=live||i<collected?H:0xbad2f4;g.position.y=.33+.052*(i-2)**2+.046*Math.sin(3*t+i);g.rotation.z=.1*Math.cos(4*t+i)});
  for(let [o,fn] of motions)fn(time+o.x,live);
  for(let o of people){
   const a=(Math.cos(t*.94+o.x)+1)*.45;
   o.outer.position.x=o.x+(o.goal[0]-o.x)*a;o.outer.position.z=o.z+(o.goal[1]+1.3-o.z)*a;o.g.rotation.y=Math.sin(t*.94+o.x)*.75
  }
  clouds.forEach(([,a])=>a.forEach((o,i)=>{let f=(t*.42+i/3)%1;o.position.set(.3*f+.08*Math.cos(t+i),1.17*f,0);o.scale.setScalar(.03+.16*Math.sin(Math.PI*f))}));
  for(let i=0;i<bulbs.length;i++)bulbs[i].tint=i<count||live?((i+Math.floor(t*3))%4===0?0xfff797:palette[i%6]):0xfff9ed;
  bunny.pose(t,jump,live);pet.pose(t,.45,live);friend.rotation.y=-.52+Math.sin(t)*.25;
  for(let i=0;i<6;i++){
   const a=danceTeam[i];a.visible=live;
   if(live){a.position.set((i<3?i-3:i-2)*1.4,.13,2.5+Math.cos(t*1.57+i)*.8);a.pose(t+i*.25,1,true)}
  }
 }
 return {world,land,moving,hero,friend,units,update,windows,lights}
}
