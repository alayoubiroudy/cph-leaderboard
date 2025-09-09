import{s as W,g as R,D as d,a as j}from"./data-BnbbBQ4Z.js";import"./index-DIrQ1ArE.js";async function V(T){T.innerHTML=`
  <div class="loader_wrapper"><span class="loader"></span></div>
  <div>
    <form id="password-form">
      <label for="password">Enter Password:</label>
      <div class="passwordWrapper">
        <input type="password" id="password" required autocomplete="off" />
        <div type="button" class="toggle-eye" aria-label="Toggle password visibility">🙈</div>
      </div>
      <button type="submit">Submit</button>
    </form>

    <form id="upload-form" style="display:none;" enctype="multipart/form-data">
      <h1 class="page-title">Submit Employee Productivity By Job Code from IPM Reports in CSV file</h1>
      <label for="dateType">Date Type:</label>
      <select id="dateType" name="dateType" required>
        <option value="">-- Select Date Type --</option>
        <option value="Set">Set Date</option>
        <option value="Week to Date">Week to Date</option>
        <option value="Year to Date">Year to Date</option>
      </select>

      <div id="setDate">
        <label for="selectedDate">Select Date:</label>
        <input type="date" id="selectedDate" name="date"/>
      </div>

      <label for="location">Select or Add Location:</label>
      <select id="location" name="location" required>
        <!--Dynamically Generated-->
      </select>
      <div id="custom-location-wrapper" style="display:none;">
        <label for="custom-location">Enter New Location:</label>
        <input type="text" id="custom-location" name="custom-location" />
      </div>

      <div class="cphData">
        <label for="cphData">Building CPH:</label>
        <input type="text" id="cphData" autocomplete="off" />
      </div>

      <label for="file">Upload Document:</label>
      <input type="file" id="file" name="file" required accept=".csv"/>
      <button type="submit">Upload</button>
    </form>
    <div id="message"></div>
  </div>`;const v=document.getElementById("password-form"),_=document.getElementById("upload-form"),S=document.getElementById("message"),D=document.getElementById("password"),h=document.querySelector(".toggle-eye"),y=document.getElementById("location"),C=document.getElementById("custom-location-wrapper"),b=document.getElementById("custom-location"),F=document.querySelector(".loader_wrapper"),E=document.getElementById("dateType"),u=document.getElementById("selectedDate"),k=document.getElementById("cphData");v&&v.addEventListener("submit",o=>{o.preventDefault(),o.target.password.value===W?(S.textContent="",I(!0),o.target.password.value=""):S.textContent="Incorrect password"}),h.addEventListener("click",()=>{D.type==="password"?(D.type="text",h.textContent="🐵"):(D.type="password",h.textContent="🙈")});function I(o){document.getElementById("setDate").style.display="none",v.style.display=o?"none":"block",_.style.display=o?"block":"none"}E.addEventListener("change",()=>{E.value==="Set"?(document.getElementById("setDate").style.display="block",u.setAttribute("required","required")):(document.getElementById("setDate").style.display="none",u.removeAttribute("required"),u.value="")});const q=new Date,w=new Date(q);w.setDate(q.getDate()-1);const g=o=>{const n=o.getFullYear(),a=String(o.getMonth()+1).padStart(2,"0"),l=String(o.getDate()).padStart(2,"0");return`${n}-${a}-${l}`};u&&(u.min=g(w),u.max=g(q));async function A(){const o=await d.from("CPH_DB").delete().eq("date_type","Set").lt("date",g(w)),n=await d.from("CPH_BCPH").delete().eq("date_type","Set").lt("date",g(w));(o.error||n.error)&&console.warn("Error deleting old records:",o.error||n.error)}A(),await R(y),y.innerHTML+='<option value="add-new">+ Add New Location</option>',document.getElementById("location").addEventListener("change",function(){this.value==="add-new"?(C.style.display="block",b.setAttribute("required","required")):(C.style.display="none",b.removeAttribute("required"),b.value="")});function N(o){let n=o.split(/\r?\n/).map(t=>t.split(","));n=n.filter(t=>t.some(i=>i.trim()!==""));const a=(t,i,c)=>{let s=(t[i]||"").trim();if(!s)return null;if(s.startsWith('"')){s=s.replace(/^"/,"");let f=(t[i+1]||"").trim();if(f){s=s.replace(/^"\\/,"").replace(/"$/,"")+f.replace(/^"|"$/g,"");const m=t.indexOf(f);m>-1&&t.splice(m,1)}else s=s.replace(/^"\\/,"").replace(/"$/,"")}return c?parseFloat(s):s},l=[];let r=null,e=null;for(let t of n){const i=(t[0]||"").trim(),c=(t[1]||"").trim(),s=a(t,2,!0),f=a(t,4,!1),m=a(t,6,!1),P=a(t,12,!0),H=a(t,19,!0),x=a(t,25,!0),B=a(t,30,!0);if(i)break;if(c){r={job_code:c,job_name:f,employees:[]},l.push(r),e=null;continue}if(!r)continue;if(s&&m){const L={employee_number:s,employee_name:m,indirect_time:P,direct_time:H,job_units:x,cph:B};r.employees.push(L),e=L;continue}!s&&!m&&!P&&!H&&!x&&B&&e&&!e.cph&&(e.cph=B)}return l}function $(o){const n=o.filter(a=>a.job_code==="X4");return o.forEach(a=>{a.job_code==="V3"&&a.employees.forEach(l=>{const r=n.flatMap(e=>e.employees).find(e=>e.employee_number===l.employee_number);if(r){const e=(Number(l.direct_time)||0)+(Number(l.indirect_time)||0)+(Number(r.direct_time)||0)+(Number(r.indirect_time)||0);l.cph=e?Math.round((Number(l.job_units)||0)/e):0}})}),o}async function p(o){F.style.display=o?"flex":"none"}async function M(){return new Promise((o,n)=>{const l=document.getElementById("file").files[0];if(!l)return n();const r=new FileReader;r.onload=e=>{try{const t=e.target.result,i=N(t),c=$(i);o(c)}catch(t){n(t)}},r.onerror=e=>n(e),r.readAsText(l)})}async function O(o,n,a){const l=k.value||null;if(l&&l){let r=d.from("CPH_BCPH").select().eq("location",o).eq("date_type",n);r=n==="Set"?r.eq("date",a):r,await j(r).then(async e=>{if(e&&e.length){let t=d.from("CPH_BCPH").update({cph:l}).eq("location",o).eq("date_type",n);t=n==="Set"?t.eq("date",a):t.is("date",null);const{error:i}=await t;if(i)throw i}else{const{error:t}=await d.from("CPH_BCPH").insert({location:o,date_type:n,date:a||null,cph:l});if(t)throw t}})}}_&&_.addEventListener("submit",async o=>{p(!0),o.preventDefault();const n=E.value,a=u.value||null,l=y.value==="add-new"?b.value.trim():y.value;try{let e=d.from("CPH_DB").select("id").eq("location",l);e=n==="Set"?e.eq("date",a):e.eq("date_type",n);const t=await j(e);if(t&&t.length>0)if(confirm(`Data for ${l} on ${n==="Set"?a:n} already exists. Do you want to overwrite it?`))e=d.from("CPH_DB").delete().eq("location",l),e=n==="Set"?e.eq("date",a):e.eq("date_type",n),await e;else{p(!1);return}}catch(e){console.warn(e),p(!1)}const r=await M();if(r)try{const e=[];for(const i of r)for(const c of i.employees)e.push({employee_id:c.employee_number,employee_name:c.employee_name,location:l,job_code:i.job_code,job_name:i.job_name,date_type:n,date:a,performance:{indirect_time:c.indirect_time,direct_time:c.direct_time,job_units:c.job_units,cph:c.cph}});let{error:t}=await d.from("CPH_DB").insert(e);if(t)throw t;await O(l,n,a),p(!1),o.target.reset(),alert("File uploaded successfully!"),I(!1)}catch(e){p(!1),console.warn("Error:",e),alert("Failed to upload file.")}p(!1),window.location.reload()})}export{V as render};
