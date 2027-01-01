'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');

// Give frequent characters short UTF-8 codes before transport compression.
// Decode only JSON. No runtime code generation or additional requests.
function decode(dictionary,payload){
 const output=new Array(payload.length);
 for(let i=0;i<payload.length;i++)output[i]=dictionary[payload.charCodeAt(i)];
 return JSON.parse(output.join(''));
}

// Only the generated data declarations in each bundle are eligible.
// Source comments, notices, license files and application logic stay intact.
module.exports=function pack(first,...more){
 const campus=first.startsWith('const bank=');
 const names=campus?['const bank','const transferCases','const fieldnotes','const tableCases']:['window.StudyIndex','window.PracticeRevisions'];
 assert.equal(1+more.length,names.length);
 const rows=[first,...more].map((line,i)=>{
  const prefix=names[i]+'=';
  assert(line.startsWith(prefix)&&line.trimEnd().endsWith(';'),names[i]);
  const original=line.trimEnd().slice(prefix.length,-1),obj=JSON.parse(original);
  assert.equal(JSON.stringify(obj),original,'Expected canonical JSON');
  assert(!original.includes('"__proto__":'),'Unsupported JSON key');
  assert(!/©|copyright|license|CC[- ]BY|creativecommons\.org|版权所有|版权声明/i.test(original),'Keep license notices plain');
  return obj;
 });
 const json=JSON.stringify(rows);
 const counts=new Map();
 for(let i=0;i<json.length;i++)counts.set(json[i],(counts.get(json[i])||0)+1);
 const ranked=Array.from(counts.keys()).sort((a,b)=>counts.get(b)-counts.get(a));
 // Fixed ranges keep encoding deterministic across Unicode versions.
 // Exclude control codes, bidi marks, quotes and backslashes from payload.
 const codes=new Map();
 let dictionary='';
 for(const ch of ranked){
  let n=dictionary.length;
  while(n<32||n===34||n===60||n===62||n===92||(n>=127&&n<174)||
        (n>=0x300&&n<0x370)||(n>=0x590&&n<0x900))n++;
  assert(n<0x1680,'Too many distinct characters for this data format');
  dictionary=dictionary.padEnd(n,' ')+ch;
  codes.set(ch,String.fromCharCode(n));
 }
 const payload=new Array(json.length);
 for(let i=0;i<json.length;i++)payload[i]=codes.get(json[i]);
 const expression='('+decode.toString()+')('+JSON.stringify(dictionary)+','+JSON.stringify(payload.join(''))+')';
 // Round-trip the exact code as emitted, including escaping of literal data.
 assert.equal(vm.runInNewContext('JSON.stringify('+expression+')'),json,'Learning data changed');
 const left=campus?'const [bank,transferCases,fieldnotes,tableCases]':';[window.StudyIndex,window.PracticeRevisions]';
 return '// Character dictionary for '+(campus?'four':'two')+' JSON tables. See pack.cjs.\n'+left+'='+expression+';\n';
};
