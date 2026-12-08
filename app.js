const URL="https://script.google.com/macros/s/AKfycbyO_qDT2nnaBk3XmHZAm6auiM-uMjntiYpjuC_mqctPruxTUwcrvK3BTzBps_5KC_jONQ/exec",D="https://drive.google.com/drive/folders/";
const L={
general:{n1:"190GGjhPnYxuYjtNr_3PHsUuodkRGAqZG",q1:"1gybTFPngLIUXI8eifeaCDcY8Vnfy0LGb",n2:"1Q2ccfr2xvxu36CSADSeZxjnnHHDWnSMy",q2:"1WiN7o7Q9P95Pbp4mZ9d7s-xB9hEqolEY",n3:"19PaHm1LK5PO8ED0XKuQiq6QxqOD50GsB",q3:"1yALJxxwFFc13VtJc1gGRzdVVl_TFdVTK",n4:"1gHztDKy4tSglG2QA4ozYChE5aGYUbtK9",q4:"1GBv8kOBZ7yrRaHzpi-tnTdkLdFKIEXGw",tm:"1Rf9ri-MWHkCpvbeyF5mTYC_grHdqOZuC"},
urdu:{n1:"13O9e3aeHfEQQeynpc-yspokO2evPGrFO",q1:"1R-cI9dxyq-rwodo3BXV2Jn_yc4He_GdC",n2:"1wuOm3jv8NL3uTQMnrClffJGuuIQr9_P4",q2:"1nO1qYfyokCMx_iPUCA44lSq3429JVzIO",n3:"1SiCdmKcdDqi1cbKBcoSrLi3DOzN7RO08",q3:"1ENJn9Eaj-5TxP8vnjQNS7Jzru2m8MSyR",q4:"1X17NFwnomoKEErrASPk-xSmvYkioMc8X",q4:"100AnhmyzpSmQcGwwgMG5PRLzzd5Puyyo",tm:"1aFngBGMEtP8vQ5PChFjJmts9Q7n6hPb2"},
arabic:{n1:"1OCXOrEc3gpjJ7yvFi9s4yOG8ydGV561u",q1:"1qO2XHfSLN5bwYFdz4IPqmjfgZfFtRRvz",n2:"1jL6pGnWPXxCnbsj5We3vYmIBUvHEyrNg",q2:"1HSNVuOYXgodSDl4OagKmhxKehfH1iF8J",n3:"1aDpsY-xkEuAI_uP2uBu6E3MAO4A_YpTk",q3:"17BGOIszF96_UWaX8E4FrnpIULwh_xmBs",n4:"1wZlz3Uu1cjgZl8ZgYZUGrBx-4b8ubJ9h",q4:"1Kas-FYL2yeKi5-MeRve2KPh0UymjYkZ3",tm:"1sU8KFTViyNeUj_9W_qIGO4g-qBJlsL_Q"}
};

function loadInitialData(){
  try{
    const raw = localStorage.getItem("GITE_PRO_V1") || localStorage.getItem("GITE_PORTAL_DATA");
    if(raw){
      const parsed = JSON.parse(raw);
      if(parsed && parsed.principal && parsed.notices){
        return Object.assign({ importantPdfs: [] }, parsed);
      }
    }
  }catch(e){}
  return Object.assign({ importantPdfs: [] }, PORTAL_DATA);
}

let stateData = loadInitialData();
let dept="general",type="qp",curMode="home",tIdx=0,dailySet=[];

function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}

