(()=>{'use strict';
const products=[
{id:'everyday',kind:'product',name:'Everyday Hygiene Cleaner',type:'Surface cleaning',batch:'500 ml',fragrance:'Warm Luxe',initial:'E',description:'The everyday VEYA surface-cleaning spray; a versatile base with a softly woody, citrus-led signature scent.',ingredients:[['Coco glucoside','3 tsp (15 ml)'],['Durosoft PG10CY-M','Just over ½ tsp (just over 2.5 ml)'],['70% rubbing alcohol','15–20 tsp (75–100 ml)'],['Distilled water','Top up to 500 ml (100 tsp) total']],method:['Combine the essential oils with Durosoft in a clean mixing vessel.','Stir in the rubbing alcohol, then gently incorporate coco glucoside.','Add distilled water to reach 500 ml total volume, stirring slowly to minimise foaming.','Transfer to a labelled spray bottle, note the batch date and shake gently before use.'],notes:'The original 125 ml alcohol batch smelled overly strong; the preferred version uses 75–100 ml. No baking soda or washing soda.',caution:'Routine cleaning only; not a validated disinfectant. Patch-test surfaces. Keep away from children and pets; especially avoid exposing cats to essential-oil sprays or wet treated surfaces. Never mix with bleach.'},
{id:'yogamat',kind:'product',name:'Yoga Mat Cleaner',type:'Yoga & wellness cleaning',batch:'500 ml',fragrance:'Namaspray',initial:'Y',description:'A lighter mat-wiping formulation, recorded separately from the everyday cleaner.',ingredients:[['Coco glucoside','½ tsp (2.5 ml)'],['Durosoft PG10CY-M','¼ tsp (1.25 ml)'],['70% rubbing alcohol','10 tsp (50 ml)'],['Distilled water','Top up to 500 ml (100 tsp) total']],method:['Combine the fragrance oils with Durosoft in a clean mixing vessel.','Stir in 10 tsp (50 ml) rubbing alcohol, then add coco glucoside gently.','Top up with distilled water to 500 ml total and mix slowly.','Transfer to a labelled spray bottle. Check mat manufacturer guidance, patch-test and wipe dry before using.'],notes:'A lighter formula than the everyday cleaner; distinct product base, not merely a different scent.',caution:'Alcohol and essential oils can damage some mat materials. Check manufacturer instructions, avoid inhaling spray and allow full drying. Not a disinfectant. Keep away from pets and children.'}
,
{"id":"reed-diffuser","kind":"product","name":"Reed Diffuser","type":"Home fragrance","batch":"180 ml · two 90 ml bottles","fragrance":"ZEST","initial":"R","description":"A light, citrus-forward home fragrance trial for small rooms, using Augeo Clean Multi and a 10% fragrance load by volume.","ingredients":[["Augeo Clean Multi (Candle Shack)","32.4 tsp (162 ml)"],["Essential oil blend","3.6 tsp (18 ml) · 10% v/v"],["Fibre reeds","3 per bottle initially"],["Glass diffuser bottles","2 × 90 ml (18 tsp each), with headspace"]],"method":["Wear gloves and work in a ventilated area. Use clean, dry equipment.","Measure the selected essential oils in ml and mix gently.","Add 32.4 tsp (162 ml) Augeo Clean Multi and stir until uniform; no water, alcohol or surfactant is needed.","Decant 18 tsp (90 ml) into each bottle, leaving headspace. Seal the second bottle and store upright, cool and dark.","After safety review, start with three reeds in a ventilated, pet-free room; assess after 24–48 hours."],"notes":"Development batch 001, 13 December 2026. 90:10 base-to-fragrance ratio by volume. ZEST is the only recorded diffuser pairing; other blends require separate formulation and safety review. Drop counts are estimates (20 drops/ml); use ml for accuracy.","caution":"Preliminary individual-oil safety screening only; exact batches, bergamot FCF status, current IFRA Category 10A and combined constituent limits not verified. Not safety-validated; confirm before use or gifting. Avoid skin/eye contact, ingestion, flames and spills. Keep away from children and pets; do not use in rooms accessible to cats."},
{"id":"pure","kind":"product","name":"RENEW","type":"Antibacterial kitchen spray · In progress","batch":"500 g","fragrance":"Warm Luxe","initial":"R","status":"In progress","description":"A buffered lactic acid kitchen spray in development for antibacterial use, especially after raw-chicken preparation. Antibacterial efficacy is not yet validated.","ingredients":[["Distilled or deionised water","383.3 g"],["70% rubbing alcohol","85 g"],["Caprylyl/Capryl Glucoside","7.5 g"],["80% lactic acid","12.5 g"],["Sodium lactate 60% solution","≈9 g"],["GLDA 47% solution (optional)","2 g"]],"method":["Premix essential oils with caprylyl/capryl glucoside until clear.","Add most of the distilled water slowly, stirring gently to avoid foam. Add GLDA if using, then the rubbing alcohol.","Add lactic acid and mix. Add about two-thirds of the sodium lactate, mix, rest 15 minutes.","Measure pH with a calibrated meter. Add sodium lactate in small amounts until pH 3.3–3.5. Rest and re-check next day, fine-adjust if needed.","Fill a labelled spray bottle with the batch date and measured pH."],"notes":"Buffered lactic acid system. Sodium lactate buffers pH at 3.3–3.5 while retaining the nominal lactic acid dose (2% active acid added by weight). Titrate, don't just add fixed amounts — the sodium lactate figure is a starting estimate. Warm Luxe reference for 500 g: 15 drops (approximately 0.7 g); scale the selected fragrance with the batch. Development target: use within 4–8 weeks (shelf life not validated); don't top up old batches.","caution":"Proposed antibacterial use: pre-clean gross soil first, spray to keep surface visibly wet for 5 minutes, then wipe with a clean damp cloth. Spray-and-wipe immediately is cleaning only. Not for marble, limestone or other natural stone. Caution on grout, aluminium, brass and wood. Contains flammable ingredients — keep away from flames and heat; don't spray a hot hob. Eye irritation risk. Keep cats off surfaces until dry and damp-wiped. Never mix with bleach."},
{"id": "paws", "kind": "product", "name": "PAWS", "type": "Antibacterial litter-tray & floor spray · In progress", "batch": "500 g", "fragrance": "Warm Luxe", "initial": "P", "status": "In progress", "description": "A scented buffered lactic acid spray in development for litter trays and wee or poo accidents on vinyl/lino floors near the tray. Antibacterial efficacy is not yet validated.", "ingredients": [["Distilled or deionised water", "377.8 g"], ["70% rubbing alcohol", "85 g"], ["Caprylyl/Capryl Glucoside", "10 g"], ["80% lactic acid", "12.5 g"], ["Sodium lactate 60% solution", "≈9 g"], ["Citric acid", "5 g"]], "method": ["Premix essential oils with caprylyl/capryl glucoside until clear.", "Dissolve the citric acid in most of the distilled water, stirring gently. Add the glucoside mixture slowly, then the rubbing alcohol.", "Add lactic acid and mix. Add about two-thirds of the sodium lactate, mix, rest 15 minutes.", "Measure pH with a calibrated meter. Add sodium lactate in small amounts until pH 3.3–3.5. Rest and re-check next day, fine-adjust if needed.", "Fill a labelled spray bottle with the batch date and measured pH."], "notes": "Same buffered lactic acid system as RENEW, re-tuned for trays and floors: more glucoside for lifting residue from scratched plastic, plus citric acid for urine scale. Warm Luxe reference for 500 g: 15 drops (approximately 0.7 g); scale the selected fragrance with the batch. Development target: use within 4–8 weeks (shelf life not validated); don't top up old batches.", "caution": "Proposed antibacterial use: blot or scrape up wee/poo first (urine neutralises acid), spray to keep the surface visibly wet for 5 minutes, wipe with a clean damp cloth, then wipe again with plain water. Let dry before cats walk on it. For empty litter trays: spray, dwell 5 minutes, scrub, rinse and dry before refilling. Never spray into litter. Spot-test vinyl first and don't let it pool in seams. Not for marble, limestone or other natural stone. Caution on grout, aluminium, brass and wood. Contains flammable ingredients — keep away from flames and heat. Eye irritation risk. Never mix with bleach."}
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
const fmt=n=>String(+(n+1e-10).toFixed(4));
const grams=n=>n<0.01?'<0.01':(n+1e-10).toFixed(2);
function measures(arr,oil,id,k=1){
 const scale=n=>fmt(n*k);
 let fractional=false,oilMl=0;
 const parts=[];
 const head=['Ingredient',oil?'Drops':'Tsp','ml','Grams'],data=[],notes=[];
 for(const [name,amount] of (Array.isArray(arr)?arr:[])){
  const drops=String(amount).match(/(≈?\d+) drops?/);
  const volume=String(amount).match(/(≈?[\d.]+) ml/);
  if(oil&&drops&&volume&&Object.hasOwn(density,name)){
   const ml=Number(volume[1].replace('≈',''))*k,percent=amount.match(/\d+%/);
   const count=Number(drops[1].replace('≈',''));
   fractional ||= !drops[1].startsWith('≈') && Math.abs(count*k-Math.round(count*k))>1e-8;
   oilMl+=ml;
   parts.push(name+' '+(count*Math.ceil(k)));
   data.push([name+(percent?' · '+percent[0]:''),(drops[1].startsWith('≈')?'≈':'')+scale(count),(volume[1].startsWith('≈')?'≈':'')+fmt(ml),'≈'+grams(ml*density[name])]);
  }else if(!oil&&['pure','paws'].includes(id)){
   const mass=Number(String(amount).replace('≈','').split(' ')[0])*k;
   const approx=String(amount).startsWith('≈');
   const rho={'Distilled or deionised water':1,'70% rubbing alcohol':0.88,'Caprylyl/Capryl Glucoside':1.13,'80% lactic acid':1.20,'Sodium lactate 60% solution':1.33,'GLDA 47% solution (optional)':1.28,'Citric acid':0.85}[name];
   const ml=rho?mass/rho:null;
   data.push([name,ml===null?'—':'≈'+fmt(+(ml/5).toFixed(2)),ml===null?'—':'≈'+fmt(+ml.toFixed(2)),(approx?'≈':'')+fmt(mass)]);
   if(name==='Sodium lactate 60% solution')notes.push('Sodium lactate: approximately '+scale(9)+' g starting estimate; titrate to pH 3.3–3.5. Density ≈1.33 g/ml.');
   if(name==='GLDA 47% solution (optional)')notes.push('GLDA: optional; estimated density ≈1.28 g/ml. If omitted, allow an extra '+scale(2)+' g of water.');
   if(name==='Citric acid')notes.push('Citric acid: weigh it — tsp/ml use a loose-powder bulk density of ≈0.85 g/ml and vary with crystal size.');
  }else if(!oil&&['everyday','yogamat','reed-diffuser'].includes(id)){
   if(name==='Durosoft PG10CY-M'){
    const everyday=id==='everyday',ml=everyday?2.5:1.25,weight=savedWeight(id);
    const prefix=everyday?'> ':'';
    data.push([name,prefix+(k===1?(everyday?'½':'¼'):scale(ml/5)),prefix+scale(ml),weight==='Weigh'?weight:grams(Number(weight)*k)]);
    if(everyday)notes.push('Use just over '+scale(ml)+' ml of Durosoft.');
   }else if(name==='Coco glucoside'||name.startsWith('Augeo Clean Multi')){
    const ml=Number(volume[1]),rho=name==='Coco glucoside'?1.17:1.067;
    data.push([name,ml===2.5&&k===1?'½':scale(ml/5),scale(ml),'≈'+grams(ml*rho*k)]);
   }else if(name==='70% rubbing alcohol'){
    data.push([name,...(id==='everyday'?[scale(15)+'–'+scale(20),scale(75)+'–'+scale(100),'≈'+scale(66)+'–'+scale(88)]:[scale(10),scale(50),'≈'+scale(44)])]);
    notes.push('Alcohol weights assume 70% v/v isopropyl alcohol. Use ml for other formulations.');
   }else if(name==='Essential oil blend'){
    notes.push('ZEST blend · 10% — ≈'+scale(360)+' drops | '+scale(18)+' ml | ≈'+grams(zestWeight*k)+' g. Use the ml amounts below.');
   }else if(name==='Distilled water')notes.push('Add distilled water until the total reaches '+scale(500)+' ml.');
   else if(name==='Glass diffuser bottles'&&k!==1)notes.push('Divide '+scale(180)+' ml between suitable bottles, leaving headspace.');
   else notes.push(name+' — '+amount);
  }else notes.push(name+' — '+amount);
 }
 if(!oil&&id==='paws')notes.push('Water shown is the reference with Warm Luxe. Reserve part of the water and top up by weight to '+scale(500)+' g after the actual lactate and fragrance amounts are known; re-check pH.');
 if(!oil&&id==='pure')notes.push('Water shown is the reference with GLDA and Warm Luxe. Reserve part of the water and top up by weight to '+scale(500)+' g after the actual lactate and fragrance amounts are known; re-check pH.');
 if(fractional)notes.push('For fractional drops, premix these amounts ('+parts.join(', ')+', in drops). Measure about '+fmt(oilMl)+' ml of that blend for this batch. Avoid rounding each oil separately.');
 for(const row of data)row[3]=row[3].replace('≈<','<');
 return {head,data,notes};
}
function trialNote(id,oil,k){
 if(id!=='everyday'||oil)return '';
 return 'Next batch trial · Use '+fmt(10*k)+' ml ('+fmt(2*k)+' tsp) of coco glucoside instead of the '+fmt(15*k)+' ml in the table. Keep everything else the same and top up to '+fmt(500*k)+' ml. Compare foam, residue and cleaning performance.';
}
function rows(arr,oil,id,k=1){
 const {head,data,notes}=measures(arr,oil,id,k);
 const table=data.length?'<table class="measures"><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
 data.map(([name,...values])=>'<tr><th scope="row">'+safe(name)+'</th>'+values.map(v=>'<td>'+safe(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'';
 const reminder=trialNote(id,oil,k);
 return (reminder?'<aside class="notice" style="border-left:4px solid var(--tomato)"><strong>Next batch trial</strong><br>'+safe(reminder.split(' · ')[1])+'</aside>':'')+table+notes.map(n=>'<p class="measure-notes">'+safe(n)+'</p>').join('');
}
function copyRows(arr,oil,id,k=1){
 const {head,data,notes}=measures(arr,oil,id,k);
 const reminder=trialNote(id,oil,k);
 return [...(reminder?[reminder]:[]),...(data.length?[head,...data].map(row=>row.join(' | ')):[]),...notes];
}
const weighForm=id=>'<details class="weigh"><summary>Set my Durosoft weight</summary><p>Zero the scale with an empty spoon. For the original 500 ml batch, fill it with '+(id==='everyday'?'just over ½ tsp':'¼ tsp')+' of Durosoft and enter the net weight. Saved in this browser for this recipe only.</p><form id="weigh-form"><label>Grams <input required type="number" min="0.01" step="0.01" inputmode="decimal"></label> <button>Save</button><button type="button" id="clear-weight">Clear</button></form></details>';
const toast=s=>{const el=$('#toast');if(!el)return;el.textContent=s;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3200)};
const entries=(kind)=>all(kind);
const availableBlends=x=>entries('fragrance').filter(f=>x.id==='reed-diffuser'?f.id==='zest':f.id!=='zest');
const blendIngredients=(x,f)=>x.id==='reed-diffuser'&&f.id==='zest'?zestBatch.map(([oil,ml])=>[oil,ml+' ml · ≈'+Math.round(ml*20)+' drops']):f.ingredients;
const measureNote='1 tsp = 5 ml. ≈ means estimated. Gram estimates use typical densities and may vary by supplier. For small blends count drops (roughly 20 per ml). For the diffuser measure in ml. Columns are alternatives.';
function showDetail(kind,id){
const x=entries(kind).find(item=>item.id===id);if(!x)return;
const original=products.includes(x)?parseFloat(x.batch):0;
let k=1;
const unit=['pure','paws'].includes(id)?'g':'ml';
const size=()=>fmt(original*k)+' '+unit;
function method(){
 const steps=[...(x.method||[])];
 if(k===1)return steps;
 if(id==='reed-diffuser'){
  steps[2]=steps[2].replace('32.4 tsp (162 ml)',fmt(32.4*k)+' tsp ('+fmt(162*k)+' ml)');
  steps[3]='Decant the '+size()+' batch into suitable bottles, leaving headspace. Seal any spare bottles and store upright, cool and dark.';
 }else if(original)return steps.map(step=>step.replace('500 ml',size()).replace('10 tsp (50 ml)',fmt(10*k)+' tsp ('+fmt(50*k)+' ml)'));
 return steps;
}
const notes=()=>id==='everyday'&&k!==1?'The alcohol range above is scaled to this batch. No baking soda or washing soda.':x.notes||'';
const isProduct=kind==='product',section=isProduct?'BASE RECIPE':'FRAGRANCE / ESSENTIAL OILS';
let html='<div class="micro">'+section+'</div><h2>'+safe(x.name)+'</h2><p class="sub" id="batch-label">'+safe(isProduct?(x.type||'Product')+' · '+(x.batch||'Batch to confirm'):(x.family||'Signature fragrance'))+'</p><p class="description">'+safe(x.description||'VEYA formulation.')+'</p>';
if(original)html+='<div class="weigh batch-control"><label for="batch-size"><strong>Final batch size ('+unit+')</strong></label> <input id="batch-size" type="number" style="width:110px" inputmode="decimal" min="1" step="any" required value="'+original+'"> <button type="button" id="batch-reset">Reset</button><div role="status" id="batch-message"></div></div>';
html+='<div class="detail-block"><h4>01 / '+(isProduct?'BASE INGREDIENTS':'ESSENTIAL OIL COMPOSITION')+'</h4>'+'<div id="quantities">'+rows(x.ingredients,!isProduct,id)+'</div>'+(['everyday','yogamat'].includes(id)?weighForm(id):'')+'</div>';
if(isProduct){
html+='<div class="detail-block"><h4>02 / CHOOSE A FRAGRANCE</h4><p class="description">'+(x.id==='reed-diffuser'?'Select the recorded diffuser blend for exact batch quantities. Other blends require separate testing.':'The base recipe above stays the same. Select a blend below to view the oil composition for this batch.')+'</p><div class="recipe-select"><label for="blend-choice">FRAGRANCE BLEND</label><select id="blend-choice"><option value="">Select your fragrance…</option>'+(x.id==='reed-diffuser'?'':'<option value="none">No added fragrance</option>')+availableBlends(x).map(f=>'<option value="'+safe(f.id)+'">'+safe(f.name)+(f.name.toLowerCase()===(x.fragrance||'').toLowerCase()?' · ORIGINAL PAIRING':'')+'</option>').join('')+'</select><div id="blend-result" class="blend-result" aria-live="polite"><p class="blend-placeholder">Choose a fragrance above to reveal its oils and measurements.</p></div></div></div>';
html+='<div class="detail-block"><h4>03 / THE METHOD</h4><ol class="steps" id="batch-steps">'+(Array.isArray(x.method)?x.method:[]).map(z=>'<li>'+safe(z)+'</li>').join('')+'</ol></div>';
}else html+='<div class="detail-block"><h4>02 / ORIGINALLY PAIRED WITH</h4><p>'+safe(x.forProduct||'An independent fragrance blend')+'</p></div>';
html+='<div class="detail-block"><h4>FORMULATION NOTES</h4><p class="description" id="batch-notes">'+safe(notes())+'</p><p class="description">'+(['pure','paws'].includes(id)?'Grams are the reference amounts from the 500 g draft. Tsp and ml are approximate using typical densities; use the grams column for mixing. Fragrance drop and volume estimates vary by oil and dropper.':measureNote)+'</p></div>'+'<div class="caution"><b>CARE & SAFETY</b><p>'+safe(x.caution||'A personal blend record, not a tested or certified formulation. Check materials, skin sensitivity and pet safety before use; avoid exposing cats to essential oils.')+'</p></div>';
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
   $('#quantities').innerHTML=rows(x.ingredients,false,id,k);
   form.parentElement.open=false;
   toast(clear?'Weight cleared':'Weight saved');
  }catch{toast('Unable to save in this browser')}
 }
 form.onsubmit=e=>{e.preventDefault();record(false)};
 $('#clear-weight').onclick=()=>record(true);
}
if(isProduct){
function renderBlend(){
const id=$('#blend-choice').value;selected=entries('fragrance').find(f=>f.id===id)||null;
$('#blend-result').innerHTML=id==='none'?'<p class="blend-placeholder">Unscented batch — no essential-oil drops to add.</p>':selected?'<h3>'+safe(selected.name)+'</h3><p>'+safe(selected.description||selected.family||'')+'</p>'+rows(blendIngredients(x,selected),true,id,k)+'<p class="notice">Fragrance entries are stored independently in the <a href="./fragrances.html"><u>Fragrance Library</u></a>.</p>':'<p class="blend-placeholder">Choose a fragrance above to reveal its oils and measurements.</p>';
}
$('#blend-choice').addEventListener('change',renderBlend);
if(['pure','paws'].includes(id)){$('#blend-choice').value='warm-luxe';renderBlend();}
if(original){
 const field=$('#batch-size');
 function resize(){
  const value=field.valueAsNumber;
  const valid=Number.isFinite(value)&&value>=1&&Number.isFinite(value*1000);
  $('#batch-message').textContent=valid?'':'Enter at least 1 '+unit+'. Still showing '+size()+'.';
  $('#copy-recipe').disabled=$('#print-recipe').disabled=!valid;
  if(!valid)return;
  k=value/original;
  $('#batch-label').textContent=x.type+' · '+(k===1?x.batch:size());
  $('#quantities').innerHTML=rows(x.ingredients,false,id,k);
  $('#batch-steps').innerHTML=method().map(step=>'<li>'+safe(step)+'</li>').join('');
  $('#batch-notes').textContent=notes();
  renderBlend();
 }
 field.addEventListener('input',resize);
 $('#batch-reset').onclick=()=>{field.value=original;resize()};
}
}
$('#copy-recipe').onclick=()=>{
const out=[x.name,isProduct?x.type+(original?' · '+size():''):x.family,x.description,'BASE / INGREDIENTS',...copyRows(x.ingredients,!isProduct,id,k)];
if(isProduct)out.push('SELECTED FRAGRANCE',selected?selected.name:$('#blend-choice').value==='none'?'None':'Not selected',...(selected?copyRows(blendIngredients(x,selected),true,id,k):[]),'METHOD',...method());
out.push('NOTES',notes(),['pure','paws'].includes(id)?'Grams are the reference amounts. Tsp and ml are approximate.':measureNote);out.push('SAFETY',x.caution||'Personal formulation; safety not certified.');
navigator.clipboard.writeText(out.join('\n')).then(()=>toast('Recipe copied')).catch(()=>toast('Unable to access clipboard'));
};$('#print-recipe').onclick=()=>window.print();
}
function renderProducts(){
const items=entries('product');$('#product-count').textContent=String(items.length).padStart(2,'0')+' BASE RECIPES';
$('#product-cards').innerHTML=items.map((x,i)=>'<article class="product-card" role="button" tabindex="0" data-kind="product" data-id="'+safe(x.id)+'"><div class="topline"><span>'+safe(x.id==='pure'?'KITCHEN CLEANING':x.id==='paws'?'LITTER TRAY & FLOOR':x.type||'FORMULATION')+'</span><span>'+ (x.status?safe(x.status):'NO. '+String(i+1).padStart(3,'0'))+'</span></div><img class="drawing" alt="" src="./'+encodeURIComponent(x.id)+'.svg"><div class="card-foot"><h3>'+safe(x.name)+'</h3><p>'+safe(x.description||'An original VEYA formulation.')+'</p><div class="card-base"><span>'+safe(x.batch||'BATCH TBC')+'</span><span>VIEW RECIPE ↗</span></div></div></article>').join('');
}
function renderFragrances(){
const items=entries('fragrance');$('#fragrance-count').textContent=String(items.length).padStart(2,'0')+' FRAGRANCE BLENDS';
$('#fragrance-cards').innerHTML=items.map((x,i)=>'<article class="fragrance-card" role="button" tabindex="0" data-kind="fragrance" data-id="'+safe(x.id)+'"><div class="topline"><span>BLEND NO. '+String(i+1).padStart(3,'0')+'</span><span>✦</span></div><img class="drawing" alt="" src="./'+encodeURIComponent(x.id)+'.svg"><div><h3>'+safe(x.name)+'</h3><p>'+safe(x.family||x.description||'Original essential-oil composition')+'</p></div><div class="bottom"><span>'+safe(x.forProduct?''+x.forProduct:'INDEPENDENT BLEND')+'</span><span>VIEW BLEND ↗</span></div></article>').join('');
}
const page=document.body.dataset.page;
if(page==='products')renderProducts();if(page==='fragrances')renderFragrances();
document.querySelectorAll('[data-id][data-kind]').forEach(el=>{const open=()=>showDetail(el.dataset.kind,el.dataset.id);el.addEventListener('click',open);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
if(page==='products'){
 const openLink=()=>{if(location.hash==='#paws'&&!$('#detail').open)showDetail('product','paws');else if(['#renew','#pure','#prep'].includes(location.hash)&&!$('#detail').open)showDetail('product','pure')};
 window.addEventListener('hashchange',openLink);openLink();
}
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
let pendingInstall=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pendingInstall=e;$('#install-veya').classList.add('visible')});
$('#install-veya').addEventListener('click',async()=>{if(!pendingInstall)return;pendingInstall.prompt();await pendingInstall.userChoice;pendingInstall=null;$('#install-veya').classList.remove('visible')});
window.addEventListener('appinstalled',()=>$('#install-veya').classList.remove('visible'));
})();

