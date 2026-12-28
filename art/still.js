import {build} from '../src/app.js';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const b=Uint8Array.from(atob(window.GLB),c=>c.charCodeAt(0)),q=new URLSearchParams(location.search),n=k=>+q.get(k);
new GLTFLoader().parse(b.buffer,'',g=>{const c=document.createElement('canvas');document.body.append(c);c.style.display='block';const v=build(c,g.scene);v.renderer.setPixelRatio(1);v.frame(n('w'),n('h'),{dx:n('dx'),dy:n('dy'),size:n('s')});v.draw(n('t')||1.2);window.DONE=1});