function switchMode(m,p=true){
  curMode=m;
  ["Home","Study","Faculty","Ktet","Voice","Events"].forEach(x=>document.getElementById("view"+x).classList.toggle("hidden",m!==x.toLowerCase()));
  document.getElementById("btnHome").className="mode-card"+(m==="home"?" active-home":"");
  document.getElementById("btnStudy").className="mode-card"+(m==="study"?" active-study":"");
  document.getElementById("btnFaculty").className="mode-card"+(m==="faculty"?" active-faculty":"");
  document.getElementById("btnKtet").className="mode-card"+(m==="ktet"?" active-ktet":"");
  document.getElementById("btnVoice").className="mode-card"+(m==="voice"?" active-voice":"");
  document.getElementById("btnEvents").className="mode-card"+(m==="events"?" active-events":"");
  window.scrollTo({top:0,behavior:"smooth"});
  if(p&&m!=="home")history.pushState({mode:m},"");
}
window.addEventListener("popstate",()=>{if(curMode!=="home")switchMode("home",false)});

function setDept(d){dept=d;["general","urdu","arabic"].forEach(x=>document.getElementById("d-"+x).classList.toggle("active",x===d));draw()}
function setType(t){type=t;["qp","notes","teaching","syllabus"].forEach(x=>document.getElementById("t-"+x).classList.toggle("active",x===t));draw()}

function draw(){
  const grid=document.getElementById("grid"),syl=document.getElementById("syllabusBox");
  if(type==="syllabus"){
    grid.classList.add("hidden");syl.classList.remove("hidden");
    const list=stateData.syllabus[dept]||[];
    syl.innerHTML=`<h3 style="font-size:.95rem;font-weight:800;margin-bottom:.7rem;text-transform:uppercase">${esc(dept)} D.El.Ed Syllabus Guide</h3>`+list.map(s=>`<div class="acc-item"><button type="button" class="acc-head" onclick="const b=this.nextElementSibling;b.style.display=b.style.display==='block'?'none':'block'"><span>${esc(s.code)}: ${esc(s.title)}</span><span>▼</span></button><div class="acc-body"><ul>${s.units.map(u=>`<li>${esc(u)}</li>`).join("")}</ul></div></div>`).join("");
    return;
  }
  syl.classList.add("hidden");grid.classList.remove("hidden");
  const n=dept[0].toUpperCase()+dept.slice(1),lk=L[dept];
  let a=type==="qp"?[1,2,3,4].map(i=>({k:"q"+i,b:`SEM ${i} QP`,c:"purple",t:`Semester ${i} Question Papers`,s:n+" previous exam papers"})):type==="notes"?[1,2,3,4].map(i=>({k:"n"+i,b:`SEMESTER ${i}`,c:"",t:`Semester ${i} Study Notes`,s:n+" stream lecture notes & PDFs"})):[{k:"tm",b:"PRACTICUM",c:"green",t:"Teaching Manuals & TLM",s:n+" lesson plans & teaching aids"}];
  let cards = a.map(i=>`<div class="res-card"><div><div class="card-top"><span class="sem-badge ${i.c}">${i.b}</span><i class="fa-brands fa-google-drive" style="color:#94a3b8"></i></div><h3>${i.t}</h3><p>${i.s}</p></div><a href="${D+lk[i.k]}" target="_blank" class="open-btn">Open Google Drive →</a></div>`);
  if(stateData.importantPdfs && stateData.importantPdfs.length){
    stateData.importantPdfs.forEach(p=>{
      cards.unshift(`<div class="res-card" style="border-left:4px solid #0f766e"><div><div class="card-top"><span class="sem-badge green">IMPORTANT PDF</span><i class="fa-solid fa-file-pdf" style="color:#dc2626"></i></div><h3>${esc(p.title)}</h3><p>Uploaded via Staff Panel</p></div><a href="${esc(p.url)}" target="_blank" download="${esc(p.name||'document.pdf')}" class="open-btn">Open / Download PDF →</a></div>`);
    });
  }
  grid.innerHTML=cards.join("");
}

function cardHTML(p,isPrin=false){
  const av=`https://ui-avatars.com/api/?background=0a192f&color=c59b27&bold=true&name=${encodeURIComponent(p.name)}`;
  return `<div class="person-card ${isPrin?'principal-card':''}"><img src="${esc(p.photo)}" alt="${esc(p.name)}" class="avatar" onerror="this.src='${av}'"><h4>${esc(p.name)}</h4><span>${esc(p.role)}</span></div>`;
}

