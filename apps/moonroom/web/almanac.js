/* Keep the original daily almanac separate from scenario readings and lessons. */
window.createReadingPaper=({cards,esc,icon})=>{
  const img=(id,attrs='')=>`<img src="assets/cards/${esc(id)}.webp" alt="${esc(cards[id].name)}" ${attrs}>`;
  function render(s){
    const draw=s.cards[0],c=cards[draw.id],orientation=draw.reversed?'逆位':'正位';
    const [year,month,day]=s.date.split('-'),date=new Date(Number(year),Number(month)-1,Number(day),12);
    const weekday=['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][date.getDay()];
    const guidance=window.TAROT_DAILY_GUIDANCE[c.id][draw.reversed?'reversed':'upright'];
    return `<article class="daily-result daily-almanac" data-daily-date="${esc(s.date)}" aria-labelledby="daily-title">
      <header class="daily-masthead"><div class="daily-masthead-copy"><span class="daily-edition">秘境梦屿</span><h2 id="daily-title">塔罗日运</h2><span class="daily-dedication">一日一签，留一点时间给自己。</span></div><time class="daily-calendar" datetime="${esc(s.date)}"><span class="daily-month" data-i18n-ignore>${year} / ${month}</span><strong data-i18n-ignore>${day}</strong><span>${weekday}</span></time><span class="daily-celestial" aria-hidden="true">☾ · ✦</span></header>
      <div class="daily-paper"><div class="daily-card-and-signs"><figure class="daily-portrait"><button class="daily-cover" data-do="zoom:${esc(c.id)}:${Number(draw.reversed)}" aria-label="放大牌面">${img(c.id,draw.reversed?'class="reversed-img"':'')}<span class="daily-zoom" aria-hidden="true">${icon('zoom')}</span></button><figcaption><h3>${esc(c.name)}</h3><span>${orientation}</span></figcaption></figure><div class="daily-signs"><section class="daily-sign daily-do"><h3><span>宜</span></h3><p>${esc(guidance.do)}</p></section><section class="daily-sign daily-avoid"><h3><span>忌</span></h3><p>${esc(guidance.avoid)}</p></section><small>顺着牌意，照顾今天。</small></div></div>
      <section class="daily-message"><h3>今天，把注意力放在这里。</h3><p class="daily-core">${esc(c.core)}</p></section>
      <section class="daily-advice"><h3>一件可以尝试的事</h3><p>${esc(draw.reversed?c.reversed:c.upright)}</p><small>选择其中一件与你实际生活有关的小事，今晚再看看发生了什么。</small></section>
      <details class="daily-reference"><summary>查看这张牌的依据</summary><p>${esc(c.observation)}</p><p class="daily-provenance">宜忌是这张牌的生活提醒，不是传统黄历的吉凶择日。</p><button class="linkbtn" data-do="meaning:0">查看单牌完整释义</button></details>
      <footer class="daily-footer"><p><span aria-hidden="true">✦</span><span>今天重新打开，仍是这张牌。日运只保留到当天结束。</span></p><button class="solid primary wide" data-do="go:draw">返回抽牌首页 ${icon('arrow')}</button></footer></div></article>`;
  }

  function detail(r,i,position){
    const draw=r.cards[i], c=cards[draw.id],face=draw.reversed?'逆位':'正位',other=draw.reversed?'正位基础':'也看看逆位';
    return `<div class="reading-detail-portrait">
      <button data-do="detailZoom" aria-label="放大牌面" aria-expanded="false">${img(c.id,draw.reversed?'class="reversed-img"':'')}</button>
      <div><h2 id="reading-detail-title">${esc(c.name)}</h2><p>${face} · ${esc(position.label)}</p></div></div>
      <section><h3>核心意思</h3><p>${esc(c.core)}</p></section>
      <section><h3>这次的${face}怎么读</h3><p>${esc(draw.reversed?c.reversed:c.upright)}</p></section>
      <section><h3>画面里的线索</h3><p>${esc(c.observation)}</p></section>
      <details><summary>${other}</summary><p>${esc(draw.reversed?c.upright:c.reversed)}</p></details>
      <section><h3>这张牌在这里回答什么</h3><p>${esc(position.question)}</p></section>
      <button type="button" class="ghost wide" data-do="close">返回刚才的位置</button>`;
  }
  return {render,detail};
};
