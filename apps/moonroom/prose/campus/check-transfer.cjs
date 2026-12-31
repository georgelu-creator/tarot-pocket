'use strict';
const assert=require('node:assert/strict');
const norm=s=>s.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu,'');
module.exports=function validate(data,bank,notes){
 const keys=Object.keys(bank);
 assert.equal(keys.length,78);
 assert.deepEqual(Object.keys(data).sort(),keys.sort());
 const taken=new Set(keys.flatMap(id=>{const f=notes[id];return [f.scene.u,f.scene.r,f.example,f.reverse,f.u[0],f.r[0],f.contrast[0],...bank[id].cases.map(v=>v[1])]}).map(norm));
 const answers=new Set();
 for(const id of keys){
  const g=data[id];
  assert.deepEqual(Object.keys(g).sort(),['cue','r','rows','scene','u']);
  function add(pool,s){
   assert(typeof s==='string'&&s.length<=145&&!/[<>&\x00-\x1f]|命中注定|百分之百|必然会/.test(s)&&norm(s).length>3,id+' text '+s);
   assert(!pool.has(norm(s)),id+' repeat '+s);
   pool.add(norm(s));
  }
  assert.equal(g.cue.length,3);
  assert([0,1,2,3].includes(g.cue[1]));
  for(const s of [g.scene,g.u,g.r,g.cue[0],g.cue[2]])add(taken,s);
  assert.equal(g.rows.length,4);
  for(const row of g.rows){
   assert.equal(row.length,2);
   add(answers,row[0]);add(taken,row[1]);
  }
 }
 return data;
};
