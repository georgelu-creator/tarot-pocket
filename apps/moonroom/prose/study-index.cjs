// The course needs the original teaching text and answer identifiers, but
// practiceUnit replaces the prompt and feedback of every single-card item.
// Fail the build if this projection changes the output of that function.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
module.exports=function studyIndex(revisions){
 const w={};
 const run=code=>vm.runInNewContext(code,{window:w});
 for(const file of ['card-reference','learning-depth'])run(fs.readFileSync(path.join(__dirname,'../web',file+'.js'),'utf8'));
 run(revisions);
 for(const file of ['card-lab','practice-unit'])run(fs.readFileSync(path.join(__dirname,file+'.js'),'utf8'));
 const refs={},cards={},original=w.TAROT_LEARNING_DEPTH;
 const item=({key,id,correct,options})=>({key,id,correct,options:options.map(({id})=>({id}))});
 const unit=({goal,teach,questions,review})=>({goal,teach,questions:questions.map(item),review:item(review)});
 const ids=Object.keys(original.cards);
 assert.equal(ids.length,78);
 for(const id of ids){
   const {core,misread,symbols}=w.TAROT_CARD_REFERENCE.byId[id];
   refs[id]={core,misread,symbols};
   const {foundation,application}=original.cards[id];
   cards[id]={foundation:unit(foundation),application:unit(application)};
 }
 const source='window.StudyIndex='+JSON.stringify({refs,cards})+';\n';
 run(source);
 const canonical=value=>JSON.parse(JSON.stringify(value));
 for(const id of ids)for(const reverse of [false,true]){
   w.TAROT_LEARNING_DEPTH=original;
   const full=canonical(w.practiceUnit(id,reverse));
   delete w.TAROT_LEARNING_DEPTH;
   assert.deepEqual(canonical(w.practiceUnit(id,reverse)),full,'Course mismatch '+id+' '+reverse);
 }
 return source;
};