function renderDirectory(){
  document.getElementById("principalSlot").innerHTML=cardHTML(stateData.principal,true);
  document.getElementById("genFacultySlot").innerHTML=stateData.faculty.general.map(p=>cardHTML(p)).join("");
  document.getElementById("langArabicSlot").innerHTML=stateData.faculty.language.arabic.map(p=>cardHTML(p)).join("");
  document.getElementById("langUrduSlot").innerHTML=stateData.faculty.language.urdu.map(p=>cardHTML(p)).join("");
  document.getElementById("langGenSlot").innerHTML=stateData.faculty.language.general.map(p=>cardHTML(p)).join("");
  document.getElementById("unionSlot").innerHTML=stateData.union.map(p=>{
    const av=`https://ui-avatars.com/api/?background=0f766e&color=ffffff&bold=true&name=${encodeURIComponent(p.name)}`;
    return `<div style="display:flex;align-items:center;gap:8px;background:#f8fafc;border:1px solid #e2e8f0;padding:7px 9px;border-radius:10px"><img src="${esc(p.photo)}" onerror="this.src='${av}'" style="width:34px;height:34px;border-radius:50%;object-fit:cover;flex-shrink:0"><div><div style="font-size:.76rem;font-weight:800;color:#0f172a;line-height:1.2">${esc(p.name)}</div><div style="font-size:.64rem;color:#64748b;font-weight:600">${esc(p.role)}</div></div></div>`;
  }).join("");
}

function renderTicker(){document.getElementById("tickerTrack").innerHTML=stateData.notices.map(n=>`<div class="ticker-item">${esc(n)}</div>`).join("")}
setInterval(()=>{if(stateData.notices.length>1){tIdx=(tIdx+1)%stateData.notices.length;document.getElementById("tickerTrack").style.transform=`translateY(-${tIdx*20}px)`}},3500);

function renderQuiz(){
  const seed=Math.floor(Date.now()/86400000),all=stateData.ktet,cnt=Math.min(5,all.length);
  dailySet=[];
  for(let i=0;i<cnt;i++)dailySet.push(all[(seed*5+i)%all.length]);
  document.getElementById("quizDate").textContent=new Date().toLocaleDateString("en-GB");
  document.getElementById("quizBody").innerHTML=dailySet.map((q,idx)=>`<div class="q-item"><p>${idx+1}. ${esc(q.q)}</p>${q.o.map((opt,oi)=>`<label class="q-opt"><input type="radio" name="kq${idx}" value="${oi}"> ${esc(opt)}</label>`).join("")}</div>`).join("");
}
function checkQuiz(){
  let sc=0;
  dailySet.forEach((q,i)=>{const c=document.querySelector(`input[name="kq${i}"]:checked`);if(c&&parseInt(c.value)===q.a)sc++});
  document.getElementById("quizScore").textContent=`നിങ്ങളുടെ സ്കോർ: ${sc} / ${dailySet.length}`;
}

function sendMsg(e){
  e.preventDefault();const b=document.getElementById("sbtn"),o=document.getElementById("ok");
  b.disabled=true;b.innerHTML="Sending...";
  fetch(URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({category:document.getElementById("cat").value,message:document.getElementById("msg").value})}).finally(()=>{
    o.style.display="block";o.innerHTML="✅ നിങ്ങളുടെ സന്ദേശം 100% രഹസ്യമായി (Anonymously) അയച്ചു കഴിഞ്ഞു!";
    document.getElementById("msg").value="";b.disabled=false;b.innerHTML="Send Anonymously";
  });
}

function openAdmin(){document.getElementById("adminModal").style.display="flex"}
function verifyAdmin(){
  const v = document.getElementById("admPass").value.trim().toUpperCase();
  if(v === "GITE2026"){
    document.getElementById("admLoginBox").classList.add("hidden");
    document.getElementById("admDashBox").classList.remove("hidden");
    refreshAdminUI();
  }else{document.getElementById("admErr").textContent="Invalid passcode"}
}

