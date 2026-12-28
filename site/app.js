import {validate,normalizeHex,contrast,repair,evaluate,saveRecord,filtered,THRESHOLDS,MAX_RECORDS} from './model.js';
const $=id=>document.getElementById(id);
let fixtures=[],fixture=null,records=[],previous=null,ready=false,suggestion=null;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
const MODE_LABEL={aa:'AA normal',aaLarge:'AA large',aaa:'AAA normal',aaaLarge:'AAA large'};
function loadDefaults(f){
 fixture=f;$('fg').value=f.foreground;$('bg').value=f.background;$('name-mode').value=f.nameMode;$('status-mode').value=f.statusMode;$('heading-mode').value=f.headingMode;$('keyboard-mode').value=f.keyboardMode;$('mode').value='aa';$('visible-label').textContent=f.visibleLabel;$('fixture-desc').textContent=f.description;$('save-status').textContent='Fixture defaults loaded; saved proofs are unchanged.';render();
}
function state(){return {...fixture,foreground:normalizeHex($('fg').value),background:normalizeHex($('bg').value),nameMode:$('name-mode').value,statusMode:$('status-mode').value,headingMode:$('heading-mode').value,keyboardMode:$('keyboard-mode').value};}
function render(){
 if(!ready)return;let s;
 for(const id of ['fg','bg']){try{normalizeHex($(id).value);$(id).setAttribute('aria-invalid','false');}catch{$(id).setAttribute('aria-invalid','true');}}
 try{s=state();}catch{$('color-error').hidden=false;$('color-result').hidden=true;$('check-list').replaceChildren(el('p','Enter a valid color pair to evaluate this proof.'));$('comparison').textContent='Proof not evaluated.';$('save').disabled=true;suggestion=null;return;}
 $('color-error').hidden=true;$('color-result').hidden=false;
 const mode=$('mode').value,threshold=THRESHOLDS[mode],ratio=contrast(s.foreground,s.background),findings=evaluate(s,mode),before=evaluate(fixture,mode);
 $('sample-bg').setAttribute('fill',s.background);$('sample-fg').setAttribute('fill',s.foreground);$('sample-fg').querySelector('path').setAttribute('stroke',s.foreground);
 $('ratio').textContent=ratio.toFixed(3)+':1';$('ratio-status').textContent=(ratio>=threshold?'Meets':'Below')+' selected '+threshold+':1 threshold (unrounded comparison).';
 suggestion=repair(s.foreground,s.background,threshold);
 $('repair-result').textContent=suggestion?suggestion.hex===s.foreground?'Current pair already meets the selected threshold.':'Nearest candidate on the two tested color paths: '+suggestion.hex+' · '+suggestion.ratio.toFixed(4)+':1.':'No candidate toward black or white meets this threshold for the selected background.';
 $('apply-repair').disabled=!suggestion||suggestion.hex===s.foreground;
 const initial=before.filter(f=>!f.ok).length,current=findings.filter(f=>!f.ok).length;
 $('comparison').textContent='Initial '+initial+' / '+current+' current review findings at the same selected threshold. This is not a compliance rating.';
 $('check-list').replaceChildren(...findings.map(f=>{const row=el('article',undefined,'check'),heading=el('div',undefined,'check-heading'),badge=el('strong',f.ok?'Meets fixture rule':'Review finding',f.ok?'badge ok':'badge review');heading.append(el('h4',f.label),badge);row.append(heading,el('p',f.observed),el('small',f.reference));return row;}));
 $('save').disabled=records.length>=MAX_RECORDS;
}
function notebook(){
 const visible=filtered(records,$('filter').value);
 $('count').textContent=records.length+' of '+MAX_RECORDS+' proofs recorded · '+visible.length+' visible';
 $('empty').hidden=visible.length>0;$('empty').textContent=records.length?'No saved proofs match this filter.':'Record a proof in the bench to begin.';
 $('records').replaceChildren(...visible.map(r=>{const card=el('article',undefined,'record'),n=r.findings.filter(f=>!f.ok).length,remove=el('button','Remove proof');
 remove.setAttribute('aria-label','Remove '+r.title+' '+r.foreground+' on '+r.background+' '+MODE_LABEL[r.mode]);
 const findings=el('ul');for(const f of r.findings)findings.append(el('li',(f.ok?'Meets fixture rule: ':'Review: ')+f.label+' — '+f.observed));
 remove.addEventListener('click',()=>{previous=records.slice();records=records.filter(x=>x!==r);notebook();render();$('undo').focus();});
 card.append(el('p',MODE_LABEL[r.mode]+' / '+n+' REVIEW FINDINGS','panel-id'),el('h3',r.title),el('p',r.foreground+' on '+r.background,'color-pair'),findings,remove);return card;}));
 $('filter').disabled=!ready;$('undo').disabled=previous===null;$('clear').disabled=!records.length;
}
for(const id of ['fg','bg'])$(id).addEventListener('input',render);
for(const id of ['mode','name-mode','status-mode','heading-mode','keyboard-mode'])$(id).addEventListener('change',render);
$('fixture').addEventListener('change',()=>{const f=fixtures.find(x=>x.id===$('fixture').value);if(f)loadDefaults(f);});
$('reset').addEventListener('click',()=>loadDefaults(fixture));
$('apply-repair').addEventListener('click',()=>{if(suggestion){$('fg').value=suggestion.hex;render();$('fg').focus();}});
$('save').addEventListener('click',()=>{if(!ready)return;try{const next=saveRecord(records,state(),$('mode').value);previous=records.slice();records=next;$('filter').value='all';notebook();render();$('save-status').textContent='Recorded a fictional proof snapshot in this session notebook.';}catch(e){$('save-status').textContent=e.message==='Duplicate proof'?'This unchanged proof is already recorded. Change a setting first.':'Proof not recorded. Check the colors or notebook capacity.';}});
$('filter').addEventListener('change',notebook);
$('clear').addEventListener('click',()=>{previous=records.slice();records=[];notebook();render();$('undo').focus();});
$('undo').addEventListener('click',()=>{if(previous===null)return;records=previous;previous=null;notebook();render();$('filter').focus();});
async function load(){ready=false;$('loading').hidden=false;$('error').hidden=true;$('workspace').hidden=true;try{const r=await fetch('data/fixtures.json');if(!r.ok)throw Error('Unavailable');fixtures=validate(await r.json());$('fixture').replaceChildren(...fixtures.map(f=>{const o=el('option',f.title);o.value=f.id;return o;}));ready=true;$('workspace').hidden=false;loadDefaults(fixtures[0]);notebook();}catch{$('error').hidden=false;ready=false;$('workspace').hidden=true;}finally{$('loading').hidden=true;}}
$('retry').addEventListener('click',load);load();
