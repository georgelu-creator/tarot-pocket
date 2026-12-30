// Presentation order is assigned by the caller, never by the source file.
window.practiceUnit=(id,reversed)=>{
 const unit=(window.TAROT_LEARNING_DEPTH||window.StudyIndex).cards[id][reversed?'application':'foundation'];
 const rewrite=(q,round)=>{
   const entry=window.PracticeRevisions[id+'-'+round];
   if(!entry)return q;
   const [prompt,rows,detail,story]=entry;
   let other=1;
   const options=q.options.map(o=>{
     const good=o.id===q.correct;
     const [text,anchor]=rows[good?0:other++];
     const cue=window.CardAnchors[id][anchor];
     if(story){
       const contrast=good?'':'这一项可以联系「'+cue[3]+'」。题目要看的是「'+window.CardAnchors[id][rows[0][1]][2]+'」。';
       return {id:o.id,text,feedback:cue[2]+'。'+cue[4]+contrast+detail,anchor,support:cue[3]};
     }
     const statement=reversed?text.split(' → ').at(-1):cue[3];
     const support=cue[[2,2,3,3,4][round]];
     const lead=cue[2]+'。'+cue[4]+(reversed?'本题逆位可看作「'+statement+'」。':'');
     const contrast=good?'':'要选这一项，还要有「'+statement+'」的线索。这里更直接的是「'+window.CardAnchors[id][rows[0][1]][2]+'」。';
     const feedback=lead+contrast+detail;
     return {id:o.id,text,feedback,anchor,support};
   });
   return {...q,prompt,options,coached:prompt.includes('引导练习（不计独立完成）'),anchor:rows[0][1],card:id,detail};
 };
 return {...unit,questions:[rewrite(unit.questions[0],reversed?1:0),...unit.questions.slice(1).map((q,i)=>!reversed&&i===0?rewrite(q,4):q)],review:rewrite(unit.review,reversed?3:2)};
};
