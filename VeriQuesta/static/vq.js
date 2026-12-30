window.toast=(m,type="success")=>{let box=document.getElementById("toasts");if(!box){box=document.createElement("div");box.id="toasts";box.setAttribute("role","status");document.body.append(box)}
const t=document.createElement("div");t.className="toast "+type;t.textContent=m;box.append(t);setTimeout(()=>{t.classList.add("out");setTimeout(()=>t.remove(),300)},4000)};
window.alert=m=>toast(m,"error");
addEventListener("pointerdown",e=>{const b=e.target.closest("button");if(!b||b.closest("#accents"))return;const r=b.getBoundingClientRect(),s=document.createElement("span"),d=Math.max(r.width,r.height);s.className="rip";s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.append(s);setTimeout(()=>s.remove(),500)});
const zone=e=>e.target.closest?.("main")?.querySelector("input[type=file]");
addEventListener("dragover",e=>{const i=zone(e);if(i){e.preventDefault();i.classList.add("drop")}});
addEventListener("dragleave",e=>zone(e)?.classList.remove("drop"));
addEventListener("drop",e=>{const i=zone(e);if(!i)return;e.preventDefault();i.classList.remove("drop");i.files=e.dataTransfer.files;i.dispatchEvent(new Event("change"))});
