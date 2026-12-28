import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {validate,normalizeHex,channels,luminance,contrast,repair,evaluate,saveRecord,filtered,MAX_RECORDS,THRESHOLDS} from '../site/model.js';
const raw=JSON.parse(readFileSync(new URL('../site/data/fixtures.json',import.meta.url))),fixtures=validate(raw),f=fixtures[0];
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<t,`${a} vs ${b}`);
test('three explicitly fictional fixtures, validation rejects bad mode and hex/synthetic flags',()=>{assert.equal(fixtures.length,3);for(const mutate of [x=>x.synthetic=false,x=>x.fixtures[0].foreground='bad',x=>x.fixtures[1].nameMode='hidden',x=>x.fixtures[1].id='library']){const bad=structuredClone(raw);mutate(bad);assert.throws(()=>validate(bad));}});
test('strict six-digit opaque hex normalizes safely',()=>{assert.equal(normalizeHex(' #Aa10FF '),'#aa10ff');assert.deepEqual(channels('#aa10ff'),[170,16,255]);for(const x of ['#fff','red','#12345678','url(a)','<svg>'])assert.throws(()=>normalizeHex(x));});
test('W3C relative luminance anchor colors',()=>{near(luminance('#000000'),0);near(luminance('#ffffff'),1);near(luminance('#ff0000'),.2126);near(luminance('#00ff00'),.7152);near(luminance('#0000ff'),.0722);near(luminance('#0a0a0a'),(10/255)/12.92);});
test('contrast 1–21, symmetry and unrounded threshold',()=>{near(contrast('#ffffff','#000000'),21);near(contrast('#555555','#555555'),1);near(contrast('#777777','#ffffff'),4.478089453577214);assert.ok(contrast('#777777','#ffffff')<4.5);near(contrast('#a01234','#eff00f'),contrast('#eff00f','#a01234'));});
test('foreground repair returns already qualifying pair unchanged or nearest tested candidate',()=>{const r=repair('#000000','#ffffff',7);assert.equal(r.hex,'#000000');assert.equal(r.distance,0);const q=repair('#777777','#ffffff',4.5);assert.equal(q.hex,'#767676');assert.ok(q.ratio>=4.5);assert.equal(repair('#777777','#777777',7),null);});
test('bounded repair independently checked across 216 color/threshold combinations',()=>{
 const colors=['#000000','#ffffff','#777777','#aa55cc','#e2c4a8','#132563','#0f7a90','#994422','#4b4d20'];
 let count=0;for(const fg of colors.slice(0,8))for(const bg of colors)for(const t of [3,4.5,7]){
  const orig=channels(fg), candidates=[];
  for(let k=0;k<256;k++){for(const end of [0,255]){const rgb=orig.map(x=>Math.round((255-k)*x/255+k*end/255));const hex='#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join('');if(contrast(hex,bg)>=t)candidates.push({hex,distance:rgb.reduce((sum,x,i)=>sum+(x-orig[i])**2,0)});}}
  candidates.sort((a,b)=>a.distance-b.distance||a.hex.localeCompare(b.hex));const actual=repair(fg,bg,t);
  assert.equal(actual?.hex,candidates[0]?.hex);if(actual)assert.ok(actual.ratio>=t);count++;
 }assert.equal(count,216);
});
test('fixture evidence checks separate thresholds and metadata',()=>{assert.equal(evaluate(f,'aa').filter(x=>!x.ok).length,5);const improved={...f,foreground:'#000000',background:'#ffffff',nameMode:'matching',statusMode:'text',headingMode:'ordered',keyboardMode:'present'};assert.equal(evaluate(improved,'aaa').filter(x=>!x.ok).length,0);assert.equal(THRESHOLDS.aaLarge,3);assert.throws(()=>evaluate(f,'unknown'));});
test('notebook snapshot immutable, dedupes, capacity and filter',()=>{let records=[],s={...f};records=saveRecord(records,s,'aa');s.foreground='#000000';assert.equal(records[0].foreground,f.foreground);assert.throws(()=>saveRecord(records,f,'aa'));for(let i=1;i<MAX_RECORDS;i++)records=saveRecord(records,{...f,foreground:'#00000'+i},'aa');assert.equal(records.length,6);assert.throws(()=>saveRecord(records,fixtures[1],'aa'));assert.equal(filtered(records,'library').length,6);assert.equal(filtered(records,'gallery').length,0);assert.equal(filtered(records,'review').length,6);});
