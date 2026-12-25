const districts=['いちごの おか','ソーダの みずうみ','すみれの もり','おほしさま ひろば'];
const colors=['#ff799e','#53cdd3','#ae8af7','#ffa353','#81c965','#689cf4'];
const names=['いちご','ミント','ぶどう','みかん','メロン','ソーダ'];
const things=['おうち','もみのき','ゆきだるま','おみせ','がいとう','おともだち','ふうしゃ','そり','おおきな ツリー','おしろ'];
const signs=[['🍓','🍰','🐱','💗'],['🐚','🍹','🐧','🫧'],['🌷','🍇','🐻','🌸'],['⭐','🍩','🐥','🌙']];
const places=[[21,50],[37,55],[58,57],[77,50],[11,73],[48,78],[27,80],[66,80],[86,76],[49,48]];
const star=(x,y,r)=>`<path transform="translate(${x} ${y}) scale(${r/10})" d="M0-11 4-4 11-3 6 3 7 10 0 7-7 10-6 3-11-3-4-4Z" fill="#ffdc58" stroke="#e68365" stroke-width="1.6"/>`;
function icon(d,k,c){
 const col=colors[c], sign=signs[d];
 const box=(x,y,w,h,r=5,f=col)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
 const dot=(x,y,r,f='white')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const badge=(x,y,n,t)=>`<text x="${x}" y="${y}" font-size="${n}" stroke="none" text-anchor="middle">${t}</text>`;
 const win=(x,y)=>box(x,y,15,19,6,'#ffe790')+`<path d="M${x} ${y+9}h15m-7 -9v18" stroke-width="2"/>`;
 const cone=(x,y,w)=>`<path fill="${col}" d="M${x-w} ${y}q${w} -${w*2.7} ${2*w} 0Z"/>`+dot(x,y-w*1.3,5,'#ffda54');
 let v='';
 if([0,3,6,9].includes(k)){
 if(k===9)for(let x of [19,101])v+=box(x-14,47,28,60,6,'#ffefef')+cone(x,50,19)+win(x-8,60);
 v+=box(43,25,15,39,3)+box(24,57,72,52,8,'#fff1d8')+win(30,76)+win(75,76)+box(49,78,22,31,10)+dot(65,96,2,'#fff49c');
 v+=`<path fill="${col}" d="M14 66Q9 64 15 55L54 21Q60 16 66 21L105 55Q112 67 103 67Z"/><path d="M13 57L55 21Q60 17 67 22L106 57" stroke="white" stroke-width="9"/>`;
 if(k===3)for(let j=0;j<7;j++)v+=box(18+j*12,57,12,16,5,j%2?'#fff':col);
 if(k===6)v+='<g class="spin">'+[0,90,180,270].map(a=>`<path transform="rotate(${a} 60 51)" fill="#fff" d="M60 51V9H46L50 32Z"/>`).join('')+'</g>'+dot(60,51,7,'#ffcf58');
 else v+=k===9?star(60,40,16):badge(60,56,25,sign[k?1:0]);
 }else if(k===1||k===8){
 v=box(54,88,12,24,3,'#cc8a75');
 for(let i=0;i<3;i++){
 const y=98-25*i,w=43-8*i;
 v+=`<path fill="${col}" d="M60 ${y-48}l${w} 44q-12 12 -${w*2} 0Z"/><path stroke="#fff" stroke-width="7" d="M${60-w} ${y-4}Q60 ${y+7} ${60+w} ${y-4}"/>`;
 v+=dot(49,y-12,4,'#ffce61')+dot(72,y-14,5,'#ffaacb');
 }
 v+=k===8?star(60,13,12):dot(60,14,7);
 }else if(k===2){
 v=dot(60,83,28)+dot(60,46,24)+box(32,63,56,11)+box(39,17,42,15)+dot(59,12,8)+dot(52,46,2,col)+dot(68,46,2,col)+dot(60,53,3,'orange')+badge(60,98,21,sign[3]);
 }else if(k===4){
 v=box(55,47,10,62)+box(43,100,34,10)+box(41,25,38,41,12,'#fff2a0')+cone(60,32,20)+star(60,47,9);
 }else if(k===5){
 v=box(33,68,54,41,18)+badge(60,81,61,sign[2])+star(60,94,8);
 }else{
 v=box(30,58,27,32)+box(53,40,33,48,3,'#ffcb67')+box(65,40,9,46)+box(17,74,85,24,12)+`<path fill="none" stroke-width="6" d="M20 108H98Q113 108 112 94M35 98v10m50-10v10"/>`+star(45,81,10);
 }
 return `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="108" rx="49" ry="9" fill="#8989cb" opacity=".28"/><g fill="none" stroke="#805378" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${v}</g></svg>`;
}

function trail(d,count){
 const path='M 4 62 Q 12 58 21 58 T 37 61 Q 48 65 49 48 Q 48 65 58 63 T 77 58 Q 97 53 86 76 T 66 80 Q 52 73 48 78 T 27 80 Q 11 85 11 73 T 21 58';
 return `<svg class="trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <path d="${path}" stroke="white" opacity=".68" stroke-width="4"/>
 <path d="${path}" stroke="${colors[d]}" opacity=".29" stroke-width="3"/>
 <path d="${path}" stroke="white" stroke-dasharray=".45 1.6" stroke-linecap="round" stroke-width=".6"/></svg>`+
 places.map(([x,y],k)=>k<count?'':`<div class="spot ${k===count?'soon':''}" style="left:${x}%;top:${y}%">${k===count?'★':k===9?'♛':'✧'}</div>`).join('')
}
