const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
const h=read("index.html"),d=read("src/pilot-deck.js"),css=read("styles/deck.css");
const stages=new Function(h.slice(h.indexOf("const stages="),h.indexOf("const KEY="))+";return routeStages;")();
const stageProgress=new Function(d.slice(d.indexOf("function stageProgress("),d.indexOf("function refresh(){"))+";return stageProgress;")();
test("all five stage indicators reach 100% only when every checkbox is checked",()=>{
 assert.equal(stages[0].steps.flatMap(s=>s.keys).length,6);
 for(const stage of stages){
 const items=stage.steps.flatMap(s=>s.keys).map(key=>({key,input:{checked:false}}));
 for(let n=0;n<=items.length;n++){
 items.forEach((a,i)=>a.input.checked=i<n);
 const p=stageProgress(items);
 assert.equal(p.done,n);assert.equal(p.total,items.length);
 assert.equal(p.complete,n===items.length);
 assert.equal(p.percent,n/items.length*100);
 }
 }
});
test("active completed stage receives a check mark and 100% fill",()=>{
 const items=stages[0].steps.flatMap(s=>s.keys).map(key=>({key,input:{checked:true}}));
 const panel={id:"stage-1",contains:input=>items.some(a=>a.input===input)};
 const num={},fill={style:{}},attrs={};
 const link={dataset:{},classList:{toggle(){}},querySelector(s){return s===".navnum"?num:fill},setAttribute(k,v){attrs[k]=v},removeAttribute(k){delete attrs[k]}};
 const refresh=new Function("slides","all","links","current","names","updateControls",d.slice(d.indexOf("function stageProgress("),d.indexOf("function activePanel()"))+";return refresh;")([panel],items,[link],panel.id,["Знакомство"],()=>{});
 refresh();assert.equal(link.dataset.status,"done");assert.equal(fill.style.width,"100%");assert.equal(num.textContent,"✓");assert.equal(attrs["aria-current"],"step");
 items[3].input.checked=false;refresh();assert.equal(link.dataset.status,"started");assert.equal(num.textContent,"01");assert.equal(fill.style.width,5/6*100+"%");
 assert.match(css,/\[data-status=done\] \.deck-segment-fill\{width:100%!important\}/);
});
