// Orthographic depth-buffer renderer for browsers with WebGL disabled.
// Reads the same Three.js geometry, cameras and instance transforms.
import {T} from './toys.mjs';
export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:true}),vp=new T.Matrix4(),m=new T.Matrix4(),p=new T.Matrix4(),normal=new T.Matrix3(),color=new T.Color();
 let W,H,image,rgba,depth,verts=new Float32Array(4096);
 function setSize(w,h){
  let f=Math.min(1.4,Math.sqrt(580000/(w*h)));
  W=Math.round(w*f);H=Math.round(h*f);
  if(W===canvas.width&&H===canvas.height&&image)return;
  canvas.width=W;canvas.height=H;image=ctx.createImageData(W,H);
  rgba=new Uint32Array(image.data.buffer);depth=new Float32Array(W*H)
 }
 function triangle(i,j,k,r,g,b){
  const x=verts[i],y=verts[i+1],dx=verts[j]-x,dy=verts[j+1]-y,ex=verts[k]-x,ey=verts[k+1]-y,D=dx*ey-ex*dy;
  if(D>=-.002)return;
  const l=Math.max(0,Math.ceil(x+Math.min(0,dx,ex))),right=Math.min(W-1,Math.floor(x+Math.max(0,dx,ex))),
  top=Math.max(0,Math.ceil(y+Math.min(0,dy,ey))),bottom=Math.min(H-1,Math.floor(y+Math.max(0,dy,ey)));
  if(l>right||top>bottom)return;
  const z=verts[i+2],a=verts[j+2]-z,c=verts[k+2]-z,f=verts[i+3],df=verts[j+3]-f,ef=verts[k+3]-f;
  const du=ey/D,dv=-dy/D;
  for(let Y=top;Y<=bottom;Y++){
   let u=((l-x)*ey-(Y-y)*ex)/D,v=((Y-y)*dx-(l-x)*dy)/D,idx=Y*W+l;
   for(let X=l;X<=right;X++,idx++,u+=du,v+=dv){
    if(u<-.00001||v<-.00001||u+v>1.00001)continue;
    const zz=z+u*a+v*c;if(zz>=depth[idx])continue;depth[idx]=zz;
    const s=f+df*u+ef*v;
    rgba[idx]=0xff000000|(Math.min(255,s*b)<<16)|(Math.min(255,s*g)<<8)|Math.min(255,s*r)
   }
  }
 }
 function render(sc,cam){
  vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);depth.fill(5);rgba.fill(0);
  const dark=sc.children[0].intensity<1.5;
  for(const obj of sc.children){
   if(!obj.isInstancedMesh||!obj.count)continue;
   const geom=obj.geometry,A=geom.attributes.position.array,N=geom.attributes.normal.array,I=geom.index?.array;
   if(verts.length<A.length*1.34)verts=new Float32Array(A.length*2);
   for(let j=0;j<obj.count;j++){
    obj.getMatrixAt(j,m);p.multiplyMatrices(vp,m);
    const e=p.elements;
    if(Math.abs(e[12])>1+Math.abs(e[0])+Math.abs(e[4])+Math.abs(e[8])||Math.abs(e[13])>1+Math.abs(e[1])+Math.abs(e[5])+Math.abs(e[9]))continue;
    normal.getNormalMatrix(m);const a=normal.elements;
    obj.getColorAt(j,color);let rgb=color.getHex(),r=rgb>>16,g=(rgb>>8)&255,b=rgb&255;
    if(dark&&!(r>240&&g>170&&b<145)){r*=.56;g*=.57;b*=.86}
    for(let n=0,i=0;n<A.length;n+=3,i+=4){
     const x=A[n],y=A[n+1],z=A[n+2];
     verts[i]=(1+e[0]*x+e[4]*y+e[8]*z+e[12])*W/2;
     verts[i+1]=(1-e[1]*x-e[5]*y-e[9]*z-e[13])*H/2;
     verts[i+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
     const X=N[n],Y=N[n+1],Z=N[n+2],u=X*a[0]+Y*a[3]+Z*a[6],v=X*a[1]+Y*a[4]+Z*a[7],w=X*a[2]+Y*a[5]+Z*a[8];
     verts[i+3]=.777+(.282*Math.max(0,-.44*u+.786*v+.44*w)+.04*v)/Math.sqrt(u*u+v*v+w*w+.000001);
    }
    if(I)for(let i=0;i<I.length;i+=3)triangle(I[i]*4,I[i+1]*4,I[i+2]*4,r,g,b);
    else for(let i=0;i<A.length/3;i+=3)triangle(i*4,i*4+4,i*4+8,r,g,b)
   }
  }
  ctx.putImageData(image,0,0)
 }
 return {render,setSize,setPixelRatio(){},cpu:true}
}
