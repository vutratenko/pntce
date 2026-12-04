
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
const paneMap=new Map();
const paneState=Object.create(null),paneKey="shturval-pilot-panes-v1";
try{Object.assign(paneState,JSON.parse(localStorage.getItem(paneKey)||"{}"))}catch(e){}
const passportGroups=[
 ["Знакомство и участники",["organization","date","participants"]],
 ["Задачи и ожидания",["objectives","landscape"]],
 ["Архитектурные договорённости",["architecture"]],
 ["Сценарии и критерии успеха",["scenarios","criteria"]],
 ["Дальнейшие шаги",["open","communication"]]
];
function addPane(panel,list,node,id,title,toolId){
 node.id=id;node.classList.add("journey-pane");node.dataset.journeyPane=id;node.dataset.paneTitle=title;
 if(toolId)node.dataset.toolId=toolId;
 list.push(node);panel.append(node);
}
function makeToolPane(panel,list,fold,title){
 const toolId=fold.id;
 const article=make("article","journey-tool");
 article.append(make("h3","journey-tool-title",title),fold);
 fold.open=true;fold.classList.add("journey-open-tool");
 addPane(panel,list,article,toolId+"-screen",title,toolId);
}
function makePassportPanes(panel,list,fold){
 const body=fold.querySelector(".passport-body"),grid=fold.querySelector(".passport-grid");
 const fields=new Map(Object.keys(passportInputs).map(key=>[key,passportInputs[key].parentElement]));
 const originalActions=body.querySelector(".notes-actions");
 grid.remove();
 const text=body.querySelector("p");if(text)text.textContent="Заполняйте по ходу встречи. Неизвестные ответы можно оставить пустыми.";
 const pages=[];
 for(const [title,keys] of passportGroups){
 const section=make("section","passport-page");section.append(make("h4","wizard-heading",title));
 if(keys.includes("architecture"))section.append(make("p","adaptive-desc","Техническая конфигурация уже сохранена. Здесь добавьте только важные договорённости, которых нет в ней."));
 const fieldsBox=make("div","passport-grid");keys.forEach(key=>fieldsBox.append(fields.get(key)));section.append(fieldsBox);body.insertBefore(section,originalActions);pages.push(section);
 }
 const done=make("section","passport-page");done.append(make("h4","wizard-heading","Договорённости сохранены"),make("p","adaptive-desc","Паспорт можно дополнить позже или скачать вместе с технической конфигурацией."),originalActions);body.append(done);pages.push(done);
 const indexKey="passport-page";let i=Math.max(0,Math.min(pages.length-1,Number(paneState[indexKey])||0));
 function show(n){i=Math.max(0,Math.min(pages.length-1,n));pages.forEach((page,j)=>page.hidden=j!==i);paneState[indexKey]=i;savePanes()}
 const pager={get index(){return i},length:pages.length,move(delta){if(i+delta<0||i+delta>=pages.length)return false;show(i+delta);return true},edge(which){show(which==="last"?pages.length-1:0)},get nextLabel(){return ["Обсудим задачи →","Зафиксируем архитектуру →","Согласуем сценарии →","Определим дальнейшие шаги →","Сохраним договорённости →"][i]}};
 show(i);makeToolPane(panel,list,fold,"Зафиксируем договорённости");passportNav=pager;
}
let passportNav=null;
function savePanes(){try{localStorage.setItem(paneKey,JSON.stringify(paneState))}catch(e){}}
function compactStage(panel){
 const list=[];
 panel.classList.add("deck-slide","journey-stage");
 const head=panel.querySelector(".stage-head"),foot=panel.querySelector(".stage-foot");
 if(foot&&head){foot.classList.add("deck-outcome");const result=foot.querySelector("b");if(result)result.textContent="Результат этапа";head.append(foot)}
 const original=[...panel.querySelectorAll(":scope > article.step")];
 original.forEach((step,j)=>{
 const heading=step.querySelector("h3"),copy=step.querySelector("p"),title=heading.textContent.replace(/^\d+\s*/,"");
 const checks=[...step.children].filter(n=>n.matches("label.check"));
 const tools=[...step.children].filter(n=>n.matches("details.pilot-fold"));
 const details=[...step.children].filter(n=>n.matches("details:not(.pilot-fold)"));
 // Reuse every actual checkbox and field node; only their visible grouping changes.
 const count=Math.max(1,Math.ceil(checks.length/3));
 for(let k=0;k<count;k++){
 const pane=make("article","step journey-check-step");const header=heading.cloneNode(true);header.querySelector(".step-id")?.remove();pane.append(header);
 if(copy)pane.append(copy.cloneNode(true));
 const group=make("div","deck-checkbody");checks.slice(k*3,k*3+3).forEach(check=>group.append(check));pane.append(group);
 if(k===count-1)details.forEach(item=>pane.append(item));
 addPane(panel,list,pane,panel.id+"-task-"+(j+1)+"-"+(k+1),title);
 }
 // The technical decisions precede the passport, not the other way round.
 tools.sort((a,b)=>a.id==="pilot-config"?-1:b.id==="pilot-config"?1:0);
 for(const tool of tools){
 if(tool.id==="pilot-passport")makePassportPanes(panel,list,tool);
 else makeToolPane(panel,list,tool,({"pilot-config":"Подберём конфигурацию","pilot-readiness":"Подготовим инфраструктуру","pilot-install-route":"Развернём платформу","pilot-practice":"Попробуем платформу"})[tool.id]||tool.querySelector("summary").textContent);
 }
 step.remove();
 });
 paneMap.set(panel.id,list);
}
for(const panel of [...slides,support])compactStage(panel);
notes.classList.add("deck-notes");
const controls=make("div","deck-controls"),prev=make("button","btn deck-prev","← Назад"),next=make("button","btn primary deck-next","Далее →"),position=make("span","deck-position");
prev.type=next.type="button";controls.append(prev,position,next);main.after(controls);
const tools=make("div","deck-tools");
const help=make("a","","Сопровождение"),report=make("a","","Заметки и экспорт");help.href="#support";report.href="#notes";
tools.append(make("span","deck-helper","Команда Штурвала рядом на всех этапах"),help,report);controls.after(tools);
let current="welcome",currentPane=null,lastStage="stage-1",auxReturn=null,initialized=false;
function resolve(id){
 if(!id||id==="top"||id==="welcome")return {panel:hero,target:null};
 const target=document.getElementById(id);if(!target)return null;
 const panel=panels.find(p=>p===target||p.contains(target));return panel?{panel,target:panel===target?null:target}:null;
}
function indexOf(id){return slides.findIndex(p=>p.id===id)}
function remember(id){if(indexOf(id)>=0){lastStage=id;try{localStorage.setItem(viewKey,id)}catch(e){}}}
function toolNav(pane){return pane?.dataset.toolId==="pilot-passport"?passportNav:window.PilotUI?.getToolNav?.(pane?.dataset.toolId)}
function stageProgress(items){
 const total=items.length,done=items.filter(a=>a.input.checked).length,complete=total>0&&done===total;
 return {total,done,complete,percent:complete?100:total?done/total*100:0};
}
function refresh(){
 slides.forEach((p,i)=>{
 const items=all.filter(a=>p.contains(a.input)),{total,done,complete,percent}=stageProgress(items);
 const link=links[i],active=p.id===current;
 link.classList.toggle("active",active);
 link.dataset.status=complete?"done":done?"started":"todo";
 link.querySelector(".navnum").textContent=complete?"✓":String(i+1).padStart(2,"0");
 link.querySelector(".deck-segment-fill").style.width=percent+"%";
 link.setAttribute("aria-label",names[i]+": "+done+" из "+total+" пунктов"+(complete?", завершён":"")+(active?", текущий этап":""));
 link.title=complete?names[i]+": все пункты выполнены":names[i]+": "+done+" из "+total+" пунктов";
 if(active)link.setAttribute("aria-current","step");else link.removeAttribute("aria-current");
 });
 updateControls();
}
function activePanel(){return panels.find(p=>p.id===current)}
function updateControls(){
 const panel=activePanel();if(!panel)return;
 const i=indexOf(current),aux=panel===support||panel===notes,prologue=panel===hero||panel===orientation;
 sidebar.hidden=prologue;tools.hidden=prologue;controls.hidden=panel===hero;
 position.textContent="";
 const pages=paneMap.get(current)||[],n=pages.indexOf(currentPane),sub=toolNav(currentPane);
 prev.textContent=aux&&(!currentPane||n===0&&(!sub||sub.index===0))?"← К маршруту":panel===orientation?"← В начало":"← Назад";
 next.hidden=panel===notes;
 if(sub&&sub.index<sub.length-1)next.textContent=sub.nextLabel||"Далее →";
 else if(n>=0&&n<pages.length-1){const following=pages[n+1];next.textContent=following.dataset.toolId==="pilot-config"?"Подберём конфигурацию →":following.dataset.toolId==="pilot-passport"?"Зафиксируем договорённости →":following.dataset.toolId==="pilot-readiness"?"Подготовим инфраструктуру →":following.dataset.toolId==="pilot-install-route"?"Перейдём к установке →":following.dataset.toolId==="pilot-practice"?"Попробуем в деле →":"Далее →"}
 else next.textContent=panel===support?"Вернуться к маршруту →":panel===orientation?"К первому этапу →":i===0?"Спланируем пилот вместе →":i>=0?(i===4?"Заметки и экспорт →":"Далее: "+names[i+1]+" →"):"Далее →";
}
function display(id,{focus=true,scroll=true,edge=null}={}){
 const resolved=resolve(id);if(!resolved)return false;
 const {panel,target}=resolved,old=current,i=indexOf(panel.id),before=panels.findIndex(p=>p.id===old),after=panels.indexOf(panel);
 if(initialized&&(panel===notes||panel===support)&&sequence.some(p=>p.id===old))auxReturn=currentPane?.id||old;
 current=panel.id;panels.forEach(p=>{p.hidden=p!==panel});document.body.dataset.deckView=current;
 const pages=paneMap.get(current)||[];
 const targetPane=target?.closest(".journey-pane");
 currentPane=targetPane&&pages.includes(targetPane)?targetPane:edge==="first"?pages[0]:edge==="last"?pages.at(-1):pages.find(p=>p.id===paneState[current])||pages[0]||null;
 pages.forEach(p=>{p.hidden=p!==currentPane});
 if(currentPane){paneState[current]=currentPane.id;savePanes();if(edge)toolNav(currentPane)?.edge(edge)}
 remember(current);
 if(old!==current&&initialized){panel.classList.remove("deck-enter-forward","deck-enter-back");void panel.offsetWidth;panel.classList.add(after>=before?"deck-enter-forward":"deck-enter-back")}
 screenLabel.textContent=i>=0?names[i]+(currentPane?" · "+currentPane.dataset.paneTitle:""):panel===hero?"Ваш пилот Штурвала":panel===orientation?"Вместе на каждом этапе":panel===support?"Помощь на протяжении пилота":"Заметки и результаты";
 refresh();
 if(target){for(let node=target;node&&node!==panel;node=node.parentElement){if(node.tagName==="DETAILS")node.open=true}}
 if(scroll){window.scrollTo({top:0,behavior:"instant"});if(focus){const title=currentPane?.querySelector(".wizard-heading,h3")||panel.querySelector("h1,h2");if(title){title.tabIndex=-1;title.focus({preventScroll:true})}}}
 initialized=true;return true;
}
function navigate(id,{replace=false,focus=true,scroll=true,edge=null}={}){
 if(!resolve(id))return false;
 const hash="#"+id;if(location.hash!==hash){if(replace)history.replaceState(null,"",hash);else history.pushState(null,"",hash)}
 return display(id,{focus,scroll,edge});
}
function advance(delta){
 const pages=paneMap.get(current)||[],n=pages.indexOf(currentPane),sub=toolNav(currentPane);
 if(sub?.move(delta)){refresh();return true}
 const sibling=pages[n+delta];if(n>=0&&sibling)return navigate(sibling.id,{edge:delta>0?"first":"last"});
 if(current==="support"||current==="notes")return navigate(auxReturn||lastStage);
 const i=sequence.findIndex(p=>p.id===current);
 if(delta>0&&i===sequence.length-1)return navigate("notes");
 const dest=sequence[i+delta];return dest?navigate(dest.id,{edge:delta>0?"first":"last"}):false;
}
prev.addEventListener("click",()=>advance(-1));
next.addEventListener("click",()=>advance(1));
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);if(resolve(id)){e.preventDefault();navigate(id)}});
window.addEventListener("popstate",()=>display(location.hash.slice(1)||"welcome"));window.addEventListener("hashchange",()=>{const id=location.hash.slice(1)||"welcome";if(resolve(id))display(id)});
document.addEventListener("keydown",e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest("input,textarea,select,button,a,summary,[contenteditable]"))return;if(e.key==="ArrowRight"&&current!=="notes"){e.preventDefault();advance(1)}if(e.key==="ArrowLeft"&&current!=="welcome"){e.preventDefault();advance(-1)}});
window.PilotDeck={navigate,refresh,reset(){for(const key of Object.keys(paneState))delete paneState[key];passportNav?.edge("first");savePanes();}};
let initial=location.hash.slice(1);if(!resolve(initial))initial="";
try{const saved=localStorage.getItem(viewKey);if(indexOf(saved)>=0){lastStage=saved;if(!initial)initial=saved}}catch(e){}
if(!initial)initial="welcome";
document.body.classList.add("deck-ready");
navigate(initial,{replace:true,focus:false,scroll:false});
let printState=null;
window.addEventListener("beforeprint",()=>{if(printState)return;printState={panels:panels.map(p=>[p,p.hidden]),details:[...main.querySelectorAll("details")].map(d=>[d,d.open])};printState.panels.forEach(([p])=>p.hidden=false);printState.details.forEach(([d])=>d.open=true)});
window.addEventListener("afterprint",()=>{if(!printState)return;printState.panels.forEach(([p,hidden])=>p.hidden=hidden);printState.details.forEach(([d,open])=>d.open=open);printState=null});
})();
