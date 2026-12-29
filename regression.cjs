'use strict';
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
class Element {
  constructor(){this.style={};this.children=[];this.events={};this.value='';this.textContent='';this.innerHTML='';this.classList={add(){},remove(){}};}
  set innerHTML(v){this._html=v;this.children=[];}
  get innerHTML(){return this._html||'';}
  addEventListener(n,fn){this.events[n]=fn;}
  replaceChildren(...nodes){this.children=nodes;this.options=this.children;this.value='';}
  add(n){this.children.push(n);this.options=this.children;}
  appendChild(n){this.children.push(n)}
  querySelectorAll(){return this.children}
  scrollIntoView(){}
}
const elements=new Map();
const document={getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id)},createElement(){return new Element()},querySelectorAll(){return []}};
const scope={document,navigator:{},setInterval(){},console,Option:function(text,value){this.text=text;this.value=value},addEventListener(){}};
scope.window=scope;
vm.createContext(scope);vm.runInContext(script,scope);
const run=s=>vm.runInContext(s,scope), check=(input,expected)=>assert.equal(scope.classify(input),expected,JSON.stringify(input));
for(const [input,expected] of [['OK','ok'],['Not OK','bad'],['Not available','bad'],['OK — fault recurring','rev'],['12.5 Ω','rev'],['Not tested','rev'],['','rev'],[null,'rev'],[0,'rev'],['N/A','na'],['No fault','ok'],['No','rev'],['Yes','rev'],['non-compliant','bad'],['not normal','rev'],['not compliant','bad'],['compliance pending','rev'],['fault cleared','rev'],['not applicable','na']])check(input,expected);
assert.deepEqual(JSON.parse(JSON.stringify(scope.parseCSV('\uFEFFa,b\r\n1,"line 1\nline 2 ""quote"""\r\n'))),[['a','b'],['1','line 1\nline 2 "quote"']]);
assert.throws(()=>scope.parseCSV('a,"bad'),/unclosed quote/);
assert.throws(()=>scope.parseCSV('a,"bad"oops'),/closing quote/);
const matrix=scope.parseCSV('No,Audit Item,Grid Alpha,Grid Beta\r\n1,Alarm,Not OK,OK\r\n2,Resistance,12.5 Ω,Not available\r\n3,Blank,,\r\n4,Applicable,N/A,OK\r\n5,Long note,"line one\nline two","OK"\r\n6,Section Protection,,\r\n7,Markup,<img src=x onerror=alert(1)>,OK');
scope.processMatrix(matrix);
const sel=document.getElementById('gridSelect');
assert.equal(sel.children.length,3);
function select(i){sel.value=String(i);sel.selectedIndex=i+1;sel.events.change.call(sel);}
select(0);assert.deepEqual(['s-tot','s-ok','s-bad','s-rev','s-na'].map(id=>document.getElementById(id).textContent),[6,0,1,4,1]);
assert.equal(document.getElementById('chart-notice').style.display,'block');
const table=document.getElementById('tbody');assert.equal(table.children.some(r=>r.innerHTML.includes('<img')),false);
document.getElementById('flt').value='bad';scope.applyFilters();assert.equal(run("allRows.filter(r=>r.status==='bad').length"),1);
select(1);assert.equal(run("allRows.filter(r=>r.status==='bad')[0].raw"),'Not available');
scope.processMatrix([['junk']]);assert.equal(document.getElementById('dash').style.display,'none');assert.equal(document.getElementById('upload-error').style.display,'block');
scope.processMatrix([['No','Audit Item','Station A'],[1,'Check','Pass']]);select(0);assert.equal(document.getElementById('s-ok').textContent,1);
check('not damaged','rev');
check('Good but faulty','rev');
check('non-compliant equipment','bad');
const header = ['No','Audit Item','Station'];
for (const rows of [[],[[1,'','Fault']],[[1,'Alarm','OK','Fault']],[[1,'Section A','']]]) {
  scope.processMatrix([header,...rows]);
  assert.equal(document.getElementById('upload-error').style.display,'block');
  assert.equal(sel.children.length,1);
}
scope.processMatrix([header,...Array.from({length:101},(_,i)=>[i,'Item '+i,i===100?'Fault':'OK'])]);
select(0);
assert.equal(table.children.length,100);
document.getElementById('next').events.click();
assert.equal(table.children.length,1);
assert.match(table.children[0].innerHTML,/>102<\/td>/);
document.getElementById('flt').value='bad';
scope.applyFilters();
assert.match(table.children[0].innerHTML,/>102<\/td>/);
document.getElementById('reset').events.click();
assert.equal(table.children.length,100);
assert.equal(document.getElementById('g-pct').textContent,'99%');
scope.processMatrix([header,[1,'Test','N/A']]);
select(0);
assert.equal(document.getElementById('g-pct').textContent,'—');
(async()=>{await scope.handleFile({name:'<img src=x>.csv',size:10,text:async()=> 'No,Audit Item,Station A\n1,Check,OK'});assert.equal(document.getElementById('file-pill').textContent.includes('<img src=x>'),true);assert.equal(document.getElementById('file-pill').innerHTML,'');await scope.handleFile({name:'invalid.exe',size:10});assert.equal(document.getElementById('dash').style.display,'none');assert.match(document.getElementById('upload-error').textContent,/Choose/);
let release;const pending=scope.handleFile({name:'old.csv',size:10,text:()=>new Promise(r=>release=r)});await scope.handleFile({name:'new.csv',size:10,text:async()=> 'No,Audit Item,New Station\n1,Check,OK'});release('No,Audit Item,Old Station\n1,Check,OK');await pending;assert.equal(sel.children[1].text,'New Station');
console.log('PASS: classification, validation, pagination, source rows, gauge; multiline/BOM/escaped CSV and malformed CSV; station selection; missing and N/A totals; escaping; filters; invalid import reset; one station; filename rendering; async race.');
})().catch(e=>{console.error(e);process.exitCode=1});

