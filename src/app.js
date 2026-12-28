// The ship at the top of the page. Without WebGL the still picture in style.css stays.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {makeShip} from './ship.js';
import {makeSea,makeFoam} from './sea.js';

const WATER=.165;            // how deep the hull lies, measured from its keel
const AZ=36*Math.PI/180;     // the camera looks at the bow from the side the sail turns to

export function build(canvas,hull,{alpha=true}={}){
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha,preserveDrawingBuffer:!!window.STILL});
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
 const s=new T.Scene();s.add(new T.HemisphereLight('#e8f6ff','#c79a72',1.9));
 const l=new T.DirectionalLight('#fff1d6',3.1);l.position.set(2.6,3,1.7);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-1.3,right:1.3,top:1.5,bottom:-1});l.shadow.bias=-.0004;l.shadow.normalBias=.008;s.add(l);
 const foam=makeFoam(hull,WATER),{ship,rig,pole,wave}=makeShip(hull);
 const boat=new T.Group();boat.add(ship);ship.position.y=-WATER;s.add(boat,foam);foam.position.y=.006;pole.rotation.y=Math.PI+.45;
 const {sea,move}=makeSea(26,9.4,.27,'#1583a0','#46b3bd',0,-.9);sea.rotation.y=Math.PI/2-AZ;sea.position.set(.9*Math.cos(AZ),0,.9*Math.sin(AZ));s.add(sea);
 const c=new T.PerspectiveCamera(20,1,.1,60),look=new T.Vector3(),aim={x:0,y:0},at={x:0,y:0};
 let W=0,H=0;
 // dx, dy: where on the canvas the ship stands, from -1 to 1. size: how much of the height it fills.
 const frame=(w,h,{dx,dy,size})=>{W=w;H=h;r.setSize(w,h,false);c.aspect=w/h;const D=1.42/(2*Math.tan(10*Math.PI/180)*size);c.userData={D,dx,dy};c.setViewOffset(w,h,-dx*w/2,-dy*h/2,w,h)};
 const draw=t=>{at.x+=(aim.x-at.x)*.05;at.y+=(aim.y-at.y)*.05;const{D}=c.userData,a=AZ-at.x*.16,e=(7+at.y*1.5)*Math.PI/180;look.set(.03,.56,.03);
  c.position.set(look.x+D*Math.cos(a)*Math.cos(e),look.y+D*Math.sin(e),look.z+D*Math.sin(a)*Math.cos(e));c.lookAt(look);
  boat.position.y=.014*Math.sin(t*1.15);boat.rotation.set(.03+.035*Math.sin(t*.8),0,.04+.03*Math.sin(t*1.15+.9));rig.rotation.y=.02+.03*Math.sin(t*.5);foam.scale.setScalar(1+.025*Math.sin(t*1.7));wave(t);move(t,1.5);r.render(s,c)};
 return{frame,draw,aim,renderer:r}}

const place=(w,h)=>w<832||w<=h?{dx:.02,dy:.1,size:Math.min(.8,1.16*w/h)}:{dx:Math.min(.5,.3+.14*(w/h-1)),dy:.06,size:.8};

async function start(){
 const box=document.querySelector('.scene');if(!box)return;
 const canvas=document.createElement('canvas');let v;
 const g=await new GLTFLoader().loadAsync('/hull.glb');v=build(canvas,g.scene);box.append(canvas);
 const fit=()=>{const w=box.clientWidth,h=box.clientHeight;v.renderer.setPixelRatio(Math.min(devicePixelRatio,2));v.frame(w,h,place(w,h))};fit();
 const calm=matchMedia('(prefers-reduced-motion:reduce)');let seen=true,id=0,t0=performance.now(),t=1.2;
 const tick=n=>{id=0;t+=Math.min(.05,(n-t0)/1000);t0=n;v.draw(t);if(seen&&!document.hidden&&!calm.matches)id=requestAnimationFrame(tick)};
 const go=()=>{if(!id){t0=performance.now();id=requestAnimationFrame(tick)}};
 new ResizeObserver(()=>{fit();v.draw(t)}).observe(box);
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)go()}).observe(box);
 document.addEventListener('visibilitychange',go);calm.addEventListener('change',go);
 if(matchMedia('(hover:hover)').matches)box.parentElement.addEventListener('pointermove',e=>{v.aim.x=e.clientX/innerWidth*2-1;v.aim.y=e.clientY/innerHeight*2-1});
 v.draw(t);box.classList.add('live');window.DONE=1;
}
start().catch(e=>{console.warn('The ship stays a picture:',e.message);window.DONE=1});
