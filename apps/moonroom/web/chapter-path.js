'use strict';
// Only the existing lesson state decides access. A rehearsal can inform review but never certifies mastery.
window.ChapterPath=({blocks,stages,done,next,record,title,button,icon,face,esc,progress,dueNow,primary,more})=>{
  const main=blocks.length;
  const topics=window.Curriculum.chapters.map(c=>[c.title,c.aim,c.ids]);
  const groups=blocks.concat(topics);
  const illustrations={begin:'c05',duo:'p08',eights:'w08',turn:'p08',ask:'m00',roles:'w08',lead:'c05',together:'s03',solo:'m00'};
  const subtitling={
    begin:'哪一句是你亲眼看见的？',c05:'他身后还剩下什么？',p08:'工匠怎样知道自己有进步？',
    duo:'让后一张接住前一张',w08:'没有人物，怎么看出速度？',eights:'交换位置，建议也跟着变',
    s03:'画里的痛能告诉你多少？',m00:'要出发了，他看向哪里？',turn:'同一个动作，哪里变了？',
    ask:'找一个自己能回应的问题',roles:'换个位置，再读权杖八',lead:'跟着一段完整的示范',
    together:'试着接下后面两张牌',solo:'从画面推到下一步行动'
  };
  const quizGoals=['分清观察和解释','让两张牌说同一件事','看出逆位改变了什么','换个位置重新读','独立回应一个新问题'];
  const isCard=k=>!Object.hasOwn(illustrations,k);
  const num=n=>String(n+1).padStart(2,'0');
  // A rehearsal depends on its pictures, including the alternative story.
  // A visit to an old explanation is neither a prerequisite nor exam credit.
  const required=new Map();
  function rehearsalCards(i){
    if(!required.has(i)){
      const cases=window.ChapterCases[i].flatMap(story=>[0,1].map(focus=>window.ChapterMatrix.expand(story,focus)));
      const ids=new Set([...cases,window.ChapterMatrix.repeats[i]].flatMap(story=>
        [...story.cards,...story.steps.flatMap(q=>q.cards||[])]));
      required.set(i,Array.from(ids));
    }
    return required.get(i);
  }
  const missing=i=>(i<main?rehearsalCards(i):groups[i][2]).find(k=>!done(k));
  const ready=k=>!stages.includes(k)||!next()||stages.indexOf(k)<=stages.indexOf(next());
  const getArt=k=>illustrations[k]||k;
  const lastCase=new Map();
  function offer(i){
    if(!groups[i]||missing(i))return '';
    return button('chapterTest',icon('practice')+(i<main?'章末测试 · ':'主题加练 · ')+(quizGoals[i]||groups[i][0])+icon('arrow'),'chapter-invite',i);
  }
  function afterCard(id){
    const i=blocks.findIndex(b=>b[2].at(-1)===id);
    if(i>=0&&!missing(i))return offer(i);
    if(stages.includes(id)&&next())return '';
    const j=topics.findIndex(b=>b[2].includes(id));
    return j>=0?offer(main+j):'';
  }
  function head([name,aim,keys],i){
    const count=keys.filter(done).length, n=i<main?i:i-main;
    const table=i>=main&&window.CoursePractice.find(x=>x.topic===n);
    return `<summary><span><small>${i<main?'第 '+num(n)+' 章':'主题 '+num(n)}　·　${count} / ${keys.length}${i<main?' 节':' 张'}</small>
      <b>${esc(name)}</b>${i>=main?'<small>第 '+window.CourseLine.nodes[keys[0]].stage+' 阶段'+(table?' · 含'+table.title:'')+'</small>':''}</span>${icon('arrow')}</summary>`;
  }
  function applications(j){
    const k=window.CoursePractice.findIndex(x=>x.topic===j);
    if(k<0)return '';
    const {units,tests,title:name}=window.CoursePractice[k],a=record().tables?.[k];
    const finished=a?.done&&a.checked;
    const extra=units.map(u=>button('route',esc(title(u))+(done(u)?' · 回看':''),'campus-link',u)).join('')+
     tests.map(n=>button('chapterTest','练习 · '+quizGoals[n],'campus-link',n)).join('');
    return '<section class="path-study"><small>合起来读 · 示范、试读、独立判断</small>'+
     button('campus',(a?.need?'补练':finished?'回看':a?'继续':'实战')+' · '+name,'campus-go','table-'+k)+
     (extra?'<details><summary>基础加练 · '+(units.length+tests.length+(k===2?1:0))+' 项</summary><p>跟着提示拆解，只作练习。</p>'+extra+
      (k===2?button('route','用初识过的三张牌自由练习','campus-link','practice'):'')+'</details>':'')+'</section>';
  }
  // Both course indexes read the same lesson, including work paused by switching cards.
  function cardStatus(id){
    const s=record();
    return s.parked?.[id]||s.activity?.id===id?'继续':s.skipped?.includes(id)?'待补':done(id)?'回看':id===more()?'开始':'';
  }
  function path(i){
    const [,aim,keys]=groups[i], now=i<main?next():keys.find(k=>!done(k));
    const cell=(action,k,art,name,detail,style,status='')=>button(action,
      `<span class="path-medal" aria-hidden="true">${art}</span><span class="path-text"><b>${name}</b><small>${detail}</small></span>${status?`<span class="path-tag">${status}</span>`:''}`,
      'path-node '+style,k);
    return `<p class="path-aim">${esc(aim)}</p><div class="path-walk">`+keys.map(k=>{
      const visited=done(k), card=isCard(k), active=i<main?k===now:k===(record().activity?.id||more());
      // The five shared cards already have a lesson in the topic map.
      if(i<main&&card)return '<p class="path-aim">'+esc(title(k))+(visited?' · 已初识':' · 在主题一学习')+'</p>';
      const available=i>=main||ready(k);
      const caption=i<main?subtitling[k]:window.Curriculum.why[k];
      const status=card?cardStatus(k):active?'开始':!available?'稍后':visited?'回看':'';
      const lesson=cell(available?'route':'pathLater',k,k==='begin'?icon('leaf'):face(getArt(k)),esc(title(k)),esc(caption),
        (active?'path-active ':'')+(available?'':'path-dim ')+(visited?'path-done':''),status);
      if(!card||!visited)return lesson;
      const hint='先想牌名和两个词';
      return lesson+cell('memory',k,icon('repeat'),'记牌',hint,'path-memory');
    }).join('')+cell('chapterTest',i,icon('practice'),i<main?'章末测试':'主题加练',quizGoals[i]||'换个故事，找出每张牌的依据',
      'path-end'+(missing(i)?' path-dim':''),missing(i)?'稍后':'试一试')+(i>=main?applications(i-main):'')+'</div>';
  }
  function map(){
    const target=next();
    return `<div class="route-heading"><h2>解阵实践</h2><small>${stages.filter(done).length} / ${stages.length} 节</small></div>
      <div class="route-map">${blocks.map((b,i)=>{
        const active=b[2].includes(target)&&done('begin');
        return `<details class="route-block tone-${i} ${active?'is-here':''}" ${active?'open':''}>${head(b,i)}<div class="path-body">${path(i)}</div></details>`;
      }).join('')}</div>`;
  }
  function expansion(show=true){
    return `<details class="route-all" open><summary><span><b>17 个主题</b> · 单牌与解阵</span>${icon('arrow')}</summary>
      ${topics.map((b,j)=>{
        const open=show&&b[2].includes(more()),i=main+j;
        return `<details class="route-list tone-${j%main}" data-path-topic="${i}" ${open?'open':''}>${head(b,i)}
          <div class="path-body">${open?path(i):''}</div></details>`;
      }).join('')}</details>`;
  }
  // Instantiate the cards of an elective only when its folder is open.
  function wire(shell){
    for(const el of shell.querySelectorAll('[data-path-topic]')){
      el.ontoggle=()=>{
        const body=el.querySelector('.path-body');
        if(el.isConnected&&el.open){
          window.TP?.viewedReference?.();
          if(!body.firstElementChild)body.innerHTML=path(+el.dataset.pathTopic);
        }
      };
    }
  }
  function needed(action,k,control){
    const miss=action==='chapterTest'?missing(+k):action==='pathLater'?next():!done(k)?k:'';
    if(!miss)return false;
    const id=isCard(miss)?miss:stages.includes(miss)&&!ready(miss)&&!control.closest('[data-path-topic]')?next():miss;
    const walk=control.closest('.path-walk')||control.parentElement;
    if(!walk)return true;
    walk.querySelector('.chapter-hint')?.remove();
    const hint=document.createElement('div');
    hint.className='chapter-hint';hint.setAttribute('role','status');
    hint.innerHTML=button('route','先学「'+esc(title(id))+'」'+icon('arrow'),'study-link',id);
    control.after(hint);hint.scrollIntoView({block:'nearest'});
    return true;
  }
  function session(i){
    if(i<main){
      const group=window.ChapterCases[i];
      const variant=lastCase.has(i)?(lastCase.get(i)+1)%group.length:Math.floor(Math.random()*group.length);
      lastCase.set(i,variant);
      return window.ChapterMatrix.expand(group[variant]);
    }
    const ids=groups[i][2];
    const steps=ids.map(id=>{
      const pool=window.FreshCases[id], recent=progress.rows[id]?.recentCase;
      const options=pool.filter((_,j)=>j!==recent);
      const pick=((lastCase.get(id)??Math.floor(Math.random()*options.length))+1)%options.length;
      const make=q=>({cards:[id],ask:q.ask,scene:q.scene,rows:q.options.map((text,k)=>
        [text,k===q.correct?q.why:((k===q.extra?q.miss:q.other)+' '+q.why),k===q.correct])});
      lastCase.set(id,pick);
      return {...make(options[pick]),alternate:make(options[(pick+1)%options.length])};
    });
    return {name:groups[i][0],steps};
  }
  function shuffled(items){
    const result=items.slice();
    for(let k=result.length-1;k>0;k--){
      const j=Math.floor(Math.random()*(k+1));
      [result[k],result[j]]=[result[j],result[k]];
    }
    return result;
  }
  // All data-values refer to shuffled screen positions. No solution or correct
  // pair identifiers are attached to a control before the learner checks it.
  function attempt(story,n){
    const q=story.steps[n],kind=q.kind||'single';
    const rows=q.rows||[[q.good,q.why,true],[q.other,q.why],...(q.alt?[[q.alt,q.altWhy]]:[])];
    const isPair=kind==='pair';
    return {story,q,kind,rows,left:isPair?shuffled(rows):[],right:shuffled(rows),
      count:isPair?rows.length:rows.filter(r=>r[2]).length,
      selected:[],pairs:[],hand:'',checked:false};
  }
  function assessment(a){
    if(a.kind==='pair'){
      return a.pairs.map(([l,r])=>{
        const [cue,answer,reason]=a.left[l],choice=a.right[r][1];
        return {label:cue+' · '+choice,ok:choice===answer,
          why:(choice===answer?'':'「'+cue+'」要接的是「'+answer+'」。')+reason};
      });
    }
    const order=a.kind==='order',wanted=a.rows.filter(row=>row[2]);
    return a.selected.map((j,i)=>{
      const [label,note,valid]=a.right[j];
      if(order&&valid&&a.right[j]!==wanted[i]){
        const place=['现状','阻碍','建议'];
        return {label,ok:false,why:'这句放在了'+place[i]+'，它读的却是'+place[wanted.indexOf(a.right[j])]+'。'+note};
      }
      return {label,ok:!!valid,why:note};
    });
  }
  const filled=a=>(a.kind==='pair'?a.pairs.length:a.selected.length)===a.count;
  function select(a,value){
    if(a.kind==='pair'){
      if(!/^[lr][0-9]+$/.test(value)||+value.slice(1)>=a.count)return false;
      const side=value[0],index=+value.slice(1);
      const old=a.pairs.findIndex(pair=>pair[side==='l'?0:1]===index);
      if(old>=0){a.pairs.splice(old,1);a.hand=''}
      else if(a.hand===value)a.hand='';
      else if(!a.hand||a.hand[0]===side)a.hand=value;
      else{
        const other=+a.hand.slice(1);
        a.pairs.push(side==='l'?[index,other]:[other,index]);
        a.hand='';
      }
      return true;
    }
    if(!/^\d+$/.test(value)||!a.right[+value])return false;
    const n=+value,old=a.selected.indexOf(n);
    if(a.kind==='single')a.selected=[n];
    else if(old>=0)a.selected.splice(old,1);
    else if(a.selected.length<a.count)a.selected.push(n);
    else return false;
    return true;
  }
  function inputs(a){
    const attr=selected=>'aria-pressed="'+selected+'" '+(a.checked?'disabled':'');
    const number=i=>'<span class="matrix-number">'+(i<0?'':i+1)+'</span>';
    if(a.kind==='pair'){
      const tile=(left,n)=>{
        const value=(left?'l':'r')+n,slot=a.pairs.findIndex(p=>p[left?0:1]===n);
        const linked=slot>=0,active=value===a.hand;
        const text=left?a.left[n][0]:a.right[n][1];
        return button('joinTest',number(slot)+esc(text),'course-option matrix-tile'+
          (linked?' joined link-'+slot:active?' chosen':''),value,attr(linked||active));
      };
      return '<div class="matrix-pairs">'+a.left.map((_,i)=>tile(true,i)+tile(false,i)).join('')+'</div>'+
        '<small class="matrix-guide" aria-live="polite">'+a.pairs.length+' / '+a.count+' 对 · '+
        (a.checked?'对照下面的依据':a.hand?'再点'+(a.hand[0]==='r'?'左':'右')+'边的一项':filled(a)?'点任一对可拆开':'左右各点一项，配成一对')+'</small>';
    }
    const single=a.kind==='single',ordered=a.kind==='order';
    const guide=single?'':(ordered?'按顺序点选':'选出')+a.count+' 句，点已选项可撤回';
    return (guide?'<small class="matrix-guide" aria-live="polite">'+(a.checked?'已选 '+a.selected.length+' 句':guide)+'</small>':'')+
      a.right.map(([text],j)=>{
        const k=a.selected.indexOf(j),chosen=k>=0;
        const mark=single?'':ordered?number(k):'<span class="matrix-check">'+(chosen?'✓':'')+'</span>';
        return button('pickTest',mark+esc(text),'course-option'+(chosen?' chosen':''),j,attr(chosen)+(!single&&!chosen&&filled(a)&&!a.checked?' disabled':''));
      }).join('');
  }
  function summary(q){
    if(!q.rows)return '<p>'+esc(q.good)+'</p>';
    return q.rows.filter(row=>row[2]).map(([a,b])=>'<p>'+esc(a)+(q.kind==='pair'?' → '+esc(b):'')+'</p>').join('');
  }
  function review(q,missed){
    if(!missed)return summary(q);
    const earlier=[...missed.values()].map(({label,why})=>
      '<div class="matrix-miss"><small>之前选了</small><p>'+esc(label)+'</p><p>'+esc(why)+'</p></div>'
    ).join('');
    return earlier+'<div class="matrix-fixed"><small>改正后</small>'+summary(q)+'</div>';
  }
  function mount({show,root}){
    let test=null,suspended=null;
    function start(i){
      if(!Number.isInteger(i)||!groups[i]||missing(i))return false;
      if(suspended?.i===i){test=suspended;suspended=null;render();return true}
      suspended=null;
      const data=session(i);
      test={i,data,n:0,slips:new Map(),current:attempt(data,0),practice:false};
      render();return true;
    }
    function render(keep=false){
      const {i,data,n,slips,current:a,practice}=test;
      const len=data.steps.length;
      let html=`<div class="study-head">${button('journey',icon('back')+'旅程','study-link')}<h1>${practice?'换例重练':i<main?'章末测试':'主题加练'}</h1><small>${Math.min(n+1,len)} / ${len}</small></div>
        <div class="chapter-test course-page tone-${i%main}"><div class="test-progress" aria-hidden="true">${data.steps.map((_,j)=>`<i class="${j<=n?'lit':''}"></i>`).join('')}</div>`;
      if(a){
        const {story,q,kind}=a;
        const pieces=(q.cards||story.cards).map((id,j)=>{
          const rev=(q.reversed||story.reversed)?.includes(j),pos=(q.positions||story.positions)?.[j];
          const label=q.unlabelled&&!a.checked?'点图放大':title(id)+(rev?'逆位':'');
          return button('testZoom',face(id,rev?'study-flip':'')+'<b>'+esc(label)+'</b>'+(pos?'<small>'+esc(pos)+'</small>':''),'course-card',j);
        });
        html+=`<div class="chapter-step" data-mode="${kind}"><h2>${esc(story.name)}</h2><p>${esc(q.scene||story.scene)}</p>
          <div class="course-cards${q.unlabelled?' matrix-focus':''}" style="--count:${pieces.length}">${pieces.join('')}</div><h3>${esc(q.ask)}</h3>
          <div class="matrix-input">${inputs(a)}</div></div>`;
        if(a.checked){
          const notes=assessment(a).sort((a,b)=>Number(a.ok)-Number(b.ok));
          const explain=notes.map(row=>`<p>${kind==='single'?'':`<strong>${row.ok?'对上了':'再想想'} · ${esc(row.label)}</strong>`}${esc(row.why)}</p>`).join('');
          html+=`<div class="chapter-feedback course-note" role="status"><b>${a.ok?'读对了，依据在这里':'再看一处细节'}</b>${explain}</div>`;
          if(a.ok)html+=practice?primary('backTest','回原题再试'):primary('nextTest',n===len-1?'回看这次判断':'下一步');
          else if(!practice&&(i<main||q.alternate)){
            html+='<div class="matrix-retry">'+button('retryTest','重选这题','study-link')+
              button('parallelTest',icon('repeat')+'换个场景试试','study-primary')+'</div>';
          }else html+=primary('retryTest','重新选一次');
        }else html+=button('checkTest','看看依据'+icon('arrow'),'study-primary','',filled(a)?'':'disabled');
        if(practice&&!a.ok)html+=button('backTest','回到原题','study-link matrix-again');
      }else{
        html+=`<div class="chapter-result"><small>${esc(data.name)}</small><h2>${slips.size?'刚才，哪些判断变了？':'你在新故事里读到了什么？'}</h2>
          ${data.steps.map((s,j)=>`<div class="course-note"><b>${slips.has(j)?'再留意 · ':''}${esc(s.ask)}</b>${review(s,slips.get(j))}</div>`).join('')}
          ${primary('campus','继续今天课程','today')}${button('chapterTest',icon('repeat')+'换个故事再试','study-link',i)}</div>`;
      }
      html+=`<div class="study-foot">${button('journey','回到我的课程','study-link')}</div></div><dialog class="study-zoom" aria-label="查看原牌"><div></div>${button('close',icon('close')+'回到原处','study-link')}</dialog>`;
      show(html,'check-'+i,keep);
      if(a?.checked){
        const feedback=root.querySelector('.chapter-feedback'),next=feedback.nextElementSibling;
        if(next.getBoundingClientRect().bottom-feedback.getBoundingClientRect().top<innerHeight-36){
          next.scrollIntoView({block:'nearest'});
        }
        feedback.scrollIntoView({block:'nearest'});
      }
    }
    function click(action,v){
      if(!test?.current)return false;
      const t=test,a=t.current;
      if(action==='testZoom'){
        const dialog=root.querySelector('dialog'),id=(a.q.cards||a.story.cards)[+v];
        const rev=(a.q.reversed||a.story.reversed)?.includes(+v);
        if(id){dialog.querySelector('div').innerHTML=face(id,rev?'study-flip':'');dialog.showModal()}
        return true;
      }
      if(!a.checked&&action===(a.kind==='pair'?'joinTest':'pickTest')){
        if(select(a,v)){
          const area=root.querySelector('.matrix-input');
          const focus=area.contains(document.activeElement);
          area.innerHTML=inputs(a);
          if(focus)area.querySelector('[data-value="'+v+'"]')?.focus({preventScroll:true});
          root.querySelector('[data-study=checkTest]').disabled=!filled(a);
        }
        return true;
      }
      if(action==='checkTest'&&!a.checked&&filled(a)){
        const missed=assessment(a).filter(r=>!r.ok);
        const cards=a.q.cards||a.story.cards;
        const retry=t.practice||t.slips.has(t.n);
        const name=window.CampusEngine.sum(a.q.ask+'|'+(a.q.scene||''));
        const result=t.i<main?{source:'spread',chapter:t.i,step:t.n}:
         {source:'topic',side:'u',skill:5};
        if(!window.CourseLine.rehearse({...result,ids:cards,family:name,retry,ok:!missed.length}))return true;
        a.checked=true;a.ok=!missed.length;
        if(!a.ok&&!t.practice){
          if(!t.slips.has(t.n))t.slips.set(t.n,new Map());
          for(const mistake of missed)t.slips.get(t.n).set(JSON.stringify([mistake.label,mistake.why]),mistake);
        }
        render(true);return true;
      }
      if(action==='backTest'&&t.practice){
        t.practice=false;t.current=attempt(t.data,t.n);
      }else if(action==='parallelTest'&&a.checked&&!a.ok&&!t.practice&&(t.i<main||a.q.alternate)){
        const story=t.i<main?window.ChapterMatrix.repeats[t.i]:
          {...t.data,steps:t.data.steps.map((q,j)=>j===t.n?q.alternate:q)};
        t.practice=true;t.current=attempt(story,t.n);
      }else if(action==='retryTest'&&a.checked&&!a.ok){
        t.current=attempt(a.story,t.n);
      }else if(action==='nextTest'&&a.checked&&a.ok&&!t.practice){
        t.n++;t.current=t.n<t.data.steps.length?attempt(t.data,t.n):null;
      }else return false;
      render();return true;
    }
    return {start,click,leave(){
      if(test&&test.n<test.data.steps.length)suspended=test;
      test=null;
    }};
  }
  return {map,expansion,cardStatus,wire,needed,mount,offer,afterCard,missing};
};
