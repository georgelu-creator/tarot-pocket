// node check-reveal.cjs /absolute/path/to/apps/moonroom/dist
// Real bundled CampusMount and Engine, synthetic clock, two small in-memory DOMs.
// No browser, network, user storage or modified client code. The single-card
// chapter keeps the fixture about the assistance guard, not exam quality.
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const dist = process.argv[2] || path.join(__dirname, 'dist');
if (!dist || !path.isAbsolute(dist)) throw Error('Pass an absolute dist directory');
const code = fs.readFileSync(path.join(dist, 'academy.js'), 'utf8');
console.log('academy.js SHA256', crypto.createHash('sha256').update(code).digest('hex'));
const day = 86400000;
function fixture() {
  let time = Date.UTC(2026, 11, 19, 4);
  const key = 'tp-web-study-v2', data = new Map();
  const localStorage = {
    getItem: k => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: k => data.delete(k)
  };
  const clock = class extends Date { static now() { return time } };
  function mount(where, seed = false) {
    const el = {style:{},focus(){},scrollIntoView(){}};
    const input = {value:''};
    let slot, box, page;
    const root = {
      get firstElementChild() { return box },
      get innerHTML() { return page },
      set innerHTML(value) {
        if (box) box.isConnected = false;
        page = value;
        slot = {dataset:{},innerHTML:'',contains:()=>true,querySelector:q=>q==='input'?input:el};
        box = {isConnected:true,querySelector:q=>q==='[data-field]'?slot:el};
      },
      querySelector:()=>el,
      querySelectorAll:()=>[input]
    };
    const window = {
      scrollTo(){},addEventListener(){},TP:{viewedReference(){}},
      Curriculum:{chapters:[{title:'单牌',ids:['m00']}]},
      practiceUnit(){return {teach:['示例','示例']}},
      CardAnchors:{m00:Array(4).fill([0,0,'线索','词','提示'])},
      crypto:crypto.webcrypto
    };
    // Load the same reference deck that the application loads before the course.
    vm.runInNewContext(fs.readFileSync(path.join(dist, 'reading-deck.js'), 'utf8'), {window});
    assert.equal(window.TAROT_READING_DECK.cards.length, 78);
    // Use the shipped eligibility rules. The roster stays one card so this
    // fixture isolates a stale reveal from ordinary paper prerequisites.
    const roster=window.Curriculum;
    vm.runInNewContext(fs.readFileSync(path.join(dist,'curriculum.js'),'utf8'),{window});
    window.Curriculum=roster;
    vm.runInNewContext(code, {
      window, location:{pathname:'/'}, localStorage, Date:clock,
      performance:{timeOrigin:0,now:()=>time}
    });
    const E = window.CampusEngine;
    if (seed) {
      const s = E.empty();
      s.completed.m00 = time - day * 2;
      s.activity = {kind:'quiz',id:'m00',i:9,flow:'',retry:false,order:[0,1,2,3],picks:[1],hint:0,ok:true,done:true};
      localStorage.setItem(key,E.encode(s));
    }
    const deck = Object.fromEntries(Array.from({length:22},(_,n)=>['m'+String(n).padStart(2,'0'),{number:String(n),name:String(n)}]));
    window.CampusMount({root,where,esc:String,label:String,learned:()=>false,legacyDue:()=>false,deck});
    const click = (ca,value='') => {
      const node = ca === 'field' ? slot : box;
      const html = ca === 'field' ? slot.innerHTML : page;
      const target = html.split('<button ').slice(1).map(str=>str.split('>')[0]).find(str=>str.includes('data-ca="'+ca+'"')&&str.includes('data-value="'+value+'"'));
      assert.ok(target && !target.includes('disabled'), 'Expected enabled '+ca+' '+value+' in '+html.slice(-180));
      const b = {dataset:{ca,value}};
      node.onclick({target:{closest:()=>b},stopPropagation(){}});
    };
    return {click,read:()=>E.decode(data.get(key)),input,html:()=>page+' '+slot.innerHTML,slot:()=>slot};
  }
  const first = mount('resume',true);
  assert.ok(first.html().includes('核对思路'));
  assert.ok(!first.html().includes('本课用词 · 0'));
  return {first,mount,wait:ms=>{time+=ms},snapshot:()=>data.get(key)};
}
let failed = 0;
function test(name, fn) {
  try { fn(); console.log('PASS',name) }
  catch(e){ failed++; console.error('FAIL',name,e.stack) }
}
for (const delay of [0,day+5000]) test('structure after '+delay+' ms',()=>{
  const {first, wait} = fixture();
  wait(delay);
  first.click('field','test');
  assert.ok(first.html().includes('本课用词 · 0'),'must actually reveal the answer to the active learner');
  assert.equal(first.read().history.length,0,'checking a lesson must not log a score');
  first.click('advance');
  first.click('train','m00-12');
  first.input.value = '0';
  first.click('structureTry');
  const event = first.read().history.at(-1);
  const {family,skill,ok,assisted,valid} = event;
  console.log('structure', delay, {family,skill,ok,assisted,valid});
  assert.deepEqual({family,skill,ok,assisted,valid},{family:'supplement2/m00/12',skill:3,ok:true,assisted:true,valid:false});
});
test('tab B opens a paper, stale tab A must lock before revealing',()=>{
  const {first,wait,mount,snapshot} = fixture();
  wait(day+5000);
  const second = mount('exams');
  second.click('begin','A');
  assert.equal(second.read().book.k,'A');
  const before = snapshot(), oldSlot = first.slot();
  first.click('field','test');
  const outcome = {
    revealed: (first.html()+oldSlot.innerHTML).includes('本课用词 · 0'),
    locked: first.html().includes('已暂停保存'),
    paperPreserved: snapshot()===before
  };
  console.log('stale click',outcome);
  assert.deepEqual(outcome,{revealed:false,locked:true,paperPreserved:true});
});
console.log('failed',failed,'of 3');process.exitCode=failed?1:0;
