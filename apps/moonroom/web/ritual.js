/* The table owns the timer and the deck. Repainting a stage never changes either. */
(() => {
  'use strict';
  const stages = ['洗牌','切牌','选牌','揭牌'];
  const at = {shuffling:0, cut:1, cutting:1, pick:2, reveal:3};

  function progress(phase) {
    const n = at[phase];
    if (!Number.isInteger(n)) return '';
    return '<ol class="ritual-progress" aria-label="抽牌步骤">'+stages.map((label,i) =>
      `<li${i===n?' class="current" aria-current="step"':i<n?' class="done"':''}><span>${i+1}</span>${label}</li>`
    ).join('')+'</ol>';
  }

  // Two different permutations of a 6 x 3 spread. Each card has a fixed
  // trajectory, so pausing, returning or resizing never rolls a new layout.
  const pack = Array.from({length:18},(_,i) => {
    const a=i*7%18, b=(i*11+5)%18, offset=i-8.5;
    const vars = [
      '--card-index:'+i,
      '--fan-x:'+offset*10, '--fan-y:'+(Math.abs(offset)*3-15), '--fan-r:'+offset*3+'deg',
      '--scatter-x:'+(a%6-2.5)*35, '--scatter-y:'+(Math.floor(a/6)-1)*74, '--scatter-r:'+(i*47%240-120)+'deg',
      '--mix-x:'+(b%6-2.5)*35, '--mix-y:'+(Math.floor(b/6)-1)*74, '--mix-r:'+(i*73%260-130)+'deg'
    ];
    return `<span class="reading-back" style="${vars.join(';')}"></span>`;
  }).join('');
  const stack = [0,1,2,3].map(j=>`<span class="reading-back" style="--layer:${j}" aria-hidden="true"></span>`).join('');
  function piles(cutting,index) {
    return '<div class="cut-piles">'+['左侧','中间','右侧'].map((name,i)=>{
      const attrs = cutting ? 'disabled aria-hidden="true"' : `data-do="cut:${i}" aria-label="选择${name}牌叠"`;
      return `<button type="button" class="cut-pile${cutting&&i===index?' selected':''}" style="--pile-index:${i}" ${attrs}>${stack}<small>${name}</small></button>`;
    }).join('')+'</div>';
  }
  function controls(shuffle,paused) {
    const resume=shuffle?'继续洗牌':'继续合牌';
    return `<div class="ritual-controls">
      <button type="button" data-do="pause">${paused?resume:'等一等'}</button>
      <button type="button" data-do="replay">${shuffle?'再洗一遍':'再合一次'}</button>
      ${shuffle?'<button type="button" data-do="skip">去切牌</button>':''}
      <button type="button" data-do="${shuffle?'direct':'skip'}">直接选牌</button>
    </div>`;
  }
  function view(d,caption='',paused=!!d.motionPaused) {
    const {phase,motionRemaining}=d;
    const shuffle=phase==='shuffling', cutting=phase==='cutting', moving=shuffle||cutting;
    if(!moving&&phase!=='cut')return progress(phase);
    const duration=shuffle?5000:1200;
    const elapsed=moving&&Number.isFinite(motionRemaining)?Math.min(duration,Math.max(0,duration-motionRemaining)):0;
    const pausedNow=moving&&paused;
    const index=[0,1,2].includes(d.cutIndex)?d.cutIndex:1;
    const heading=shuffle?'想一想，这次最想弄清什么。':cutting?(pausedNow?'牌叠先放在这里。':'正在收齐牌组'):'点一叠，把它放到最上面。';
    const status=pausedNow?'准备好了再继续。':shuffle?'正在洗牌…':cutting?'牌叠正在合拢…':'按自己的感觉选就好。';
    return `${progress(phase)}
      <section class="ritual-space${cutting?' is-cutting':''}${pausedNow?' motion-paused':''}" data-motion-stage="${phase}" style="--motion-duration:${duration}ms;--motion-elapsed:${elapsed}ms">
        <div class="ritual-intro">${caption}<h1>${heading}</h1></div>
        <div class="ritual-scene">
          <div class="ritual-glow" aria-hidden="true"></div>
          ${shuffle?`<div class="ritual-pack" aria-hidden="true">${pack}</div>`:piles(cutting,index)}
        </div>
        <div class="ritual-guidance">
          ${shuffle?'<div class="shuffle-stage-label" aria-hidden="true"><span>摊开牌组</span><span>打散混洗</span><span>收拢牌叠</span></div>':''}
          <p role="status">${status}</p>
        </div>
        ${moving?controls(shuffle,pausedNow):''}
      </section>`;
  }

  window.Ritual={view,progress};
})();
