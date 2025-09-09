import{g as _e,D as h}from"./data-BnbbBQ4Z.js";import"./index-DIrQ1ArE.js";async function Ve(ne){ne.innerHTML=`
  <style>
    :root { --card-bg:#BFBCB1; --card-bg-2:#E9E5DD; --btn-bg:#8f8a7c; }

    .controls-bar{
      position:sticky; top:0; z-index:20; padding:.25rem 0;
      display:flex; align-items:center; justify-content:space-between; gap:.75rem;
      background:transparent !important; border-bottom:0 !important;
    }
    .tableWrapper{ background:transparent; }

    .softBtn{ background:var(--btn-bg); color:#fff; font-weight:800; border:1.5px solid #333; border-radius:12px; padding:.55rem .95rem; cursor:pointer; letter-spacing:.2px; }
    .softBtn:disabled{opacity:.55; cursor:not-allowed}

    .fabBtn{ position:fixed; right:16px; bottom:16px; z-index:1000; }
    @media (max-width:640px){ .fabBtn{ right:12px; bottom:12px; } }

    .stat-chip{background:#F3EFE8;border:1.5px solid #333;border-radius:12px;padding:.5rem}
    .stat-chip .k{font-size:.78rem;opacity:.75;font-weight:800;text-transform:uppercase;letter-spacing:.3px}
    .stat-chip .v{font-weight:900;font-size:1.1rem;line-height:1}

    /* keep layout rules in style.scss; no #spotlightList / .spot-card grid or flex here */

    .photoBox{display:grid;place-items:center;background:#EEE7E0;border:1.5px dashed #333;border-radius:12px;aspect-ratio:1/1;overflow:hidden}
    .photoBox img{width:100%;height:100%;object-fit:cover}

    .grid-emp{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
    .picker-card{border:1.5px solid #333;border-radius:12px;padding:.6rem;background:#EEE7E0;}
    .picker-card .row{display:flex; gap:.5rem; align-items:center; justify-content:space-between; margin-bottom:.5rem;}
    .picker-card .row > div{flex:1;}
    #nomModal{ z-index:2000; }
  </style>

  <div class="controls-bar">
    <div class="topSelect" style="display:flex;gap:1rem;align-items:center;">
      <div>
        <label for="viewLocation" style="font-weight:400;">Select Location:</label>
        <select id="viewLocation" name="viewLocation"></select>
      </div>
      <div style="font-weight:800;opacity:.8;">Scope: Week to Date</div>
    </div>
    <span class="lastUpdated" id="lastUpdated"></span>
  </div>

  <div class="tableWrapper">
    <div id="spotlightList" class="spotlight-list"></div>
  </div>

  <button id="openNominateFAB" type="button" class="softBtn fabBtn">Nominate Employees</button>

  <div class="loader_wrapper"><span class="loader"></span></div>

  <div id="nomModal" class="modal" style="display:none;">
    <div class="modal-content" style="width:min(980px,96vw); background:var(--card-bg); padding:1rem; border-radius:16px; border:1.5px solid #333;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:.75rem;">
        <h3 style="margin:.25rem 0;">Nominate Employees — WTD</h3>
        <button id="closeNomModal" type="button" class="softBtn" style="width:auto;">Close</button>
      </div>

      <section id="step1" style="margin:.5rem 0 1rem;">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem;">
          <div>
            <label for="nomLocation" style="font-weight:400;">Location</label>
            <select id="nomLocation"></select>
          </div>
          <div>
            <label for="nomPwd" style="font-weight:400;">Password</label>
            <div style="display:flex;gap:.4rem;align-items:center;">
              <input type="password" id="nomPwd" autocomplete="off" style="flex:1;"/>
              <button id="nomPwdToggle" type="button" class="softBtn" aria-label="Toggle password visibility">🙈</button>
            </div>
          </div>
        </div>
        <div id="msg1" style="margin-top:.5rem; font-weight:700;" aria-live="polite"></div>
        <div style="display:flex; justify-content:flex-end; margin-top:.75rem;">
          <button id="toStep2" class="softBtn" type="button">Continue</button>
        </div>
      </section>

      <section id="step2" style="display:none; margin-top:.5rem;">
        <div style="display:flex; gap:1rem; align-items:end; flex-wrap:wrap; margin:.25rem 0 1rem;">
          <div>
            <label for="empSearch" style="font-weight:400;">Search</label>
            <input id="empSearch" type="text" placeholder="Name or ID"/>
          </div>
          <div style="margin-left:auto; font-weight:800;">Select up to 3</div>
          <div style="margin-left:auto;">
            <button id="toStep3" class="softBtn" type="button">Continue</button>
          </div>
        </div>
        <div id="empList" style="max-height:50vh; overflow:auto; background:#EEE7E0; border:1px solid #333; border-radius:10px; padding:.5rem;"></div>
        <div id="msg2" style="margin-top:.5rem; font-weight:700;" aria-live="polite"></div>
      </section>

      <section id="step3" style="display:none; margin-top:.5rem;">
        <div id="photosWrap" class="grid-emp"></div>
        <div id="msg3" style="margin-top:.5rem; font-weight:700;" aria-live="polite"></div>
        <div style="display:flex; justify-content:flex-end; margin-top:1rem;">
          <button id="finishBtn" class="softBtn" type="button">Finish</button>
        </div>
      </section>
    </div>
  </div>
  `;const s=e=>ne.querySelector(e),we=s(".loader_wrapper"),oe=s("#lastUpdated"),U=s("#spotlightList"),g=s("#viewLocation"),xe=s("#openNominateFAB"),m=s("#nomModal"),Se=s("#closeNomModal"),ie=s("#step1"),I=s("#step2"),re=s("#step3"),x=s("#msg1"),L=s("#msg2"),z=s("#msg3"),_=s("#nomLocation"),k=s("#nomPwd"),W=s("#nomPwdToggle"),Ee=s("#toStep2"),G=s("#empSearch"),ae=s("#empList"),je=s("#toStep3"),M=s("#photosWrap"),Le=s("#finishBtn");let y=[],se=[],B=[],w=[],S={},J={},A=[],V=0;const ke="2025",Y="cph_spotlight",K="spotlight-photos";function $e(e=""){return String(e).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase()}function b(e){we.style.display=e?"flex":"none"}const d=(e,t)=>{e.textContent=t||""};function Te(e){const t=new Date(e),n=t.toLocaleString("en-US",{month:"short"}),o=String(t.getDate()).padStart(2,"0"),i=t.getFullYear();return`${n} ${o} ${i}`}function De(e){return new Date(e).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",timeZone:"America/Chicago",timeZoneName:"short"})}function P(){const e=new Date,t=e.getDay(),n=t===0?-6:1-t,o=new Date(e);o.setDate(e.getDate()+n);const i=o.getFullYear(),r=String(o.getMonth()+1).padStart(2,"0"),a=String(o.getDate()).padStart(2,"0");return`WTD@${i}-${r}-${a}`}function le(e){const t=h.storage.from(K).getPublicUrl(e);return t?.data?.publicUrl??t?.publicURL??null}function ce(e){const n=(e?.name||"").toLowerCase().match(/\.(jpg|jpeg|png|webp|gif)$/i);return n?n[0]:".jpg"}async function de(e){const{data:t,error:n}=await h.from("CPH_G").select("job_code, performance_type, goal").eq("location",e);if(n)throw n;se=t||[]}async function pe(e){if(y=[],!e)return;const{data:t,error:n}=await h.from("CPH_DB").select("employee_id, employee_name, job_code, job_name, performance, updated_at").eq("location",e).eq("date_type","Week to Date");if(n)throw n;y=(t||[]).map(i=>({...i,employee_id:String(i.employee_id)}));const o=y.map(i=>i.updated_at).filter(Boolean).sort((i,r)=>new Date(r)-new Date(i))[0];oe.textContent=o?`Last Updated: ${Te(o)} · ${De(o)}`:""}function me(){const e=new Map;(y||[]).forEach(t=>{const n=String(t.employee_id);n&&(e.has(n)||e.set(n,t.employee_name||""))}),B=Array.from(e,([t,n])=>({employee_id:String(t),employee_name:n})).sort((t,n)=>String(t.employee_name||"").localeCompare(String(n.employee_name||"")))}function E(e){const t=se.find(o=>o.job_code===e);if(!t)return{performance_type:null,performance_name:" ",goal:null};let n=" ";return t.performance_type==="cph"&&(n="CPH"),t.performance_type==="job_units"&&(n="Job Units"),t.performance_type==="direct_time"&&(n="Direct Time"),t.performance_type==="indirect_time"&&(n="Indirect Time"),{performance_type:t.performance_type,performance_name:n,goal:t.goal}}function Ne(e){const t=String(e),n=new Map;return y.forEach(o=>{if(String(o.employee_id)!==t)return;const i=(o.job_code||"").toUpperCase().trim();i&&(n.has(i)||n.set(i,o.job_name||""))}),Array.from(n.entries()).map(([o,i])=>({code:o,name:i}))}function ue(e,t,n){const o=String(t),i=e.filter(l=>String(l.employee_id)===o);if(!i.length)return null;if(n&&n!=="AUTO"){const l=n.toUpperCase().trim(),p=i.filter(c=>(c.job_code||"").toUpperCase().trim()===l);if(!p.length)return null;if(l==="V3"){const c=p[0],f=i.find(C=>(C.job_code||"").toUpperCase().trim()==="X4"),T=i.find(C=>(C.job_code||"").toUpperCase().trim()==="T5"),ee=Number(c?.performance?.indirect_time)||0,te=Number(c?.performance?.direct_time)||0,D=Number(f?.performance?.indirect_time)||0,N=Number(f?.performance?.direct_time)||0,He=Number(T?.performance?.indirect_time)||0,qe=Number(T?.performance?.direct_time)||0,ve=ee+te+D+N+He+qe,he=Number(c?.performance?.job_units)||0,Ie=ve>0?Math.round(he/ve):0,ze=E("V3");return{employee_id:o,employee_name:c.employee_name,job_code:"V3",job_name:c.job_name,performance:{cph:Ie,job_units:he,direct_time:null,indirect_time:null},performance_name:"Total Time / Units",goal:ze.goal,updated_at:[c.updated_at,f?.updated_at,T?.updated_at].filter(Boolean).sort((C,We)=>new Date(We)-new Date(C))[0]}}const v=p.slice().sort((c,f)=>new Date(f.updated_at||0)-new Date(c.updated_at||0))[0],{performance_type:j,performance_name:R,goal:$}=E(v.job_code),u=v.performance||{};return{...v,employee_id:o,performance_name:R,goal:$,performance:u}}if(i.some(l=>/^E[1-9]$/.test((l.job_code||"").toUpperCase().trim()))){let l=0,p=0,v=0,j=0;i.forEach(u=>{const c=(u.job_code||"").toUpperCase().trim();if(!/^E[1-9]$/.test(c))return;const f=u.performance||{},T=Number(f.job_units)||0,ee=Number(f.direct_time)||0,te=Number(f.indirect_time)||0,D=ee+te;l+=T,p+=D;const{goal:N}=E(u.job_code);N!=null&&!Number.isNaN(N)&&(v+=Number(N)*D,j+=D)});const R=p>0?Math.round(l/p):0;let $=j>0?Math.round(v/j):null;return $===0&&($=.1),{employee_id:o,employee_name:i[0].employee_name,job_code:"E1–E9",job_name:"MOD (weighted)",performance:{cph:R,job_units:l,direct_time:null,indirect_time:null},performance_name:"CPH",goal:$,updated_at:i.map(u=>u.updated_at).sort((u,c)=>new Date(c)-new Date(u))[0]}}const a=i.slice().sort((l,p)=>new Date(p.updated_at||0)-new Date(l.updated_at||0))[0],{performance_type:be,performance_name:H,goal:q}=E(a.job_code);return{...a,employee_id:o,performance_name:H,goal:q}}function Ce(e){const t=Number(e?.goal);if(!t||Number.isNaN(t)||t<=0)return 0;if(e?.performance_name==="CPH"||e?.performance_name==="Total Time / Units")return(Number(e?.performance?.cph)||0)/t;const n=E(e?.job_code);return(Number(e?.performance?.[n.performance_type])||0)/t}async function O(e){const{data:t,error:n}=await h.from(Y).select("emp_id, job_code, photo_url").eq("location",e).eq("week_key",P());if(n)throw n;A=t||[]}function Z(){return new Set((A||[]).map(e=>String(e.emp_id)))}function Ue(e){return(A||[]).find(n=>String(n.emp_id)===String(e))?.job_code||"AUTO"}function F(e){return(A||[]).find(n=>String(n.emp_id)===String(e))?.photo_url||null}async function fe(e,t){if(!t.length)return;const n=t.map(i=>({location:e,week_key:P(),...i})),{error:o}=await h.from(Y).upsert(n,{onConflict:"location,week_key,emp_id"});if(o)throw o}async function Me(e){const{error:t}=await h.from(Y).delete().eq("location",e).eq("week_key",P());if(t)throw t}async function Be(e){if(Z().size>0)return;const i=Array.from(new Set(y.map(r=>String(r.employee_id)))).map(r=>{const a=ue(y,r,"AUTO");return a?{id:r,score:Ce(a)}:null}).filter(Boolean).sort((r,a)=>a.score-r.score).slice(0,3).map(r=>r.id);i.length&&(await fe(e,i.map(r=>({emp_id:String(r),job_code:"AUTO",photo_url:null}))),await O(e))}function ge(e){U.innerHTML=`
      <div style="grid-column:1/-1;text-align:center; padding:2rem; border:2px dashed #333; border-radius:16px; background:#EEE7E0;">
        No nominations for <strong>${e||"-"}</strong>.
        <div style="margin-top:.5rem;">Use the “Nominate Employees” button.</div>
      </div>
    `}function Ae(e,t,n){const o=String(e),i=t?.employee_name||`ID ${o}`,r=t?.job_code??"",a=t?.job_name??"",be=E(t?.job_code),H=t?.performance_name==="CPH"||t?.performance_name==="Total Time / Units"?Math.round(t?.performance?.cph||0):Math.round(t?.performance?.[be.performance_type]||0),q=t?.goal==null?null:Number(t?.goal),l=q==null?`${H}`:`${H} / ${Math.round(q)}`,p=t?.performance?.job_units??"",v=t?.performance?.direct_time??"",j=t?.performance?.indirect_time??"";return`
      <div class="spot-card" data-emp="${o}">
        <div class="card-left">
          <div class="photoBox">
            ${n?`<img alt="Employee photo" src="${n}" loading="lazy" referrerpolicy="no-referrer" crossorigin="anonymous"/>`:'<div style="padding:.8rem;text-align:center;font-weight:800;color:#666;">No photo</div>'}
          </div>
        </div>
        <div class="card-right">
          <div class="card-header">
            <div class="card-title" style="font-weight:900; font-size:1.05rem; letter-spacing:.2px;">${i}</div>
            <div class="card-sub" style="opacity:.8;font-weight:800">${r}${a?" · "+a:""}</div>
          </div>
          <div class="stats-grid">
            <div class="stat-chip"><div class="k">${t?.performance_name||" "}</div><div class="v">${l}</div></div>
            <div class="stat-chip"><div class="k">Job Units</div><div class="v">${p}</div></div>
            <div class="stat-chip"><div class="k">Direct</div><div class="v">${v??""}</div></div>
            <div class="stat-chip"><div class="k">Indirect</div><div class="v">${j??""}</div></div>
          </div>
        </div>
      </div>
    `}function Pe(e){const t=Array.from(Z()).map(String);if(!t.length){ge(e);return}const n=t.map(o=>{const i=Ue(o),r=ue(y,o,i);if(!r)return"";const a=F(o);return Ae(o,r,a)}).filter(Boolean).join("");if(!n){ge(e);return}U.innerHTML=n}async function X(){const e=++V;b(!0);try{const t=g.value;if(!t){U.innerHTML="",oe.textContent="";return}if(await Promise.all([de(t),pe(t),O(t)]),e!==V)return;me(),await Be(t),Pe(t)}finally{e===V&&b(!1)}}function Oe(){x.textContent=L.textContent=z.textContent="",ie.style.display="",I.style.display="none",re.style.display="none",w=[],S={},J={},m.style.display="flex",m.style.position="fixed",m.style.inset="0",m.style.alignItems="center",m.style.justifyContent="center",m.style.background="rgba(0,0,0,.35)",document.body.style.overflow="hidden"}function Q(){m.style.display="none",document.body.style.overflow=""}W.addEventListener("click",()=>{k.type==="password"?(k.type="text",W.textContent="🐵"):(k.type="password",W.textContent="🙈")}),xe.addEventListener("click",async()=>{_.value=g.value||"",await O(_.value),Oe()}),Se.addEventListener("click",Q),Ee.addEventListener("click",async()=>{if(d(x,""),!_.value){d(x,"Select a location");return}if(!k.value){d(x,"Enter password");return}if(k.value!==ke){d(x,"Incorrect password");return}b(!0);try{await Promise.all([de(_.value),pe(_.value)]),me(),ye(B),G.value="",ie.style.display="none",I.style.display=""}catch(e){d(x,e?.message||"Something went wrong.")}finally{b(!1)}});function ye(e){const t=Z(),n=3;ae.innerHTML=e.map(r=>{const a=t.has(String(r.employee_id))||w.includes(String(r.employee_id));return`
        <label style="display:flex; align-items:center; gap:.6rem; padding:.45rem .55rem; border-bottom:1px solid #ddd;">
          <input class="empCheck" type="checkbox" value="${String(r.employee_id)}" ${a?"checked":""} />
          <span style="font-weight:900; min-width:92px;">${String(r.employee_id)}</span>
          <span>${r.employee_name||""}</span>
        </label>
      `}).join("")||'<div style="padding:.6rem;">No matches.</div>';const o=[...ae.querySelectorAll(".empCheck")],i=()=>{const r=o.filter(a=>a.checked).length;o.forEach(a=>{a.checked?a.disabled=!1:a.disabled=r>=n}),w=o.filter(a=>a.checked).map(a=>String(a.value)),d(L,r>n?"Max 3.":"")};o.forEach(r=>r.addEventListener("change",i)),i()}G.addEventListener("input",()=>{const e=G.value.trim().toLowerCase(),t=B.filter(n=>String(n.employee_id).toLowerCase().includes(e)||String(n.employee_name||"").toLowerCase().includes(e));ye(t)}),je.addEventListener("click",()=>{if(d(L,""),!w.length){d(L,"Select at least one.");return}if(w.length>3){d(L,"Max 3.");return}M.innerHTML=w.map(e=>{const t=B.find(r=>String(r.employee_id)===String(e))?.employee_name||e,n=F(String(e)),o=Ne(e),i=['<option value="AUTO" selected>AUTO (recommended)</option>'].concat(o.map(r=>`<option value="${r.code}">${r.code}${r.name?` · ${r.name}`:""}</option>`)).join("");return S[e]||(S[e]="AUTO"),`
        <div class="picker-card">
          <div class="row">
            <div style="font-weight:800;">${t} (${String(e)})</div>
            <div>
              <label style="font-weight:800;display:block;margin-bottom:.2rem;">Job Code</label>
              <select class="jobSelTmp" data-emp="${String(e)}">${i}</select>
            </div>
          </div>
          <div class="photoBox" id="prev-${String(e)}">${n?`<img alt="" src="${n}" loading="lazy" crossorigin="anonymous"/>`:'<div style="padding:.8rem;font-weight:800;color:#666;">No photo</div>'}</div>
          <label class="softBtn" style="display:block;text-align:center;margin-top:.5rem;cursor:pointer;">
            Upload Photo
            <input type="file" accept="image/*" data-emp="${String(e)}" style="display:none;"/>
          </label>
        </div>
      `}).join(""),M.querySelectorAll(".jobSelTmp").forEach(e=>{const t=e.getAttribute("data-emp");e.value=S[t]||"AUTO",e.addEventListener("change",n=>{S[t]=n.target.value||"AUTO"})}),M.querySelectorAll('input[type="file"]').forEach(e=>{e.addEventListener("change",t=>{const n=t.target.files?.[0],o=String(t.target.getAttribute("data-emp"));if(!n||!o)return;J[o]=n;const i=new FileReader;i.onload=()=>{const r=M.querySelector(`#prev-${o}`);r&&(r.innerHTML=`<img alt="" src="${i.result}" loading="lazy"/>`)},i.readAsDataURL(n)})}),I.style.display="none",re.style.display=""});async function Fe(e,t){const n=J[t];if(!n)return F(t)||null;const o=`${$e(e)}/${P()}/${String(t)}-${Date.now()}${ce(n)}`,{error:i}=await h.storage.from(K).upload(o,n,{upsert:!0,contentType:n.type||"image/jpeg",cacheControl:"3600"});if(i)throw i;return le(o)||null}Le.addEventListener("click",async()=>{d(z,"");const e=_.value;b(!0);try{const t=[];for(const n of w){const o=await Fe(e,n);t.push({emp_id:String(n),job_code:S[n]||"AUTO",photo_url:o??F(n)??null})}await Me(e),t.length&&await fe(e,t),await O(e),Q(),g.value=e,await X(),U.scrollIntoView({behavior:"smooth",block:"start"})}catch(t){d(z,t?.message||"Something went wrong.")}finally{b(!1)}}),b(!0),await _e(g),await _e(_),!g.value&&g.options.length&&(g.selectedIndex=0),b(!1),g.addEventListener("change",X),m.addEventListener("click",e=>{e.target===m&&Q()}),await X()}export{Ve as render};
