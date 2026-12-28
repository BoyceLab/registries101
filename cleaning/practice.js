'use strict';
const $=id=>document.getElementById(id);
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function save(name,body,mime='text/plain'){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([body],{type:mime+';charset=utf-8'}));
 a.download=name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function route(){
 const sections=[...document.querySelectorAll('main>section')];
 const page=sections.find(e=>e.id===location.hash.slice(1))||$('home');
 sections.forEach(s=>s.hidden=s!==page);
 document.querySelectorAll('nav a').forEach(a=>{
 if(a.hash==='#'+page.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 $('main').focus({preventScroll:true});window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
document.querySelectorAll('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
const paths=['audit','cases','cases','audit','cases','templates','cases','handoff','cases','handoff','handoff','templates','templates','audit'];
$('chapters').innerHTML=DATA.chapters.map((c,i)=>'<a href="#'+paths[i]+'"><span class="num">'+String(i+1).padStart(2,'0')+'</span>'+escapeHTML(c)+'</a>').join('');
$('files').innerHTML=DATA.templates.map(([n,desc],i)=>'<div class="file"><div><strong>'+n+'.csv</strong><p>'+desc+'</p></div><button class="outline" aria-label="Download '+n+' CSV" data-n="'+i+'">CSV ↓</button></div>').join('');
$('files').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{let [n,,csv]=DATA.templates[+btn.dataset.n];save(n+'.csv','\uFEFF'+csv,'text/csv')});
let cursor=0,attempts=new Map();
const subset=()=>DATA.cases.filter(c=>!$('filter').value||c.topic===$('filter').value);
function renderCase(){
 const active=subset(), c=active[cursor];
 $('case').innerHTML='<div class="twocol"><div class="casefile"><div class="kicker">'+c.topic+' / Chapter '+c.chapter+'</div><h2>'+c.title+'</h2><p>'+c.evidence+'</p></div><div><h3>'+c.question+'</h3>'+c.choices.map((v,i)=>'<button aria-pressed="false" class="choice"><b>'+String.fromCharCode(65+i)+'</b>'+v.text+'</button>').join('')+'<div aria-live="polite" id="reason"></div></div></div>';
 const choices=[...$('case').querySelectorAll('button')];
 function update(){
 const selection=attempts.get(c),done=selection===c.answer;
 choices.forEach((b,i)=>{b.classList.toggle('selected',selection===i);b.setAttribute('aria-pressed',String(selection===i))});
 $('score').textContent=active.filter(x=>attempts.get(x)===x.answer).length+' of '+active.length+' solved';
 $('reason').innerHTML=selection===undefined?'':'<div class="feedback '+(done?'':'review')+'"><p><b>'+(done?'Supported by the evidence. ':'Look again. ')+'</b>'+c.choices[selection].feedback+'</p>'+(done?'<div class="kicker">Sample review log</div><p>'+c.note+'</p>':'<p>Try another choice.</p>')+'</div>';
 }
 choices.forEach((b,i)=>b.onclick=()=>{attempts.set(c,i);update()});
 $('counter').textContent=(cursor+1)+' / '+active.length;
 $('prev').disabled=cursor===0;
 $('next').textContent=cursor===active.length-1?'First case ↻':'Next case →';
 update();
}
$('reset').onclick=()=>{subset().forEach(x=>attempts.delete(x));cursor=0;renderCase()};
$('filter').onchange=()=>{cursor=0;renderCase()};
function step(d){cursor=(cursor+d)%subset().length;renderCase();$('case').scrollIntoView({block:'start'});$('case').querySelector('button').focus({preventScroll:true})}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);renderCase();

const receipts=new Set(),hand=DATA.handoff;
hand.types.forEach((t,i)=>$('types').add(new Option(t.name,i)));
function handoff(){
 const idx=$('types').value, t=hand.types[idx],groups=[hand.common,t.items];
 $('typeintro').innerHTML='<div class="kicker">Chapter '+t.chapter+'</div><p>'+t.intro+'</p><p><b>Review point.</b> '+t.caution+'</p>';
 const fields=groups.map((items,k)=>items.map((item,i)=>({item,key:(k?idx:'shared')+'-'+i})));
 $('checks').innerHTML=fields.map((items,k)=>'<div><h3>'+(k?t.name:'Shared documentation')+'</h3><p class="mini">'+(k?'Saved separately for this type.':'Checks here apply to this whole delivery across file types.')+'</p>'+items.map(f=>'<label class="check"><input type="checkbox" value="'+f.key+'" '+(receipts.has(f.key)?'checked':'')+'>'+f.item+'</label>').join('')+'</div>').join('');
 function refresh(){
 const missing=fields.flat().filter(f=>!receipts.has(f.key));
 $('need').textContent=missing.length+' of 12 items outstanding';
 $('request').textContent=missing.length?'Subject: Documentation request for '+t.name.toLowerCase()+'\n\nThank you for the delivery. To complete our review, please provide the following documentation through our agreed secure channel. For anything unavailable, please let us know what is missing and whether it can be recovered.\n\n'+missing.map(f=>'• '+f.item).join('\n')+'\n\nPlease omit direct identifiers and any identity key. We will confirm the permitted uses and review the supporting files before distribution. Thank you.':'All documentation items are marked received. Verify the files, counts, links and access terms before any release. No further documentation request is pending for this type.';
 $('download').disabled=!missing.length;
 }
 $('checks').querySelectorAll('input').forEach(e=>e.onchange=()=>{if(e.checked)receipts.add(e.value);else receipts.delete(e.value);refresh()});
 $('clear').onclick=()=>{fields.flat().forEach(f=>receipts.delete(f.key));handoff()};
 $('download').onclick=()=>save('Documentation_request_'+(+idx+1)+'.txt',$('request').textContent);
 $('fullcheck').onclick=()=>save('Handoff_checklist_'+(+idx+1)+'.txt',t.name+'\n'+t.caution+'\n\n'+fields.flat().map(f=>(receipts.has(f.key)?'[x] ':'[ ] ')+f.item).join('\n'));
 refresh();
}
$('types').onchange=handoff;handoff();

function table(rows,label){
 const cols=Object.keys(rows[0]).filter(k=>k!=='origin');
 return '<div class="scroll" role="region" aria-label="'+label+'" tabindex="0"><table><thead><tr>'+cols.map(k=>'<th scope="col">'+escapeHTML(k)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cols.map(k=>'<td>'+escapeHTML(r[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const names={participants:'Participant roster',forms:'Survey forms',family:'Family history',medications:'Medication reports',lab_source:'Lab source',lab_export:'Lab export',shipments:'Tubes shipped',assays:'Assay returns',sensors:'Sensor sessions'};
Object.entries(names).forEach(([k,n])=>$('tables').add(new Option(n,k)));
function inspect(){
 const id=$('tables').value,rows=DATA.raw[id];
 $('rows').innerHTML=table(rows,names[id])+'<p>'+rows.length+' synthetic records. Scroll across to see all fields. EQ means equal to. PD and AD refer to Parkinson’s disease and Alzheimer’s disease.</p>';
}
$('tables').onchange=inspect;inspect();
for(const k of ['people','travel','pd']){
 $(k).add(new Option('Choose a count',''));for(let n=0;n<=9;n++)$(k).add(new Option(String(n),n));
 $(k).onchange=()=>$('result').replaceChildren();
}
$('predict').onsubmit=e=>{
 e.preventDefault();
 const why=['Exclude the one confirmed test account from nine accounts.','Remove the test form and the one hidden question. Zero minutes is an answer.','Two reviewed write-ins join the original Yes. The contradiction stays open.'];
 const ans=[DATA.after.participants.length,DATA.after.forms.filter(f=>f.travel_shown==='YES').length,DATA.history.filter(r=>r.pd_derived==='YES').length];
 $('result').innerHTML=['people','travel','pd'].map((k,i)=>'<p class="feedback '+(+$(k).value===ans[i]?'':'review')+'"><b>'+(+$(k).value===ans[i]?'Correct. ':'Review this count. ')+ans[i]+'.</b> '+why[i]+'</p>').join('');
};
function audit(d,after){
 const src=x=>d.lab_source.find(l=>l.row_id===x.source_id), seen=new Set(),counts={};
 function count(code,rows,test){counts[code]={eligible:rows.length,keys:rows.filter(test).map(r=>r.row_id||r.participant_id)}}
 count('TEST',d.participants,x=>DATA.review.test_accounts.some(t=>t.participant_id===x.participant_id));
 count('WEIGHT',d.forms.filter(x=>x.weight_lb),x=>+x.weight_lb>=1000);
 count('FUTURE',d.forms.filter(x=>x.onset_date),x=>x.onset_date>x.submitted_on||x.onset_date>'2026-06-30');
 count('REGION',d.forms.filter(x=>x.country&&x.region),x=>x.country==='India'&&x.region==='Florida');
 count('TRAVEL',d.forms.filter(x=>x.travel_shown==='YES'),x=>x.travel_minutes==='');
 count('HISTORY',d.family.filter(x=>x.other_text),x=>!after||!DATA.history.some(y=>y.row_id===x.row_id&&y.decision==='RESOLVED'));
 count('OPERATOR',d.lab_export.filter(src),x=>x.operator!==(src(x).raw_result.startsWith('>')?'GT':'EQ'));
 count('UNIT',d.lab_export.filter(src),x=>!x.unit||x.unit!==src(x).unit);
 count('COPY',d.lab_export,x=>{const dup=seen.has(x.source_id);seen.add(x.source_id);return dup});
 count('ASSAY',d.shipments.filter(x=>x.due_on<='2026-06-30'),x=>!d.assays.some(a=>a.tube_id===x.row_id&&a.participant_id===x.participant_id));
 count('CLOCK',d.sensors,x=>!x.utc_offset);
 return counts;
}
$('run').onclick=()=>{
 const before=audit(DATA.raw,false),after=audit(DATA.after,true);
 const total=o=>Object.values(o).reduce((a,b)=>a+b.keys.length,0);
 const rows=Object.keys(before).map(k=>({Rule:k,Before:before[k].keys.length+' / '+before[k].eligible,After:after[k].keys.length+' / '+after[k].eligible,'Original flags':before[k].keys.join(', '),'Still open':after[k].keys.join(', ')||'None'}));
 $('auditout').innerHTML='<h3>'+total(before)+' original flags, '+total(after)+' still open</h3><p>Each fraction gives flags divided by eligible rows. The reviewed copy applies documented decisions. The original files stay intact.</p>'+table(rows,'Checks before and after')+'<details><summary>Which rules ran?</summary>'+DATA.review.rules.map(r=>'<p><b>'+r.rule_id+'</b> · '+escapeHTML(r.trigger)+'.</p>').join('')+'</details><h3>What changed?</h3><p>Exclude TEST01 and its form. Restore X01’s greater-than sign and X03’s unit from their sources. Omit the confirmed extra export X05. Accept three family reviews and keep the fourth conflict open.</p>'+table(DATA.history,'Derived family answers')+'<div class="feedback"><b>Brief the researcher</b><p>Three of four history records support a positive family report. Four other participants have no family row. One of two Q results is strictly above 60. Two of three tubes have results. Two of three sensor sessions can be aligned to a common clock. All three have durations.</p><p>Six participants have at least one open finding. Use the affected field and purpose to guide the decision.</p></div><p class="mini">These checks cover only the supplied synthetic cases. The downloaded kit includes evidence, full decisions and an optional offline replay.</p>';
 $('run').textContent='Run checks again';
};
route();
