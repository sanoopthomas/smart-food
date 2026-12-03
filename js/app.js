/* Smart Food & Medication-Aware Diet Recommendation – front-end prototype (mock data, no backend) */
const FOODS=[
{id:1,name:"Idli with sambar",kcal:280,p:10,c:52,f:3,al:[],ing:["rice","lentils"],keys:[]},
{id:2,name:"Puttu & kadala curry",kcal:350,p:13,c:62,f:6,al:[],ing:["rice","chickpeas","coconut"],keys:[]},
{id:3,name:"Appam with vegetable stew",kcal:300,p:7,c:50,f:8,al:[],ing:["rice","coconut","carrot"],keys:[]},
{id:4,name:"Ragi dosa",kcal:180,p:5,c:34,f:3,al:[],ing:["ragi","onion"],keys:["calcium"]},
{id:5,name:"Kerala fish curry & red rice",kcal:420,p:28,c:48,f:12,al:["fish"],ing:["fish","coconut","rice","tamarind"],keys:[]},
{id:6,name:"Chicken stew",kcal:330,p:26,c:14,f:18,al:[],ing:["chicken","coconut","potato"],keys:["potassium"]},
{id:7,name:"Cheera thoran (spinach)",kcal:120,p:5,c:9,f:7,al:[],ing:["spinach","coconut"],keys:["vitK"]},
{id:8,name:"Moong dal with brown rice",kcal:310,p:16,c:52,f:4,al:[],ing:["moong","rice"],keys:[]},
{id:9,name:"Banana oats porridge",kcal:260,p:8,c:48,f:4,al:["milk","gluten"],ing:["banana","oats","milk"],keys:["potassium"]},
{id:10,name:"Egg bhurji with roti",kcal:340,p:18,c:30,f:15,al:["egg","gluten"],ing:["egg","onion","wheat"],keys:[]},
{id:11,name:"Vegetable upma",kcal:220,p:6,c:36,f:6,al:["gluten"],ing:["semolina","onion","carrot"],keys:[]},
{id:12,name:"Grilled pomfret with salad",kcal:260,p:30,c:6,f:12,al:["fish"],ing:["fish","lemon","onion"],keys:[]},
{id:13,name:"Grapefruit & almond salad",kcal:190,p:5,c:24,f:9,al:["nuts"],ing:["grapefruit","almonds"],keys:["grapefruit"]},
{id:14,name:"Tofu capsicum stir-fry",kcal:240,p:18,c:10,f:14,al:["soy"],ing:["tofu","capsicum","onion"],keys:["soy"]}];
const MEDS={
Warfarin:{info:"Anticoagulant (blood thinner). Take at the same time daily.",rules:{vitK:"High vitamin K can reduce Warfarin's effect – keep intake consistent."}},
Lisinopril:{info:"ACE inhibitor for blood pressure.",rules:{potassium:"Potassium-rich foods may raise blood potassium with Lisinopril."}},
Amlodipine:{info:"Calcium-channel blocker for blood pressure.",rules:{grapefruit:"Grapefruit can increase Amlodipine levels."}},
Atorvastatin:{info:"Statin for cholesterol.",rules:{grapefruit:"Large amounts of grapefruit can increase Atorvastatin levels."}},
Levothyroxine:{info:"Thyroid hormone – take on an empty stomach.",rules:{soy:"Soy may reduce absorption – separate by 4 hours.",calcium:"Calcium-rich foods may reduce absorption – separate by 4 hours."}},
Metformin:{info:"Lowers blood sugar for type 2 diabetes. Take with meals.",rules:{}}};
const ALLERGIES=["fish","milk","egg","gluten","nuts","soy"];
const CONDITIONS=["Diabetes","Hypertension","High cholesterol"];
const NAV=[["dashboard","Dashboard"],["meals","Meals & Checks"],["recipes","Recipes"],["tracker","Tracker"],["assistant","AI Assistant"],["profile","Profile"],["admin","Admin"]];

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const profile=()=>load("sf_profile",{name:"Guest",age:25,height:170,weight:65,allergies:[],conditions:[],meds:[],time:"08:00"});
const foods=()=>load("sf_foods",FOODS);

