// Makes the logo, the share picture and the still pictures of the ship from the scene of the web page.
// pnpm add -D playwright-core sharp && node art/pictures.mjs <path of a Chromium>; git restore package.json pnpm-lock.yaml pnpm-workspace.yaml
import {execFileSync} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {chromium} from 'playwright-core';import sharp from 'sharp';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'pictures-')),out='public/images/',gold=['#fab52f','#fbbf45','#fdd98a'];
execFileSync('node_modules/.bin/esbuild',['art/still.js','--bundle','--minify','--log-level=error',`--outfile=${tmp}/still.js`]);
fs.writeFileSync(`${tmp}/i.html`,`<!doctype html><body style="margin:0;background:transparent"><script>window.STILL=1;window.GLB="${fs.readFileSync('public/hull.glb').toString('base64')}"</script><script src="still.js"></script>`);
const b=await chromium.launch({executablePath:process.argv[2],args:['--use-angle=metal','--enable-webgl','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const shot=async(w,h,dx,dy,s)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.goto(`file://${tmp}/i.html?w=${w}&h=${h}&dx=${dx}&dy=${dy}&s=${s}`);await p.waitForFunction('window.DONE',null,{timeout:20000});const i=await p.screenshot({omitBackground:true});await p.close();return i};
const sky=(w,h,stops)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x2="0" y2="1">${stops.map(([c,o])=>`<stop stop-color="${c}" offset="${o}"/>`).join('')}</linearGradient></defs><path fill="url(#g)" d="M0 0h${w}v${h}H0z"/></svg>`);
await sharp(await shot(1800,1000,.412,.06,.8)).webp({quality:82}).toFile(out+'still.webp');
await sharp(await shot(900,1100,.02,.1,.8)).webp({quality:82}).toFile(out+'still-tall.webp');
const logo=await sharp(sky(2048,2048,[[gold[1],0],[gold[1],1]])).composite([{input:await shot(2048,2048,.02,.005,.9)}]).png().toBuffer();
await sharp(logo).resize(1024).png({compressionLevel:9}).toFile(out+'logo.png');await sharp(logo).resize(180).png().toFile(out+'touch-icon.png');
const font=fs.readFileSync('public/fonts/bricolage.woff2').toString('base64'),wide=async(w,h,dx,dy,s,css,file)=>{const ship=(await shot(w,h,dx,dy,s)).toString('base64'),p=await b.newPage({viewport:{width:w,height:h}});
 await p.setContent(`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font});font-weight:200 800;font-stretch:75% 100%}body{margin:0;width:${w}px;height:${h}px;background:url(data:image/png;base64,${ship}),linear-gradient(${gold[0]},${gold[1]} 40%,${gold[2]} 66%);color:#16324f;font-family:B}h1{position:absolute;margin:0;width:min-content;font-weight:800;font-stretch:75%;line-height:.84;letter-spacing:-.012em}p{position:absolute;margin:0;font-weight:700;white-space:nowrap}${css}</style><h1>Second Voyage</h1><p>Old PC games, setting out again.</p>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await sharp(await p.screenshot()).toFile(file)};
await wide(1200,630,.46,.03,.9,'h1{left:72px;top:58px;font-size:150px}p{left:74px;top:338px;font-size:30px}',out+'share.jpg');
await wide(1600,520,.52,.03,.92,'h1{left:90px;top:52px;font-size:150px}p{left:92px;top:326px;font-size:32px}','art/banner.png');
await b.close();fs.rmSync(tmp,{recursive:true});
