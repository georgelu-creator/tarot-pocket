'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
module.exports=function check(rows,reserve){
 const w={};
 vm.runInNewContext(fs.readFileSync(__dirname+'/../../web/curriculum.js','utf8'),{window:w});
 const unique=new Set(),held=JSON.stringify(reserve),slots=new Set();
 const add=text=>{
  assert(typeof text==='string'&&text.trim()&&!/[<>&\x00-\x1f]/.test(text));
  const key=text.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu,'');
  assert(!unique.has(key)&&!held.includes(text),'Repeated case: '+text);unique.add(key);
 };
 assert.equal(rows.length,5);
 rows.forEach(({title,id,topic,grid,positions,fit,limit,demo,guide,solo,repair},i)=>{
  assert.equal(id,['duo','open-three','three','decision-five','celtic'][i]);
  assert.equal(topic,w.CoursePractice[i].topic);
  const taught=w.Curriculum.chapters.slice(0,topic+1).flatMap(c=>c.ids),n=[2,3,3,5,10][i];
  [title,fit,limit].forEach(add);
  assert.equal(grid.length,n);assert.equal(new Set(grid.map(String)).size,n);
  assert(grid.every(p=>p.length===2&&p.every(k=>Number.isInteger(k)&&k>=1&&k<=5)));
  assert.equal(positions.length,n);assert.equal(new Set(positions).size,n);
  assert(positions.every(p=>p&&!/[<>&]/.test(p)));
  for(const q of [demo,guide,solo,repair]){
   add(q.question);add(q.summary);
   const ids=q.cards.map(k=>k.replace(/r$/,''));
   assert.equal(q.cards.length,n);assert.equal(new Set(ids).size,n);
   assert(ids.every(k=>taught.includes(k)),'untaught card');
   if(q===demo||q===solo){assert.equal(q.reasons.length,n);q.reasons.forEach(add)}
   if(q!==demo){
    add(q.ask);assert.equal(q.answers.length,4);
    assert(q.answers.every(a=>a.length===2));q.answers.flat().forEach(add);
    assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);slots.add(q.answer);
   }
  }
  assert(solo.checks.length>=2);solo.checks.forEach(add);
 });
 assert.equal(slots.size,4);
};
