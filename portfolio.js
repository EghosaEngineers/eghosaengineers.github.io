'use strict';
const $ = (q, node=document) => node.querySelector(q);
const $$ = (q, node=document) => [...node.querySelectorAll(q)];
const paths = {
 sun:'M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M17.5 17.5L19 19M5 19L6.5 17.5M17.5 6.5L19 5M16.5 12a4.5 4.5 0 1 0-9 0 4.5 4.5 0 1 0 9 0',
 moon:'M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
 arrow:'M5 19 19 5M5 5H19V19', right:'M4 12H20M13 5L20 12 13 19',left:'M20 12H4M11 5L4 12 11 19',
 down:'M12 3V21M5 14L12 21 19 14',up:'M12 21V3M5 10L12 3 19 10',
 download:'M12 3V15M7 10L12 15 17 10M4 15V19Q4 21 6 21H18Q20 21 20 19V15',
 copy:'M9 9H21V21H9ZM15 5V3H3V15H5',menu:'M3 7H21M3 17H21',
 close:'M5 5L19 19M19 5L5 19',zoom:'M3 10V3H10M14 3H21V10M3 14V21H10M14 21H21V14',
 chevron:'M5 9L12 16 19 9', check:'M4 12L9 17 20 6',play:'M6 3L21 12 6 21Z',pause:'M8 4V20M16 4V20'
};
const icon = name=>`<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const assets = window.portfolioFiles || {};
function src(name){return assets['assets/'+name]||'assets/'+name}
function theme(mode){
 document.documentElement.dataset.theme=mode;
 $('#theme').innerHTML=icon(mode==='light'?'moon':'sun');
 $('#theme').setAttribute('aria-label','Use '+(mode==='light'?'dark':'light')+' theme');
 $('meta[name="theme-color"]').content=mode==='light'?'#f6f8f6':'#080b0a';
}
try{theme(localStorage.getItem('ee-mode')||'dark')}catch{theme('dark')}
$('#theme').onclick=()=>{
 const mode=document.documentElement.dataset.theme==='light'?'dark':'light';
 theme(mode);try{localStorage.setItem('ee-mode',mode)}catch{}
};
function menu(open){
 $('#header').classList.toggle('opened',open);
 $('.menu').setAttribute('aria-expanded',String(open));
 $('.menu').setAttribute('aria-label',open?'Close menu':'Open menu');
 $('.menu').innerHTML=icon(open?'close':'menu');
}
$('.menu').onclick=()=>menu(!$('#header').classList.contains('opened'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#header').classList.contains('opened')){menu(false);$('.menu').focus()}});
const projects=[
 {id:'biosensor',title:'Multiplex biosensor cartridge',category:'Microfluidics',eyebrow:'M.S. thesis · In progress',cover:'wafer.webp',alt:'Patterned electrode array on a wafer under yellow cleanroom lighting',tags:['SolidWorks','CoventorWare','Microfluidics'],summary:'A six-site electrode array for distinguishing three biomarkers using one fluorescence color.'},
 {id:'mems',title:'MEMS design & analysis',category:'Modeling',eyebrow:'ME 685 · Design portfolio',cover:'acc-layout.png',alt:'Accelerometer layout from the MEMS workbook',tags:['Excel workbook','COMSOL','MEMS'],summary:'Explore all six worksheets in my design portfolio covering accelerometers, optical actuators and acoustic microfluidics.'},
 {id:'pump',title:'Programmable syringe pump',category:'Devices',eyebrow:'ME 683 · Team project',cover:'pump.webp',alt:'Assembled stepper-driven syringe pump on a laboratory bench',tags:['Arduino','Motion control','Testing'],summary:'An open-loop syringe pump tested at five flow settings under two outlet conditions.'},
 {id:'lung',title:'Lung-on-a-chip prototype',category:'Microfluidics',eyebrow:'ME 685 · Team project',cover:'chip.webp',alt:'Microfluidic chip with red and blue dye in its channels',tags:['CoventorWare','Mask design','PDMS'],summary:'From a two-channel mask layout to a fabricated device for observing dye transfer across a membrane.'},
 {id:'lvad',title:'Cardiovascular simulation',category:'Modeling',eyebrow:'ME 580 · Individual study',cover:'chart',alt:'Simulated arterial pressure with and without cardiac support',tags:['MATLAB','Biomechanics','Simulation'],summary:'A comparison of constant and pulsatile assist pump flow in a two-element Windkessel model.'},
 {id:'injector',title:'Spring-driven autoinjector',category:'Devices',eyebrow:'ME 683 · Team project',cover:'injector.webp',alt:'Yellow 3D-printed autoinjector demonstrator with a blunt nozzle',tags:['Prototyping','3D printing','Verification'],summary:'A needle-free classroom prototype evaluated for delivery volume, timing and trigger force.'}
];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const figures=[
 ['biosensor','Biosensor cartridge','exploded.webp','Exploded concept illustration of the microfluidic cartridge, adhesive channels and electrode array'],
 ['biosensor','Patterned wafer','wafer.webp',projects[0].alt],
 ['lung','Lung-on-a-chip','chip.webp',projects[3].alt],
 ['pump','Syringe pump','pump.webp',projects[2].alt]
];
let slide=0;
function showSlide(n){
 slide=(n+figures.length)%figures.length;
 const [target,name,file,alt]=figures[slide];
 const labels=`<svg class="annotations" viewBox="0 0 840 680" aria-hidden="true">
  <path d="M285 170L222 107H61 M646 293L723 370H813 M488 504L564 580H805"/>
  <g><circle cx="285" cy="170" r="5"/><circle cx="646" cy="293" r="5"/><circle cx="488" cy="504" r="5"/></g>
  <text x="61" y="93">Fluidic cartridge</text><text x="813" y="397" text-anchor="end">Adhesive channels</text><text x="805" y="607" text-anchor="end">Electrode array</text>
 </svg>`;
 $('#show-stage').innerHTML=`<a class="graphic ${slide?'photograph photo-'+target:'exploded'}" href="#project/${target}" aria-label="View ${name} project"><img src="${src(file)}" alt="${alt}" fetchpriority="high">${slide?'':labels}</a>`;
 $('#featured-link').href='#project/'+target;
 $('#featured-link').innerHTML=`<span>FIG. 0${slide+1}</span> ${name}${icon('arrow')}`;
}
$$('[data-shift]').forEach(b=>b.onclick=()=>showSlide(slide+Number(b.dataset.shift)));
let touch;
$('#show-stage').addEventListener('touchstart',e=>{touch=e.changedTouches[0]},{passive:true});
$('#show-stage').addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=touch.clientX-t.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(touch.clientY-t.clientY)*1.3)showSlide(slide+Math.sign(dx));touch=null},{passive:true});
showSlide(0);
// PROJECT_CONTENT
// Recompute pressure using the time step and equations from LVAD_extra_credit.m.
function simulate(mean,amp){
 let p=87.5+mean, recent=[],wave=[];
 for(let i=0;i<=20000;i++){
  const t=i/1000, phase=i%800/1000;
  if(i>=16000)recent.push(p);
  if(i>=17600&&i%5===0)wave.push(p);
  const q=phase<=.3?70*Math.PI/.6*Math.sin(Math.PI*phase/.3):0;
  p+=.001/1.5*(q+mean+amp*Math.sin(2*Math.PI*t/.8)-p);
 }
 const avg=recent.reduce((a,b)=>a+b,0)/recent.length;
 const pp=Math.max(...recent)-Math.min(...recent);
 return {wave,map:avg.toFixed(2),pp:pp.toFixed(2),pi:(pp/avg).toFixed(3)};
}
const cases=[simulate(0,0),simulate(30,0),simulate(30,15)];
function wavePlot(card=false,active=2){
 const y=v=>((150-v)*2.8+24).toFixed(2);
 const path=series=>series.wave.map((v,i)=>(i?'L':'M')+(52+i*1.16).toFixed(1)+' '+y(v)).join(' ');
 return `<svg viewBox="0 0 640 300" class="wave" role="img" aria-label="Arterial pressure versus time over three simulated heartbeats">
 ${[70,90,110,130,150].map(v=>`<path class="axis" d="M52 ${y(v)}h557"/><text x="40" y="${+y(v)+6}" text-anchor="end">${v}</text>`).join('')}
 ${[0,1,2,3,4,5,6].map(i=>`<path class="axis" d="M${52+i*92.8} 24v224"/><text x="${52+i*92.8}" y="276" text-anchor="middle">${(i*.4).toFixed(1)}</text>`).join('')}
 ${cases.map((c,i)=>`<path d="${path(c)}" class="curve c${i}" opacity="${i===active?1:i===0?.8:.46}" stroke-width="${i===active?4:2.5}" ${i===1?'stroke-dasharray="6 5"':''}/>`).join('')}</svg>`;
}
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';
$('#project-grid').innerHTML=projects.map(p=>`<a href="#project/${p.id}" class="card" data-category="${p.category}" id="card-${p.id}">
<div class="cover ${p.id}">${p.cover==='chart'?wavePlot(true):`<img loading="lazy" alt="${p.alt}" src="${src(p.cover)}">`}</div>
<div class="card-body"><small>${p.eyebrow}</small><div class="card-title"><h3>${p.title}</h3>${icon('arrow')}</div>
<p>${p.summary}</p>${tags(p)}</div></a>`).join('');
$('#filters').innerHTML=['All','Microfluidics','Devices','Modeling'].map((v,i)=>`<button aria-pressed="${!i}">${v}</button>`).join('');
function filter(active){
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===active)));
 let visible=0;
 $$('.card').forEach(el=>{el.hidden=active.textContent!=='All'&&el.dataset.category!==active.textContent;if(!el.hidden)visible++});
 $('#count').textContent=visible+' projects shown';
}
$$('#filters button').forEach(b=>b.onclick=()=>filter(b));
const heading=(h,t)=>`<h2>${h}</h2><p>${t}</p>`;
const table=(heads,rows)=>`<div class="table"><table><thead><tr>${heads.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(d=>'<td>'+d+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
function photo(file,caption,cls=''){
 return `<figure class="support ${cls}"><button data-zoom="${file}" aria-label="Expand image: ${caption}"><img alt="${caption}" src="${src(file)}"><span>${icon('zoom')}</span></button><figcaption>${caption}</figcaption></figure>`
}
const download=(name,label)=>`<a href="documents/${name}" download class="btn primary">${label} ${icon('download')}</a>`;
const biosensor=()=>`
<div class="pair">${photo('cartridge.webp','My SolidWorks cartridge design','contain')}${photo('wafer.webp','Electrode pattern on the wafer at NanoFAB.SDSU','wafer')}</div>
${heading('One color, three biomarkers','My thesis explores how to distinguish MMP-9, IL-6 and CRP in a single cartridge. I assigned two working electrodes to each biomarker. The position of a signal identifies the target, so all three can use a common red fluorescent label.')}
${heading('From layout to fabrication','I designed the cartridge in SolidWorks and the photolithography masks in CoventorWare. I use Graphtec Studio to lay out the channels and a vinyl cutter to form them in adhesive sheets. Electrolytic pumping moves fluid through the cartridge.')}
<figure class="flow"><img src="${src('flow-poster.png')}" alt="Flow field visualization in a channel and detection chamber"><button class="btn outline" data-flow>${icon('play')} Play flow simulation</button></figure>
<p class="caption">Velocity simulation from my design study. The animation illustrates flow in a simplified geometry.</p>
${heading('What I’m testing next','The proposed design uses a hydrogel to hold capture aptamers on glassy carbon without a separate gold coating. My next evaluation will compare the two sites for each target, check selectivity and measure how consistently the cartridge delivers fluid.')}
${photo('exploded.webp','Exploded concept illustration. Layer spacing and colors are illustrative.','render')}`;
const memsTabs=[
 ['Fixed Variables','Design inputs','The starting values include a 2 µm polysilicon thickness, a 1.3 µm nominal gap and a 100 fF target capacitance. I collected material properties and geometry here to document my assumptions.'],
 ['Acc DB Rule','Accelerometer design','I varied spring length across seven cases while holding sensing capacitance fixed. Doubling the length from 50 to 100 µm reduced the calculated spring stiffness by a factor of eight. The drop in natural frequency illustrates the trade-off between flexibility and frequency response.'],
 ['Acc DB Analysis','Accelerometer simulation','I compared displacement and eigenfrequency across the same seven lengths. Both models show frequency falling as the springs lengthen. The simulated frequencies are about four times the analytical estimates. I would check geometry, boundary conditions and mode selection before treating the methods as equivalent.'],
 ['Optical DB Analysis','Optical actuation','I evaluated restoring torque and electrostatic torque over a range of angles at five voltages, from 1 to 9 V. The workbook plots both torques against angle so the effect of changing voltage can be inspected separately.'],
 ['Optical DBA Analysis','Optical simulation','I compared displacement plots at five voltages with the analytical study. This worksheet includes simulation images, voltage versus displacement plots and a force comparison.'],
 ['Sheet1','Acoustic microfluidics','I compared acoustic and drag forces for three particle sizes across a range of pressures. This final sheet includes transducer geometry, material assumptions and plots of the force ratios.']
];
const springLengths=[25,50,62,75,78,100,125];
const analytical=[97.73,34.55,25.02,18.81,17.73,12.22,8.74];
const simulated=[381.5,138.01,100.19,75.357,71.051,48.849,34.834];
const stiffness=[83.122,10.390,5.450,3.079,2.737,1.299,.665];
const sensitivity=[0.026467,0.2117359,0.4037007,0.7146086,0.8038375,1.6938871,3.3083732];
function springResult(i){
 return `<span>Stiffness<b>${stiffness[i].toFixed(3)} <em>N/m</em></b></span><span>Natural frequency<b>${analytical[i].toFixed(2)} <em>kHz</em></b></span><span>Sensitivity<b>${sensitivity[i].toFixed(3)} <em>nm</em></b></span>`;
}
function memsBody(i){
 let h='<h3>'+memsTabs[i][1]+'</h3><p>'+memsTabs[i][2]+'</p>';
 if(i===1||i===2)h+=table(['Length (µm)',i===1?'Stiffness (N/m)':'Model (kHz)',i===1?'Frequency (kHz)':'Simulation (kHz)'],springLengths.map((l,j)=>[l,i===1?stiffness[j].toFixed(3):analytical[j].toFixed(2),i===1?analytical[j].toFixed(2):simulated[j].toFixed(3)]));
 if(i===2)h+=photo('acc-mode.jpg','Simulated accelerometer displacement at a spring length of 50 µm','contain');
 if(i===4)h+=photo('optical.jpg','Displacement field from the optical device study','contain');
 if(i===5)h+=table(['Particle model','Radius (µm)'],[['Platelet','1.25'],['Red blood cell','3.75'],['White blood cell','6.00']]);
 return h;
}
// CASE_STUDIES
const mems=()=>`
<p>My ME 685 portfolio brings together three design studies in microelectromechanical systems. I used Excel to compare design equations, parameter sweeps and simulation results.</p>
<div class="download-box">${download('ME685-MEMS-Portfolio.xlsx','Download full workbook')}<span>Original Excel file · All 6 worksheets · 3.5 MB</span></div>
<h2>Explore the workbook</h2>
<p>Choose a worksheet to preview its focus. The download contains the original formulas, charts and simulation images.</p>
<div class="sheets"><div class="sheet-buttons" role="group" aria-label="Worksheet previews">${memsTabs.map(([name],i)=>`<button data-tab="${i}" aria-pressed="${i===1}"><small>0${i+1}</small>${name}</button>`).join('')}</div><div id="sheet" aria-live="polite">${memsBody(1)}</div></div>
${heading('What changes when the spring gets longer?','At a fixed sensing capacitance of 100 fF, longer springs gave the accelerometer more displacement for the same input. The trade-off was a lower natural frequency. Choose a spring length to compare the seven designs.')}
<div class="experiment spring">
 <div class="modes" role="group" aria-label="Spring length in micrometers">${springLengths.map((l,i)=>`<button data-spring="${i}" aria-pressed="${i===1}">${l} µm</button>`).join('')}</div>
 <div class="metrics" id="spring-results" aria-live="polite">${springResult(1)}</div>
</div>
<p class="caption">Analytical values from the Acc DB Rule worksheet, rounded for display. Stiffness uses the source table’s units of N/m.</p>`;
const pump=()=>`
${photo('pump.webp','Benchtop syringe pump with a stepper motor and lead screw','bench')}
${heading('Turning motor steps into flow','Our team designed a pump with printed brackets to hold the syringe body steady while a lead screw moved the plunger. The Arduino program converts millimeters of travel to step pulses and runs a preset sequence of moves, pauses and reversals.')}
${heading('Five flow settings','We compared commanded flow with water collected over time. The highest measured deviation was 3.0% with an open outlet and 3.9% with a restricted outlet.')}
${table(['Outlet','Target (mL/min)','Measured (mL/min)','Error'],[['Open','3','3.090','3.0%'],['Open','10','10.181','1.8%'],['Open','18','18.305','1.7%'],['Restricted','2','2.078','3.9%'],['Restricted','5','5.177','3.5%']])}
${heading('What the measurements revealed','All five readings were above their setpoints. At 18 mL/min, five repeat trials averaged 18.17 mL/min. An inline flow sensor could help distinguish mechanical startup effects from errors in collection timing.')}
<div class="download-box">${download('SyringePump.ino','Download Arduino sketch')}<span>ME 683 team demonstration · INO</span></div>`;
const lung=()=>`
<div class="pair">${photo('mask.png','My CoventorWare layout for the two channels','contain')}${photo('chip.webp','Dye in the assembled two-channel prototype','dye')}</div>
${heading('My role in the design','I reviewed published lung-on-a-chip devices and designed the photolithography mask in CoventorWare. The layout defines separate gas and liquid channels, each 13 mm long and 500 µm wide. A porous membrane separates the layers.')}
${heading('Simulation and fabrication','Our team modeled steady laminar flow in COMSOL, fabricated the channels and assembled the device. When the initial PDMS-to-glass bond proved unreliable, we switched to double-sided adhesive. It held the layers together more reliably but made the channels harder to see.')}
<div class="pair">${photo('comsol.png','COMSOL flow field from the team analysis','contain')}${photo('mold.webp','Patterned wafer during fabrication')}</div>
${heading('A first transport test','We observed dye transfer across the membrane. One outlet remained blocked, and the pores were too coarse for a realistic barrier model. The next iteration would need a finer membrane and reliable ports before testing barrier function.')}`;
function plotState(i){
 const s=cases[i];
 return `<div class="plot-title">Arterial pressure (mmHg)</div>${wavePlot(false,i)}
 <div class="plot-note">Time (s) · Final three simulated cycles</div>
 <div class="key"><span>Unassisted</span><span>Constant</span><span>Modulated</span></div>
 <div class="metrics"><span>Mean pressure<b>${s.map} <em>mmHg</em></b></span><span>Pulse pressure<b>${s.pp} <em>mmHg</em></b></span><span>Pulsatility index<b>${s.pi}</b></span></div>`;
}
const lvad=()=>`
<p>I extended a two-element Windkessel model in MATLAB to examine how a left ventricular assist device (LVAD) affects arterial pressure. I kept the heart’s native flow fixed and varied the prescribed pump flow.</p>
<div class="experiment">
<div class="modes" role="group" aria-label="Highlight a pump condition">${['Unassisted','Constant','Modulated'].map((v,i)=>`<button data-mode="${i}" aria-pressed="${i===2}">${v}</button>`).join('')}</div>
<div id="plot" aria-live="polite">${plotState(2)}</div></div>
<p class="caption">Browser reproduction of my MATLAB model. The metrics use the final five cycles of a 20-second simulation with a 1 ms time step.</p>
${heading('Same mean flow, different pulse','With mean pump flow held at 30 mL/s, sinusoidal modulation increased pulse pressure from 30.38 to 32.41 mmHg. Mean arterial pressure stayed at 117.50 mmHg in both cases.')}
${heading('Numerical checks','I compared mean inflow and outflow and repeated the computation with smaller time steps. The model isolates the effects of a prescribed waveform. It does not predict the performance of a specific clinical device.')}
<div class="download-box">${download('LVAD-MATLAB.zip','Download MATLAB study')}<span>Source code, report and AI disclosure · ZIP</span></div>`;
const injector=()=>`
<div class="device">${photo('injector.webp','Printed housing with a blunt nozzle','yellow')}<div>${heading('A one-handed demonstrator','Our team designed a spring-driven prototype with a printed housing and a blunt nozzle. We used water to test the trigger and plunger in a classroom setting.')}
${heading('Five delivery trials','The mean volume was 0.53 mL against a 0.55 mL target. All five trials met the ±0.05 mL tolerance. Four finished in under one second.')}</div></div>
${table(['Trial','Delivered (mL)','Time (s)'],[[1,'0.52','0.87'],[2,'0.54','1.15'],[3,'0.54','0.85'],[4,'0.52','0.92'],[5,'0.53','0.88']])}
${heading('A trigger design trade-off','We estimated the activation force at 1.3 to 2.3 N, below our design target of 5 to 10 N. The trigger could release too easily, so we proposed a mechanical lock to reduce the risk of accidental activation.')}`;
const content={biosensor,mems,pump,lung,lvad,injector};
// ROUTING
const home=$('#home'),detail=$('#detail'),viewer=$('#viewer');
function drawProject(p){
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 detail.innerHTML=`<a class="inline back" href="#projects">${icon('left')} All projects</a>
 <div class="study-head"><small>${p.eyebrow}</small><h1>${p.title}</h1>${tags(p)}</div>
 <div class="study-body">${content[p.id]()}</div>
 <div class="end-study"><a href="#projects">${icon('left')} Projects</a><a href="#project/${next.id}"><span>Next project</span> ${next.title} ${icon('right')}</a></div>`;
 $$('[data-tab]',detail).forEach(b=>b.onclick=()=>{
  $$('[data-tab]',detail).forEach(q=>q.setAttribute('aria-pressed',String(q===b)));
  $('#sheet').innerHTML=memsBody(+b.dataset.tab);
 });
 $$('[data-spring]',detail).forEach(b=>b.onclick=()=>{
  $$('[data-spring]',detail).forEach(q=>q.setAttribute('aria-pressed',String(q===b)));
  $('#spring-results').innerHTML=springResult(+b.dataset.spring);
 });
 $$('[data-mode]',detail).forEach(b=>b.onclick=()=>{
  $$('[data-mode]',detail).forEach(q=>q.setAttribute('aria-pressed',String(q===b)));
  $('#plot').innerHTML=plotState(+b.dataset.mode);
 });
 const flow=$('[data-flow]');
 if(flow)flow.onclick=()=>{
  const play=flow.getAttribute('aria-pressed')!=='true';
  flow.setAttribute('aria-pressed',String(play));
  $('.flow img').src=src(play?'flow.gif':'flow-poster.png');
  flow.innerHTML=play?icon('pause')+' Stop animation':icon('play')+' Play flow simulation';
 };
}
detail.onclick=e=>{
 const b=e.target.closest('[data-zoom]');if(!b)return;
 const caption=$('img',b).alt;
 $('figure',viewer).innerHTML=`<img src="${src(b.dataset.zoom)}" alt="${caption}"><figcaption>${caption}</figcaption>`;
 viewer.showModal();
};
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('button'))viewer.close()};
function activeSection(){
 let id='home';
 if(!detail.hidden)id='projects';
 else for(const s of ['projects','experience','about'])if($('#'+s).getBoundingClientRect().top<innerHeight*.35)id=s;
 $$('#nav a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
let position=0;
function route(scroll=true,fromHistory=false){
 if(viewer.open)viewer.close();
 menu(false);
 const to=location.hash.slice(1);
 const p=projects.find(x=>to==='project/'+x.id);
 const wasStudy=home.hidden;
 if(p&&!wasStudy)position=window.scrollY;
 home.hidden=!!p;detail.hidden=!p;
 document.title=p?p.title+' · Eghosa Edigin':'Eghosa Edigin · Bioengineering Portfolio';
 if(p){
  drawProject(p);
  window.scrollTo(0,0);detail.focus({preventScroll:true});
 }else{
  detail.innerHTML='';
  const dest=document.getElementById(to)||home;
  if(wasStudy)$('#main').focus({preventScroll:true});
  if(wasStudy&&fromHistory&&position>0)window.scrollTo(0,position);
  else if(dest===home)window.scrollTo({top:0,behavior:scroll&&!wasStudy&&!reduced.matches?'smooth':'instant'});
  else dest.scrollIntoView({behavior:scroll&&!wasStudy&&!reduced.matches?'smooth':'instant'});
 }
 activeSection();
}
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>route(false,true));
window.addEventListener('scroll',activeSection,{passive:true});
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!e.target.closest('#header')&&$('#header').classList.contains('opened'))menu(false);
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
 const url=a.getAttribute('href');
 if(url.startsWith('#')){
  e.preventDefault();
  if(url==='#contact'&&home.hidden){menu(false);$('#contact').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});return}
  if(url!==location.hash)history.pushState(null,'',url);
  route();
 }else if(window.portfolioFiles&&url.startsWith('documents/')&&a.hasAttribute('download')){
  e.preventDefault();
  function saveEmbeddedFile(){
   const [header,bytes]=document.getElementById(url).textContent.split(',');
   const type=header.slice(5,header.indexOf(';'));
   const raw=atob(bytes);
   const data=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
   const blob=new Blob([data],{type});
   const tmp=document.createElement('a');tmp.href=URL.createObjectURL(blob);tmp.download=url.split('/').pop();
   document.body.append(tmp);tmp.click();tmp.remove();setTimeout(()=>URL.revokeObjectURL(tmp.href),30000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',saveEmbeddedFile,{once:true});
  else saveEmbeddedFile();
 }
});
let copyTimer;
$('#copy').onclick=async()=>{
 const addr=$('.contacts a').textContent;
 let done=false;
 try{await navigator.clipboard.writeText(addr);done=true}catch{
  const sel=window.getSelection();sel.selectAllChildren($('.contacts a'));
  try{done=document.execCommand('copy')}catch{}
  if(done)sel.removeAllRanges();
 }
 $('#copy-status').textContent=done?'Email copied':'Email selected. Use Copy to save it.';
 $('#copy').innerHTML=icon(done?'check':'copy');
 clearTimeout(copyTimer);
 copyTimer=setTimeout(()=>{$('#copy-status').textContent='';$('#copy').innerHTML=icon('copy')},3000);
};
route(false);