function handlePhotoUpload(input, targetObj){
  const file = input.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    const img = new Image();
    img.onload = function(){
      const canvas = document.createElement("canvas");
      const size = 180;
      canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext("2d");
      const min = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width-min)/2, (img.height-min)/2, min, min, 0, 0, size, size);
      targetObj.photo = canvas.toDataURL("image/jpeg", 0.78);
      localStorage.setItem("GITE_PRO_V1", JSON.stringify(stateData));
      alert("ഫോട്ടോ തിരഞ്ഞെടുത്തു! താഴെയുള്ള 'Publish Live to Everyone' അമർത്തുക.");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function handlePdfUpload(input){
  const file = input.files[0];
  if(!file) return;
  const titleInput = document.getElementById("pdfTitleTxt");
  const title = (titleInput && titleInput.value.trim()) || file.name.replace(/\.pdf$/i, "");
  const reader = new FileReader();
  reader.onload = function(e){
    if(!stateData.importantPdfs) stateData.importantPdfs = [];
    stateData.importantPdfs.unshift({ title: title, name: file.name, url: e.target.result });
    localStorage.setItem("GITE_PRO_V1", JSON.stringify(stateData));
    if(titleInput) titleInput.value = "";
    input.value = "";
    alert("PDF ചേർത്തു! താഴെയുള്ള 'Publish Live to Everyone' അമർത്തുക.");
  };
  reader.readAsDataURL(file);
}

function allStaffList(){
  return [
    stateData.principal,
    ...stateData.faculty.general,
    ...stateData.faculty.language.arabic,
    ...stateData.faculty.language.urdu,
    ...stateData.faculty.language.general
  ];
}

function removeCopyDataBtn(){
  const dash = document.getElementById("admDashBox");
  if(!dash) return;
  dash.querySelectorAll("button").forEach(btn=>{
    const txt = (btn.textContent || "").toLowerCase();
    const act = (btn.getAttribute("onclick") || "").toLowerCase();
    if(txt.includes("copy") || txt.includes("data.js") || act.includes("copy")){
      btn.remove();
    }
  });
}

function refreshAdminUI(){
  document.getElementById("admNoticeList").innerHTML=stateData.notices.map((n,i)=>`<div class="adm-row"><span>${esc(n)}</span><button type="button" class="del-btn" onclick="delNotice(${i})">Del</button></div>`).join("");
  const staff = allStaffList();
  document.getElementById("admStaffBox").innerHTML = staff.map((p,i)=>`
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:8px;border-radius:9px;margin-bottom:6px">
      <div style="font-size:.68rem;color:#64748b;font-weight:700;margin-bottom:3px">${esc(p.role)}</div>
      <input type="text" id="edStf${i}" class="fc" value="${esc(p.name)}" style="padding:6px 9px;font-size:.8rem;margin-bottom:4px">
      <input type="file" accept="image/*" onchange="handlePhotoUpload(this, allStaffList()[${i}])" style="font-size:.72rem">
    </div>
  `).join("");
  document.getElementById("admUnionInputs").innerHTML=stateData.union.map((u,i)=>`
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:8px;border-radius:9px;margin-bottom:6px">
      <div style="font-size:.68rem;color:#64748b;font-weight:700;margin-bottom:3px">${esc(u.role)}</div>
      <input type="text" id="edU${i}" class="fc" value="${esc(u.name)}" style="padding:6px 9px;font-size:.8rem;margin-bottom:4px">
      <input type="file" accept="image/*" onchange="handlePhotoUpload(this, stateData.union[${i}])" style="font-size:.72rem">
    </div>
  `).join("");
  const dash = document.getElementById("admDashBox");
  if(!document.getElementById("pdfUploadSec")){
    const sec = document.createElement("div");
    sec.id = "pdfUploadSec";
    sec.style.marginTop = ".8rem";
    sec.innerHTML = `<label style="font-size:.76rem;font-weight:800">4. Upload Important PDF</label>
      <input type="text" id="pdfTitleTxt" class="fc" placeholder="PDF പേര് (ഉദാ: Exam Timetable)..." style="margin:.35rem 0 .4rem;padding:6px 9px;font-size:.8rem">
      <input type="file" accept="application/pdf" onchange="handlePdfUpload(this)" style="font-size:.74rem;margin-bottom:.6rem">
      <button type="button" class="sub-btn" style="background:#0f766e" onclick="publishLiveNow()">Publish Live to Everyone</button>
      <div id="livePubMsg" style="font-size:.75rem;margin-top:.45rem;font-weight:700;text-align:center"></div>`;
    dash.appendChild(sec);
  }
  removeCopyDataBtn();
}

