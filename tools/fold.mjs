import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
for(const [w,h,n] of [[1440,900,'d'],[1366,768,'l'],[375,812,'m'],[820,1100,'t']]){
  const p=await b.newPage();await p.setViewport({width:w,height:h,isMobile:w<768,hasTouch:w<768,deviceScaleFactor:1});
  await p.goto('http://localhost:4173/',{waitUntil:'networkidle0'});await new Promise(r=>setTimeout(r,1800));
  const r=await p.evaluate(()=>{const g=s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().bottom):null};return {card:g('.hero-card'),strip:g('.strip'),h1lines:Math.round(document.querySelector('.hero h1').getBoundingClientRect().height/parseFloat(getComputedStyle(document.querySelector('.hero h1')).lineHeight))}});
  console.log(n,w+'x'+h,JSON.stringify(r));
  await p.screenshot({path:`screenshots/r4/fold-${n}.png`});await p.close();
}
await b.close();
