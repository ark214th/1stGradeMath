import * as T from '../kanji_mahou/vendor/three.module.min.js';
export {T};
export const palette=[0xff6897,0x35c9ba,0xa578ee,0xff9e43,0x80ca52,0x589aef];
const W=0xfff9f5,P=0xff719d,B=0x673951,H=0xffc43d,M=0x31bea6,L=0xb48aff,S=0xf1fcff;
export const TAU=2*Math.PI;
const starShape=new T.Shape();
for(let i=0;i<10;i++){let a=i*Math.PI/5,r=i%2?.54:1;starShape[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
starShape.closePath();
const geo={ball:new T.SphereGeometry(1,12,9),bead:new T.SphereGeometry(1,8,6),box:new T.BoxGeometry(),tube:new T.CylinderGeometry(1,1,1,18),cone:new T.CylinderGeometry(.09,1,1,18),skirt:new T.CylinderGeometry(.5,1,1,20),ring:new T.TorusGeometry(1,.105,7,28),star:new T.ExtrudeGeometry(starShape,{depth:.22,bevelThickness:.08,bevelSize:.06,bevelSegments:2})};
export function group(parent,x=0,y=0,z=0,s=1){
 const o=new T.Object3D();parent?.add(o);o.position.set(x,y,z);o.scale.setScalar(s);return o
}
export function part(p,k,c,x,y,z,a,b=a,d=a){
 const o=group(p,x,y,z);o.scale.set(a,b,d);o.kind=k;o.tint=c;return o
}
export const ball=(p,...args)=>part(p,'ball',...args),dot=(p,...args)=>part(p,'bead',...args),box=(p,...args)=>part(p,'box',...args),tube=(p,c,x,y,z,r,h)=>part(p,'tube',c,x,y,z,r,h,r),star=(p,c,x,y,z,r)=>part(p,'star',c,x,y,z,r);
export function bar(p,c,x,y,z,X,Y,Z,r){
 let o=tube(p,c,(x+X)/2,(y+Y)/2,(z+Z)/2,r,Math.hypot(x-X,y-Y,z-Z));
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(X-x,Y-y,Z-z).normalize());return o
}
// Keep the animated hierarchy for picking and layout; issue one draw per primitive.
export class Batch{
 constructor(scene){this.scene=scene;this.mesh={};this.mat=new T.MeshStandardMaterial({roughness:.8});this.col=new T.Color()}
 draw(root){
  root.updateMatrixWorld(true);
  const lists={};root.traverseVisible(o=>{if(o.kind)(lists[o.kind]??=[]).push(o)});
  for(let k in geo){
   const l=lists[k]||[];let m=this.mesh[k];
   if(!l.length){if(m)m.count=0;continue}
   if(!m||m.instanceMatrix.count<l.length){
    if(m){this.scene.remove(m);m.dispose()}
    m=this.mesh[k]=new T.InstancedMesh(geo[k],this.mat,2**Math.ceil(Math.log2(l.length+12)));
    m.frustumCulled=false;this.scene.add(m)
   }
   m.count=l.length;
   l.forEach((o,i)=>{m.setMatrixAt(i,o.matrixWorld);m.setColorAt(i,this.col.setHex(o.tint))});
   m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true
  }
 }
}
export function light(scene){
 const sky=new T.HemisphereLight(0xfff6ff,0xf2caff,1.86),sun=new T.DirectionalLight(0xffedce,2.03),rim=new T.DirectionalLight(0xb5ebff,1.8);
 sun.position.set(-5,9,5);rim.position.set(2,4,-6);scene.add(sky,sun,rim);return {sky,sun,rim}
}
export function shadow(g,r=1,y=.02){return ball(g,0xb6c7e6,0,y,0,r,.035,r*.71)}
export function bow(p,c,x,y,z,s){
 let g=group(p,x,y,z,s);
 for(let i of [-1,1]){ball(g,c,i*.24,0,0,.27,.22,.13).rotation.z=i*.38;box(g,c,.14*i,-.23,0,.18,.27,.075).rotation.z=i*.44}
 ball(g,H,0,0,.08,.15);return g
}
export function face(g,r=1){
 for(const i of [-1,1]){
  ball(g,B,i*.29,-.02,.828,.079,.103,.052);
  dot(g,W,i*.29-.018,.013,.879,.028);
  ball(g,0xff9cac,i*.48,-.16,.757,.123,.062,.04);
 }
 dot(g,0xad5567,0,-.092,.884,.044,.033,.034);
 for(let i of [-1,1])bar(g,B,0,-.138,.875,.072*i,-.168,.866,.016);
}
export function animal(p,type='bun',c=P,dress=0){
 const g=group(p),body=group(g),head=group(body,0,1.43,0),arms=[],feet=[],ears=[];
 const fur=({cat:0xffc07b,bear:0xc6805b,penguin:0x566bad,fox:0xf68a41})[type]||W;
 for(let i of [-1,1]){
  let ear=group(head,.4*i,.5,0);ears.push(ear);ear.rotation.z=-i*.17;
  if(type==='bun'){ball(ear,fur,0,.36,0,.205,.57,.17);ball(ear,0xffb1c6,0,.37,.086,.113,.438,.11)}
  if(type==='cat'||type==='fox'){part(ear,'cone',fur,0,.1,0,.31,.59,.28);part(ear,'cone',P,0,.11,.12,.18,.36,.19)}
  if(type==='bear'){ball(ear,fur,0,.06,0,.29);ball(ear,0xffc699,0,.06,.13,.18)}
  feet.push(ball(g,fur,.32*i,.145,.13,.25,.15,.32));
  const hand=group(body,.5*i,.8,0);arms.push(hand);ball(hand,fur,0,-.12,.1,.185,.28,.2);
 }
 ball(body,c,0,.62,0,.609,.58,.52);
 if(dress>=2){
  part(body,'skirt',c,0,.54,0,.73,.57,.68);
  for(let j=0;j<14;j++)dot(body,j%2?0xffead8:W,.64*Math.cos(j*TAU/14),.28,.57*Math.sin(j*TAU/14),.14,.11,.14)
 }
 ball(body,W,0,.56,.45,.29,.28,.12);ball(body,c,0,.99,0,.676,.15,.584);
 star(body,H,0,.78,.612,.13);ball(body,W,0,.44,-.52,.22);
 ball(head,fur,0,0,0,.92,.74,.852);
 ball(head,W,0,-.13,.403,.75,.565,.47);face(head);
 if(type==='penguin')dot(head,H,0,-.11,.9,.142,.06,.103);
 if(type==='bun'||dress===1)bow(head,c,-.55,.49,.48,.68);
 if(dress===1){tube(head,W,0,.74,0,.48,.25);for(let i=-1;i<=1;i++)ball(head,W,i*.29,.92,.04,.31);dot(head,P,0,.84,.49,.1)}
 if(dress===2||dress===4){
  tube(head,H,0,.76,.27,.35,.17);
  for(let j=-1;j<=1;j++)star(head,j===0?H:0xffde83,j*.24,j===0?1:.91,.45,.146);
  for(let i of [-1,1])for(let j=0;j<3;j++)ball(body,0xffefff,i*(.66+j*.16),.66+j*.15,-.26,.2,.42,.12).rotation.z=-i*.7
 }
 if(dress===3){for(let i of [-1,1]){ball(head,c,i*.88,0,0,.18,.31,.32);star(head,H,i*.89,.02,.28,.12)}bow(body,c,0,.74,.57,.46)}
 if(dress===4){bar(body,H,.55,.41,.45,.97,1.36,.67,.046);star(body,0xff73c0,.98,1.4,.7,.25)}
 g.pose=(t,m=0,dance=false)=>{
  const a=Math.sin(t*(dance?Math.PI*4:9)),h=dance?Math.abs(a)*.28:m*Math.abs(a)*.23;
  head.rotation.x=-.245;body.position.y=.025*Math.sin(t*3)+h;body.rotation.z=dance?.13*a:m*.06*a;head.rotation.z=.055*Math.sin(t*2.4)+m*.08*a;
  for(let j=0;j<2;j++){arms[j].rotation.z=(j*2-1)*(.5+(dance?1.25+.7*a:m*.87));feet[j].position.y=.145+h+Math.max(0,(j?1:-1)*m*a*.17);ears[j].rotation.z=(1-j*2)*(.15+.075*Math.sin(t*4)+h*.7)}
 };return g
}
export function pine(g,c=M,lights=false){
 tube(g,0x925375,0,.57,0,.17,1.08);
 for(let i=0;i<3;i++){
  const r=1.02-i*.19,y=.88+i*.58;
  part(g,'cone',c,0,y,0,r,1.25,r);
  part(g,'cone',S,0,y+.18,0,r*.94,1.13,r*.94);
  for(let j=0;j<8;j++){
   const a=j*TAU/8+i;dot(g,S,Math.sin(a)*r*.75,y-.26,Math.cos(a)*r*.75,.22*r,.14,.22*r);
   if(lights)dot(g,[H,P,L,0xfff39d][(j+i)%4],Math.sin(a)*r*.96,y-.4,Math.cos(a)*r*.96,.099)
  }
 }
 if(lights)star(g,H,0,2.88,0,.34)
}
export function cookie(g,x,y,z,s=1){
 let o=group(g,x,y,z,s);tube(o,0xc7793e,0,0,0,.39,.14);tube(o,0xffc472,0,.061,0,.372,.084);
 for(let j=0;j<5;j++)dot(o,0x804737,.228*Math.sin(j*1.257),.108,.228*Math.cos(j*1.257),.055);
 dot(o,B,0,.107,0,.06);return o
}
function berry(g,x,y,z,r){
 const h=group(g,x,y,z,r);ball(h,0xff365c,0,0,0,.28,.35,.28);for(let i=-1;i<=1;i++){dot(h,M,.12*i,.31,0,.13,.08,.17);dot(h,0xffcd92,i*.11,0,.256,.025)}
}
export function cake(g,c,n=1){
 for(let j=0;j<n;j++){
  const h=group(g,0,j*.63,0,1-j*.19);
  tube(h,0xfca76b,0,.42,0,.98,.76);tube(h,c,0,.42,0,1,.21);tube(h,W,0,.8,0,1.02,.18);
  for(let i=0;i<12;i++){const a=i*TAU/12;dot(h,W,.92*Math.sin(a),.73,.92*Math.cos(a),.15,.18,.15);if(i%2===0)berry(h,.79*Math.sin(a),1,.79*Math.cos(a),.62)}
 }
 berry(g,0,.45+n*.57,0,.86)
}
function pane(p,x,y,z,lit){
 box(p,0xbd795d,x,y,z,.53,.64,.11);box(p,lit?0xffdf69:0x8ecde9,x,y,z+.061,.44,.54,.05);
 box(p,W,x,y,z+.093,.045,.55,.04);box(p,W,x,y,z+.093,.45,.045,.04);
 box(p,S,x,y-.33,z+.08,.62,.09,.22)
}
export function house(g,c,kind,style=0,sign=0){
 const tall=kind==='castle',cream=kind==='ice'?0xb2e8ff:0xffe6ba;
 box(g,cream,0,.81,0,2.46,1.62,1.93);box(g,c,0,.17,0,2.53,.25,2.01);
 for(let i of [-1,1]){
  pane(g,.824*i,.88,.991,true);
  const side=group(g,1.24*i,.04,0);side.rotation.y=i*Math.PI/2;pane(side,0,.82,0,false);
  box(g,W,1.18*i,.86,1,.135,1.59,.11)
 }
 box(g,0xa35d65,0,.54,1,.66,1.08,.16);box(g,c,0,.51,1.05,.53,.96,.13);ball(g,H,.164,.54,1.135,.055);dot(g,0xffefae,0,.8,1.123,.14);
 box(g,S,0,.09,1.22,.99,.18,.5);
 const chimney=group(g,.83,1.98,-.51);box(chimney,0xc16d6d,0,0,0,.36,1.05,.36);box(chimney,W,0,.55,0,.49,.14,.49);
 if(style===1||kind==='dome'){
  ball(g,c,0,1.77,0,1.58,.89,1.39);ball(g,S,0,1.91,0,1.49,.86,1.31)
 }else{
  for(let i of [-1,1]){
   const roof=group(g,i*.727,2.01,0);roof.rotation.z=-i*.57;
   box(roof,c,0,0,0,1.86,.33,2.55);box(roof,S,0,.195,0,1.9,.18,2.6);
   for(let j=0;j<6;j++)ball(roof,S,.84*i,.127,-1.04+j*.42,.22,.18,.25)
  }
  const tri=box(g,cream,0,1.51,.883,1.36,1.36,.155);tri.rotation.z=Math.PI/4
 }
 for(let i=-4;i<=4;i++){
  const x=i*.297,h=group(g,x,1.42,1.157);h.rotation.x=.34;
  box(h,i%2?W:c,0,0,0,.303,.107,.61);ball(h,i%2?W:c,0,-.05,.27,.153,.155,.091)
 }
 const logo=group(g,0,2.05,style===1||kind==='dome'?1.43:1.22,.85);
 if(kind==='cake'&&!sign)cake(group(logo,0,-.34,0,.46),P);
 else if(kind==='bread'&&!sign)for(let i=-1;i<=1;i++)ball(logo,0xf6a54c,i*.24,0,0,.27,.32,.24);
 else if(sign===1)bow(logo,c,0,0,0,1.04);
 else if(sign===2)cookie(logo,0,0,0,1.2).rotation.x=1.31;
 else star(logo,H,0,0,0,.44);
 if(sign===1)bow(g,c,0,1.23,1.54,.59);
 if(sign===2||style===2)for(let i=-3;i<=3;i++)dot(g,i%2?H:P,i*.36,1.12,1.46,.073);
 if(tall)for(let i of [-1,1]){
  tube(g,W,i*1.26,1.44,0,.48,2.88);part(g,'cone',c,i*1.26,3.37,0,.694,1.45,.694);star(g,H,i*1.26,4.18,0,.22);pane(g,i*1.26,2.23,.43,true)
 }
}
export function lamp(g,c){
 tube(g,B,0,.88,0,.064,1.76);tube(g,c,0,.14,0,.21,.28);ball(g,0xffdc64,0,1.82,0,.28,.36,.28);
 part(g,'cone',c,0,2.15,0,.36,.36,.36);dot(g,S,0,2.28,0,.157);bow(g,c,0,1.38,.07,.69)
}
export function snowman(g,c){
 ball(g,W,0,.48,0,.594,.56,.59);ball(g,S,0,1.24,0,.466);tube(g,c,0,.937,0,.447,.16);tube(g,c,0,1.69,0,.32,.25);
 dot(g,W,0,1.86,0,.13);dot(g,0xf48836,0,1.24,.454,.09,.08,.18);
 for(let i of [-1,1]){dot(g,B,i*.16,1.33,.434,.046);bar(g,0x834a47,i*.39,.62,0,i*.8,1.02,0,.047)}
}
export function ride(g,c,k){
 const rot=group(g);
 if(k==='wheel'){
  for(let i of [-1,1])bar(g,c,i*.87,0,.1,0,2.05,.1,.105);
  rot.position.y=2.05;part(rot,'ring',c,0,0,0,1.58);star(rot,H,0,0,.26,.39);
  const seats=[];
  for(let i=0;i<8;i++){let a=i*TAU/8,x=Math.sin(a)*1.58,y=Math.cos(a)*1.58;bar(rot,W,0,0,0,x,y,0,.042);let h=group(rot,x,y,.27);seats.push(h);ball(h,palette[i%6],0,-.1,0,.335,.23,.26);ball(h,W,0,.09,0,.29,.19,.233)}
  return t=>{rot.rotation.z=t*.24;seats.forEach(h=>h.rotation.z=-rot.rotation.z)}
 }
 if(k==='train'||k==='cart'||k==='sled'){
  box(rot,c,0,.43,0,1.85,.37,.87);box(rot,c,-.54,.95,0,.78,.92,.82);box(rot,W,-.54,1.46,0,1,.19,1.06);box(rot,0xffdf73,-.54,1,.435,.54,.52,.05);
  for(let j of [-1,1])for(let i of [-1,1]){tube(rot,B,.56*i,.25,.44*j,.27,.16).rotation.x=Math.PI/2;dot(rot,H,.56*i,.25,.53*j,.13)}
  if(k==='cart')cake(group(rot,.45,.55,0,.52),c);
  else{tube(rot,c,.43,.77,0,.38,.93).rotation.z=1.57;tube(rot,H,.637,1.16,0,.15,.49);star(rot,H,.97,.76,0,.19).rotation.y=1.57}
  return t=>{rot.position.x=Math.sin(t*.6)*1.32;rot.rotation.y=Math.cos(t*.6)<0?Math.PI:0}
 }
 tube(g,c,0,.16,0,1.33,.25);tube(g,H,0,1,0,.14,2);
 part(g,'cone',c,0,2.28,0,1.59,1.09,1.59);star(g,H,0,2.91,0,.25);
 const seats=[];
 for(let i=0;i<6;i++){let a=TAU*i/6,x=1.06*Math.cos(a),z=1.06*Math.sin(a);tube(rot,H,x,1.02,z,.045,1.58);seats.push(ball(rot,palette[i],.99*x,.69,.99*z,.29,.195,.32));dot(g,W,x*1.35,1.77,z*1.35,.154)}
 return t=>{rot.rotation.y=t*.7;seats.forEach((s,i)=>s.position.y=.72+.2*Math.sin(t*3+i))}
}
