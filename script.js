/* ===== EDIT YOUR DETAILS HERE ===== */
const C={
  name:"Qirat Rasheed", title:"AI Engineer", city:"Sahiwal, Punjab, Pakistan", tz:"Asia/Karachi",
  email:"qiratch25@gmail.com",
  linkedin:"https://www.linkedin.com/in/qirat-rasheed-598b1b337",
  github:"https://github.com/qiratrasheed",
  cv:"me.jpg\Qirat_Rasheed_AI_Enginner.pdf",
  photo:"me.jpg/images.jpg", /* put your photo next to index.html with this name */
  typing:["ML models.","AI agents.","Python tools.","web apps."],
  tools:["Python","PyTorch","scikit-learn","Streamlit","FastAPI","React","Node.js","n8n"],
  skills:[["AI and ML","Python, PyTorch, scikit-learn, NLP, RAG, Multi-agent systems"],["Backend and web","FastAPI, Streamlit, Gradio, MongoDB, Express, React, Node.js"],["Automation and tools","n8n, Git and GitHub"]],
  timeline:[
    ["Freelancer","About 20 hours a week","Building projects and solutions for clients."],
    ["Machine Learning Intern, Elevvo","Internship","Built 4 projects: sales forecasting, traffic sign recognition, predictive maintenance and a movie recommendation system."],
    ["BS Software Engineering, GCUF","Education","Next goal: build agentic AI projects that finish real tasks."]
  ],
  services:[
    ["Machine Learning and Deep Learning","Training, tuning and evaluating models with scikit-learn and PyTorch on real datasets.","ml",["#1f6feb","#0b2a5b"],["scikit-learn","PyTorch","Model evaluation"],"◈"],
    ["Python Development","Clean, working Python tools, scripts and APIs that automate real tasks.","py",["#12b886","#064e3b"],["Python","APIs","Scripts"],"‹›"],
    ["Data Science and Forecasting","Data cleaning, analysis and forecasting such as sales and predictive maintenance.","data",["#f59f00","#4a3000"],["Data cleaning","Forecasting","Insights"],"↗"],
    ["NLP and Text Classification","Text models such as fake news detection using TF-IDF and classical ML.","nlp",["#be4bdb","#3b0a52"],["TF-IDF","Classification","Streamlit"],"✦"],
    ["AI Assistants and Agents","Multi-agent assistants that answer from your own knowledge base.","rag",["#15aabf","#08323a"],["RAG","Multi-agent","Knowledge base"],"◎"],
    ["Full-Stack Web (MERN)","MongoDB, Express, React and Node.js apps built end to end.","web",["#e8590c","#5f1d00"],["MongoDB","Express","React","Node.js"],"▯"],
    ["Workflow Automation","n8n automation systems that save small businesses time on daily work.","auto",["#e64980","#4a0c24"],["n8n","Small business","Integrations"],"⚙"],
    ["AI Security Research","Python vulnerability detection and patch ranking with deep learning.","sec",["#4c6ef5","#141e5c"],["PyTorch","FastAPI","Gradio"],"◇"]
  ],
  projects:[
    ["Clinic AI Assistant","A multi-agent RAG assistant that answers questions from a clinic knowledge base.","AI and Agents","clinic",["#12b886","#064e3b"],["Python","RAG","Multi-agent"],"https://github.com/qiratrasheed/clinic-ai-assistant"],
    ["Ride Booking System","Final year project: a full-stack ride booking platform built with the MERN stack.","Full-Stack","ride",["#e8590c","#5f1d00"],["MongoDB","Express","React","Node.js"],"https://github.com/qiratrasheed/Ride-Booking-system"],
    ["Fake News Detector","Classifies news as real or fake using the WELFake dataset, TF-IDF and Logistic Regression, with a Streamlit app.","ML and NLP","fake",["#c92a2a","#2a0505"],["Python","TF-IDF","Logistic Regression","Streamlit"],"https://github.com/qiratrasheed/fake-news-detector"],
    ["Expense Tracker","Track and review your spending with a simple Python and Streamlit app.","Python","expense",["#be4bdb","#3b0a52"],["Python","Streamlit"],"https://github.com/qiratrasheed/expense-tracker"]
  ],
  stats:[[8,"+","Projects built"],[4,"","ML internship projects"],[20,"h","Freelance hours a week"]],
  steps:[["Understand the problem","We talk through your goal, your data and what success looks like."],["Plan and prototype","I pick the approach and build a quick working prototype."],["Build and evaluate","I train, test and improve the solution with your feedback."],["Deliver and support","A clean, documented handoff, with help after launch."]]
};
/* =================================== */
const $=s=>document.querySelector(s);
/* ---- generated illustrations (one per service / project) ---- */
const G="#f5b324";
const R=(x,y,w,h,f="#fff",o=.15,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" fill-opacity="${o}"/>`;
const O=(x,y,r,f="#fff",o=.9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" fill-opacity="${o}"/>`;
const L=(a,b,c,d,o=.35,w=2)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#fff" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;
const M={
ml:()=>{const q=[[50,[60,100,140]],[130,[40,80,120,160]],[210,[60,100,140]],[280,[100]]];let s="";for(let i=0;i<3;i++)q[i][1].forEach(a=>q[i+1][1].forEach(b=>s+=L(q[i][0],a,q[i+1][0],b,.25,1.5)));q.forEach((c,i)=>c[1].forEach(y=>s+=O(c[0],y,i==3?11:7,i==3?G:"#fff")));return s},
py:()=>R(40,35,240,130,"#000",.35,12)+O(58,52,4,"#ff6b6b")+O(72,52,4,G)+O(86,52,4,"#51cf66")+[[60,80,90,G],[78,100,130,"#fff"],[78,120,70,"#fff"],[60,140,110,G]].map(([x,y,w,f])=>R(x,y,w,8,f,.85,4)).join(""),
data:()=>[50,90,70,120,100,140].map((h,i)=>R(50+i*40,170-h,26,h,"#fff",.7,5)).join("")+`<polyline points="63,110 103,80 143,95 183,55 223,70 263,35" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
nlp:()=>R(95,28,130,144,"#fff",.15,10)+[50,66,82,98,114,130].map((y,i)=>R(110,y,i==2?60:100,7,i==2?G:"#fff",i==2?.95:.6,3)).join("")+O(225,60,16,G)+`<path d="M217 60l6 6 10-12" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`,
rag:()=>R(40,36,160,52,"#fff",.2,16)+R(56,52,90,7,"#fff",.8,3)+R(56,66,60,7,"#fff",.5,3)+R(120,108,160,52,G,.9,16)+R(136,124,100,7,"#222",.7,3)+R(136,138,64,7,"#222",.5,3)+`<path d="M262 36l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#fff"/>`,
web:()=>R(40,30,240,140,"#000",.3,12)+R(40,30,240,22,"#fff",.15,12)+O(56,41,4)+O(70,41,4)+R(56,66,120,60,"#fff",.2,8)+R(188,66,76,26,G,.9,8)+R(188,100,76,26,"#fff",.2,8)+R(56,136,208,18,"#fff",.15,6),
auto:()=>{const n=[[60,100],[130,50],[130,150],[210,100],[270,100]];let s="";[[0,1],[0,2],[1,3],[2,3],[3,4]].forEach(([a,b])=>s+=L(n[a][0],n[a][1],n[b][0],n[b][1],.5,3));n.forEach(([x,y],i)=>s+=R(x-18,y-14,36,28,i==4?G:"#fff",i==4?.95:.85,8));return s},
sec:()=>`<path d="M160 28L240 56V106C240 142 204 166 160 176C116 166 80 142 80 106V56Z" fill="#fff" fill-opacity=".15" stroke="#fff" stroke-width="3"/><path d="M125 100l25 25 45-50" stroke="${G}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
clinic:()=>R(50,36,160,66,"#fff",.2,18)+R(86,48,12,40,"#fff",.95,3)+R(72,62,40,12,"#fff",.95,3)+R(130,52,64,7,"#fff",.7,3)+R(130,68,44,7,"#fff",.5,3)+R(110,116,170,50,"#fff",.15,18)+`<polyline points="126,141 160,141 172,124 188,158 202,141 264,141" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
ride:()=>{let s="";for(let i=1;i<8;i++)s+=L(i*40,0,i*40,200,.12,1);for(let i=1;i<5;i++)s+=L(0,i*40,320,i*40,.12,1);return s+`<path d="M40 160H120V90H200V50H250" fill="none" stroke="${G}" stroke-width="6" stroke-dasharray="2 10" stroke-linecap="round"/>`+O(40,160,9)+`<path d="M270 20a20 20 0 0 1 20 20c0 20-20 40-20 40s-20-20-20-40a20 20 0 0 1 20-20z" fill="#fff"/>`+O(270,40,7,G,1)},
fake:()=>R(60,28,150,144,"#fff",.18,10)+R(74,44,122,16,"#fff",.85,4)+[72,88,104,120].map((y,i)=>R(74,y,122-i*14,7,"#fff",.5,3)).join("")+O(228,150,28,"#ff6b6b",1)+L(217,139,239,161,1,5)+L(239,139,217,161,1,5),
expense:()=>R(50,70,170,90,"#fff",.2,14)+R(50,70,170,26,"#fff",.25,14)+[20,34,26,44].map((h,i)=>R(68+i*26,152-h,14,h,"#fff",.8,3)).join("")+R(180,108,40,26,G,.95,8)+O(250,58,22,G,1)+O(250,58,13,"#fff",.35)
};
function art(k,[a,b]){const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/>${M[k]()}</svg>`;return "data:image/svg+xml;utf8,"+encodeURIComponent(s)}
/* ---- fill the page ---- */
const ini=C.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
$("#nm").textContent=C.name;$("#ini").textContent=ini;$("#ini2").textContent=ini;$("#who").textContent=C.name.toUpperCase();$("#loc").textContent=C.city;
$("#foot").textContent="© "+new Date().getFullYear()+" "+C.name;
$("#mail").href="mailto:"+C.email+"?subject="+encodeURIComponent("Hello Qirat, I’d like to talk");$("#li").href=C.linkedin;$("#gh").href=C.github;
$("#mq").innerHTML=[...C.tools,...C.tools].map(t=>`<span>${t}</span><span>✦</span>`).join("");
$("#skills").innerHTML=C.skills.map(s=>`<div class="sk"><small>${s[0]}</small><div class="tags">${s[1].split(", ").map(t=>`<span>${t}</span>`).join("")}</div></div>`).join("");
$("#tl").innerHTML=C.timeline.map(t=>`<div><small>${t[1]}</small><b>${t[0]}</b><p>${t[2]}</p></div>`).join("");
$("#svc").innerHTML=C.services.map((s,i)=>`<div class="row" data-i="${i}" role="button" tabindex="0" aria-label="${s[0]} details"><span class="ic">${s[5]}</span><h3>${s[0]}</h3><p>${s[1]}</p><span class="ar">↗</span></div>`).join("");
$("#prj").innerHTML=C.projects.map((p,i)=>`<article class="card rv"><button class="th" data-p="${i}" aria-label="${p[0]} details"><img src="${art(p[3],p[4])}" alt="${p[0]} illustration"></button><div class="tx"><small>${p[2]}</small><h3>${p[0]}</h3><p>${p[1]}</p></div><div class="acts"><button data-p="${i}">Details</button><a href="${p[6]}" target="_blank" rel="noopener">GitHub ↗</a></div></article>`).join("");
$("#stats").innerHTML=C.stats.map(s=>`<div><b data-n="${s[0]}" data-s="${s[1]}">0${s[1]}</b><span>${s[2]}</span></div>`).join("");
$("#steps").innerHTML=C.steps.map((s,i)=>`<div class="step rv"><i>0${i+1}</i><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
/* ---- photo (uses me.jpg if it exists) ---- */
let photoOk=false;const ph=new Image();
ph.onload=()=>{photoOk=true;ph.alt=C.name;$("#photo").prepend(ph.cloneNode());$("#ini2").style.display="none"};ph.src=C.photo;
/* ---- dialog ---- */
const dlg=$("#dlg");
function show(h){dlg.innerHTML='<button class="x" aria-label="Close">×</button>'+h;dlg.showModal()}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".x"))dlg.close()});
const tg=a=>`<div class="tags">${a.map(t=>`<span>${t}</span>`).join("")}</div>`;
function service(i){const s=C.services[i];show(`<img class="dimg" src="${art(s[2],s[3])}" alt="${s[0]}"><div class="dbody"><small>Service</small><h3>${s[0]}</h3><p>${s[1]}</p>${tg(s[4])}<a class="btn g" href="mailto:${C.email}?subject=${encodeURIComponent("Project enquiry: "+s[0])}">Discuss this service</a></div>`)}
function project(i){const p=C.projects[i];show(`<img class="dimg" src="${art(p[3],p[4])}" alt="${p[0]}"><div class="dbody"><small>${p[2]}</small><h3>${p[0]}</h3><p>${p[1]}</p>${tg(p[5])}<a class="btn g" href="${p[6]}" target="_blank" rel="noopener">View on GitHub ↗</a></div>`)}
function profile(){show(`<div class="who"><div class="av">${photoOk?`<img src="${C.photo}" alt="${C.name}">`:ini}</div><div><h3>${C.name}</h3><small>${C.title}</small></div></div><div class="dbody"><div class="kv"><div><small>Education</small>BS Software Engineering, GCUF</div><div><small>Focus</small>Machine learning, deep learning, AI assistants and full-stack apps</div><div><small>Future goal</small>Build agentic AI projects that plan, use tools and finish real tasks</div><div><small>Open to</small>Full-time roles, internships, freelance work and international clients (remote or onsite)</div><div><small>Based in</small>${C.city}</div></div><div class="btns" style="margin-top:20px"><a class="btn g" href="mailto:${C.email}">Email me</a><a class="btn c" href="${C.cv}" download>Download CV</a><a class="btn" href="${C.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="${C.github}" target="_blank" rel="noopener">GitHub</a></div></div>`)}
$("#photo").onclick=profile;
document.addEventListener("click",e=>{const r=e.target.closest(".row"),p=e.target.closest("[data-p]");if(r)service(+r.dataset.i);else if(p)project(+p.dataset.p)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("row"))service(+e.target.dataset.i)});
/* ---- typing effect ---- */
let wi=0,ci=0,del=false;const ty=$("#type");
(function tick(){const w=C.typing[wi];ty.textContent=w.slice(0,ci);
 if(!del&&ci<w.length){ci++;return setTimeout(tick,110)}
 if(!del){del=true;return setTimeout(tick,1300)}
 if(ci>0){ci--;return setTimeout(tick,55)}
 del=false;wi=(wi+1)%C.typing.length;setTimeout(tick,250)})();
function clk(){try{$("#clock").textContent=new Date().toLocaleTimeString("en-US",{timeZone:C.tz,hour:"2-digit",minute:"2-digit"})+" local time"}catch(e){}}
clk();setInterval(clk,30000);
/* ---- service hover preview ---- */
const pv=$("#pv");
document.querySelectorAll(".row").forEach(r=>{const s=C.services[r.dataset.i];
 r.addEventListener("mouseenter",()=>{pv.src=art(s[2],s[3]);pv.classList.add("on")});
 r.addEventListener("mouseleave",()=>pv.classList.remove("on"));
 r.addEventListener("mousemove",e=>{pv.style.left=e.clientX+130+"px";pv.style.top=e.clientY+"px"})});
/* ---- reveal, counters, active nav ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
 const n=+e.target.dataset.n,s=e.target.dataset.s;let t0;
 (function f(t){t0=t0||t;const p=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(performance.now())}),{threshold:.6});
document.querySelectorAll("[data-n]").forEach(el=>co.observe(el));
const secs=[...document.querySelectorAll("header,section")];
addEventListener("scroll",()=>{let id="home";secs.forEach(s=>{if(s.getBoundingClientRect().top<140)id=s.id});
 document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id))},{passive:true});
