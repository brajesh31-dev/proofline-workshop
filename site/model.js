const IDS=['library','gallery','notice'];
export const THRESHOLDS=Object.freeze({aa:4.5,aaLarge:3,aaa:7,aaaLarge:4.5});
export const MAX_RECORDS=6;
export function normalizeHex(v){if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v.trim()))throw Error('Use # followed by six hexadecimal digits');return v.trim().toLowerCase();}
export function channels(v){const h=normalizeHex(v);return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));}
export function luminance(v){const [r,g,b]=channels(v).map(n=>{const x=n/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});return .2126*r+.7152*g+.0722*b;}
export function contrast(fg,bg){const a=luminance(fg),b=luminance(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);}
export function repair(fg,bg,threshold){
 if(![3,4.5,7].includes(threshold))throw Error('Unsupported threshold');
 const original=normalizeHex(fg);normalizeHex(bg);const base=channels(original);
 const color=rgb=>'#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join('');
 let best=null;
 for(const endpoint of [0,255])for(let step=0;step<=255;step++){
  const rgb=base.map(n=>Math.round(n+(endpoint-n)*step/255)),hex=color(rgb),ratio=contrast(hex,bg);
  if(ratio<threshold)continue;const distance=rgb.reduce((sum,n,i)=>sum+(n-base[i])**2,0);
  if(!best||distance<best.distance||distance===best.distance&&hex<best.hex)best={hex,ratio,distance};
 }
 return best;
}
const modes={nameMode:['missing','different','matching'],statusMode:['color','text'],headingMode:['skip','ordered'],keyboardMode:['missing','present']};
export function validateState(s){
 if(!s||typeof s.visibleLabel!=='string'||!s.visibleLabel.trim()||s.visibleLabel.length>60)throw Error('Invalid sample label');
 for(const [k,values] of Object.entries(modes))if(!values.includes(s[k]))throw Error('Invalid pattern metadata');
 normalizeHex(s.foreground);normalizeHex(s.background);return s;
}
export function validate(data){
 if(data?.schema!=='proofline-fixtures-v1'||data.synthetic!==true||!Array.isArray(data.fixtures)||data.fixtures.length!==3)throw Error('Invalid fictional fixtures');
 return IDS.map(id=>{const s=data.fixtures.find(s=>s?.id===id);if(!s||!['title','description'].every(k=>typeof s[k]==='string'&&s[k].trim()&&s[k].length<=160))throw Error('Invalid fixture');return {...validateState(s)};});
}
export function evaluate(state,mode){
 validateState(state);const threshold=THRESHOLDS[mode];if(!threshold)throw Error('Invalid threshold mode');const ratio=contrast(state.foreground,state.background);
 const visible=state.visibleLabel, name=state.nameMode==='matching'?visible:state.nameMode==='different'?'Open item':'(none declared)';
 return [
 {id:'contrast',label:'Selected text contrast threshold',ok:ratio>=threshold,observed:ratio.toFixed(4)+':1; threshold '+threshold+':1 (comparison uses unrounded ratio)',reference:'WCAG 1.4.3 / 1.4.6'},
 {id:'name',label:'Visible label in declared name',ok:state.nameMode==='matching',observed:'Visible: '+visible+' · declared: '+name,reference:'WCAG 2.5.3 (simplified fixture rule)'},
 {id:'status',label:'Status has a text cue',ok:state.statusMode==='text',observed:state.statusMode==='text'?'Color plus “Available” text declared':'Color only declared',reference:'WCAG 1.4.1 (simplified fixture rule)'},
 {id:'heading',label:'Heading-level sequence',ok:state.headingMode==='ordered',observed:state.headingMode==='ordered'?'H1 → H2 → H3 declared':'H1 → H3 declared; review hierarchy',reference:'WAI technique G141 (review prompt)'},
 {id:'keyboard',label:'Keyboard action declaration',ok:state.keyboardMode==='present',observed:state.keyboardMode==='present'?'Keyboard equivalent declared; verify real operation':'No keyboard equivalent declared',reference:'WCAG 2.1.1 (metadata only)'}
 ];
}
export function saveRecord(records,state,mode){
 const findings=evaluate(state,mode),record={fixture:state.id,title:state.title,foreground:normalizeHex(state.foreground),background:normalizeHex(state.background),mode,nameMode:state.nameMode,statusMode:state.statusMode,headingMode:state.headingMode,keyboardMode:state.keyboardMode,findings:findings.map(x=>({...x}))};
 if(records.length>=MAX_RECORDS)throw Error('Notebook full');
 if(records.some(x=>['fixture','foreground','background','mode','nameMode','statusMode','headingMode','keyboardMode'].every(k=>x[k]===record[k])))throw Error('Duplicate proof');
 return [...records,record];
}
export function filtered(records,mode){return mode==='all'?records:mode==='review'?records.filter(r=>r.findings.some(f=>!f.ok)):mode==='clear'?records.filter(r=>r.findings.every(f=>f.ok)):records.filter(r=>r.fixture===mode);}
