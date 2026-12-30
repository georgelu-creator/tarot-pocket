// Build-only. Preserve the original graded keys and explanations in
// learning-depth.js for resumed sessions. New lessons read a separate index.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
module.exports=function applicationSource(){
 const lines=fs.readFileSync(path.join(__dirname,'application.tsv'),'utf8').trim().split(/\r?\n/);
 // Keep shared observations and repeated feedback out of the download.
 const cards={};
 require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'card-lab.js'),'utf8'),{window:cards});
 const revisions={},seen=new Set(),links=new Map();
 for(const line of fs.readFileSync(path.join(__dirname,'case-links.tsv'),'utf8').trim().split(/\r?\n/)){
   const [id,r,index,detail,...cols]=line.split('\t');
   const refs=cols.slice(0,3).map(Number),support=cols.slice(3);
   const key=id+'-'+r;
   assert(!links.has(key)&&refs[0]===Number(index)&&refs.every(v=>v>=0&&v<4)&&new Set(refs).size===3,key);
   assert(support.length===3&&new Set(support).size===3&&detail.length>=10,key);
   links.set(key,{refs,support,detail});
 }
 assert.equal(links.size,390);
 for(const line of lines){
   const [id,r,prompt,answer,why,second,miss,third,extra,...rest]=line.split('\t');
   assert(!rest.length&&/^[mwcsp]\d\d$/.test(id)&&/^[0-4]$/.test(r),id);
   const key=id+'-'+r;
   const parts=[prompt,answer,why,second,miss,third,extra];
   assert(!seen.has(key)&&parts.every(t=>t&&t.trim()===t&&!/[<>]/.test(t)),key);
   assert(new Set(parts).size===parts.length,key);
   seen.add(key);
   const {refs,support,detail}=links.get(key);
   const story=require('./story-keys.json').includes(id+r);
   const options=[[answer,why],[second,miss],[third,extra]].map(([text,note],i)=>{
     assert(note.includes(detail)&&!support[i].includes(detail)&&!prompt.includes(text),key+' leaked or detached evidence');
     const cue=cards.CardAnchors[id][refs[i]],name=cue[2];
     const statement=text.split(' → ').at(-1);
     if(story){
       assert.equal(note,name+'。'+cue[4]+(i?'这一项可以联系「'+cue[3]+'」。题目要看的是「'+cards.CardAnchors[id][refs[0]][2]+'」。':'')+detail);
       assert.equal(support[i],cue[3]);
       return [text,refs[i]];
     }
     const intro=name+'。'+cue[4]+(r%2?'本题逆位可看作「'+statement+'」。':'');
     const correction=i?'要选这一项，还要有「'+(r%2?statement:cue[3])+'」的线索。这里更直接的是「'+cards.CardAnchors[id][refs[0]][2]+'」。':'';
     assert.equal(note,intro+correction+detail,key);
     assert.equal(support[i],cue[[2,2,3,3,4][r]],key);
     return [text,refs[i]];
   });
   revisions[key]=[prompt,options,detail,story];
 }
 assert.deepEqual([...seen].sort(),require('../tests/revision-coverage.json'),'missing revised application');
 return 'window.PracticeRevisions='+JSON.stringify(revisions)+';\n';
};