function addNotice(){
  const v=document.getElementById("newNoticeTxt").value.trim();if(!v)return;
  stateData.notices.unshift(v);localStorage.setItem("GITE_PRO_V1",JSON.stringify(stateData));
  document.getElementById("newNoticeTxt").value="";renderTicker();refreshAdminUI();
}
function delNotice(i){
  stateData.notices.splice(i,1);localStorage.setItem("GITE_PRO_V1",JSON.stringify(stateData));
  renderTicker();refreshAdminUI();
}
function saveAllEdits(){
  const staff = allStaffList();
  staff.forEach((p,i)=>{const el=document.getElementById("edStf"+i);if(el&&el.value.trim())p.name=el.value.trim()});
  stateData.union.forEach((u,i)=>{const el=document.getElementById("edU"+i);if(el&&el.value.trim())u.name=el.value.trim()});
  localStorage.setItem("GITE_PRO_V1",JSON.stringify(stateData));
  renderDirectory();draw();
}

async function publishLiveNow(){
  saveAllEdits();
  const msgEl = document.getElementById("livePubMsg");
  msgEl.style.color="#0f766e";
  msgEl.textContent="എല്ലാവർക്കും ലൈവ് ആയി അപ്‌ഡേറ്റ് ചെയ്യുന്നു...";
  try{
    const liteData = JSON.parse(JSON.stringify(stateData));
    liteData.importantPdfs = [];
    const stripLargePhotos = (obj) => {
      if(!obj || typeof obj !== "object") return;
      Object.keys(obj).forEach(k => {
        if(k === "photo" && typeof obj[k] === "string" && obj[k].startsWith("data:image")){
          delete obj[k];
        } else {
          stripLargePhotos(obj[k]);
        }
      });
    };
    stripLargePhotos(liteData);
    const encoded = encodeURIComponent(JSON.stringify(liteData));
    await fetch(URL + "?save=" + encoded + "&t=" + Date.now(), { mode: "no-cors" });
    msgEl.style.color="#15803d";
    msgEl.textContent="✅ ഒറ്റയടിക്ക് ലൈവ് ആയി! എല്ലാ ഫോണുകളിലും ഉടൻ അപ്‌ഡേറ്റ് ആകും.";
  }catch(e){
    msgEl.style.color="#dc2626";
    msgEl.textContent="❌ അയക്കാൻ കഴിഞ്ഞില്ല. നെറ്റ്‌വർക്ക് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.";
  }
}

async function syncFromCloud(){
  try{
    const res = await fetch(URL + "?t=" + Date.now());
    const remote = await res.json();
    if(remote && remote.notices && remote.principal){
      stateData = Object.assign({ importantPdfs: [] }, remote);
      localStorage.setItem("GITE_PRO_V1", JSON.stringify(stateData));
      renderTicker();renderDirectory();renderQuiz();draw();
    }
  }catch(e){}
}

if('serviceWorker' in navigator){
  navigator.serviceWorker.getRegistrations().then(regs=>regs.forEach(r=>r.unregister()));
}
renderTicker();renderDirectory();renderQuiz();draw();syncFromCloud();

