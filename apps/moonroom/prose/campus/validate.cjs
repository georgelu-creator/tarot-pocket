'use strict';
// Reject broken exercises at build time. Language and ambiguity still need review.
const assert=require('node:assert/strict');
const norm=x=>x.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu,'');
module.exports=function check(notes,bank){
 assert.equal(Object.keys(notes).length,78);
 assert.deepEqual(Object.keys(notes).sort(),Object.keys(bank).sort());
 const stories=new Set(),sets=new Set(),hooks=new Set();
 for(const id of Object.keys(bank)){
  const f=notes[id],required='hook why root example turn reverse trap links u r contrast targets scene'.split(' ');
  assert.deepEqual(Object.keys(f).sort(),required.sort(),id);
  const txt=t=>assert(typeof t==='string'&&norm(t).length>=2&&t.length<=126&&!/[<>&\x00-\x1f]/.test(t),id+' invalid text '+t);
  const distinct=values=>{values.forEach(txt);assert.equal(new Set(values.map(norm)).size,values.length,id+' duplicate')};
  const add=(set,value)=>{assert(!set.has(value),id+' repeated content '+value);set.add(value)};
  for(const key of 'hook why root example turn reverse trap'.split(' '))txt(f[key]);
  add(hooks,norm(f.hook));distinct(f.contrast);assert.equal(f.contrast.length,7);
  assert.equal(f.links.length,3);
  for(const row of f.links){assert.equal(row.length,3);row.forEach(txt)}
  for(let k=0;k<3;k++)distinct(f.links.map(x=>x[k]));
  for(const side of ['u','r']){
   assert.deepEqual(Object.keys(f.targets).sort(),['r','u']);
   assert.equal(f.targets[side].length,3);
   distinct(f.targets[side]);
   const scene=f.scene[side];
   txt(scene);
   assert(scene.endsWith('。')&&!/[？?]|哪一|最能|本题的依据/.test(scene),id+' pairing needs a shared scene');
   assert(!f.targets[side].some(t=>scene.includes(t)),id+' revealed target');
   const [question,...opts]=f[side];
   txt(question);assert.equal(opts.length,3);
   for(const pair of opts)assert.equal(pair.length,2);
   const words=opts.map(x=>x[0]);distinct(words);distinct(opts.map(x=>x[1]));
   add(sets,JSON.stringify(words.map(norm).sort()));
   assert(!words.some(x=>/一定会|命中注定|注定会|百分之百/.test(x)),id+' cue');
  }
  for(const story of [f.scene.u,f.scene.r,f.example,f.reverse,f.u[0],f.r[0],f.contrast[0]]){
   const n=norm(story);add(stories,n);
   assert(!bank[id].cases.some(x=>norm(x[1])===n),id+' exam overlap');
  }
 }
 return notes;
};
