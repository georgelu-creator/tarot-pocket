/* A single coordinate system for the arc, the deck overview and persistent views.
   No layout reads on motion frames. Card order and dealing belong to the host. */
(function (host) {
  'use strict';
  const LAST=77, MIN=0.82, MAX=1.55;
  const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
  const number=(x,fallback)=>typeof x==='number' && Number.isFinite(x) ? x : fallback;
  function readView(saved){
    return {center:Math.round(clamp(number(saved?.center,5),0,LAST)),
      zoom:clamp(number(saved?.zoom,1),MIN,MAX),
      mode:saved?.mode==='overview'?'overview':'precise'};
  }
  function geometry(width,compact){
    const widthPx=clamp(width*.228,84,114)*(compact ? .91 : 1);
    const radius=width/2+widthPx*.38, bend=Math.min(radius*.235,78);
    const gap=Math.max(44,widthPx*.52);
    // The pool is always large enough for the widest visible interval at minimum zoom.
    const pool=2*Math.ceil((width/2+widthPx*MAX)/(gap*MIN))+3;
    return {width,widthPx,gap,radius,bend,pool};
  }
  function place(a,index,center,zoom){
    const offset=index-center, x=zoom*(offset*a.gap+clamp(offset,-1,1)*a.widthPx*.32);
    const t=x/a.radius;
    return {x,y:a.bend*t*t,rotation:Math.atan(2*t*a.bend/a.radius)*180/Math.PI};
  }
  // Inverse of place() along the horizontal axis. Keep the same fractional
  // card under the midpoint of a pinch, including on the wider center gap.
  function offsetAt(size,x,z){
    const distance=Math.abs(x)/z, gap=size.gap, lift=size.widthPx*.32;
    return Math.sign(x)*(distance<=gap+lift?distance/(gap+lift):(distance-lift)/gap);
  }
  // Clockwise from twelve o'clock. For short, wide screens extend the
  // straight portions rather than squashing card backs into an ellipse.
  function overview(width,compact,room=Infinity){
    const diameter=Math.max(112,Math.min(width-8,room-9,680));
    const straight=Math.max(0,Math.min(width-8-diameter,diameter*2.85));
    const low=straight>diameter*1.18,rows=low?2:3;
    const radii=(low?[.397,.218]:[.426,.301,.176]).map(t=>diameter*t);
    const size=diameter*(low ? .093 : .063);
    const height=Math.ceil(diameter+Math.min(Math.max(0,room-diameter-9),compact?9:diameter*.12));
    const lengths=radii.map(r=>2*Math.PI*r+2*straight);
    const total=lengths.reduce((a,b)=>a+b,0);
    const counts=lengths.map(l=>Math.round((LAST+1)*l/total));
    counts[0]+=LAST+1-counts.reduce((a,b)=>a+b,0);
    const cards=[];
    radii.forEach((radius,row)=>{
      const n=counts[row];
      for(let i=0;i<n;i++){
        const portion=i/n;
        const arc=Math.PI*radius;
        const travel=(lengths[row]*portion+straight/2)%lengths[row];
        let x,y,angle;
        if(travel<straight){
          x=travel-straight/2;y=-radius;angle=0;
        }else if(travel<straight+arc){
          angle=(travel-straight)/radius;x=straight/2+Math.sin(angle)*radius;y=-Math.cos(angle)*radius;
        }else if(travel<straight*2+arc){
          x=straight/2-(travel-straight-arc);y=radius;angle=Math.PI;
        }else{
          angle=(travel-straight*2)/radius;x=-straight/2+Math.sin(angle)*radius;y=-Math.cos(angle)*radius;
        }
        cards.push({row,portion,x:(width-size)/2+x,y:(height-size*5/3)/2+y,rotation:angle*180/Math.PI});
      }
    });
    const hubHeight=Math.min(88,diameter*(low?.268:.207));
    return {rows,size,height,cards,hubHeight,hubWidth:Math.min(144,hubHeight+straight*.72)};
  }
  // Velocity is in cards per millisecond. Integrate exponential decay in real
  // time instead of applying a per-frame factor (60 / 90 / 120 Hz).
  function drift(center,velocity,dt) {
    const decay=Math.exp(-dt/224);
    const next=clamp(center+velocity*224*(1-decay),0,LAST);
    return [next,next===0||next===LAST?0:velocity*decay];
  }
  // One clock, two overlapping motions. Match the original unfold curve
  // cubic-bezier(.22,.68,.22,1), then slide with zero speed and acceleration
  // at both ends. The slide changes the actual card coordinate, not the stage.
  function unfolding(elapsed){
    const t=clamp(elapsed/1800,0,1);
    if(t===0||t===1)return t;
    let u=t;
    for(let i=0;i<5;i++)u-=(((u-.66)*u+.66)*u-t)/((3*u-1.32)*u+.66);
    return ((.04*u-1.08)*u+2.04)*u;
  }
  function openingTravel(elapsed){
    const t=clamp((elapsed-1150)/1200,0,1);
    return 5*t*t*t*(10+t*(-15+6*t));
  }
  function mount(root,{picked=[],onPick=()=>{},view,onView=()=>{},intro=false}={}) {
    const doc=root.ownerDocument, win=doc.defaultView, env=win.matchMedia('(prefers-reduced-motion: reduce)');
    let {center,zoom,mode}=readView(view), used=new Set(picked), size, dead=false;
    let frame=0, save=false, anim=null, drag=null, lastSaved='', lastPaint='', compact=false, viewportHeight=0, wheelTimer;
    let opening=null,spread=1,axis=0,orbit=null,origin,hub,hubAction,numberLabel,highlight=-1,brief=false;
    const contacts=new Map(), events=[], pool=[], stars=[];
    const add=(el,type,fn,options)=>{el.addEventListener(type,fn,options);events.push(()=>el.removeEventListener(type,fn,options))};
    const el=(p,tag,css,text)=>{
      const node=doc.createElement(tag);node.className=css;if(text!=null)node.textContent=text;p.append(node);return node;
    };
    const button=(p,css,text,name)=>{
      const b=el(p,'button',css,text);b.type='button';if(name)b.setAttribute('aria-label',name);return b;
    };
    root.replaceChildren();
    const panel=el(root,'div','fan-widget'), toolbar=el(panel,'div','fan-toolbar-new');
    const modes=el(toolbar,'div','fan-choices'), precise=button(modes,'fan-opt','扇形'), all=button(modes,'fan-opt','全览');
    precise.dataset.fan='precise';all.dataset.fan='overview';
    const controls=el(toolbar,'div','fan-zoom'), minus=button(controls,'fan-size','−','缩小牌面'), plus=button(controls,'fan-size','＋','放大查看编号');
    minus.dataset.fan='zoom-out';plus.dataset.fan='zoom-in';
    const legend=el(toolbar,'span','fan-all-title','整副 78 张');
    const field=el(panel,'div','fan-stage'), board=el(panel,'div','fan-sky');
    field.setAttribute('role','group');field.setAttribute('aria-label','滑动挑牌，左右键移动，回车键预览');
    board.setAttribute('role','group');board.setAttribute('aria-label','全览整副牌，沿环滑动看编号，点牌预览并确认');
    const track=el(panel,'div','fan-track'), meter=el(track,'input','fan-range');
    meter.type='range';meter.min=0;meter.max=LAST;meter.step=1;meter.setAttribute('aria-label','快速定位牌背');
    const help=el(panel,'div','fan-help'),tip=el(help,'p','fan-hint');
    const close=button(help,'fan-close','×','关闭选牌提示');
    const guideKey=win.location?.pathname?.startsWith('/alpha-1216/')?'tarot-reading-guidance-v1':'tp-web-guidance-v1';
    try{help.hidden=win.localStorage?.getItem(guideKey)==='seen'}catch{help.hidden=false}
    add(close,'click',()=>{
      help.hidden=true;panel.classList.toggle('fan-brief',false);
      try{win.localStorage.setItem(guideKey,'seen')}catch{
        // The hint still closes for this visit if storage is disabled.
        panel.setAttribute('data-hint-local','unavailable');
      }
    });
    const say=(t)=>{if(tip.textContent!==t)tip.textContent=t};
    function hint(){
      if(mode==='overview')say(brief?'点牌预览':'沿环滑动看编号 · 点牌预览');
      else if(zoom>=1.09)say('轻点牌背预览 · 双指合拢可隐藏编号');
      else say('左右滑动挑牌 · 双指放大查看编号');
    }
    function makeCard(parent,css){
      const n=button(parent,css);n.tabIndex=-1;
      const label=el(n,'span','fan-serial');label.setAttribute('aria-hidden','true');
      return {n,label,index:-1,disabled:null};
    }
    function assign(c,index){
      const selected=used.has(index);
      if(c.index===index&&c.disabled===selected)return;
      c.index=index;c.disabled=selected;
      c.n.dataset.index=index;c.label.textContent=selected?'✓':index+1;
      c.n.setAttribute('aria-label','牌背 '+(index+1)+(selected?'，已选':''));
      c.n.setAttribute('aria-disabled',String(selected));
    }
    function resize(){
      if(dead)return;
      const width=Math.floor(panel.clientWidth||root.clientWidth||0);
      const short=win.innerHeight<=675;
      if(width<1||(size&&width===size.width&&win.innerHeight===viewportHeight))return;
      viewportHeight=win.innerHeight;compact=short;size=geometry(width,compact);
      axis=(panel.getBoundingClientRect?.().left||0)+width/2;
      if(viewportHeight<=480&&width>viewportHeight)size.widthPx=clamp((viewportHeight-141)/3,55,size.widthPx);
      field.style.setProperty('--fan-base',size.widthPx+'px');
      field.style.setProperty('--fan-bend',size.bend+'px');
      while(pool.length<size.pool)pool.push(makeCard(field,'fan-card'));
      while(pool.length>size.pool)pool.pop().n.remove();
      lastPaint='';if(mode==='overview')drawOverview();else paint();
    }
    function highlightStar(index){
      if(highlight>=0&&index!==highlight){
        if(used.has(highlight))hint();
        stars[highlight].n.classList.toggle('fan-current',false);
        stars[highlight].n.tabIndex=-1;
      }
      center=highlight=index;
      const c=stars[index];
      c.n.classList.toggle('fan-current',true);
      c.n.tabIndex=0;
      numberLabel.textContent=index+1;
      hubAction.textContent=used.has(index)?'已选':'预览';
      hub.setAttribute('aria-disabled',String(used.has(index)));
      hub.setAttribute('aria-label','预览第 '+(index+1)+' 张'+(used.has(index)?'，已选':''));
    }
    function drawOverview(){
      if(!size)return;
      // Measure once at entry/resize, never while scrubbing or scrolling.
      const box=board.getBoundingClientRect?.()||{left:0,top:0};
      origin={left:box.left+(win.scrollX||0),top:box.top+(win.scrollY||0)};
      const room=viewportHeight-origin.top;
      orbit=overview(size.width,compact,room);
      brief=room-orbit.height<50;
      panel.classList.toggle('fan-brief',brief&&!help.hidden);
      hint();
      board.style.height=orbit.height+'px';board.style.setProperty('--fan-mini',orbit.size+'px');
      while(stars.length<=LAST)stars.push(makeCard(board,'fan-star'));
      if(!hub){
        hub=button(board,'fan-hub');
        numberLabel=el(hub,'span','fan-dial');
        hubAction=el(hub,'span','fan-enlarge','预览');
        add(hub,'click',e=>{e.stopPropagation?.();inspect(center,!e.detail)});
      }
      hub.style.height=orbit.hubHeight+'px';hub.style.width=orbit.hubWidth+'px';
      hub.classList.toggle('fan-wide',orbit.hubWidth>=92);
      stars.forEach((c,index)=>{
        const box=orbit.cards[index];assign(c,index);
        c.label.style.setProperty('--fan-counter',-box.rotation+'deg');
        c.n.style.transform='translate('+box.x.toFixed(2)+'px,'+box.y.toFixed(2)+'px) rotate('+box.rotation.toFixed(2)+'deg)';
      });
      highlightStar(Math.round(center));
    }
    function yieldSlide(){
      // Keep the opening pose and the user's current position. Only the
      // automatic part of the scroll gives way; a drag owns center immediately.
      if(opening)opening.auto=false;
    }
    function paint(){
      if(dead||!size||mode==='overview')return;
      const numbered=zoom>=1.09, current=Math.round(center), first=Math.max(0,current-Math.floor(pool.length/2));
      // Recycle only the cards crossing a viewport boundary.
      const last=Math.min(LAST,first+pool.length-1);
      const unfoldingNow=opening&&spread<1;
      if(unfoldingNow)field.style.opacity=spread.toFixed(4);
      for(let i=first;i<first+pool.length;i++){
        const c=pool[i%pool.length];
        // Keep the initial set until it has fanned out. Cards scrolling in
        // from beyond the initial viewport are already on the ordinary arc.
        const fromStack=unfoldingNow&&Math.abs(i-opening.origin)*size.gap<=size.width/2+size.widthPx;
        const hide=i>last||(!fromStack&&Math.abs(i-center)*size.gap*zoom>size.width/2+size.widthPx*zoom);
        if(c.n.hidden!==hide)c.n.hidden=hide;
        if(hide){if(c.n.tabIndex!==-1)c.n.tabIndex=-1;continue}
        if(c.index!==i){assign(c,i);c.n.style.zIndex=String(i+1)}
        if(c.n.tabIndex!==(i===current?0:-1))c.n.tabIndex=i===current?0:-1;
        const pos=place(size,i,center,zoom);
        let scale=zoom;
        if(fromStack){
          const rest=1-spread;
          pos.x-=place(size,i,opening.origin,1).x*rest;
          pos.y=24*rest+pos.y*spread;
          pos.rotation*=spread;
          scale*=1-.08*rest;
        }
        c.n.style.transform='translate3d('+pos.x.toFixed(2)+'px,'+pos.y.toFixed(2)+'px,0) rotate('+pos.rotation.toFixed(2)+'deg) scale('+scale.toFixed(4)+')';
      }
      const currentKey=[current,numbered,zoom<=MIN+.001,zoom>=MAX-.001].join(':');
      if(lastPaint!==currentKey){
        lastPaint=currentKey;
        if(meter.value!==String(current))meter.value=String(current);
        meter.setAttribute('aria-valuetext','第 '+(current+1)+' 张，共 78 张');
        field.classList.toggle('fan-numbered',numbered);
        minus.disabled=zoom<=MIN+.001;plus.disabled=zoom>=MAX-.001;
        hint();
      }
    }
    function persist(){
      if(dead)return;
      save=false;
      const state={center:Math.round(center),zoom:+zoom.toFixed(4),mode};
      const key=JSON.stringify(state);
      if(key!==lastSaved){lastSaved=key;onView(state)}
    }
    function schedule(){if(!dead&&!frame)frame=win.requestAnimationFrame(tick)}
    function tick(now){
      frame=0;if(dead)return;
      if(opening){
        const elapsed=Math.max(0,now-opening.start);
        if(env.matches){yieldSlide();spread=1}
        else{
          spread=unfolding(elapsed);
          if(opening.auto)center=opening.origin+openingTravel(elapsed);
        }
        if(spread===1){
          field.style.opacity='';
          if(!opening.auto||elapsed>=2350){
            if(opening.auto)save=true;
            opening=null;
          }
        }
      }
      if(anim){
        if(anim.velocity!=null){
          const dt=clamp(now-anim.last,0,50);
          [center,anim.velocity]=drift(center,anim.velocity,dt);anim.last=now;
          if(Math.abs(anim.velocity)<.001)glide(Math.round(center),zoom,now);
        }else{
          const p=clamp((now-anim.start)/anim.duration,0,1), k=1-Math.pow(1-p,3);
          center=anim.from+(anim.to-anim.from)*k;zoom=anim.oldZoom+(anim.zoom-anim.oldZoom)*k;
          if(p===1){center=anim.to;zoom=anim.zoom;anim=null;save=true}
        }
      }
      paint();
      if(anim||opening)schedule();
      if(!anim&&save&&!contacts.size)persist();
    }
    function glide(to,z=zoom,now=win.performance.now()){
      anim=null;to=clamp(Math.round(to),0,LAST);z=clamp(z,MIN,MAX);
      if(env.matches||Math.abs(to-center)>4||Math.abs(to-center)+Math.abs(z-zoom)<.004){
        center=to;zoom=z;paint();persist();return;
      }
      anim={start:now,from:center,to,oldZoom:zoom,zoom:z,duration:155};
      schedule();
    }
    function adjust(delta){
      if(contacts.size||mode!=='precise')return;
      win.clearTimeout(wheelTimer);
      yieldSlide();
      const next=(anim?.zoom??zoom)+delta;
      glide(center,Math.abs(next-1)<.035?1:next);
    }
    function select(index){
      if(!Number.isInteger(index)||index<0||index>LAST||dead)return;
      yieldSlide();
      if(used.has(index)){say('这张已经选过了，试试旁边的牌');return}
      anim=null;center=Math.round(center);paint();persist();onPick(index);
    }
    function switchMode(next,focusIndex){
      if(dead||contacts.size)return;
      win.clearTimeout(wheelTimer);
      anim=null;center=clamp(Math.round(focusIndex??center),0,LAST);
      yieldSlide();
      mode=next;
      if(mode==='overview'&&opening){opening=null;spread=1;field.style.opacity=''}
      const overviewMode=mode==='overview';
      if(!overviewMode)panel.classList.toggle('fan-brief',false);
      field.hidden=controls.hidden=track.hidden=overviewMode;
      board.hidden=legend.hidden=!overviewMode;
      precise.setAttribute('aria-pressed',String(!overviewMode));
      all.setAttribute('aria-pressed',String(overviewMode));
      lastPaint='';if(overviewMode)drawOverview();else paint();
      hint();
      if(!overviewMode&&focusIndex!=null&&size){
        const c=pool[center%pool.length];
        if(!env.matches&&c?.n.animate){
          // The focus ring is transient. Its transform never competes with dragging.
          c.n.animate([{outlineColor:'rgba(255,225,167,1)'},{outlineColor:'rgba(255,225,167,0)'}],{duration:1250});
        }
        say('已定位第 ' + (center+1) + ' 张 · 点中间预览，滑动微调');
      }
    }
    function at(e,selector){return Number(e.target.closest?.(selector)?.dataset.index)}
    function pinchStart(){
      const [a,b]=contacts.values();
      const x=(a.x+b.x)/2-axis;
      drag={kind:'pinch',scale:zoom,distance:Math.max(8,Math.hypot(a.x-b.x,a.y-b.y)),
        x,anchor:center+offsetAt(size,x,zoom)};
    }
    function down(e){
      if(!size||e.button!==0||mode!=='precise'||contacts.has(e.pointerId))return;
      win.clearTimeout(wheelTimer);
      yieldSlide();
      const coasting=anim?.velocity!=null;
      anim=null;save=false;
      contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(field.setPointerCapture&&field.hasPointerCapture?.(e.pointerId)!==true) {
        try{field.setPointerCapture(e.pointerId)}catch(error){if(error.name!=='NotFoundError')throw error}
      }
      if(contacts.size>1){pinchStart();return}
      drag={kind:'pan',x:e.clientX,y:e.clientY,start:center,id:e.pointerId,index:at(e,'.fan-card'),
        previous:e.clientX,time:e.timeStamp,velocity:0,moved:false,stop:coasting};
    }
    function move(e){
      if(!drag||!contacts.has(e.pointerId))return;
      contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(drag.kind==='pinch'){
        if(contacts.size<2)return;
        const [a,b]=contacts.values();
        zoom=clamp(drag.scale*Math.hypot(a.x-b.x,a.y-b.y)/drag.distance,MIN,MAX);
        center=clamp(drag.anchor-offsetAt(size,drag.x,zoom),0,LAST);
        schedule();return;
      }
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.hypot(dx,dy)<6)return;
      drag.moved=true;
      const pxPerStep=size.gap*zoom;
      const dt=clamp(e.timeStamp-drag.time,4,90), speed=(drag.previous-e.clientX)/(dt*pxPerStep);
      drag.velocity=.42*drag.velocity+.58*clamp(speed,-.115,.115);
      drag.previous=e.clientX;drag.time=e.timeStamp;
      center=clamp(drag.start-dx/pxPerStep,0,LAST);
      schedule();
    }
    function finish(e){
      // Some WebViews first implicitly capture a touch on the button. Taking
      // capture on the stage may release that child without ending the drag.
      if(e.type==='lostpointercapture'&&e.target!==field)return;
      if(!contacts.has(e.pointerId))return;
      contacts.delete(e.pointerId);
      if(contacts.size){if(contacts.size>=2)pinchStart();return}
      const d=drag;drag=null;
      if(!d||e.type!=='pointerup'||d.kind==='pinch'){glide(center);return}
      if(!d.moved){
        if(!d.stop&&Math.hypot(d.x-e.clientX,d.y-e.clientY)<8&&Number.isInteger(d.index))select(d.index);
        else glide(center);
        return;
      }
      // At the physical limit there is nothing to coast. Scheduling even one
      // extra frame would consume a tap on the end card as a stop gesture.
      const atLimit=(center===LAST&&d.velocity>0)||(center===0&&d.velocity<0);
      if(!atLimit&&!env.matches&&e.timeStamp-d.time<85&&Math.abs(d.velocity)>.003){
        anim={velocity:d.velocity,last:win.performance.now()};schedule();
      }else glide(center);
    }
    const focus=(el)=>el?.focus({preventScroll:true});
    function keys(e){
      if(e.ctrlKey||e.altKey||e.metaKey||contacts.size||!size)return;
      const cols=5;
      const jump={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols,Home:-LAST,End:LAST,PageUp:-cols,PageDown:cols};
      if(mode==='precise'&&['-','+','='].includes(e.key)){e.preventDefault();adjust(e.key==='-'?-.2:.2);return}
      if(!Object.prototype.hasOwnProperty.call(jump,e.key))return;
      e.preventDefault();yieldSlide();anim=null;
      if(mode==='overview'&&Math.abs(jump[e.key])===cols){
        const cells=orbit.cards,here=cells[center];
        let distance=Infinity;
        cells.forEach((cell,i)=>{
          const diff=Math.abs(cell.portion-here.portion),dx=Math.min(diff,1-diff);
          if(cell.row===here.row+Math.sign(jump[e.key])&&dx<distance){center=i;distance=dx}
        });
      }else center=clamp(Math.round(center)+jump[e.key],0,LAST);
      if(mode==='overview'){highlightStar(center);focus(stars[center].n)}
      else{paint();focus(pool[center%pool.length].n)}
      persist();
    }
    function inspect(index,keyboard){
      if(dead||mode!=='overview'||!orbit||!Number.isInteger(index)||index<0||index>LAST)return;
      // The very first tap opens the same face-down confirmation as the fan.
      // Only the host's explicit “选这张” action changes the hand.
      highlightStar(index);
      if(keyboard)focus(stars[index].n);
      if(used.has(index)){
        persist();
        // Short viewports share a row with the mode switch and its touch targets.
        say(brief?'这张已选':'这张已经选过了，试试旁边的牌');
        return;
      }
      hint();select(index);
    }
    // Pressing a control takes ownership before click/change, even if the
    // user holds it down. Event-specific handlers also cover keyboard input.
    add(panel,'pointerdown',yieldSlide,{capture:true,passive:true});
    add(panel,'wheel',yieldSlide,{capture:true,passive:true});
    add(precise,'click',()=>{switchMode('precise',mode==='overview'?center:undefined);persist()});
    add(all,'click',()=>{switchMode('overview');persist()});
    add(minus,'click',()=>adjust(-.2));add(plus,'click',()=>adjust(.2));
    let target=null,handledPress=false;
    function nearestStar(e){
      const x=(e.pageX??e.clientX)-origin.left-orbit.size/2,y=(e.pageY??e.clientY)-origin.top-orbit.size*5/6;
      let nearest=-1,distance=orbit.size*orbit.size*2.25;
      for(const [i,cell] of orbit.cards.entries()){
        const d=(cell.x-x)**2+(cell.y-y)**2;
        if(d<distance){distance=d;nearest=i}
      }
      return nearest;
    }
    function scrub(e){
      if(!target||target.pointer!==e.pointerId||!orbit)return;
      if(!target.moved&&Math.hypot(e.clientX-target.x,e.clientY-target.y)<8)return;
      target.moved=true;
      const nearest=nearestStar(e);
      if(nearest>=0&&nearest!==highlight)highlightStar(nearest);
    }
    add(board,'pointerdown',e=>{
      const hit=at(e,'.fan-star'),index=Number.isInteger(hit)?hit:nearestStar(e);
      handledPress=true;
      target=e.isPrimary===false||e.button!==0||e.target.closest?.('.fan-hub')?null:
        {pointer:e.pointerId,index,x:e.clientX,y:e.clientY,moved:false};
    });
    add(board,'pointermove',scrub);
    add(board,'pointercancel',()=>{target=null});
    add(board,'pointerup',e=>{
      const start=target;target=null;
      if(!start||start.pointer!==e.pointerId)return;
      if(start.moved){persist();return}
      if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>=8)return;
      // WebKit can omit the synthetic click at the edges. Dispatch exactly
      // once on release; the modal already requires a fresh confirmation press.
      inspect(start.index,false);
    });
    add(board,'click',e=>{
      const assistive=!e.detail||!handledPress;
      handledPress=false;
      if(assistive)inspect(at(e,'.fan-star'),true);
    });
    add(field,'click',e=>{if(e.detail===0&&!contacts.size)select(at(e,'.fan-card'))});
    add(field,'keydown',keys);add(board,'keydown',keys);
    add(field,'pointerdown',down);add(field,'pointermove',move);
    for(const type of ['pointerup','pointercancel','lostpointercapture'])add(field,type,finish);
    add(field,'dragstart',e=>e.preventDefault());
    add(field,'wheel',e=>{
      if(e.ctrlKey||contacts.size||!size)return;
      const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.shiftKey?e.deltaY:0;
      if(!delta)return;
      e.preventDefault();yieldSlide();anim=null;
      center=clamp(center+delta*(e.deltaMode===1?16:e.deltaMode===2?size.width:1)/(size.gap*zoom),0,LAST);
      schedule();win.clearTimeout(wheelTimer);wheelTimer=win.setTimeout(()=>{if(!contacts.size&&mode==='precise')glide(center)},100);
    },{passive:false});
    add(meter,'input',()=>{win.clearTimeout(wheelTimer);yieldSlide();anim=null;center=Number(meter.value);schedule()});add(meter,'change',persist);
    add(win,'resize',resize,{passive:true});
    const observer=win.ResizeObserver?new win.ResizeObserver(resize):null;
    switchMode(mode);
    if(intro&&!view&&!used.size&&!env.matches){
      opening={start:win.performance.now(),origin:center,auto:true};
      spread=0;schedule();
    }
    resize();observer?.observe(panel);
    return {
      update(next){
        if(dead)return;
        if(next.length)yieldSlide();
        used=new Set(next);
        for(const c of [...pool,...stars])if(c.index>=0)assign(c,c.index);
        if(mode==='overview'&&hub)highlightStar(center);
        hint();
      },
      destroy(){
        if(dead)return;
        if(opening&&center!==opening.origin)persist();
        dead=true;
        if(frame)win.cancelAnimationFrame(frame);
        win.clearTimeout(wheelTimer);observer?.disconnect();events.forEach(off=>off());
        contacts.clear();panel.remove();
      }
    };
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={readView,geometry,place,overview,drift,unfolding,openingTravel,mount};
  else host.Fan={mount};
})(typeof window!=='undefined'?window:null);
