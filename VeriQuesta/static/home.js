(()=>{const base=draw;let last="";
draw=function(){base();const nav=$("#nav"),main=$("#main");
nav.querySelector("b").insertAdjacentHTML("afterend",'<small class="tag">Research with Evidence.</small>');
const names={Knowledge:"Library",DocQuest:"Research Studio","Saved answers":"Saved Research"},adv=["Missions","Agents","Memory","Automations"];
nav.querySelectorAll(":scope>button").forEach(b=>{const t=b.textContent;if(adv.includes(t))b.remove();else if(names[t])b.textContent=names[t]});
const find=t=>[...nav.querySelectorAll(":scope>button")].find(b=>b.textContent==t);find("Research Studio").after(find("Saved Research"));
if(view=="Knowledge")main.querySelector("h1").textContent="Library";
if(view=="Saved")main.querySelector("h1").textContent="Saved Research";
if(view=="Settings"){main.insertAdjacentHTML("beforeend",`<h2>Advanced Tools</h2><p>${adv.map(v=>`<button onclick="go('${v}')">${v}</button>`).join(" ")}</p><p><label><input type="checkbox" id="adv"> Show technical retrieval settings in Research Studio</label></p>`);
const c=$("#adv");c.checked=localStorage.getItem("vqadv")=="1";c.onchange=()=>{localStorage.setItem("vqadv",c.checked?"1":"0");toast("Setting saved")}}
const key=view+open;if(key!=last){main.classList.remove("enter");void main.offsetWidth;main.classList.add("enter");last=key}else main.classList.remove("enter")};
const up=upload;upload=async f=>{toast("Processing "+f.name,"warning");await up(f);toast("✓ "+f.name+" added")};
new MutationObserver(()=>{const l=$("#live");if(!l)return;l.classList.toggle("think",l.textContent=="Thinking...");if(l.textContent!="Thinking...")l.scrollIntoView({block:"nearest"})}).observe($("#main"),{childList:true,subtree:true})})();
