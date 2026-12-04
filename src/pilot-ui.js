/* Adaptive pilot UI. All data stays in browser storage. */
(function boot(){
"use strict";
const R=window.PilotRules;if(!R)return;
const C=R.catalog, KEY2="shturval-pilot-profile-v1";
const create=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x};
const pick=(parent,tag,cls,txt)=>{const x=create(tag,cls,txt);parent.append(x);return x};
const labels=(arr,id)=>arr.find(x=>x[0]===id)?.[1]||"Не выбрано";
const pname=id=>R.provider(id)?.[1]||"Не выбран";
const statusMap=raw=>{const out=Object.create(null);if(raw&&typeof raw==="object"&&!Array.isArray(raw))for(const [k,v] of Object.entries(raw)){if(/^[a-z0-9][a-z0-9.-]{0,100}$/.test(k)&&["done","todo","na"].includes(v))out[k]=v}return out};
const wizardPages=["needs","management","clients","program","integrations","review"];
let toolPositions=Object.create(null);
let wizardPage="needs",profile=R.defaultProfile(),marks=Object.create(null),storage=true;
try{const saved=JSON.parse(localStorage.getItem(KEY2)||"null");if(saved){profile=R.normalize(saved.profile);marks=statusMap(saved.marks);if(wizardPages.includes(saved.wizardPage))wizardPage=saved.wizardPage;toolPositions=readPositions(saved.toolPositions)}}catch(e){storage=false}
const stage1=document.querySelector("#stage-2"),stage2=document.querySelector("#stage-3"),stage3=document.querySelector("#stage-4");
if(!stage1||!stage2||!stage3)return;
// Technical content is a second layer of the original 13 steps.
function fold(parent,id,label,cls){
 const d=pick(parent,"details","pilot-fold");d.id=id;
 const sum=pick(d,"summary","pilot-fold-summary");
 pick(sum,"span","pilot-fold-label",label);
 const count=pick(sum,"span","pilot-fold-count","");
 const body=pick(d,"div","adaptive "+cls);
 return {d,count,body};
}
const configFold=fold(stage1.querySelectorAll(".step")[1],"pilot-config","Согласовать техническую конфигурацию","config");
const readyFold=fold(stage2.querySelectorAll(".step")[0],"pilot-readiness","Чек-лист подготовки инфраструктуры","readiness");
const routeFold=fold(stage2.querySelectorAll(".step")[1],"pilot-install-route","Посмотреть, как будет проходить установка","route");
const practiceFold=fold(stage3.querySelectorAll(".step")[0],"pilot-practice","Посмотреть сценарии для вашей инфраструктуры","practice");
const setup=configFold.body,readiness=readyFold.body,route=routeFold.body,practice=practiceFold.body;
function openConfig(){configFold.d.open=true;if(window.PilotDeck){window.PilotDeck.navigate("pilot-config");return}configFold.d.scrollIntoView({block:"start"});configFold.d.querySelector("summary").focus()}
function configButton(parent){const b=button(parent,"Уточнить конфигурацию",openConfig);b.classList.add("adaptive-quiet");return b}
function selected(){return !!(profile.needFstec||profile.needML||profile.management||profile.clients.length||profile.circuit||profile.version||profile.edition!=="unknown")}
function refreshFoldCounts(){
 configFold.count.textContent=validManagement()&&profile.clients.length?"Выбрано":selected()?"В процессе":"По желанию";
 readyFold.count.textContent=profile.management&&profile.clients.length&&profile.circuit?progressText(rows()):"";
 practiceFold.count.textContent=R.scenarios(profile).length?progressText(R.scenarios(profile)):"";
}
const notice=create("p","adaptive-status");notice.setAttribute("role","status");
const gateNodes=new Map();
const keyFor=row=>row.id;
const persist=()=>{try{localStorage.setItem(KEY2,JSON.stringify({profile,marks,wizardPage,toolPositions}));storage=true}catch(e){storage=false}notice.textContent=storage?"Конфигурация и технические отметки сохраняются в этом браузере.":"Хранилище недоступно. Экспортируйте профиль перед закрытием страницы."};
function button(parent,label,fn,primary=false){const b=pick(parent,"button","btn"+(primary?" primary":""),label);b.type="button";b.addEventListener("click",fn);return b}
function link(parent,title,url){const a=pick(parent,"a","adaptive-link",title);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
function title(parent,label,description){pick(parent,"h3","adaptive-title",label);if(description)pick(parent,"p","adaptive-desc",description)}
function field(parent,label,choices,value,fn,placeholder){const wrap=pick(parent,"label","adaptive-field");pick(wrap,"span","",label);const sel=pick(wrap,"select","");sel.dataset.pilotControl=label;if(placeholder){const o=pick(sel,"option","",placeholder);o.value=""}for(const [id,name,disabled] of choices){const o=pick(sel,"option","",name);o.value=id;o.disabled=!!disabled}sel.value=value;sel.addEventListener("change",()=>fn(sel.value));return sel}
function apply(p,{rebuild=true}={}){const focusKey=document.activeElement?.dataset?.pilotControl;profile=R.normalize(p);persist();if(rebuild){render();if(focusKey){const control=[...setup.querySelectorAll("[data-pilot-control]")].find(x=>x.dataset.pilotControl===focusKey);control?.focus({preventScroll:true})}}else{renderWarnings();renderReadiness();renderRoute();renderPractice();refreshFoldCounts()} }
function flags(parent,label,choices,current,onChange){const fs=pick(parent,"fieldset","adaptive-flags");pick(fs,"legend","",label);const grid=pick(fs,"div","adaptive-options");for(const [id,name] of choices){const l=pick(grid,"label","adaptive-choice"),c=pick(l,"input","");c.type="checkbox";c.dataset.pilotControl=label+":"+id;c.checked=current.includes(id);pick(l,"span","",name);c.addEventListener("change",()=>onChange(c.checked?[...current,id]:current.filter(x=>x!==id)))}return fs}
function readPositions(raw){const result=Object.create(null);for(const key of ["pilot-readiness","pilot-install-route","pilot-practice"]){if(typeof raw?.[key]==="string"&&raw[key].length<=200)result[key]=raw[key]}return result}
const pagers=new Map();
function makePager(root,key,pages){
 if(!pages.length){pagers.delete(key);return}
 let i=Math.max(0,pages.findIndex(x=>x.id===toolPositions[key]));
 const mount=pick(root,"div","task-pages");
 for(const page of pages){page.node.classList.add("task-page");mount.append(page.node)}
 const actions=pick(root,"div","wizard-actions task-local-actions");
 const back=button(actions,"← Назад",()=>go(i-1)),forward=button(actions,"Далее →",()=>go(i+1),true);
 function go(n,notify=true){
 i=Math.min(Math.max(0,n),pages.length-1);
 pages.forEach((page,j)=>page.node.hidden=j!==i);
 back.hidden=i===0;forward.hidden=i===pages.length-1;toolPositions[key]=pages[i].id;
 if(notify){persist();window.PilotDeck?.refresh();const title=pages[i].node.querySelector("h4");if(title){title.tabIndex=-1;title.focus({preventScroll:true});title.scrollIntoView({block:"nearest",behavior:"auto"})}}
 }
 pagers.set(key,{get index(){return i},get length(){return pages.length},move(delta){if(i+delta<0||i+delta>=pages.length)return false;go(i+delta);return true},edge(which){go(which==="last"?pages.length-1:0,false)},jump(id){const n=pages.findIndex(x=>x.id===id);if(n>=0)go(n)},get nextLabel(){return pages[i+1]?.nextLabel||"Далее →"}});
 go(i,false);return pagers.get(key);
}
function getToolNav(id){
 if(id==="pilot-config")return {index:wizardPages.indexOf(wizardPage),length:wizardPages.length,move(delta){const n=wizardPages.indexOf(wizardPage)+delta;if(!wizardPages[n])return false;wizardGo(wizardPages[n]);return true},edge(which){wizardPage=wizardPages[which==="last"?wizardPages.length-1:0];renderConfig()},nextLabel:({needs:"Подберём окружение →",management:"Выберем клиентские кластеры →",clients:"Определим программу →",program:"Подберём интеграции →",integrations:"Посмотрим результат →"})[wizardPage]};
 return pagers.get(id);
}
let warningsMount,mgmtMount,hybridMount;
let adjustment="";
function applySelection(next){const changed=[];if(profile.management&&!next.management)changed.push("провайдер КУ");if(profile.clients.some(id=>!next.clients.includes(id)))changed.push("провайдеры КК");if(profile.integrations.some(id=>!next.integrations.includes(id)))changed.push("интеграции");if(profile.circuit&&!next.circuit)changed.push("контур");if(profile.version&&!next.version)changed.push("версия");adjustment=changed.length?"С учётом редакции нужно уточнить: "+changed.join(", ")+".":"";apply(next)}
function wizardGo(id){
 if(!wizardPages.includes(id))return;
 wizardPage=id;adjustment="";persist();renderConfig();refreshFoldCounts();window.PilotDeck?.refresh();
 const heading=setup.querySelector(".wizard-heading");if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:"nearest",behavior:"auto"})}
}
function editionText(){return labels(C.editions,profile.edition)+(profile.version?" · "+profile.version:"")+(R.certifiedML(profile)?" + ML (по согласованию)":"")}
function reviewRows(){
 const actual=R.effectiveProfile(profile);
 const circuit=profile.circuit==="open"?"Открытый":profile.circuit==="closed"?"Закрытый":"Уточним с инженером";
 return [
 ["Редакция и версия",editionText(),"program"],
 ["Аттестация ФСТЭК",labels(R.needChoices,profile.needFstec),"needs"],
 ["GPU и ML-модели",labels(R.needChoices,profile.needML),"needs"],
 ["Контур",circuit,"management"],
 ["Кластер управления",actual.management?pname(actual.management):"Уточним с инженером","management"],
 ["Клиентские кластеры",actual.clients.map(pname).join(", ")||"Уточним с инженером","clients"],
 ["Гибридные Worker-группы",actual.hybrid.map(pname).join(", ")||"Не выбраны","clients"],
 ["Цель пилота",labels(C.goals,profile.goal),"program"],
 ["Интеграции",actual.integrations.map(id=>labels(C.integrations,id)).join(", ")||"Не выбраны","integrations"]
 ];
}
function renderReview(parent,editable){
 const dl=pick(parent,"dl","wizard-review");
 for(const [label,value,page] of reviewRows()){
 const line=pick(dl,"div","wizard-review-row");pick(line,"dt","",label);const dd=pick(line,"dd","");pick(dd,"span","",value);
 if(editable){const edit=button(dd,"Изменить",()=>wizardGo(page));edit.classList.add("wizard-edit");edit.setAttribute("aria-label","Изменить: "+label)}
 }
}
function renderConfig(){
 warningsMount=null;
 const extraOpen=setup.querySelector(".pilot-extra")?.open||false;
 setup.replaceChildren();
 const screen=pick(setup,"div","wizard-screen");
 const headings={
 needs:["Подберём подходящую редакцию","Уточним два требования, от которых зависит конфигурация платформы."],
 management:["Где будет работать Штурвал?","Определим контур установки и окружение кластера управления."],
 clients:["Где будем создавать клиентские кластеры?","Можно выбрать несколько инфраструктурных площадок."],
 program:["Что будем проверять?","Выберем цель пилота и уточним версию платформы."],
 integrations:["С чем предстоит интеграция?","Выберите системы, с которыми хотите проверить работу Штурвала."],
 review:[validManagement()&&profile.clients.length?"Собрали конфигурацию вашего пилота":"Сверим конфигурацию пилота",validManagement()&&profile.clients.length?"Основные технические решения приняты. Осталось зафиксировать договорённости.":"Уточните открытые вопросы с инженером. Вы можете вернуться к любому решению."]
 };
 const [heading,description]=headings[wizardPage];pick(screen,"h4","wizard-heading",heading);pick(screen,"p","adaptive-desc",description);
 if(wizardPage==="needs"){
 const needs=pick(screen,"div","adaptive-fields wizard-fields");
 field(needs,"Понадобится ли аттестация на соответствие требованиям ФСТЭК?",R.needChoices,profile.needFstec,v=>applySelection(R.changeNeeds(profile,{needFstec:v})));
 field(needs,"Понадобится ли работать с GPU и ML-моделями?",R.needChoices,profile.needML,v=>applySelection(R.changeNeeds(profile,{needML:v})));
 if(profile.edition!=="unknown")pick(screen,"p","wizard-context","Редакция для пилота: "+editionText());
 }else if(wizardPage==="management"){
 if(profile.edition!=="unknown")pick(screen,"p","wizard-context",editionText());
 const grid=pick(screen,"div","adaptive-fields wizard-fields");
 field(grid,"Как будет устроен контур?",[["open","Открытый — есть доступ к registry"],["closed","Закрытый — используем зеркало"]].filter(x=>R.circuitAllowed(profile.edition,x[0])),profile.circuit,v=>apply({...profile,circuit:v}),profile.edition==="fstec"?undefined:"Пока не определились");
 const selectable=id=>profile.circuit?R.managementSelectable(profile,id,profile.circuit):["open","closed"].some(c=>R.managementSelectable(profile,id,c));
 const mgmtOptions=C.providers.filter(x=>selectable(x[0])||(x[0]==="yc"&&R.editionProviderAllowed(profile,x[0]))).map(x=>{
 const id=x[0],ok=selectable(id),needsApproval=profile.circuit==="closed"&&!R.managementAllowed(profile,id,"closed");
 return [id,x[1]+(id==="yc"?(!ok?" — КУ в 2.15.0":" — экспериментально, 2.15.0"):"")+(needsApproval&&ok?" — согласовать схему":""),!ok&&profile.management!==id];
 });
 if(profile.management&&!mgmtOptions.some(x=>x[0]===profile.management))mgmtOptions.push([profile.management,pname(profile.management)+(R.editionProviderAllowed(profile,profile.management)?" — требуется согласование":" — несовместим с редакцией"),!R.editionProviderAllowed(profile,profile.management)]);
 field(grid,"Где развернём кластер управления?",mgmtOptions,profile.management,v=>apply({...profile,management:v}),"Пока не определились");

 }else if(wizardPage==="clients"){
 if(profile.management)pick(screen,"p","wizard-context","КУ: "+pname(profile.management));
 const clientBody=screen;
 flags(clientBody,"Можно выбрать несколько вариантов",C.providers.filter(x=>R.clientAllowed(profile,x[0])||profile.clients.includes(x[0])).map(x=>[x[0],x[1]+(R.clientAllowed(profile,x[0])?"":" — несовместим с редакцией")]),profile.clients,v=>apply({...profile,clients:v}));

 const autos=profile.clients.filter(x=>R.clientAllowed(profile,x)&&!R.readyNodes(x));
 if(autos.length){const hybrid=pick(screen,"details","adaptive-group");pick(hybrid,"summary","","Дополнительные Worker-узлы (при необходимости)");const inner=pick(hybrid,"div","adaptive-items");flags(inner,"Добавить готовые Worker-узлы",autos.map(x=>[x,pname(x)]),profile.hybrid,v=>apply({...profile,hybrid:v}));hybrid.open=profile.hybrid.length>0;}
 }else if(wizardPage==="program"){
 const grid=pick(screen,"div","adaptive-fields wizard-fields");
 field(grid,"Что хотите проверить?",C.goals,profile.goal,v=>apply({...profile,goal:v}));
 const eb=screen;

 const extra=pick(screen,"details","pilot-extra adaptive-group");extra.open=extraOpen||!profile.version||profile.edition==="unknown";
 const es=pick(extra,"summary","adaptive-summary");pick(es,"span","","Уточнить редакцию и версию");pick(es,"span","adaptive-count",profile.version||"");
 const eg=pick(pick(extra,"div","adaptive-items"),"div","adaptive-fields wizard-fields");
 const editions=C.editions.filter(x=>R.editionsForNeeds(profile).includes(x[0])||x[0]===profile.edition).map(x=>[x[0],x[1]+(R.editionsForNeeds(profile).includes(x[0])?"":" — не соответствует требованиям"),!R.editionsForNeeds(profile).includes(x[0])]);
 field(eg,"Редакция Штурвала",editions,profile.edition,v=>applySelection(R.changeEdition(profile,v)));
 const versions=R.versionsForEdition(profile.edition).map(v=>[v,v]);
 if(profile.version&&!versions.some(x=>x[0]===profile.version))versions.push([profile.version,profile.version+(R.editionVersionAllowed(profile.edition,profile.version)?" — ранее сохранённая версия":" — несовместима с редакцией"),!R.editionVersionAllowed(profile.edition,profile.version)]);
 field(eg,"Версия Штурвала",versions,profile.version,v=>apply({...profile,version:v}),"Пока не определились");

 }else if(wizardPage==="integrations"){
 flags(screen,"Выберите нужные интеграции",C.integrations.filter(x=>R.integrationAllowed(profile,x[0])||profile.integrations.includes(x[0])).map(x=>[x[0],x[1]+(R.integrationAllowed(profile,x[0])?"":" — недоступно в этой редакции")]),profile.integrations,v=>apply({...profile,integrations:v}));
 }else{
 renderReview(screen,true);
 warningsMount=pick(screen,"div","adaptive-warnings");warningsMount.setAttribute("aria-live","polite");renderWarnings();
 const links=pick(screen,"div","adaptive-links");link(links,"Быстрый старт 2.15 ↗",C.targetQuickStart);link(links,"Требования к "+(profile.circuit==="closed"?"закрытому":"открытому")+" контуру ↗",C.docs+"platform-admin/installation/"+(profile.circuit==="closed"?"closed":"open")+"-circuit/requirements");link(links,"Провайдеры и гибридные кластеры ↗",C.docs+"platform-admin/providers/overview/");link(links,"Известные ограничения 2.15.0 ↗",C.docs+"about/release-notes/release2_15_0/");
 pick(screen,"p","adaptive-desc","Требования актуализированы по документации 2.15.0. Для других версий подтвердите отличия с инженером. Не указывайте пароли, ключи и адреса закрытых систем.");

 }
 if(adjustment)pick(screen,"p","adaptive-desc wizard-adjustment",adjustment);
 const actions=pick(screen,"div","wizard-actions");
 const i=wizardPages.indexOf(wizardPage);
 if(i>0){const prev=button(actions,"← Назад",()=>wizardGo(wizardPages[i-1]));prev.classList.add("wizard-back")}
 if(i<wizardPages.length-1)button(actions,["Подберём окружение →","Выберем клиентские кластеры →","Определим программу →","Подберём интеграции →","Посмотрим результат →"][i],()=>wizardGo(wizardPages[i+1]),true);
 else {const edit=button(actions,"Начать с требований",()=>wizardGo("needs"));edit.classList.add("wizard-back");button(actions,"К подготовке инфраструктуры →",()=>{readyFold.d.open=true;if(window.PilotDeck)window.PilotDeck.navigate("pilot-readiness");else readyFold.d.scrollIntoView({block:"start"});},true)}
 const printReview=pick(setup,"div","wizard-print");pick(printReview,"h4","","Конфигурация пилота");renderReview(printReview,false);
 const warn=R.warnings(profile);if(warn.length){const ul=pick(printReview,"ul","");warn.forEach(x=>pick(ul,"li","",x))}
 setup.append(notice);persist();
}
function renderWarnings(){if(!warningsMount)return;warningsMount.replaceChildren();const a=R.warnings(profile);warningsMount.hidden=!selected();if(a.length){pick(warningsMount,"strong","","Что ещё стоит обсудить с инженером");const ul=pick(warningsMount,"ul","");a.forEach(w=>pick(ul,"li","",w))}else pick(warningsMount,"p","adaptive-ok","Всё выбрано. Теперь можно перейти к подготовке инфраструктуры.");refreshFoldCounts()}
function rows(){if(!R.editionMatchesNeeds(profile))return [];let out=R.requirements(profile);if(profile.version&&profile.version!==C.sourceVersion)out=[...out,{id:"m.approve.version."+encodeVersion(profile.version),gate:"management",group:"Кластер управления · согласования",title:"Подтвердить требования и допустимость выбранной конфигурации для версии "+profile.version,owner:"Инженер Штурвала",doc:C.targetQuickStart,optional:false}];return out}
function encodeVersion(v){return Array.from(v).map(c=>c.codePointAt(0).toString(16)).join(".").slice(0,65)}
function validManagement(){return !!(R.editionMatchesNeeds(profile)&&profile.version&&profile.edition!=="unknown"&&R.editionVersionAllowed(profile.edition,profile.version)&&profile.circuit&&profile.management&&R.managementSelectable(profile,profile.management,profile.circuit)&&profile.clients.every(id=>R.clientAllowed(profile,id))&&profile.integrations.every(id=>R.integrationAllowed(profile,id))&&R.circuitAllowed(profile.edition,profile.circuit))}
function statusFor(r){return marks[r.id]==="done"?"done":r.optional&&marks[r.id]==="na"?"na":"todo"}
function progressText(items){const p=R.progress(items,marks);return p.done+" / "+p.total+" готово"+(p.na?" · "+p.na+" неприменимо":"")}
function gateState(gate,items){const p=R.progress(items,marks);return (gate==="management"?validManagement():gate==="client"?!!profile.clients.length&&profile.clients.every(id=>R.clientAllowed(profile,id))&&validManagement():true)&&p.total>0&&p.done===p.total}
function markRow(parent,r,change){
 const row=pick(parent,"div","adaptive-check");
 const label=pick(row,"label","check adaptive-check-label");
 const input=pick(label,"input","adaptive-state");input.type="checkbox";
 const copy=pick(label,"span","adaptive-check-title",r.title);
 let skip=null;
 if(r.optional){skip=button(row,"Не нужно",()=>set(statusFor(r)==="na"?"todo":"na"));skip.classList.add("adaptive-skip")}
 if(r.owner||r.doc){const meta=pick(row,"small","adaptive-check-meta",r.owner||"");if(r.doc){if(r.owner)meta.append(document.createTextNode(" · "));link(meta,"Документация 2.15",r.doc)}}
 function sync(){const current=statusFor(r);row.dataset.status=current;input.checked=current==="done";input.disabled=current==="na";if(skip){skip.textContent=current==="na"?"Вернуть":"Не нужно";skip.setAttribute("aria-pressed",String(current==="na"));skip.setAttribute("aria-label",(current==="na"?"Вернуть: ":"Не нужно: ")+r.title)}}
 function set(v){marks[r.id]=v;sync();persist();change();refreshFoldCounts()}
 input.addEventListener("change",()=>set(input.checked?"done":"todo"));sync();
}
function refreshGates(){const rr=rows();for(const [gate,node] of gateNodes){const items=rr.filter(x=>x.gate===gate);node.count.textContent=progressText(items);node.flag.textContent=gate==="integration"?"Готовьте по мере необходимости":gateState(gate,items)?"Всё готово":"Ещё есть что подготовить";node.flag.dataset.ready=String(gateState(gate,items));for(const g of node.groups)g.count.textContent=progressText(g.items)}renderRoute();refreshFoldCounts()}
function renderReadiness(){
 readiness.replaceChildren();gateNodes.clear();pagers.delete("pilot-readiness");
 if(!R.editionMatchesNeeds(profile)||(!(profile.management&&profile.circuit)&&!profile.clients.length)){
 pick(readiness,"p","adaptive-desc","Уточните техническую конфигурацию, чтобы увидеть подходящие требования.");configButton(readiness);refreshGates();return;
 }
 const rr=rows(),pages=[];
 const gates=[["management","Кластер управления"],["client","Клиентские кластеры"],["integration","Интеграции"]];
 for(const [gate,label] of gates){
 const items=rr.filter(x=>x.gate===gate);
 const groupNames=[...new Set(items.map(x=>x.group))];
 for(const group of groupNames){
 const sub=items.filter(x=>x.group===group);
 for(let offset=0;offset<sub.length;offset+=3){
 const batch=sub.slice(offset,offset+3),node=create("section","");
 pick(node,"p","wizard-context",label);
 pick(node,"h4","wizard-heading",group.replace(/^Кластер управления · |^Клиентские кластеры · |^Клиентский кластер · |^Интеграции · /,""));
 pick(node,"p","adaptive-desc","Отметьте готовые пункты. Незавершённые задачи можно подготовить позже.");
 batch.forEach(row=>markRow(node,row,refreshGates));
 const jump=button(node,"Все задачи и выгрузка",()=>pagers.get("pilot-readiness")?.jump("summary"));jump.classList.add("wizard-edit","task-jump");
 pages.push({id:batch[0].id,node,nextLabel:"Следующая задача →",group:group+(offset?" · продолжение":"")});
 }
 }
 }
 const summaryPage=create("section","");
 pick(summaryPage,"h4","wizard-heading","Сверим готовность инфраструктуры");
 pick(summaryPage,"p","adaptive-desc","Клиентские кластеры и интеграции можно готовить параллельно. Полный список можно передать коллегам.");
 for(const [gate,label] of gates){
 const items=rr.filter(x=>x.gate===gate);if(!items.length&&gate!=="client")continue;
 const panel=pick(summaryPage,"div","adaptive-gate");const head=pick(panel,"div","adaptive-gate-head");pick(head,"h4","",label);const count=pick(head,"span","adaptive-count",progressText(items));const flag=pick(panel,"p","adaptive-flag","");gateNodes.set(gate,{count,flag,groups:[]});
 if(!items.length)pick(panel,"p","adaptive-desc","Выберите провайдер клиентского кластера в конфигураторе.");
 }
 if(pages.length)field(summaryPage,"Перейти к задаче",pages.map(x=>[x.id,x.group]),"",id=>{if(id)pagers.get("pilot-readiness")?.jump(id)},"Выбрать");
 const tools=pick(summaryPage,"div","adaptive-actions");button(tools,"Скачать чек-лист (.csv)",()=>csv("pilot-readiness",["Контрольная точка","Раздел","Проверка","Ответственный","Статус","Документация"],rows().map(r=>[r.gate,r.group,r.title,r.owner,statusFor(r)==="done"?"Готово":statusFor(r)==="na"?"Неприменимо":"Не выполнено",r.doc])));
 const d=pick(summaryPage,"details","adaptive-group");pick(d,"summary","","Скачать шаблоны для коллег");const box=pick(d,"div","adaptive-items");pick(box,"p","adaptive-desc","Передайте эти таблицы коллегам, которые готовят сеть, виртуализацию и другие системы. Заполните их вместе с инженером Штурвала.");
 const b=pick(box,"div","adaptive-actions");button(b,"Сайзинг",()=>template("sizing"));button(b,"IP-план и DNS",()=>template("ip"));button(b,"Матрица сети",()=>template("network"));button(b,"Параметры провайдеров",()=>template("provider"));button(b,"Интеграции",()=>template("integration"));

 pages.push({id:"summary",node:summaryPage,nextLabel:"Сверим готовность →"});
 makePager(readiness,"pilot-readiness",pages);refreshGates();
}
function renderRoute(){route.replaceChildren();pagers.delete("pilot-install-route");if(!R.editionMatchesNeeds(profile)){pick(route,"p","adaptive-desc","Маршрут установки появится после согласования редакции.");configButton(route);return;}pick(route,"p","adaptive-desc","Сначала установите кластер управления, а затем попробуйте создать клиентский кластер и развернуть приложение. Первую установку лучше пройти вместе с инженером Штурвала.");
 const effective=R.effectiveProfile(profile);
 const steps=[["Подготовка КУ",profile.circuit==="closed"?"Машина shtil и зеркало":profile.circuit==="open"?"Машина shtil и доступ к registry":"Выберите контур"],["Установка КУ",pname(effective.management)+(effective.management&&!R.readyNodes(effective.management)?" · автоматическое создание ВМ":R.readyNodes(effective.management)?" · установка на заранее подготовленные узлы":"")],["Первый вход и проверка","Проверить готовность КУ, сохранить kubeconfig и учётные данные безопасным способом; удалить bootstrap-кластер, если он больше не нужен"],["Провайдеры и пул IP",(effective.clients.length?effective.clients.map(pname).join(", ")+". ":"")+(profile.edition==="fstec"?"Настроить экземпляры Shturval v2 и зарегистрировать готовые узлы; пул VIP там, где он нужен":"Настроить экземпляры, образы или готовые хосты; пул VIP там, где он нужен")],["Доступ пользователей","Выбрать способ аутентификации, при необходимости LDAP или OIDC, назначить права"],["Первый клиентский кластер","Проверить требования, параметры сети, узлы, сертификаты и сервисы; дождаться готовности"],["Контроль состояния и первое приложение","Проверить узлы, нагрузки, метрики, события и оповещения; развернуть тестовое приложение"]];
 const rr=rows();const pages=steps.map(([heading,copy],i)=>{
 const node=create("section","");pick(node,"h4","wizard-heading",heading);pick(node,"p","adaptive-desc",copy);
 if(i===0||i===steps.length-1){const a=pick(node,"div","adaptive-route-flags");for(const [g,t] of [["management","КУ"],["client","Клиентская инфраструктура"]]){const items=rr.filter(x=>x.gate===g);const line=pick(a,"p","",t+": "+(gateState(g,items)?"готово":progressText(items)));line.dataset.ready=String(gateState(g,items))}}
 link(node,"Быстрый старт 2.15 ↗",C.targetQuickStart);
 return {id:"install-"+i,node,nextLabel:heading+" →"};
 });makePager(route,"pilot-install-route",pages);
}
function renderPractice(){
 practice.replaceChildren();pagers.delete("pilot-practice");
 const ss=R.scenarios(profile);if(!ss.length){pick(practice,"p","adaptive-desc","Мы подберём примеры после того, как вы укажете инфраструктуру.");configButton(practice);return}
 const pages=[];for(let i=0;i<ss.length;i+=3){const node=create("section","");pick(node,"h4","wizard-heading","Попробуем в деле");pick(node,"p","adaptive-desc","Выберите подходящие сценарии. Используйте отдельное тестовое окружение.");ss.slice(i,i+3).forEach(r=>markRow(node,r,()=>{}));pages.push({id:ss[i].id,node,nextLabel:"Следующие сценарии →"})}
 makePager(practice,"pilot-practice",pages);
}
function syncPracticeCopy(){const item=all.find(a=>a.key==="2-0-2");if(!item)return;const label=profile.edition==="fstec"?"Приложения: развёртывание и управление нагрузками":"Приложения: развёртывание и GitOps";item.label=label;item.input.parentElement.querySelector("span").textContent=label;}
function render(){syncPracticeCopy();renderConfig();renderReadiness();renderPractice();refreshFoldCounts()}
function downloadFile(name,type,content){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=create("a","");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function csv(name,headers,data){const cell=v=>{let s=String(v??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};downloadFile(name+".csv","text/csv;charset=utf-8","\uFEFF"+[headers,...data].map(r=>r.map(cell).join(";")).join("\r\n"))}
function template(kind){const effective=R.effectiveProfile(profile);const contexts=[...(effective.management?[["КУ",effective.management]]:[]),...effective.clients.map(x=>["Клиентский",x])];if(!contexts.length){alert("Сначала выберите провайдеры.");return}
 if(kind==="sizing"){const data=contexts.flatMap(([role,id])=>["Control Plane","Worker","Дополнительные роли (если нужны)"].map(t=>[role,pname(id),t,"","","","",""]));if(profile.circuit==="closed")data.push(["Служебный","","Зеркало","","","","",""]);data.push(["Служебный","","Машина shtil","","","","",""]);csv("pilot-sizing",["Контур","Провайдер","Роль","Количество","vCPU на узел","RAM ГБ на узел","Диск ГБ на узел","Комментарий"],data)}
 else if(kind==="ip"){const data=contexts.flatMap(([role,id])=>[["KubeAPI"],["Ingress"],["Pod CIDR"],["Service CIDR"],...(R.readyNodes(id)?[["Готовый узел"],...(id==="ssh-cloud"?[["VPC / подсеть"],["Внешний балансировщик (при необходимости)"]]:[])]:[["Сеть / DHCP"]])].map(([t])=>[role,pname(id),t,"","","",""]));if(profile.circuit==="closed")data.push(["Служебный","","Зеркало","","","",""]);csv("pilot-ip-plan",["Контур","Провайдер","Назначение","IP / CIDR","FQDN","Тип DNS записи","Комментарий"],data)}
 else if(kind==="network"){csv("pilot-network",["Источник","Назначение","Протокол","Порт","Причина","Ответственный","Подтверждено"],[["Машина shtil","КУ","","","Установка","",""],["Машина shtil",profile.circuit==="closed"?"Зеркало":"Registry","","","Получение образов","",""],["Узлы КУ","DNS / NTP","","","Системные сервисы","",""],...contexts.filter(([,id])=>!R.readyNodes(id)).map(([role,id])=>[role,pname(id)+" API","","","Управление инфраструктурой","",""]),...effective.clients.map(id=>["КУ",pname(id)+" клиентский кластер","","","Управление кластером","",""])])}
 else if(kind==="provider"){csv("pilot-provider",["Контур","Провайдер","Параметр / проверка","Ответственный","Согласованное значение (без секретов)"],rows().filter(r=>r.gate!=="integration"&&!r.id.startsWith("m.common")&&!r.id.startsWith("c.common")&&!r.id.startsWith("m.open")&&!r.id.startsWith("m.closed")&&!r.id.startsWith("m.prod")).map(r=>[r.gate,r.group,r.title,r.owner,""]))}
 else csv("pilot-integrations",["Интеграция","Параметр / проверка","Ответственный","Комментарий (без секретов)"],rows().filter(r=>r.gate==="integration").map(r=>[r.group,r.title,r.owner,""]))
}
function summary(){const rr=rows(),ss=R.scenarios(profile);const lines=["Конфигурация пилота", "Цель: "+labels(C.goals,profile.goal),"Аттестация ФСТЭК: "+(labels(R.needChoices,profile.needFstec)),"GPU и ML-модели: "+(labels(R.needChoices,profile.needML)),"Редакция: "+labels(C.editions,profile.edition)+(R.certifiedML(profile)?" + ML (по согласованию)":""),"Версия: "+(profile.version||"Не указана"),"Контур: "+(profile.circuit==="open"?"Открытый":profile.circuit==="closed"?"Закрытый":"Не выбран"),"КУ: "+pname(profile.management),"Клиентские: "+profile.clients.map(pname).join(", "),"Гибрид: "+profile.hybrid.map(pname).join(", "),"Интеграции: "+profile.integrations.map(x=>labels(C.integrations,x)).join(", "),...R.warnings(profile).map(x=>"Уточнить: "+x),"","Техническая готовность"];rr.forEach(r=>lines.push("["+statusFor(r)+"] "+r.group+" — "+r.title));lines.push("","Дополнительные практические сценарии");ss.forEach(r=>lines.push("["+statusFor(r)+"] "+r.title));return lines.join("\n")}
const notesMount=document.querySelector("#notes .notes-actions");if(notesMount){const transfer=pick(notesMount.parentElement||notesMount.parentNode,"details","pilot-transfer");pick(transfer,"summary","","Перенести заметки и прогресс в другой браузер");transfer.id="pilot-transfer";const transferActions=pick(transfer,"div","notes-actions");const pass=document.querySelector("#pilot-passport .notes-actions");if(pass){const jump=pick(pass,"a","btn","Перенос паспорта и прогресса (.json)");jump.href="#pilot-transfer";jump.addEventListener("click",()=>{transfer.open=true})}button(transferActions,"Скачать профиль (.json)",()=>downloadFile("shturval-pilot.json","application/json;charset=utf-8",JSON.stringify({schema:1,profile,marks,wizardPage,toolPositions,journey:{done:state.done,notes:state.notes,passport:state.passport}},null,2)));
 const input=create("input","");input.type="file";input.accept=".json,application/json";input.hidden=true;transferActions.append(input);button(transferActions,"Загрузить профиль",()=>input.click());input.addEventListener("change",async()=>{const file=input.files?.[0];input.value="";if(!file)return;try{if(file.size>2*1024*1024)throw Error("Файл слишком большой");const data=JSON.parse(await file.text());if(!data||data.schema!==1||!data.profile||typeof data.profile!=="object"||Array.isArray(data.profile)||!data.journey||typeof data.journey!=="object"||typeof data.journey.notes!=="string"||!data.journey.done||typeof data.journey.done!=="object")throw Error("Неверный формат профиля");if(!confirm("Заменить текущий профиль, отметки и заметки данными из файла?"))return;profile=R.normalize(data.profile);marks=statusMap(data.marks);wizardPage=wizardPages.includes(data.wizardPage)?data.wizardPage:"needs";toolPositions=readPositions(data.toolPositions);adjustment="";const done={};all.forEach(a=>{if(data.journey.done[a.key]===true)done[a.key]=true});state={done,notes:data.journey.notes.slice(0,500000),passport:normalizePassport(data.journey.passport)};refreshPassport();all.forEach(a=>a.input.checked=state.done[a.key]===true);ta.value=state.notes;save();update();persist();render();alert("Профиль импортирован.")}catch(e){alert("Не удалось импортировать профиль: "+e.message)}})}
window.PilotUI={summary,getToolNav,reset(){profile=R.defaultProfile();marks=Object.create(null);wizardPage="needs";toolPositions=Object.create(null);adjustment="";persist();render();window.PilotDeck?.reset?.()}};
// Native disclosure state is also respected when printing. Full results remain available in TXT/JSON/CSV.
render();
})();
