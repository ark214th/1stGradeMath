import {software} from './cpu.mjs';
import {T,group,star,part,ball,dot,tube,box,bar,cookie,animal,shadow,palette,TAU,Batch,light} from './toys.mjs?v=5';
import {build,model,centers,gifts,buddy} from './village.mjs?v=5';
const clamp=(n,l,h)=>Math.min(h,Math.max(l,n)),mix=(a,b,t)=>a+(b-a)*t;
const V=T.Vector3;
export function town(canvas,S,action){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 const renderer=gl ? new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}) : software(canvas);
 const sc=new T.Scene(),batch=new Batch(sc),{sky,sun,rim}=light(sc);
 const cam=new T.OrthographicCamera(-7,7,5,-5,.1,130);
 const screen=new V(),aim={x:0,z:0,w:14},at={...aim},touches=new Map();
 let v,mode='town',focus,root,modelFn,quiz,aspect=1,scale=1,clock=0,last=0,hop=0,walk=null,target,night=false,show=0,spin=0,pinch=0,elapsed=0,first=true,selected,dirty=true;
 let picked=null,partyDistrict=-1,snack=null,stars=[],flying=[],paused=false;
 function reset(){v=build(S);root=v.world;flying=[];snack=null;dirty=true}
 reset();
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  aspect=w/h;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6,Math.sqrt(2000000/(w*h))));
  renderer.setSize(w,h,false);dirty=true
 }
 new ResizeObserver(resize).observe(canvas);resize();
 function camera(x,z,w,y=1.15,angle=.55){
  scale=w/canvas.clientWidth;
  cam.left=-w/2;cam.top=w/aspect/2;cam.right=-cam.left;cam.bottom=-cam.top;
  cam.position.set(x,y+Math.sin(angle)*58,z+Math.cos(angle)*58);cam.lookAt(x,y,z);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 }
 function point(x,y,z){
  screen.set(x,y,z).project(cam);return [(screen.x+1)*canvas.clientWidth/2,(1-screen.y)*canvas.clientHeight/2]
 }
 function look(x,z,w){Object.assign(aim,{x,z,w});if(first){Object.assign(at,aim);first=false}}
 function home(wide=false){if(mode==='live')hop=clock;mode='town';partyDistrict=-1;root=v.world;selected=null;walk=null;v.hero.position.set(0,.1,2.31);v.hero.rotation.y=0;look(0,0,wide?34:14.6);dirty=true}
 function close(o){
  const x=o.outer.position.x,z=o.outer.position.z;
  look(x,z,9);selected=o;hop=clock;
  walk={x:x+(x<0?1.37:-1.37),z:z+1.68,shop:o};
 }
 function find(d,k){return v.units.find(o=>o.d===d&&o.k===k)}
 function reward(d,k){
  reset();home();const o=find(d,k);if(!o)return;
  close(o);o.born=clock;at.x=o.x;at.z=o.z;at.w=13;
 }
 function preview(k,c,style){
  mode='preview';spin=0;root=group();const stage=group(root);shadow(stage,1.7);
  tube(stage,0xf889bc,0,-.2,0,1.95,.34);tube(stage,0xfffaf6,0,-.045,0,1.95,.15);
  for(let i=0;i<16;i++)dot(stage,i%2?0xffde62:0xfff5c4,1.94*Math.sin(i*TAU/16),-.17,1.94*Math.cos(i*TAU/16),.069);
  const display=group(root,0,.06,0,['castle','wheel'].includes(k)?.76:1.06);
  const fn=model(display,k,c,style%3,Math.floor(style/3));
  modelFn=t=>{display.rotation.y=.27*Math.sin(t*1.8)+spin;fn?.(t,true)};dirty=true
 }
 // Orthographic trays share the same physical space as the two mascots.
 function lesson(q,moves,open,animate=0){
  mode='lesson';root=group();const {a,b,sub}=q,large=Math.max(a,b),small=Math.min(a,b),p=sub?a-10:10-large;
  const left=sub?10-Math.max(0,moves-p):large+moves,right=sub?Math.max(0,p-moves):small-moves;
  const side=!sub&&a<b?-1:1;
  const l=sub&&moves>=p,done=moves>=(sub?b:p);
  const mascot=animal(group(root,-3.5*side,0,-1.50,.86),'bun',palette[S.color],S.suit);
  const other=animal(group(root,3.56*side,0,-1.50,.78),sub?'bear':'bun',0x37b9e3,sub?1:0);
  const seats=[],tops=[],chips=[];
  for(let row=0;row<2;row++){
   const x=(row?2.75:-2.75)*side,co=row?0x49bfe0:0xfb75a6;
   const base=group(root,x,0,.72);box(base,co,0,0,0,5.17,.35,2.44);box(base,0xffedc9,0,.18,0,5.03,.095,2.28);
   for(let j=0;j<10;j++){
    const u=j%5-2,z=(j<5?-.55:.55);
    tube(base,0xd2a784,u,.24,z,.444,.06);tube(base,0xf2d3b3,u,.273,z,.39,.035);
    if(j>=(row?right:left))continue;
    const o=group(base,u,.46,z),color=row||j>=large?0x27b8df:0xff548b;
    if(sub)cookie(o,0,0,0,1.04);
    else{let s=star(o,color,0,0,0,.414);s.rotation.x=-.88;dot(o,0xfff6b0,0,.082,.073,.083)}
    const active=!done&&(l?row===0:row===1);
    if(active&&j===(row?right:left)-1){part(o,'ring',0xffee45,0,-.085,0,.447).rotation.x=Math.PI/2;chips.push(o)}
    seats.push({x:x+u,y:.46,z:z+.72,active,o,j,row})
   }
   const lid=group(base,0,.55,0);box(lid,co,0,0,0,5.21,.54,2.43);box(lid,0xfff4ee,0,.28,0,.55,.04,2.44);star(lid,0xffd957,0,.37,0,.57).rotation.x=-1;
   lid.visible=!open;tops.push(lid)
  }
  const token=seats.find(s=>s.row===0&&s.j===left-1);
  const start=clock;
  let take;
  if(animate===1&&sub){take=group(root);cookie(take,0,0,0)}
  const xx=picked?.x??(sub&&moves>p?-2.75+left%5-2:2.75*side+right%5-2),zz=picked?.z??(.72+((sub&&moves>p?left:right)<5?-.55:.55));
  picked=null;
  modelFn=t=>{
   mascot.pose(t,.28,animate===2);other.pose(t+.44,.35,animate===2);
   for(let o of chips)o.position.y=.51+.067*Math.sin(t*7);
   const f=Math.min(1,(t-start)*3.8);
   if(animate===1){
    if(take){take.position.set(mix(xx,3.6,f),.44+1.64*Math.sin(f*Math.PI),mix(zz,-1.6,f));take.visible=f<1}
    else if(token){token.o.position.set(mix(xx+2.75*side,token.x+2.75*side,f),.46+Math.sin(f*Math.PI)*1.48,mix(zz,token.z,f)-.72)}
   }
  };
  quiz={seats,open,done};dirty=true
 }
 function play(){home();mode='live';show=clock;elapsed=0;at.w=11;at.z=1;at.x=0}
 function burst(o){
  o.jump=clock;
  for(let j=0;j<10;j++){
   const a=j*TAU/10,s=star(v.moving,palette[j%6],o.outer.position.x,1.2,o.outer.position.z,.113);
   flying.push({s,a,base:s.position.clone(),time:clock})
  }
 }
 function frame(ms){
  requestAnimationFrame(frame);
  if(paused||(!dirty&&ms-last<(renderer.cpu?47:31)))return;
  const dt=Math.min(.16,(ms-last)/1000);clock+=mode==='live'?Math.min(.5,(ms-last)/1000):dt;last=ms;
  let t=clock;
  if(mode==='lesson'){
   const w=Math.max(11.86,aspect*5.45);
   camera(0,.06,w,.92,.87);modelFn(t)
  }else if(mode==='preview'){
   camera(0,0,Math.max(5.1,aspect*5.76),1.33,.36);modelFn(t)
  }else{
   const live=mode==='live';
   if(live){
    const u=clock-show;elapsed=u;
    if(u>23.9){show=clock;action('finished');return}
    look(0,u<7?0:2,u<4?10:u<8?16:u<17?13:34)
   }
   const moving=walk!=null;
   if(walk){
    const pos=v.hero.position,x=walk.x-pos.x,z=walk.z-pos.z,r=Math.hypot(x,z);
    if(r<.13){
     const k=walk.shop?.type;
     if(['bread','cake','dome','tower','ribbon','boutique'].includes(k)){
      snack?.removeFromParent();snack=group(v.hero,0,.76,.85,.76);snack.end=t+3;
      if(k==='ribbon'||k==='boutique'){star(snack,0xffb633,0,0,0,.4);action('snack','キラキラ みつけた！')}
      else{cookie(snack,0,0,0);snack.rotation.x=1.15;action('snack','おやつ もらったよ！')}
     }
     walk=null;v.hero.rotation.y=0;hop=t}
    else{const f=Math.min(1,dt*5.5/r);pos.x+=x*f;pos.z+=z*f;v.hero.rotation.y=Math.atan2(x,z)}
   }
   const a=1-Math.exp(-dt*5.2);
   for(let k of ['x','z','w'])at[k]=mix(at[k],aim[k],a);
   const wide=clamp((at.w-14)/17,0,1);
   const w=at.w*Math.max(1,aspect*(.69+.035*wide));
   camera(at.x,at.z,w,1.17,.56+wide*.245);
   if(live)t=elapsed;
   if(snack&&clock>snack.end){snack.removeFromParent();snack=null}
   v.update(t,live,moving?1:Math.max(0,1-(clock-hop)*1.3));
   if(live)v.friend.visible=false;else v.friend.visible=true;
   for(let o of v.units){
    if(partyDistrict>=0&&o.d===partyDistrict){o.g.position.y=.24*Math.abs(Math.sin(clock*4+o.x));o.g.rotation.z=.073*Math.sin(clock*4+o.z)}
    else if(o.jump==null){o.g.position.y=0;o.g.rotation.z=0}
    if(o.born!=null){let f=Math.min(1,(clock-o.born)*1.55);o.outer.scale.setScalar(o.s*(.05+.95*f+.43*Math.sin(f*Math.PI)));if(f===1)delete o.born}
    if(o.jump!=null){let f=Math.min(1,(clock-o.jump)*1.6);o.g.rotation.z=.14*Math.sin(f*TAU*2)*(1-f);o.g.position.y=.31*Math.sin(f*Math.PI);if(f===1)delete o.jump}
   }
   flying=flying.filter(({s,a,base,time})=>{let f=clock-time;if(f>=1){s.removeFromParent();return false}
    s.position.copy(base).add(new V(1.9*f*Math.sin(a),3*f+Math.sin(f*3),1.9*f*Math.cos(a)));s.rotation.z=f*4;s.scale.setScalar(.18*(1-f));return true});
  }
  const dark=(night&&mode==='town')||mode==='live';
  if(mode==='town'||mode==='live'){
   v.lights.forEach((a,i)=>{const on=dark&&(mode!=='live'||elapsed>3*Math.hypot(a.x,a.z)/13);
    a.glow.visible=on;a.glow.scale.setScalar(.21+.042*Math.sin(t*4+i));});
  }
  if(dark){
   sky.color.setHex(0xa5acff);sun.color.setHex(0xffc5cf);rim.color.setHex(0x999cff);
   sky.intensity=1.24;sun.intensity=mode==='live'?1.35+.52*Math.cos(elapsed*6.28):1.02;
  }else{sky.color.setHex(0xfff6ff);sun.color.setHex(0xffedce);rim.color.setHex(0xb5ebff);sky.intensity=1.75;sun.intensity=1.92}
  if(mode==='town'||mode==='live')v.windows.forEach((o,i)=>o.tint=dark?(mode==='live'&&elapsed<3&&i/v.windows.length>elapsed/3?0x6d80b2:0xffce26):0xffdf80);
  batch.draw(root);renderer.render(sc,cam);dirty=false
 }
 function tap(x,y){
  if(mode==='lesson'){
   if(!quiz.open){action('open');return}
   let hit=quiz.seats.filter(s=>s.active).find(s=>{let [u,v]=point(s.x,s.y,s.z);return Math.hypot(u-x,v-y)<.71/scale});
   if(hit){picked=hit;action('take')}else if(!quiz.done)action('point');
   return
  }
  if(mode==='preview'){spin+=.91;return}
  if(mode!=='town')return;
  const near=(pos,h,r)=>{let [u,v]=point(pos.x,h,pos.z);return Math.hypot(x-u,y-v)*scale<r};
  if(near(v.hero.position,1.2,1.12)){hop=clock;action('hero');return}
  if(near(v.friend.position,.68,.61)){action('pet');hop=clock;return}
  const candidates=v.units.filter(o=>near(o.outer.position,1.17*o.s,1.14*o.s)).sort((a,b)=>b.z-a.z);
  const o=candidates[0];
  if(o){burst(o);if(o.d!=null&&o.k!=null)close(o);action('object',o);return}
  const X=at.x+(x-canvas.clientWidth/2)*scale,Z=at.z+((y-canvas.clientHeight/2)*scale-1.07*Math.cos(cam.rotation.x))/Math.sin(-cam.rotation.x);
  if(Math.hypot(X/13.6,Z/11.6)<1){walk={x:X,z:Z};action('walk')}
 }
 const dist=()=>{const [a,b]=[...touches.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(touches.size===1)target={x:e.clientX,y:e.clientY,drag:false};else{pinch=dist();target.drag=true}
 };
 canvas.onpointermove=e=>{
  const a=touches.get(e.pointerId);if(!a)return;
  const dx=e.clientX-a.x,dy=e.clientY-a.y;a.x=e.clientX;a.y=e.clientY;
  if(Math.hypot(a.x-target.x,a.y-target.y)>9)target.drag=true;
  if(!target.drag)return;
  if(mode==='preview'){spin+=dx*.014;return}
  if(mode!=='town')return;
  if(touches.size>1){let r=dist();if(r>5)aim.w=clamp(aim.w*pinch/r,7,39);pinch=r}
  else{aim.x=clamp(aim.x-dx*scale,-11,11);aim.z=clamp(aim.z-dy*scale*1.55,-10,10)}
 };
 canvas.onpointercancel=e=>touches.delete(e.pointerId);
 canvas.onpointerup=e=>{
  if(!touches.delete(e.pointerId)||touches.size||!target)return;
  if(!target.drag||mode==='lesson'){const r=canvas.getBoundingClientRect();tap(target.x-r.left,target.y-r.top)}
 };
 canvas.onwheel=e=>{if(mode==='town')aim.w=clamp(aim.w+Math.sign(e.deltaY)*2,7,39)};
 document.addEventListener('visibilitychange',()=>{paused=document.hidden;last=performance.now();touches.clear()});
 canvas.addEventListener('webglcontextrestored',()=>{dirty=true});
 home();requestAnimationFrame(frame);
 return {party:d=>partyDistrict=d,turn:()=>{spin+=1.25},home,reward,preview,lesson,play,reset,resize,night:b=>night=b,zoom:f=>aim.w=clamp(aim.w*f,7,39),district:d=>{home();look(...centers[d],13)},look}
}
