import puppeteer from 'puppeteer-core';
import fs from 'fs';
const axe=fs.readFileSync('/home/claude/build/node_modules/axe-core/axe.min.js','utf8');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
for(const w of [375,768,1440]){const p=await b.newPage();await p.setViewport({width:w,height:900});await p.goto('http://localhost:4173/',{waitUntil:'networkidle0'});
await p.evaluate(()=>document.querySelectorAll('.reveal,.reveal-group').forEach(e=>e.classList.add('is-in')));await new Promise(r=>setTimeout(r,900));
await p.evaluate(axe);const r=await p.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag22aa','best-practice']}));
console.log(w,r.violations.length,r.violations.map(v=>v.id+':'+v.nodes.map(n=>n.target).join('|')).join('\n'));}
await b.close();