function layout(page){
  if(page!=="login"&&!load("sf_user",null)){location.href="index.html";return false}
  if(page==="login")return true;
  document.body.insertAdjacentHTML("afterbegin",`<nav class="navbar navbar-expand-lg"><div class="container">
  <a class="navbar-brand" href="dashboard.html">Smart Food</a>
  <button class="navbar-toggler bg-light" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>
  <div id="nv" class="collapse navbar-collapse"><ul class="navbar-nav ms-auto">${NAV.map(([k,l])=>`<li><a class="nav-link ${k===page?"active":""}" href="${k}.html">${l}</a></li>`).join("")}
  <li><a class="nav-link" href="#" id="logout">Log out</a></li></ul></div></div></nav>`);
  document.body.insertAdjacentHTML("beforeend",`<footer class="container">For education and general wellness only – not a substitute for professional medical or dietary advice.</footer>`);
  $("#logout").onclick=e=>{e.preventDefault();localStorage.removeItem("sf_user");location.href="index.html"};
  return true;
}
/* Recommendation: filter allergies/conditions, flag drug-food interactions */
function assess(food,p){
  const issues=[];let blocked=false;
  food.al.filter(a=>p.allergies.includes(a)).forEach(a=>{blocked=true;issues.push({lvl:"bad",msg:`Contains ${a} – matches your allergy.`})});
  if(p.conditions.includes("Diabetes")&&food.c>45){blocked=true;issues.push({lvl:"bad",msg:"High carbohydrate – not ideal for diabetes."})}
  p.meds.forEach(m=>food.keys.forEach(k=>{const r=MEDS[m]?.rules[k];if(r)issues.push({lvl:"warn",msg:`${m}: ${r}`})}));
  return{blocked,issues};
}
const mealCard=(f,p)=>{const a=assess(f,p),cls=a.blocked?"bad":a.issues.length?"warn":"";
 return `<div class="col-md-6 col-lg-4"><div class="meal ${cls}"><h3 class="h6">${f.name}</h3>
 <div class="macro">${f.kcal} kcal · P ${f.p}g · C ${f.c}g · F ${f.f}g</div>
 ${a.issues.map(i=>`<div class="alert-ix ${i.lvl==="bad"?"alert-bad":""}">${i.msg}</div>`).join("")}
 ${a.blocked?"":`<button class="btn btn-sm btn-leaf mt-2" onclick="logFood(${f.id})">Add to today's log</button>`}</div></div>`};
const today=()=>new Date().toISOString().slice(0,10);
function logFood(id,n=1){const l=load("sf_log",{});(l[today()]=l[today()]||[]).push({id,n});save("sf_log",l);alert("Added to today's log.")}
function totals(){const l=(load("sf_log",{})[today()]||[]),t={kcal:0,p:0,c:0,f:0},fs=foods();
 l.forEach(e=>{const f=fs.find(x=>x.id===e.id);if(f)for(const k in t)t[k]+=f[k]*e.n});return{t,l}}
const targets=p=>({kcal:Math.round(p.weight*30),p:Math.round(p.weight*0.9),c:Math.round(p.weight*3.6),f:Math.round(p.weight*0.9)});
const bar=(l,v,max)=>`<div class="mb-3"><div class="d-flex justify-content-between"><span>${l}</span><span class="macro">${Math.round(v)} / ${max}</span></div><div class="progress"><div class="progress-bar" style="width:${Math.min(100,v/max*100)}%"></div></div></div>`;

/* ---------- page controllers ---------- */
const PAGES={
login(){
  $("#loginForm").onsubmit=e=>{e.preventDefault();save("sf_user",{email:$("#lemail").value});location.href="dashboard.html"};
  $("#regForm").onsubmit=e=>{e.preventDefault();save("sf_user",{email:$("#remail").value});save("sf_profile",{...profile(),name:$("#rname").value});location.href="profile.html"};
},
dashboard(){
  const p=profile(),{t}=totals(),T=targets(p),bmi=(p.weight/((p.height/100)**2)).toFixed(1);
  $("#hello").textContent=`Welcome, ${p.name}`;
  $("#bmi").textContent=bmi;$("#condList").textContent=p.conditions.join(", ")||"None listed";
  $("#medList").innerHTML=p.meds.length?p.meds.map(m=>`<li><b>${m}</b> – reminder at ${p.time}<div class="macro">${MEDS[m].info}</div></li>`).join(""):"<li class='macro'>No medicines added.</li>";
  $("#todayBars").innerHTML=bar("Calories",t.kcal,T.kcal)+bar("Protein (g)",t.p,T.p);
},
profile(){
  const p=profile();
  $("#pname").value=p.name;$("#age").value=p.age;$("#height").value=p.height;$("#weight").value=p.weight;$("#time").value=p.time;
  const chk=(arr,sel,name)=>$(sel).innerHTML=arr.map(x=>`<div class="form-check form-check-inline"><input class="form-check-input" type="checkbox" name="${name}" value="${x}" id="${name}${x}" ${p[name].includes(x)?"checked":""}><label class="form-check-label" for="${name}${x}">${x}</label></div>`).join("");
  chk(ALLERGIES,"#allergyBox","allergies");chk(CONDITIONS,"#condBox","conditions");chk(Object.keys(MEDS),"#medBox","meds");
  $("#profForm").onsubmit=e=>{e.preventDefault();const g=n=>$$(`input[name=${n}]:checked`).map(i=>i.value);
    save("sf_profile",{name:$("#pname").value,age:+$("#age").value,height:+$("#height").value,weight:+$("#weight").value,time:$("#time").value,allergies:g("allergies"),conditions:g("conditions"),meds:g("meds")});
    $("#saved").classList.remove("d-none")};
},
meals(){
  const p=profile();
  $("#profNote").textContent=`Filtering for: ${[...p.allergies.map(a=>a+" allergy"),...p.conditions,...p.meds].join(", ")||"no restrictions (set up your profile)"}`;
  const render=()=>{const mode=$("#show").value,list=foods().map(f=>({f,a:assess(f,p)})).filter(x=>mode==="all"||(mode==="safe"?!x.a.blocked&&!x.a.issues.length:!x.a.blocked));
    $("#mealGrid").innerHTML=list.map(x=>mealCard(x.f,p)).join("")||"<p>No meals match.</p>"};
  $("#show").onchange=render;render();
},
recipes(){
  const render=()=>{const q=$("#ing").value.toLowerCase().split(",").map(s=>s.trim()).filter(Boolean),p=profile();
    const res=foods().map(f=>({f,hit:f.ing.filter(i=>q.some(x=>i.includes(x))).length})).filter(x=>!q.length||x.hit).sort((a,b)=>b.hit-a.hit);
    $("#recGrid").innerHTML=res.map(x=>mealCard(x.f,p).replace("</h3>",`</h3><div class="macro">Uses: ${x.f.ing.join(", ")}${q.length?` · ${x.hit} match(es)`:""}</div>`)).join("")||"<p>No recipes found. Try rice, coconut, onion…</p>"};
  $("#ing").oninput=render;render();
},
tracker(){
  const p=profile(),T=targets(p);
  const render=()=>{const{t,l}=totals(),fs=foods();
    $("#bars").innerHTML=bar("Calories (kcal)",t.kcal,T.kcal)+bar("Protein (g)",t.p,T.p)+bar("Carbohydrates (g)",t.c,T.c)+bar("Fat (g)",t.f,T.f);
    $("#logList").innerHTML=l.map(e=>{const f=fs.find(x=>x.id===e.id);return f?`<li class="list-group-item d-flex justify-content-between">${f.name} × ${e.n}<span>${f.kcal*e.n} kcal</span></li>`:""}).join("")||"<li class='list-group-item macro'>Nothing logged today.</li>"};
  $("#food").innerHTML=foods().map(f=>`<option value="${f.id}">${f.name}</option>`).join("");
  $("#logForm").onsubmit=e=>{e.preventDefault();const l=load("sf_log",{});(l[today()]=l[today()]||[]).push({id:+$("#food").value,n:+$("#qty").value});save("sf_log",l);render()};
  $("#clear").onclick=()=>{const l=load("sf_log",{});delete l[today()];save("sf_log",l);render()};
  render();
},
assistant(){
  const add=(c,t)=>{$("#chat").insertAdjacentHTML("beforeend",`<div class="bub ${c}"></div>`);$("#chat").lastChild.textContent=t;$("#chat").scrollTop=1e9};
  const reply=q=>{q=q.toLowerCase();
    if(q.includes("protein"))return"Good protein sources in Kerala meals include fish, eggs, chicken, moong dal and chickpeas.";
    if(q.includes("diabet"))return"For diabetes, prefer whole grains like ragi and brown rice, and watch carbohydrate portions. Please follow your doctor's plan.";
    if(q.includes("grapefruit"))return"Grapefruit can interact with some medicines such as Amlodipine and Atorvastatin. Check with your pharmacist.";
    if(q.includes("calorie"))return"Calories are the energy in food. Your daily target is estimated on the Tracker page.";
    return"I can explain general nutrition. Try asking about protein, calories, diabetes or grapefruit. (Demo reply – the real version will call the Gemini API through the Flask backend.)"};
  add("ai","Hi! I'm your wellness assistant. Ask me a general food or nutrition question.");
  $("#chatForm").onsubmit=e=>{e.preventDefault();const q=$("#q").value.trim();if(!q)return;add("me",q);$("#q").value="";setTimeout(()=>add("ai",reply(q)),400)};
},
admin(){
  const render=()=>{$("#foodRows").innerHTML=foods().map(f=>`<tr><td>${f.name}</td><td>${f.kcal}</td><td>${f.p}/${f.c}/${f.f}</td><td>${f.al.join(", ")||"–"}</td><td><button class="btn btn-sm btn-outline-danger" onclick="delFood(${f.id})">Delete</button></td></tr>`).join("")};
  window.delFood=id=>{save("sf_foods",foods().filter(f=>f.id!==id));render()};
  $("#addFood").onsubmit=e=>{e.preventDefault();const fs=foods();
    fs.push({id:Date.now(),name:$("#fn").value,kcal:+$("#fk").value,p:+$("#fp").value,c:+$("#fc").value,f:+$("#ff").value,al:$("#fa").value.split(",").map(s=>s.trim()).filter(Boolean),ing:[],keys:[]});
    save("sf_foods",fs);e.target.reset();render()};
  $("#ruleRows").innerHTML=Object.entries(MEDS).flatMap(([m,d])=>Object.entries(d.rules).map(([k,v])=>`<tr><td>${m}</td><td>${k}</td><td>${v}</td></tr>`)).join("");
  $("#fbRows").innerHTML=[["Anita","Loved the ragi dosa suggestion."],["Ravi","Please add more fish dishes."]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
  render();
}};
document.addEventListener("DOMContentLoaded",()=>{const pg=document.body.dataset.page;if(layout(pg))PAGES[pg]()});
