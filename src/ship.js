// The ship: Tripo's hull, and a mast, bowsprit, pennant and the sail, which is a floppy disk, made here.
import * as T from 'three';
export const C={navy:'#16324f',disk:'#1d3f66',deep:'#0e2438',cream:'#f6e8c8',coral:'#e85430',gold:'#f7b733',wood:'#8a5433',steel:'#c9d2d6',slot:'#4f6170'};
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,metalness:0,...o});
// How far the wind has pushed the sail out at x, y (both -1..1)
const belly=(x,y)=>.115*(1-x*x)*(1-.55*y*y)+.02*(1-y*y);
const H=.41; // half the sail
// A plate that follows the belly: outline with corners cut or round, from z0 to z1 in front of it
function plate(cx,cy,w,h,r,z0,z1,cut=0,nx=22,ny=14){
 const xs=[];for(let i=0;i<=nx;i++)xs.push(-w/2+w*i/nx);for(const k of[.12,.3,.55,.8,1]){xs.push(-w/2+r*k,w/2-r*k)}if(cut)xs.push(w/2-cut);xs.sort((a,b)=>a-b);
 const X=xs.filter((x,i)=>!i||x-xs[i-1]>1e-5),top=(x,c)=>{const e=w/2-Math.abs(x);if(c&&x>0&&w/2-x<c)return h/2-(c-(w/2-x));return e<r?h/2-r+Math.sqrt(Math.max(0,r*r-(r-e)*(r-e))):h/2};
 const pos=[],uv=[],ix=[],pt=(x,y,z)=>{const u=(cx+x)/H,v=(cy+y)/H;pos.push(cx+x,cy+y,belly(u,v)+z);uv.push(x/w+.5,y/h+.5);return pos.length/3-1};
 for(const[z,f]of[[z1,0],[z0,1]]){const g=X.map(x=>{const a=-top(x,0),b=top(x,cut);return[...Array(ny+1).keys()].map(j=>pt(x,a+(b-a)*j/ny,z))});for(let i=0;i<X.length-1;i++)for(let j=0;j<ny;j++){const a=g[i][j],b=g[i+1][j],c=g[i+1][j+1],d=g[i][j+1];f?ix.push(a,c,b,a,d,c):ix.push(a,b,c,a,c,d)}}
 const edge=[...X.map(x=>[x,-top(x,0)]),...[...Array(ny-1).keys()].map(j=>[w/2,-top(w/2,0)+(top(w/2,cut)+top(w/2,0))*(j+1)/ny]),...[...X].reverse().map(x=>[x,top(x,cut)]),...[...Array(ny-1).keys()].map(j=>[-w/2,top(-w/2,0)-2*top(-w/2,0)*(j+1)/ny])];
 for(let i=0;i<edge.length;i++){const p=edge[i],q=edge[(i+1)%edge.length];if(Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6)continue;const a=pt(...p,z0),b=pt(...q,z0),c=pt(...q,z1),d=pt(...p,z1);ix.push(a,b,c,a,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
export const TWO='M14 34C14 14 28 3 48 3c21 0 34 11 34 29 0 12-6 20-18 30L44 79h39v18H13V80l37-33c8-7 11-11 11-16 0-6-5-10-13-10-9 0-14 5-15 14z'; // the figure, 96 x 100
function label(){const c=document.createElement('canvas');c.width=1024;c.height=760;const g=c.getContext('2d');g.fillStyle=C.cream;g.fillRect(0,0,1024,760);g.fillStyle=C.coral;g.fillRect(0,0,1024,120);
 g.fillStyle='#e2cfa6';for(const y of[262,404,546,688])g.fillRect(70,y,884,9);g.save();g.translate(512-96*2.95,150);g.scale(5.9,5.75);g.lineJoin='round';g.strokeStyle=C.cream;g.lineWidth=9;g.stroke(new Path2D(TWO));g.fillStyle=C.navy;g.fill(new Path2D(TWO));g.restore();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function makeSail(){const s=new T.Group(),add=(g,m)=>{const o=new T.Mesh(g,m);o.castShadow=true;s.add(o);return o};
 const disk=mat(C.disk,{roughness:.62}),steel=mat(C.steel,{roughness:.42,metalness:.25});
 add(plate(0,0,.82,.82,.035,-.02,.02,.07),disk);
 add(plate(-.01,.267,.44,.286,.014,.014,.032),steel);add(plate(.085,.267,.095,.2,.01,.03,.0345),mat(C.slot));
 add(plate(0,-.142,.64,.475,.026,.014,.0285),mat('#ffffff',{map:label(),roughness:.9}));
 for(const x of[-.355,.355])add(plate(x,-.345,.05,.05,.006,.014,.0225,0,4,3),mat(C.deep));
 add(plate(0,.267,.44,.286,.014,-.032,-.014),steel);
 return s}
export function makeShip(hull){const g=new T.Group();hull.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});g.add(hull);
 const wood=mat(C.wood),cyl=(r0,r1,h,m,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(r0,r1,h,14),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
 cyl(.02,.031,1.14,wood,.02,.76,.012);cyl(.03,.03,.03,mat(C.gold),.02,1.335,.012);
 const bow=cyl(.012,.022,.36,wood,.56,.385,.012);bow.rotation.z=-1.05;
 const rig=new T.Group();rig.position.set(.045,.79,.012);const yard=(y,l)=>{const o=new T.Mesh(new T.CylinderGeometry(.017,.017,l,12),wood);o.rotation.x=Math.PI/2;o.position.set(0,y,0);o.castShadow=true;rig.add(o)};yard(.425,.92);yard(-.425,.86);
 const sail=makeSail();sail.rotation.y=Math.PI/2;sail.position.x=.012;rig.add(sail);g.add(rig);
 const P=new T.PlaneGeometry(.3,.13,14,1),a=P.attributes.position;for(let i=0;i<a.count;i++){const u=(a.getX(i)+.15)/.3;a.setY(i,a.getY(i)*(1-u))}
 const flag=new T.Mesh(P,mat(C.coral,{side:T.DoubleSide}));flag.castShadow=true;const pole=new T.Group();pole.position.set(.02,1.26,.012);flag.position.x=.165;pole.add(flag);g.add(pole);
 const base=a.array.slice();const wave=t=>{for(let i=0;i<a.count;i++){const u=(base[i*3]+.15)/.3;a.setZ(i,Math.sin(u*6-t*5)*.028*u)}a.needsUpdate=true;P.computeVertexNormals()};wave(0);
 return{ship:g,rig,pole,wave}}
