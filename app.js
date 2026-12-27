(()=>{'use strict';
const products=[
{id:'everyday',kind:'product',name:'Everyday Hygiene Cleaner',type:'Surface cleaning',batch:'500 ml',fragrance:'Warm Luxe',initial:'E',description:'The everyday VEYA surface-cleaning spray; a versatile base with a softly woody, citrus-led signature scent.',ingredients:[['Coco glucoside','3 tsp (15 ml)'],['Durosoft PG10CY-M','Just over ½ tsp (just over 2.5 ml)'],['70% rubbing alcohol','15–20 tsp (75–100 ml)'],['Distilled water','Top up to 500 ml (100 tsp) total']],method:['Combine the essential oils with Durosoft in a clean mixing vessel.','Stir in the rubbing alcohol, then gently incorporate coco glucoside.','Add distilled water to reach 500 ml total volume, stirring slowly to minimise foaming.','Transfer to a labelled spray bottle, note the batch date and shake gently before use.'],notes:'The original 125 ml alcohol batch smelled overly strong; the preferred version uses 75–100 ml. No baking soda or washing soda.',caution:'Routine cleaning only; not a validated disinfectant. Patch-test surfaces. Keep away from children and pets; especially avoid exposing cats to essential-oil sprays or wet treated surfaces. Never mix with bleach.'},
{id:'yogamat',kind:'product',name:'Yoga Mat Cleaner',type:'Yoga & wellness cleaning',batch:'500 ml',fragrance:'Namaspray',initial:'Y',description:'A lighter mat-wiping formulation, recorded separately from the everyday cleaner.',ingredients:[['Coco glucoside','½ tsp (2.5 ml)'],['Durosoft PG10CY-M','¼ tsp (1.25 ml)'],['70% rubbing alcohol','10 tsp (50 ml)'],['Distilled water','Top up to 500 ml (100 tsp) total']],method:['Combine the fragrance oils with Durosoft in a clean mixing vessel.','Stir in 10 tsp (50 ml) rubbing alcohol, then add coco glucoside gently.','Top up with distilled water to 500 ml total and mix slowly.','Transfer to a labelled spray bottle. Check mat manufacturer guidance, patch-test and wipe dry before using.'],notes:'A lighter formula than the everyday cleaner; distinct product base, not merely a different scent.',caution:'Alcohol and essential oils can damage some mat materials. Check manufacturer instructions, avoid inhaling spray and allow full drying. Not a disinfectant. Keep away from pets and children.'}
,
{"id":"reed-diffuser","kind":"product","name":"Reed Diffuser","type":"Home fragrance","batch":"180 ml · two 90 ml bottles","fragrance":"ZEST","initial":"R","description":"A light, citrus-forward home fragrance trial for small rooms, using Augeo Clean Multi and a 10% fragrance load by volume.","ingredients":[["Augeo Clean Multi (Candle Shack)","32.4 tsp (162 ml)"],["Essential oil blend","3.6 tsp (18 ml) · 10% v/v"],["Fibre reeds","3 per bottle initially"],["Glass diffuser bottles","2 × 90 ml (18 tsp each), with headspace"]],"method":["Wear gloves and work in a ventilated area. Use clean, dry equipment.","Measure the selected essential oils in ml and mix gently.","Add 32.4 tsp (162 ml) Augeo Clean Multi and stir until uniform; no water, alcohol or surfactant is needed.","Decant 18 tsp (90 ml) into each bottle, leaving headspace. Seal the second bottle and store upright, cool and dark.","After safety review, start with three reeds in a ventilated, pet-free room; assess after 24–48 hours."],"notes":"Development batch 001, 13 December 2026. 90:10 base-to-fragrance ratio by volume. ZEST is the only recorded diffuser pairing; other blends require separate formulation and safety review. Drop counts are estimates (20 drops/ml); use ml for accuracy.","caution":"Preliminary individual-oil safety screening only; exact batches, bergamot FCF status, current IFRA Category 10A and combined constituent limits not verified. Not safety-validated; confirm before use or gifting. Avoid skin/eye contact, ingestion, flames and spills. Keep away from children and pets; do not use in rooms accessible to cats."}
];
const fragrances=[
{id:'warm-luxe',kind:'fragrance',name:'Warm Luxe',family:'Soft citrus · warm woods',forProduct:'Everyday Hygiene Cleaner',description:'A soft bergamot opening on a warm, woody, quietly luxurious base.',ingredients:[['Bergamot','5 drops (≈0.25 ml)'],['Sandalwood','4 drops (≈0.2 ml)'],['Cedarwood','3 drops (≈0.15 ml)'],['Ho wood','2 drops (≈0.1 ml)'],['Vetiver','1 drop (≈0.05 ml)']],notes:'15 drops total. The established VEYA signature scent for the Everyday Hygiene Cleaner.'},
{id:'namaspray',kind:'fragrance',name:'Namaspray',family:'Botanical · grounding · fresh',forProduct:'Yoga Mat Cleaner',description:'A calm herbal-botanical accord with a gentle woody finish.',ingredients:[['Lavender','3 drops (≈0.15 ml)'],['Petitgrain','2 drops (≈0.1 ml)'],['Ho wood','2 drops (≈0.1 ml)'],['Cypress','1 drop (≈0.05 ml)'],['Sandalwood','1 drop (≈0.05 ml)'],['Vetiver','1 drop (≈0.05 ml)']],notes:'10 drops total. The fragrance accord for the lighter Yoga Mat Cleaner.'}
,
{"id":"zest","kind":"fragrance","name":"ZEST","family":"Fresh · radiant · citrus-forward","forProduct":"Reed Diffuser","description":"Bright and refreshing with citrus fruit as the main driver, supported by soft floral and botanical notes. Formerly EDEN; preferred in the undiluted kitchen-roll trial.","ingredients":[["Grapefruit","3 drops (≈0.15 ml) · 30%"],["Bergamot","2 drops (≈0.1 ml) · 20%"],["Ho wood","2 drops (≈0.1 ml) · 20%"],["Lemon","1 drop (≈0.05 ml) · 10%"],["Geranium","1 drop (≈0.05 ml) · 10%"],["Clary sage","1 drop (≈0.05 ml) · 10%"]],"notes":"10-drop scent trial, 13 December 2026. No vetiver. Percentages are target fragrance proportions by volume for scaling; actual drop volumes vary. Bay House: Grapefruit Cuba and Ho Wood Taiwan. Freshskin: Bergamot, Lemon, Geranium, Clary Sage. Chosen for the first reed diffuser; performance in base not yet recorded.","caution":"Undiluted scent trial only; not an application-specific safety approval. Confirm limits for each finished product."}
];

const KEY='veya.atelier.entries.v1';
const $=s=>document.querySelector(s);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let extras=[];try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(v))extras=v.filter(x=>x&&['product','fragrance'].includes(x.kind))}catch{}
const all=k=>(k==='product'?products:fragrances).concat(extras.filter(x=>x.kind===k));
// Reference densities (g/ml). Oil weights are indicative, not batch certificates.
const density={Bergamot:0.875,Sandalwood:0.97,Cedarwood:0.937,'Ho wood':0.865,Vetiver:0.99,Lavender:0.883,Petitgrain:0.885,Cypress:0.873,Grapefruit:0.841,Lemon:0.85,Geranium:0.895,'Clary sage':0.894};
const zestBatch=[['Grapefruit',5.4],['Bergamot',3.6],['Ho wood',3.6],['Lemon',1.8],['Geranium',1.8],['Clary sage',1.8]];
const zestWeight=zestBatch.reduce((sum,[oil,ml])=>sum+ml*density[oil],0);
const weightKey=id=>'veya.durosoft.'+id+'.v1';
function savedWeight(id){
 try{const g=Number(localStorage.getItem(weightKey(id)));if(Number.isFinite(g)&&g>0)return g.toFixed(2)}catch{}
 return 'Weigh';
}
function measures(arr,oil,id){
 const head=['Ingredient',oil?'Drops':'Tsp','ml','Grams'],data=[],notes=[];
 for(const [name,amount] of (Array.isArray(arr)?arr:[])){
  const drops=String(amount).match(/(≈?\d+) drops?/);
  const volume=String(amount).match(/(≈?[\d.]+) ml/);
  if(oil&&drops&&volume&&Object.hasOwn(density,name)){
   const ml=volume[1],percent=amount.match(/\d+%/);
   data.push([name+(percent?' · '+percent[0]:''),drops[1],ml,'≈'+(Number(ml.replace('≈',''))*density[name]+1e-9).toFixed(2)]);
  }else if(!oil&&['everyday','yogamat','reed-diffuser'].includes(id)){
   if(name==='Durosoft PG10CY-M'){
    data.push([name,id==='everyday'?'> ½':'¼',id==='everyday'?'> 2.5':'1.25',savedWeight(id)]);
    if(id==='everyday')notes.push('Use just over ½ tsp of Durosoft.');
   }else if(name==='Coco glucoside'||name.startsWith('Augeo Clean Multi')){
    const ml=Number(volume[1]),rho=name==='Coco glucoside'?1.17:1.067;
    data.push([name,ml===2.5?'½':String(ml/5),String(ml),'≈'+(ml*rho+1e-9).toFixed(2)]);
   }else if(name==='70% rubbing alcohol'){
    data.push([name,...(id==='everyday'?['15–20','75–100','≈66–88']:['10','50','≈44'])]);
    notes.push('Alcohol weights assume 70% v/v isopropyl alcohol. Use ml for other formulations.');
   }else if(name==='Essential oil blend'){
    notes.push('ZEST blend · 10% — ≈360 drops | 18 ml | ≈'+zestWeight.toFixed(2)+' g. Use the ml amounts below.');
   }else notes.push(name+' — '+amount);
  }else notes.push(name+' — '+amount);
 }
 return {head,data,notes};
}
function rows(arr,oil,id){
 const {head,data,notes}=measures(arr,oil,id);
 const table=data.length?'<table class="measures"><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
 data.map(([name,...values])=>'<tr><th scope="row">'+safe(name)+'</th>'+values.map(v=>'<td>'+safe(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'';
 return table+notes.map(n=>'<p class="measure-notes">'+safe(n)+'</p>').join('');
}
function copyRows(arr,oil,id){
 const {head,data,notes}=measures(arr,oil,id);
 return [...(data.length?[head,...data].map(row=>row.join(' | ')):[]),...notes];
}
const weighForm='<details class="weigh"><summary>Set my Durosoft weight</summary><p>Zero the scale with an empty spoon. Fill it with the amount shown for this recipe and enter the net weight. Saved in this browser for this recipe only.</p><form id="weigh-form"><label>Grams <input required type="number" min="0.01" step="0.01" inputmode="decimal"></label> <button>Save</button><button type="button" id="clear-weight">Clear</button></form></details>';
const toast=s=>{const el=$('#toast');if(!el)return;el.textContent=s;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3200)};
const entries=(kind)=>all(kind);
const availableBlends=x=>entries('fragrance').filter(f=>x.id==='reed-diffuser'?f.id==='zest':f.id!=='zest');
const blendIngredients=(x,f)=>x.id==='reed-diffuser'&&f.id==='zest'?zestBatch.map(([oil,ml])=>[oil,ml+' ml · ≈'+Math.round(ml*20)+' drops']):f.ingredients;
const measureNote='1 tsp = 5 ml. ≈ means estimated. Gram estimates use typical densities and may vary by supplier. For small blends count drops (roughly 20 per ml). For the diffuser measure in ml. Columns are alternatives.';
function showDetail(kind,id){
const x=entries(kind).find(item=>item.id===id);if(!x)return;
const isProduct=kind==='product',section=isProduct?'BASE RECIPE':'FRAGRANCE / ESSENTIAL OILS';
let html='<div class="micro">'+section+'</div><h2>'+safe(x.name)+'</h2><p class="sub">'+safe(isProduct?(x.type||'Product')+' · '+(x.batch||'Batch to confirm'):(x.family||'Signature fragrance'))+'</p><p class="description">'+safe(x.description||'VEYA formulation.')+'</p>';
html+='<div class="detail-block"><h4>01 / '+(isProduct?'BASE INGREDIENTS':'ESSENTIAL OIL COMPOSITION')+'</h4>'+'<div id="quantities">'+rows(x.ingredients,!isProduct,id)+'</div>'+(['everyday','yogamat'].includes(id)?weighForm:'')+'</div>';
if(isProduct){
html+='<div class="detail-block"><h4>02 / CHOOSE A FRAGRANCE</h4><p class="description">'+(x.id==='reed-diffuser'?'Select the recorded diffuser blend for exact batch quantities. Other blends require separate testing.':'The base recipe above stays the same. Select a blend below to view the oil composition for this batch.')+'</p><div class="recipe-select"><label for="blend-choice">FRAGRANCE BLEND</label><select id="blend-choice"><option value="">Select your fragrance…</option>'+(x.id==='reed-diffuser'?'':'<option value="none">No added fragrance</option>')+availableBlends(x).map(f=>'<option value="'+safe(f.id)+'">'+safe(f.name)+(f.name.toLowerCase()===(x.fragrance||'').toLowerCase()?' · ORIGINAL PAIRING':'')+'</option>').join('')+'</select><div id="blend-result" class="blend-result" aria-live="polite"><p class="blend-placeholder">Choose a fragrance above to reveal its oils and measurements.</p></div></div></div>';
html+='<div class="detail-block"><h4>03 / THE METHOD</h4><ol class="steps">'+(Array.isArray(x.method)?x.method:[]).map(z=>'<li>'+safe(z)+'</li>').join('')+'</ol></div>';
}else html+='<div class="detail-block"><h4>02 / ORIGINALLY PAIRED WITH</h4><p>'+safe(x.forProduct||'An independent fragrance blend')+'</p></div>';
html+='<div class="detail-block"><h4>FORMULATION NOTES</h4><p class="description">'+safe(x.notes||'')+'</p><p class="description">'+measureNote+'</p></div><div class="caution"><b>CARE & SAFETY</b><p>'+safe(x.caution||'A personal blend record, not a tested or certified formulation. Check materials, skin sensitivity and pet safety before use; avoid exposing cats to essential oils.')+'</p></div>';
html+='<div class="dialog-actions"><button id="copy-recipe">COPY RECIPE ↗</button><button id="print-recipe">PRINT ↗</button></div>';
$('#detail-body').innerHTML=html;
const dialog=$('#detail');dialog.showModal();
let selected=null;
const form=['everyday','yogamat'].includes(id)&&$('#weigh-form');
if(form){
 const input=form.querySelector('input'),previous=savedWeight(id);
 if(previous!=='Weigh')input.value=previous;
 function record(clear){
  try{
   if(clear){localStorage.removeItem(weightKey(id));input.value=''}
   else localStorage.setItem(weightKey(id),Number(input.value).toFixed(2));
   $('#quantities').innerHTML=rows(x.ingredients,false,id);
   form.parentElement.open=false;
   toast(clear?'Weight cleared':'Weight saved');
  }catch{toast('Unable to save in this browser')}
 }
 form.onsubmit=e=>{e.preventDefault();record(false)};
 $('#clear-weight').onclick=()=>record(true);
}
if(isProduct){
$('#blend-choice').addEventListener('change',e=>{
const id=e.target.value;selected=entries('fragrance').find(f=>f.id===id)||null;
$('#blend-result').innerHTML=id==='none'?'<p class="blend-placeholder">Unscented batch — no essential-oil drops to add.</p>':selected?'<h3>'+safe(selected.name)+'</h3><p>'+safe(selected.description||selected.family||'')+'</p>'+rows(blendIngredients(x,selected),true)+'<p class="notice">Fragrance entries are stored independently in the <a href="./fragrances.html"><u>Fragrance Library</u></a>.</p>':'<p class="blend-placeholder">Choose a fragrance above to reveal its oils and measurements.</p>';
});
}
$('#copy-recipe').onclick=()=>{
const out=[x.name,isProduct?x.type:x.family,x.description,'BASE / INGREDIENTS',...copyRows(x.ingredients,!isProduct,id)];
if(isProduct)out.push('SELECTED FRAGRANCE',selected?selected.name:$('#blend-choice').value==='none'?'None':'Not selected',...(selected?copyRows(blendIngredients(x,selected),true):[]),'METHOD',...(x.method||[]));
out.push('NOTES',x.notes||'',measureNote,'SAFETY',x.caution||'Personal formulation; safety not certified.');
navigator.clipboard.writeText(out.join('\n')).then(()=>toast('Recipe copied')).catch(()=>toast('Unable to access clipboard'));
};$('#print-recipe').onclick=()=>window.print();
}
function renderProducts(){
const items=entries('product');$('#product-count').textContent=String(items.length).padStart(2,'0')+' BASE RECIPES';
$('#product-cards').innerHTML=items.map((x,i)=>'<article class="product-card" role="button" tabindex="0" data-kind="product" data-id="'+safe(x.id)+'"><div class="topline"><span>'+safe(x.type||'FORMULATION')+'</span><span>NO. '+String(i+1).padStart(3,'0')+'</span></div><img class="drawing" alt="" src="./'+encodeURIComponent(x.id)+'.svg"><div class="card-foot"><h3>'+safe(x.name)+'</h3><p>'+safe(x.description||'An original VEYA formulation.')+'</p><div class="card-base"><span>'+safe(x.batch||'BATCH TBC')+'</span><span>VIEW RECIPE ↗</span></div></div></article>').join('');
}
function renderFragrances(){
const items=entries('fragrance');$('#fragrance-count').textContent=String(items.length).padStart(2,'0')+' FRAGRANCE BLENDS';
$('#fragrance-cards').innerHTML=items.map((x,i)=>'<article class="fragrance-card" role="button" tabindex="0" data-kind="fragrance" data-id="'+safe(x.id)+'"><div class="topline"><span>BLEND NO. '+String(i+1).padStart(3,'0')+'</span><span>✦</span></div><img class="drawing" alt="" src="./'+encodeURIComponent(x.id)+'.svg"><div><h3>'+safe(x.name)+'</h3><p>'+safe(x.family||x.description||'Original essential-oil composition')+'</p></div><div class="bottom"><span>'+safe(x.forProduct?''+x.forProduct:'INDEPENDENT BLEND')+'</span><span>VIEW BLEND ↗</span></div></article>').join('');
}
const page=document.body.dataset.page;
if(page==='products')renderProducts();if(page==='fragrances')renderFragrances();
document.querySelectorAll('[data-id][data-kind]').forEach(el=>{const open=()=>showDetail(el.dataset.kind,el.dataset.id);el.addEventListener('click',open);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
let pendingInstall=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pendingInstall=e;$('#install-veya').classList.add('visible')});
$('#install-veya').addEventListener('click',async()=>{if(!pendingInstall)return;pendingInstall.prompt();await pendingInstall.userChoice;pendingInstall=null;$('#install-veya').classList.remove('visible')});
window.addEventListener('appinstalled',()=>$('#install-veya').classList.remove('visible'));
})();
