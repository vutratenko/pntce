
/* Presentation-like journey. Existing controls stay mounted: no lost state on navigation. */
(function(){
"use strict";
const main=document.getElementById("main"),hero=document.querySelector(".hero"),nav=document.getElementById("nav"),overview=document.querySelector(".overview"),sidebar=document.querySelector(".sidebar");
if(!main||!hero||!nav||!overview||!sidebar)return;
const slides=[...main.querySelectorAll('section.stage[id^="stage-"]')],links=[...nav.querySelectorAll(".navlink")];
if(slides.length!==5||links.length!==5)return;
const support=document.getElementById("support"),notes=document.getElementById("notes");
const names=["Знакомство","Архитектурная сессия","Развёртывание","Практика","Итоги"];
const viewKey="shturval-pilot-view-v1";
const make=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const orientation=document.getElementById("pilot-intro");if(!orientation)return;
const sequence=[hero,orientation,...slides];
const panels=[...sequence,support,notes];
hero.id="welcome";hero.classList.add("deck-cover");
main.prepend(hero);main.querySelector(".support-banner")?.remove();
const overviewMetric=overview.querySelector(".metric");overviewMetric?.querySelector("span")?.remove();overview.replaceChildren(overviewMetric);
sidebar.querySelector("h2")?.remove();
const roadhead=make("div","deck-roadhead");roadhead.append(make("span","deck-roadtitle","Маршрут пилота"),overview);
sidebar.prepend(roadhead);
links.forEach((a,i)=>{a.querySelector(".navnum").textContent=String(i+1).padStart(2,"0");a.children[1].className="deck-navlabel";a.children[1].textContent=names[i];const track=make("span","deck-segment");track.append(make("span","deck-segment-fill"));a.append(track)});
const screenLabel=make("p","deck-screenlabel");screenLabel.setAttribute("aria-live","polite");sidebar.append(screenLabel);
function compactStep(step){
 const checks=[...step.children].filter(n=>n.matches("label.check"));if(!checks.length)return;
 const more=make("details","deck-checks pilot-fold"),summary=make("summary","pilot-fold-summary");
 const label=make("span","pilot-fold-label","Чек-лист"),count=make("span","pilot-fold-count");summary.append(label,count);more.append(summary);
 const body=make("div","deck-checkbody");more.append(body);
 step.insertBefore(more,checks[0]);checks.forEach(c=>body.append(c));
 // Additional explanations belong to the same checklist; technical tools stay independently discoverable.
 [...step.children].filter(n=>n.tagName==="DETAILS"&&!n.classList.contains("pilot-fold")).forEach(d=>body.append(d));
 more._refresh=()=>{const n=checks.filter(c=>c.querySelector("input").checked).length;count.textContent=n+" / "+checks.length;more.dataset.complete=String(n===checks.length)};
 more._refresh();
}
for(const panel of [...slides,support]){
 panel.classList.add("deck-slide");
 const head=panel.querySelector(".stage-head"),foot=panel.querySelector(".stage-foot"),tip=panel.querySelector(".tip");
 // One compact content column with supporting outcome on the left.
 if(foot&&head){foot.classList.add("deck-outcome");const result=foot.querySelector("b");if(result)result.textContent="Результат этапа";head.append(foot)}
 if(tip&&head){const d=make("details","deck-tip"),sum=make("summary","","Совет Валеры");d.append(sum);const text=tip.querySelector("div");if(text){text.querySelector("strong")?.remove();d.append(make("p","",text.textContent))}head.append(d);tip.remove()}
 panel.querySelectorAll(".step").forEach(compactStep);
}
notes.classList.add("deck-notes");
const controls=make("div","deck-controls"),prev=make("button","btn deck-prev","← Назад"),next=make("button","btn primary deck-next","Далее →"),position=make("span","deck-position");
prev.type=next.type="button";controls.append(prev,position,next);main.after(controls);
const tools=make("div","deck-tools");
const help=make("a","","Сопровождение"),report=make("a","","Заметки и экспорт");help.href="#support";report.href="#notes";
tools.append(make("span","deck-helper","Команда Штурвала рядом на всех этапах"),help,report);controls.after(tools);
let current="welcome",lastStage="stage-1",initialized=false;
function resolve(id){
 if(!id||id==="top"||id==="welcome")return {panel:hero,target:null};
 const target=document.getElementById(id);if(!target)return null;
 const panel=panels.find(p=>p===target||p.contains(target));return panel?{panel,target:panel===target?null:target}:null;
}
function indexOf(id){return slides.findIndex(p=>p.id===id)}
function remember(id){if(indexOf(id)>=0){lastStage=id;try{localStorage.setItem(viewKey,id)}catch(e){}}}
function refresh(){
 slides.forEach((p,i)=>{
 const items=all.filter(a=>a.i===i),n=items.filter(a=>a.input.checked).length,total=items.length;
 const link=links[i],active=p.id===current;link.classList.toggle("active",active);link.dataset.status=n===total?"done":n?"started":"todo";
 link.querySelector(".navnum").textContent=n===total&&!active?"✓":String(i+1).padStart(2,"0");
 link.querySelector(".deck-segment-fill").style.width=(total?n/total*100:0)+"%";
 link.setAttribute("aria-label",names[i]+": "+n+" из "+total+" пунктов"+(active?", текущий этап":""));
 if(active)link.setAttribute("aria-current","step");else link.removeAttribute("aria-current");
 });
 document.querySelectorAll(".deck-checks").forEach(d=>d._refresh?.());
}
function display(id,{focus=true,scroll=true}={}){
 const resolved=resolve(id);if(!resolved)return false;
 const {panel,target}=resolved,old=current,i=indexOf(panel.id),before=panels.findIndex(p=>p.id===old),after=panels.indexOf(panel);
 current=panel.id;panels.forEach(p=>{p.hidden=p!==panel});document.body.dataset.deckView=current;
 remember(current);
 if(old!==current&&initialized){panel.classList.remove("deck-enter-forward","deck-enter-back");void panel.offsetWidth;panel.classList.add(after>=before?"deck-enter-forward":"deck-enter-back")}
 const aux=panel===support||panel===notes;const prologue=panel===hero||panel===orientation;
 sidebar.hidden=prologue;tools.hidden=prologue;
 screenLabel.textContent=i>=0?"Этап "+(i+1)+" из "+slides.length+" · "+names[i]:panel===hero?"Ваш пилот Штурвала":panel===orientation?"Вместе на каждом этапе":panel===support?"Помощь на протяжении пилота":"Заметки и результаты";
 position.textContent=i>=0?String(i+1).padStart(2,"0")+" / 05":"";
 controls.hidden=panel===hero;
 prev.textContent=aux?"← К маршруту":panel===orientation?"← В начало":"← Назад";
 next.textContent=panel===orientation?"К первому этапу →":i===0?"Спланируем пилот вместе →":i>=0?(i===4?"Заметки и экспорт →":"Далее: "+names[i+1]+" →"):"Вернуться к маршруту →";
 next.hidden=aux;prev.hidden=false;
 refresh();
 if(target){for(let node=target;node&&node!==panel;node=node.parentElement){if(node.tagName==="DETAILS")node.open=true}if(scroll)requestAnimationFrame(()=>{target.scrollIntoView({block:"start",behavior:"auto"});const dest=target.tagName==="DETAILS"?target.querySelector("summary"):target;dest?.focus({preventScroll:true})})}
 else if(scroll){window.scrollTo({top:0,behavior:"instant"});if(focus){const title=panel.querySelector("h1,h2");if(title){title.tabIndex=-1;title.focus({preventScroll:true})}}}
 initialized=true;return true;
}
function navigate(id,{replace=false,focus=true,scroll=true}={}){
 if(!resolve(id))return false;
 const hash="#"+id;if(location.hash!==hash){if(replace)history.replaceState(null,"",hash);else history.pushState(null,"",hash)}
 return display(id,{focus,scroll});
}
prev.addEventListener("click",()=>{const n=sequence.findIndex(p=>p.id===current);navigate(n>0?sequence[n-1].id:lastStage)});
next.addEventListener("click",()=>{const n=sequence.findIndex(p=>p.id===current);navigate(n===sequence.length-1?"notes":n>=0?sequence[n+1].id:lastStage)});
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);if(resolve(id)){e.preventDefault();navigate(id)}});
window.addEventListener("popstate",()=>display(location.hash.slice(1)||"welcome"));window.addEventListener("hashchange",()=>{const id=location.hash.slice(1)||"welcome";if(resolve(id))display(id)});
document.addEventListener("keydown",e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest("input,textarea,select,button,a,summary,[contenteditable]"))return;const n=sequence.findIndex(p=>p.id===current);if(n<0)return;if(e.key==="ArrowRight"&&n<sequence.length-1){e.preventDefault();navigate(sequence[n+1].id)}if(e.key==="ArrowLeft"&&n>0){e.preventDefault();navigate(sequence[n-1].id)}});
window.PilotDeck={navigate,refresh};
let initial=location.hash.slice(1);if(!resolve(initial))initial="";
try{const saved=localStorage.getItem(viewKey);if(indexOf(saved)>=0){lastStage=saved;if(!initial)initial=saved}}catch(e){}
if(!initial)initial="welcome";
document.body.classList.add("deck-ready");
navigate(initial,{replace:true,focus:false,scroll:false});
let printState=null;
window.addEventListener("beforeprint",()=>{if(printState)return;printState={panels:panels.map(p=>[p,p.hidden]),details:[...main.querySelectorAll("details")].map(d=>[d,d.open])};printState.panels.forEach(([p])=>p.hidden=false);printState.details.forEach(([d])=>d.open=true)});
window.addEventListener("afterprint",()=>{if(!printState)return;printState.panels.forEach(([p,hidden])=>p.hidden=hidden);printState.details.forEach(([d,open])=>d.open=open);printState=null});
})();
