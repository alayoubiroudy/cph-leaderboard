import{g as A,a as E,D as L}from"./data-BnbbBQ4Z.js";import"./index-DIrQ1ArE.js";const F=["T5"];async function Z(w){w.innerHTML=`
    <div class="loader_wrapper"><span class="loader"></span></div>
    <div class="top">
      <div class="topSelectLeft">
        <div>
          <label for="location">Select Location:</label>
          <select id="location" name="location">
            <!--Dynamically Generated-->
          </select>
        </div>
        <div>
          <label for="time">Select Time:</label>
          <select id="time" name="time">
            <!--Dynamically Generated-->
          </select>
        </div>
      </div>
      <div class="searchWrapper">
        <label for="search">Search:</label>
        <input type="text" id="search" class="search" name="search" placeholder="Search...">
      </div>
      <div class="topSelectRight" id="topSelectRight" style="display: none;">
        <div>
          <label for="group">Filter Group:</label>
          <select id="group" name="group">
            <!--Dynamically Generated-->
          </select>
        </div>
        <span class="lastUpdated" id="lastUpdated"></span>
      </div>
    </div>
    <div class="buildingCPH" id="buildingCPH"></div>
    <div class="tableWrapper">
      <table id="table">
        <!-- Dynamically Generated -->
      </table>
    </div>
  `;const $=document.querySelector(".loader_wrapper"),G=document.getElementById("lastUpdated"),H=document.getElementById("topSelectRight"),O=document.getElementById("search"),y=document.getElementById("location"),p=document.getElementById("time"),D=document.getElementById("group"),T=document.getElementById("table"),S=document.getElementById("buildingCPH");function I(e){const a=["/assets/good/good1.png","/assets/good/good2.png","/assets/good/good3.png","/assets/good/good4.png","/assets/good/good5.png"],o=["/assets/mid/mid1.png","/assets/mid/mid2.png","/assets/mid/mid3.png","/assets/mid/mid4.png","/assets/mid/mid5.png"],t=["/assets/bad/bad1.png","/assets/bad/bad2.png","/assets/bad/bad3.png","/assets/bad/bad4.png","/assets/bad/bad5.png"],d=s=>s[Math.floor(Math.random()*s.length)];return e>=1?d(a):e>=.87?d(o):d(t)}let m=[],P=[];async function _(e){$.style.display=e?"flex":"none"}function U(e,a="America/New_York"){let o;typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)?o=new Date(e+"T00:00:00"):o=new Date(e);const t=new Intl.DateTimeFormat("en-US",{timeZone:a,year:"numeric",month:"short",day:"2-digit"}),[{value:d},,{value:s},,{value:n}]=t.formatToParts(o);return`${d} ${s} ${n}`}function V(e){return new Date(e).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",timeZone:"America/New_York",timeZoneName:"short"})}async function q(e,a){let o=L.from("CPH_BCPH").select().eq("location",e);o=a==="Week to Date"||a==="Year to Date"?o.eq("date_type",a):o.eq("date",a);const t=await E(o);return t&&t.length&&t[0].cph?`Building CPH: ${t[0].cph}`:""}_(!0).then(e=>A(y).then(a=>_(!1))),y.addEventListener("change",async()=>{_(!0),m=[],P=[],H.style.display="none",S.innerHTML="",T.innerHTML="";try{let a=function(t,d){const s=document.createElement("option");s.value=t,s.textContent=d,p.appendChild(s)},e=await E(L.from("CPH_DB").select("date_type, date").eq("location",y.value));p.innerHTML='<option value="">-- Select Time --</option>',[...new Set(e.map(t=>t.date).filter(t=>t))].forEach(t=>a(t,U(t))),[...new Set(e.map(t=>t.date_type).filter(t=>t&&t!=="Set"))].sort(function(t,d){return t.localeCompare(d)}).forEach(t=>a(t,t));async function o(){return await E(L.from("CPH_G").select("job_code, performance_type, goal").eq("location",y.value))}P=await o()}catch(e){console.warn(e),_(!1)}_(!1)});function W(e){return e=e.toUpperCase().trim(),F.includes(e)?null:e.startsWith("E")?"MOD":e.startsWith("U")?"Unload":e.startsWith("R")||e==="V4"?"Replen":e==="C1"||e==="C2"||e==="X2"||e==="X3"||e.startsWith("T")&&e!=="T5"?"Dock":e==="V1"||e==="V2"?"Bulk":e==="V3"?"Batch":null}function k(e){D.innerHTML='<option value="">All</option>',e.forEach(a=>{const o=document.createElement("option");o.value=a,o.textContent=a,D.appendChild(o)})}p.addEventListener("change",async()=>{if(m=[],H.style.display="none",S.innerHTML="",T.innerHTML="",!!p.value){_(!0);try{async function e(){let o=L.from("CPH_DB").select("employee_id, employee_name, job_code, job_name, performance, updated_at").eq("location",y.value);o=p.value==="Week to Date"||p.value==="Year to Date"?o.eq("date_type",p.value):o.eq("date",p.value);let t=await E(o);H.style.display="flex";const d=t.map(s=>s.updated_at).filter(s=>s).sort((s,n)=>new Date(n)-new Date(s))[0];return G.innerHTML="<br>Last Updated: "+U(d)+" "+V(d),S.innerHTML=await q(y.value,p.value),t}m=await e();let a={};m.forEach(o=>{const t=W(o.job_code);t&&(o.team=t,a[t]||(a[t]=t))}),k(Object.keys(a).sort((o,t)=>o==="Other"?1:t==="Other"?-1:o.localeCompare(t))),j(m)}catch(e){console.warn(e)}_(!1)}}),O.addEventListener("input",()=>{const e=O.value.toLowerCase(),a=m.filter(o=>o.employee_name.toLowerCase().includes(e)||o.employee_id.toString().includes(e)||o.job_code.toLowerCase()===e);j(a)}),D.addEventListener("change",()=>{if(!p.value)return;if(D.value===""){j(m);return}const e=m.filter(a=>a.team===D.value);j(e)});function N(e){const a=m.find(u=>u.employee_id===e&&u.job_code==="V3"),o=m.find(u=>u.employee_id===e&&u.job_code==="X4"),t=m.find(u=>u.employee_id===e&&u.job_code==="T5"),d=Number(a?.performance?.indirect_time)||0,s=Number(a?.performance?.direct_time)||0,n=Number(o?.performance?.indirect_time)||0,c=Number(o?.performance?.direct_time)||0,i=Number(t?.performance?.indirect_time)||0,l=Number(t?.performance?.direct_time)||0,r=d+s+n+c+i+l,f=Number(a?.performance?.job_units)||0;return r!==0?Math.round(f/r*100)/100:0}function j(e){if(!e||e.length===0){T.innerHTML="";return}T.innerHTML=`
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Job Code</th>
          <th>Job Name</th>
          <th>Performance Type</th>
          <th>Performance Score</th>
          <th>Job Units</th>
          <th>Wow / Nah</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;const a=T.querySelector("tbody");function o(n){return n==="MOD"?"bc_blue":n==="Unload"?"bc_yellow":n==="Replen"?"bc_purple":n==="Dock"?"bc_orange":n==="Prep"||n==="Bulk"?"bc_red":n==="Batch"?"bc_green":""}function t(n){if(n==="E1-E9")return{performance_type:"MOD",performance_name:"CPH",goal:null};const c=P.find(l=>l.job_code===n);if(!c)return{performance_type:null,performance:null,goal:null};let i=" ";return c.performance_type==="cph"&&(i="CPH"),c.performance_type==="job_units"&&(i="Job Units"),c.performance_type==="direct_time"&&(i="Direct Time"),c.performance_type==="indirect_time"&&(i="Indirect Time"),{performance_type:c.performance_type,performance_name:i,goal:c.goal}}function d(n){if(!n||n.length===0)return n;const c={};return n.forEach(i=>{const l=i.employee_id;if(!l)return;c[i.employee_id]||(c[i.employee_id]={...i,job_code:"E1-E9",job_name:"MOD (weighted)",sumUnits:0,sumTime:0,wGoal:0,wGoalW:0,_merged:!0}),c[l].sumUnits+=Number(i.performance.job_units)||0,c[l].sumTime+=(Number(i.performance.direct_time)||0)+(Number(i.performance.indirect_time)||0);const{goal:r}=t(i.job_code);r!=null&&!Number.isNaN(r)&&(c[l].wGoal+=r*c[l].sumTime,c[l].wGoalW+=c[l].sumTime)}),Object.values(c).map(i=>{const l=i.sumTime>0?Math.round(i.sumUnits/i.sumTime):0;let r=i.wGoalW>0?Math.round(i.wGoal/i.wGoalW):null;return r===0&&(r=.1),{...i,performance_name:"CPH",performance:l,goal:r,job_units:i.sumUnits}})}const s=(()=>{let n={};e.forEach(l=>{n[l.team]||(n[l.team]=[]),n[l.team].push(l)});const c=Object.keys(n).sort((l,r)=>l==="Other"?1:r==="Other"?-1:l.localeCompare(r)),i={};return c.forEach(l=>{i[l]=n[l]}),i})();Object.entries(s).forEach(([n,c])=>{if(!n||n=="undefined")return;let i=o(n);n==="MOD"&&(c=d(c));const l=document.createElement("tr");l.classList.add("team-row"),l.innerHTML=`<td colspan="8">${n}</td>`,a.appendChild(l),c.sort(function(r,f){let u=null,g=null,b=null,h=null;if(n==="MOD")u=Math.round(Number(r.performance)),g=Math.round(Number(f.performance)),b=Math.round(Number(r.goal)),h=Math.round(Number(f.goal));else{const v=t(r.job_code),M=t(f.job_code);b=Math.round(Number(v.goal)),h=Math.round(Number(M.goal)),b==0&&(b=.1),h==0&&(h=.1),u=v.performance_type&&r.performance[v.performance_type]||0,g=M.performance_type&&f.performance[M.performance_type]||0,r.job_code==="V3"&&(u=N(r.employee_id)),f.job_code==="V3"&&(g=N(f.employee_id))}return g/(h||1)-u/(b||1)}).forEach(r=>{let f=r.job_code==="V3"?N(r.employee_id):0,{performance_type:u,performance_name:g,goal:b}=t(r.job_code),h=u&&r.performance[u]||0;b===0&&(b=.1),r.job_code==="V3"&&(g="CPH");const v=n==="MOD"?Number(r.performance)||0:r.job_code==="V3"?f:h||0,M=Math.round(v),C=n==="MOD"?Number(r.goal)||null:b,x=Math.round(C)||null,R=C?v/C:0,J=n==="MOD"?Number(r.job_units)||0:Number(r.performance.job_units)||0,B=document.createElement("tr");i&&B.classList.add(i),B.innerHTML=`
          <td>${r.employee_id}</td>
          <td>${r.employee_name}</td>
          <td>${r.job_code}</td>
          <td>${r.job_name}</td>
          <td>${g||" "}</td>
          <td>${C==null?"":`${M} / ${x}`}</td>
          <td>${J}</td>
          <td>${C==null?"":`<img src="${I(R)}" width="75" height="75" alt="" />`}</td>
        `,a.appendChild(B)})})}}export{Z as render};
