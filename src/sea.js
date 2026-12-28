// A low-poly sea: a jittered grid with flat faces, moved by a few swells.
import * as T from 'three';
export const swell=(x,z,t)=>.034*Math.sin(x*2.1+z*.7-t*1.1)+.022*Math.sin(x*-1.3+z*2.6-t*1.45)+.012*Math.sin(x*4.7+z*3.9-t*2);
export function makeSea(w,d,step,near,far,ox=0,oz=0){
 const nx=Math.round(w/step),nz=Math.round(d/step);let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647-.5;
 const P=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)P.push([-w/2+w*i/nx+rnd()*step*.6,-d/2+d*j/nz+rnd()*step*.6]);
 const n=nx*nz*6,pos=new Float32Array(n*3),col=new Float32Array(n*3),idx=new Uint32Array(n),a=new T.Color(near),b=new T.Color(far),c=new T.Color();let k=0;
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const q=j*(nx+1)+i,r=(i+j)%2?[q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2]:[q,q+nx+1,q+nx+2,q,q+nx+2,q+1];for(let f=0;f<2;f++){const v=1+rnd()*.1;for(let e=0;e<3;e++){idx[k]=r[f*3+e];c.copy(b).lerp(a,j/nz).multiplyScalar(v);col.set([c.r,c.g,c.b],k*3);k++}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.55}));m.receiveShadow=true;m.frustumCulled=false;const Y=new Float32Array(P.length);
 const move=(t,amp=1)=>{for(let i=0;i<P.length;i++){const r=Math.hypot(P[i][0]-ox,P[i][1]-oz);Y[i]=swell(P[i][0],P[i][1],t)*amp*(.12+.88*Math.min(1,r/1.5)**2)}for(let i=0;i<n;i++){const p=P[idx[i]];pos[i*3]=p[0];pos[i*3+1]=Y[idx[i]];pos[i*3+2]=p[1]}g.attributes.position.needsUpdate=true};move(0);g.computeBoundingSphere();return{sea:m,move}}
// Foam along the hull's waterline, h above its keel: the outline is cut out of the model itself
export function makeFoam(hull,h){const N=48,R=new Array(N).fill(0),A=new T.Vector3(),B=new T.Vector3();hull.updateWorldMatrix(true,true);const inv=hull.matrixWorld.clone().invert();
 const put=(x,z)=>{const k=Math.round((Math.atan2(z,x)/Math.PI/2+1)*N)%N;R[k]=Math.max(R[k],Math.hypot(x,z))};
 hull.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,I=o.geometry.index,m=inv.clone().multiply(o.matrixWorld);for(let i=0;i<I.count;i+=3)for(let e=0;e<3;e++){A.fromBufferAttribute(p,I.getX(i+e)).applyMatrix4(m);B.fromBufferAttribute(p,I.getX(i+(e+1)%3)).applyMatrix4(m);if((A.y-h)*(B.y-h)<0)A.lerp(B,(h-A.y)/(B.y-A.y)),put(A.x,A.z)}});
 for(let i=0;i<N;i++)if(!R[i]){let a=i,b=i;while(!R[(a+N)%N])a--;while(!R[b%N])b++;R[i]=-(R[(a+N)%N]+(R[b%N]-R[(a+N)%N])*(i-a)/(b-a))}
 const r=R.map(Math.abs),pos=[],ix=[];for(let i=0;i<=N;i++){const k=i%N,a=k/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a),w=.02+.014*Math.sin(k*Math.PI*2*9/N)+.012*Math.sin(k*Math.PI*2*5/N+1)+(c<-.8?.03:0);pos.push(c*r[k]*.93,0,s*r[k]*.93,c*(r[k]+w),0,s*(r[k]+w))}for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);return new T.Mesh(g,new T.MeshBasicMaterial({color:'#eefaf6',side:T.DoubleSide}))}
