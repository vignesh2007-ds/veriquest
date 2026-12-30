(()=>{let want="",doc="",last=null;
const md=t=>t.split(/```/).map((s,i)=>{if(i%2)return `<pre class="code"><code>${esc(s.replace(/^[\w+-]*\n/,""))}</code></pre>`;
const f=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>");let h="",open="";const close=()=>{if(open)h+=`</${open}>`;open=""},need=k=>{if(open!=k){close();h+=`<${k}>`;open=k}};
for(const l of s.split("\n")){let m;
if(m=l.match(/^(#{1,4})\s+(.*)/)){close();h+=`<h${m[1].length<3?2:3}>${f(m[2])}</h${m[1].length<3?2:3}>`}
else if(/^\s*\|.*\|\s*$/.test(l)){if(/^[\s|:-]+$/.test(l))continue;need("table");h+="<tr>"+l.trim().slice(1,-1).split("|").map(c=>`<td>${f(c.trim())}</td>`).join("")+"</tr>"}
else if(m=l.match(/^\s*(?:[-*]|(\d+)\.)\s+(.*)/)){need(m[1]?"ol":"ul");h+=`<li${m[1]?` value="${m[1]}"`:""}>${f(m[2])}</li>`}
else{close();if(l.trim())h+=`<p>${f(l)}</p>`}}close();return h}).join("");
function show(){const box=$("#cv");if(!box||!last)return;const{q,r}=last;
box.innerHTML=`<div class="task md">${md(r.answer)}<p><button data-a="copy">Copy Answer</button> <button data-a="md">Export as Markdown</button> <button data-a="save">Save Research</button></p>${cards(r.sources)}</div>`;
box.querySelectorAll("[data-a]").forEach(b=>b.onclick=async()=>{const text=`# ${q}\n\n${r.answer}\n`;
if(b.dataset.a=="copy"){await navigator.clipboard.writeText(text);toast("Answer copied")}
else if(b.dataset.a=="md"){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/markdown"}));a.download="veriquesta-answer.md";a.click()}
else{b.disabled=true;await api("quest/saved","POST",{q,a:r.answer,sources:r.sources.map(s=>({doc:s.doc,page:s.part,text:s.text}))});S=await api("state");b.textContent="Saved";toast("Research saved")}})}
const base=draw;draw=function(){base();const main=$("#main");
if(view=="Home")main.querySelectorAll(".crew button").forEach(b=>b.onclick=()=>{want=b.textContent.trim();go("Agents")});
if(view!="Agents")return;const sel=$("#tn"),run=$("#run");
if(want){sel.value=want;sel.dispatchEvent(new Event("change"));want="";setTimeout(()=>$("#ti").scrollIntoView({block:"center"}))}
sel.insertAdjacentHTML("afterend",` <select id="cd" aria-label="Documents"><option value="">All documents</option>${S.docs.map(d=>`<option value="${d.id}" ${d.id==doc?"selected":""}>${esc(d.name)}</option>`).join("")}</select>`);
$("#cd").onchange=e=>doc=e.target.value;run.parentNode.insertAdjacentHTML("afterend",'<div id="cv"></div>');
run.onclick=async()=>{const q=$("#ti").value.trim();if(!q)return toast("Type a question first","warning");run.disabled=true;run.classList.add("busy");$("#cv").innerHTML='<div class="skel"></div>'.repeat(5);
try{last={q,r:await api("agents/test","POST",{name:sel.value,text:q,doc:$("#cd").value})};show()}catch(e){$("#cv").innerHTML=""}run.disabled=false;run.classList.remove("busy")};show()}})();
