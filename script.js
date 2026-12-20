// ===== Edit your cars here =====
const CARS=[
{name:"Executive Sedan 1.8",type:"Sedan",year:2022,price:6500000,km:24000,fuel:"Petrol",trans:"Automatic",color:"#94a3b8",tag:"Featured"},
{name:"Family SUV 2.0",type:"SUV",year:2021,price:11200000,km:41000,fuel:"Diesel",trans:"Automatic",color:"#1e3a5f",tag:"Popular"},
{name:"City Hatchback 1.0",type:"Hatchback",year:2023,price:3900000,km:9000,fuel:"Petrol",trans:"Manual",color:"#dc2626",tag:"New Arrival"},
{name:"Hybrid Sedan 1.5",type:"Sedan",year:2022,price:7800000,km:18000,fuel:"Hybrid",trans:"Automatic",color:"#f1f5f9",tag:"Hybrid"},
{name:"Compact SUV 1.6",type:"SUV",year:2020,price:8300000,km:52000,fuel:"Petrol",trans:"Automatic",color:"#166534",tag:""},
{name:"Sport Hatchback 1.5T",type:"Hatchback",year:2022,price:5600000,km:21000,fuel:"Petrol",trans:"Manual",color:"#e8590c",tag:"Sporty"},
{name:"Luxury Sedan 2.5",type:"Sedan",year:2021,price:14500000,km:33000,fuel:"Petrol",trans:"Automatic",color:"#0f172a",tag:"Premium"},
{name:"Electric Crossover",type:"SUV",year:2023,price:12900000,km:6000,fuel:"Electric",trans:"Automatic",color:"#0ea5e9",tag:"Electric"}
];
const fmt=n=>"Rs. "+n.toLocaleString("en-PK");
function carSVG(type,c){
const bodies={
Sedan:'M30 122L40 102Q50 94 90 90L135 60Q145 54 165 54L245 54Q265 54 278 64L318 90Q355 94 366 106L372 122Q374 132 364 134L36 134Q26 132 30 122Z',
SUV:'M28 126L34 98Q40 88 80 84L112 50Q120 44 140 44L272 44Q290 44 300 56L322 86Q362 90 370 106L374 126Q376 136 366 136L36 136Z',
Hatchback:'M32 124L40 102Q50 94 92 90L132 58Q142 52 162 52L256 52Q276 54 288 68L322 92Q358 96 366 108L370 124Q372 134 362 136L38 136Z'};
const win={Sedan:'M143 68L166 62L206 62L206 90L118 90Z M216 62L246 62Q258 62 266 70L292 90L216 90Z',
SUV:'M120 56L142 50L206 50L206 86L96 86Z M216 50L268 50Q282 50 290 60L308 86L216 86Z',
Hatchback:'M138 64L160 58L204 58L204 90L108 90Z M214 58L254 58Q268 60 276 70L300 90L214 90Z'};
const wheel=x=>`<circle cx="${x}" cy="136" r="27" fill="#111827"/><circle cx="${x}" cy="136" r="15" fill="#cbd5e1"/><circle cx="${x}" cy="136" r="5" fill="#475569"/>`;
return `<svg viewBox="0 0 400 180" role="img" aria-label="${type} car illustration"><ellipse cx="200" cy="166" rx="170" ry="9" fill="rgba(15,23,42,.18)"/><path d="${bodies[type]}" fill="${c}"/><path d="${win[type]}" fill="#bfdbfe" opacity=".9"/><path d="M36 112L364 112" stroke="rgba(0,0,0,.18)" stroke-width="2"/><rect x="352" y="104" width="16" height="8" rx="3" fill="#fde68a"/><rect x="30" y="108" width="12" height="8" rx="3" fill="#ef4444"/>${wheel(105)}${wheel(295)}</svg>`}
function cardHTML(c){return `<article class="car"><div class="pic">${c.tag?`<span class="tag">${c.tag}</span>`:""}${carSVG(c.type,c.color)}</div><div class="body"><h3>${c.name}</h3><div class="price">${fmt(c.price)}</div><div class="specs"><span>${c.year}</span><span>${c.km.toLocaleString()} km</span><span>${c.fuel}</span><span>${c.trans}</span></div><a class="btn sm dark" href="contact.html">Book Test Drive</a></div></article>`}
function render(el,list){el.innerHTML=list.length?list.map(cardHTML).join(""):'<p class="empty">No cars match your search. Try changing the filters.</p>'}
document.addEventListener("DOMContentLoaded",()=>{
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
const mb=document.querySelector(".menu-btn"),nav=document.querySelector(".nav ul");
if(mb)mb.addEventListener("click",()=>nav.classList.toggle("open"));
const hc=document.getElementById("hero-car");if(hc)hc.innerHTML=carSVG("Sedan","#e8590c");
const feat=document.getElementById("featured");if(feat)render(feat,CARS.slice(0,4));
// inventory filters
const grid=document.getElementById("inventory");
if(grid){
const q=document.getElementById("q"),t=document.getElementById("ftype"),f=document.getElementById("ffuel"),p=document.getElementById("fprice"),s=document.getElementById("fsort");
const params=new URLSearchParams(location.search);
if(params.get("type"))t.value=params.get("type");
if(params.get("price"))p.value=params.get("price");
const apply=()=>{let l=CARS.filter(c=>c.name.toLowerCase().includes(q.value.toLowerCase())&&(!t.value||c.type===t.value)&&(!f.value||c.fuel===f.value)&&(!p.value||c.price<=+p.value));
if(s.value==="low")l.sort((a,b)=>a.price-b.price);if(s.value==="high")l.sort((a,b)=>b.price-a.price);if(s.value==="new")l.sort((a,b)=>b.year-a.year);
render(grid,l);document.getElementById("count").textContent=l.length+" car"+(l.length===1?"":"s")+" found"};
[q,t,f,p,s].forEach(e=>e.addEventListener("input",apply));apply()}
// finance calculator
const calc=document.getElementById("calc");
if(calc){const run=()=>{const P=+calc.price.value,d=+calc.down.value/100,n=+calc.months.value,r=+calc.rate.value/1200;const L=P*(1-d);const m=r?L*r/(1-Math.pow(1+r,-n)):L/n;document.getElementById("monthly").textContent=isFinite(m)?fmt(Math.round(m)):"—"};
calc.addEventListener("input",run);run()}
// forms (front-end only)
document.querySelectorAll("form[data-form]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const ok=f.querySelector(".ok");ok.classList.add("show");f.reset()}));
});
