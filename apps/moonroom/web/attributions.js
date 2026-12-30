/* Independent reference layer for the Chinese RWS catalogue.
   Sources are bibliographic links, never fetched by this script. The major
   numbers follow RWS. Cross-sign spans follow the printed headings of Book T.
   A sign's interval is local to that sign, lower bound inclusive, upper exclusive. */
(() => {
  'use strict';
  const book='https://benebellwen.com/wp-content/uploads/2013/02/mathers-and-felkin-golden-dawn-book-t-the-tarot-1888.pdf';
  const table='https://benebellwen.com/wp-content/uploads/2025/06/astrological-correspondences-in-the-tarot-golden-dawn-system-a-holistic-tarot-supplement.pdf';
  // The PDF begins with an unnumbered cover before printed page 1.
  const bookPage=n=>({title:'黄金黎明《Book T》· 第 '+n+' 页',url:book+'#page='+(n+1)});
  const wenPage=n=>({title:'Benebell Wen《Holistic Tarot》附表 · 第 '+n+' 页',url:table+'#page='+n});
  const elements={title:'Benebell Wen · 四元素归类与异说',url:'https://benebellwen.com/wp-content/uploads/2015/09/bellwen-elemental-and-numerological-correspondences-quick-guide.pdf#page=1'};
  const heidrick={title:'Bill Heidrick · 塔罗与黄道十度区间表',url:'https://billheidrick.com/works/tarottbl.htm'};
  const court={title:'The Final Star · 两种宫廷位阶对照',url:'https://thefinalstar.com/library/courts/'};
  const out={};
  const put=(id,element,astrology,note,sources)=>{
    out[id]={element,astrology,note,sources:sources.map(({title,url})=>({title,url}))};
  };
  const key=(prefix,n)=>prefix+String(n).padStart(2,'0');

  // Three elementary, twelve zodiacal and seven planetary attributions.
  // The primary and secondary systems are deliberately identified in the notes.
  [
    ['风','元素牌 · 风','《Book T》将愚人直接归入风元素。后来的对照表中也能见到天王星这一补充对应。'],
    ['风','水星','《Book T》把魔术师配给水星。四元素分类常取风，Benebell Wen 也记录了她个人采用的土元素说。'],
    ['水','月亮','黄金黎明以月亮这颗天体对应女祭司。水元素来自后世的四元素分类。'],
    ['土','金星','《Book T》以金星对应皇后。土元素采用 Wen 的四元素分类，属于另一层象征对应。'],
    ['火','白羊座','黄金黎明以白羊座对应皇帝。火来自白羊座的元素属性，覆盖这个星座的完整区间。'],
    ['土','金牛座','教皇对应金牛座，土是金牛座的所属元素。这里的星象涵盖金牛座的三个十度区间。'],
    ['风','双子座','恋人对应风象的双子座。这一对应指整个星座，未限定其中某一段的主星。'],
    ['水','巨蟹座','《Book T》以巨蟹座对应战车，水元素随星座而来。'],
    ['火','狮子座','韦特–史密斯牌把力量编为第八号。黄金黎明把力量与狮子座相配，属火象。'],
    ['土','处女座','隐士的星象取处女座，元素取土。这里的对应覆盖处女座的全部三十度。'],
    ['火','木星','《Book T》以木星对应命运之轮。火元素沿用 Wen 的四元素归类。'],
    ['风','天秤座','韦特–史密斯牌把正义编为第十一号。黄金黎明以天秤座对应正义，属风象。'],
    ['水','元素牌 · 水','倒吊人在《Book T》中直接对应水元素。海王星见于后来的扩展对应表。'],
    ['水','天蝎座','黄金黎明把死神对应到天蝎座。水元素来自天蝎座的星象分类。'],
    ['火','射手座','《Book T》以射手座对应节制，元素随射手座归火。牌面杯中的液体属于图像层面的象征。'],
    ['土','摩羯座','恶魔对应土象的摩羯座。此处列的是星座本身，与行星对应分开。'],
    ['火','火星','高塔的直接星象对应是火星。四元素分类采用 Wen 归入火的版本。'],
    ['风','水瓶座','星星对应水瓶座。尽管画面中有倾倒的水，水瓶座在占星分类里属风象。'],
    ['水','双鱼座','《Book T》以水象的双鱼座对应月亮牌。该表把月亮这颗天体另配给女祭司。'],
    ['火','太阳','太阳牌以同名天体为直接对应。四元素归类采用 Wen 所列的火元素。'],
    ['火','元素牌 · 火与灵','《Book T》同时列出灵与火。此处四元素栏取火，Wen 的现代归类也记载了水元素说。'],
    ['土','土星','《Book T》称这张牌为「宇宙」，将土元素和土星并列。这里沿用韦特–史密斯牌名「世界」。']
  ].forEach(([element,astrology,note],n)=>{
    const sources=[bookPage(n<7?5:n<19?6:7),elements];
    if(n===0||n===12)sources.push(heidrick);
    if(n===8||n===11)sources.push(wenPage(n===8?3:4));
    put(key('m',n),element,astrology,note,sources);
  });

  // Rows in the decan table, grouped by suit. Planets are decan rulers.
  // Chinese glosses condense the Golden Dawn titles. They are not predictions.
  const suits={
    w:{name:'权杖',element:'火',rows:[
      ['白羊座',['火星','太阳','金星'],['主导权','已经确立的力量','工作告成']],
      ['狮子座',['土星','木星','火星'],['纷争','胜利','勇气']],
      ['射手座',['水星','月亮','土星'],['迅疾','强大的力量','重压']]
    ],page:5,anchors:[14,12,13,14],spans:[['天蝎座','射手座'],['双鱼座','白羊座'],['巨蟹座','狮子座']]},
    c:{name:'圣杯',element:'水',rows:[
      ['巨蟹座',['金星','水星','月亮'],['爱','丰盈','混杂的欢愉']],
      ['天蝎座',['火星','太阳','金星'],['喜悦的失落','愉悦','虚幻的成功']],
      ['双鱼座',['土星','木星','火星'],['放下已有的成就','物质上的满足','圆满的成功']]
    ],page:7,anchors:[16,15,15,16],spans:[['水瓶座','双鱼座'],['双子座','巨蟹座'],['天秤座','天蝎座']]},
    s:{name:'宝剑',element:'风',rows:[
      ['天秤座',['月亮','土星','木星'],['重归和平','悲伤','纷争后的休息']],
      ['水瓶座',['金星','水星','月亮'],['挫败','凭努力取得的成果','不稳定的努力']],
      ['双子座',['木星','火星','太阳'],['受限的力量','绝望与残酷','破灭']]
    ],page:8,anchors:[19,17,17,18],spans:[['金牛座','双子座'],['处女座','天秤座'],['摩羯座','水瓶座']]},
    p:{name:'星币',element:'土',rows:[
      ['摩羯座',['木星','火星','太阳'],['协调的变化','物质上的工作','世俗的权力']],
      ['金牛座',['水星','月亮','土星'],['物质上的困难','物质上的成功','未能兑现的成果']],
      ['处女座',['太阳','金星','水星'],['审慎','物质收获','财富']]
    ],page:9,anchors:[21,19,20,20],spans:[['狮子座','处女座'],['射手座','摩羯座'],['白羊座','金牛座']]}
  };
  for(const [prefix,{name,element,rows,page,anchors,spans}] of Object.entries(suits)){
    put(key(prefix,1),element,'元素之根 · '+element,
      '《Book T》把'+name+'王牌称为「'+element+'之力的根源」。四张王牌各对应一种元素，均不单配某个黄道十度区间。',[bookPage(3),wenPage(2)]);
    rows.forEach(([sign,planets,titles],block)=>{
      planets.forEach((planet,i)=>{
        const n=block*3+2+i;
        const pg=['白羊座','金牛座','双子座','巨蟹座'].includes(sign)||(n>=9&&prefix==='c')?5:4;
        const limit=i*10;
        put(key(prefix,n),element,sign+' '+limit+'°–'+(limit+10)+'° · '+planet,
          '《Book T》的称号意为「'+titles[i]+'」。'+planet+'主管'+sign+'的第'+'一二三'[i]+'个十度区间，范围从 '+limit+'° 起，到 '+(limit+10)+'° 前为止。',[bookPage(pg),heidrick]);
      });
    });

    const assign=(rank,astrology,note)=>{
      const otherPage=prefix==='w'&&rank>12?6:prefix==='c'&&rank===11?6:page;
      const sources=[bookPage(anchors[rank-11]),wenPage(otherPage)];
      if(rank===12||rank===14)sources.push(court);
      put(key(prefix,rank),element,astrology,note,sources);
    };
    assign(11,'北天象征分区 · 四分之一区域',
      name+'属'+element+'，侍从的角色元素为土。《Book T》把侍从与公主相配，分给她北天的一片象征区域，没有为她单列三十度黄道区间。');
    const span=i=>spans[i][0]+' 20° 至 '+spans[i][1]+' 20°';
    assign(12,span(0),
      name+'属'+element+'。《Book T》以骑马者为骑士，角色属火，上述区间随骑马者而定。另一种按宫廷位阶对照的版本把骑士配给王子，角色属风，国王则属火。');
    assign(13,span(1),
      name+'属'+element+'，王后的角色元素为水。她的三十度区间横跨'+spans[1][0]+'的最后十度和'+spans[1][1]+'的前二十度。');
    assign(14,span(2),
      name+'属'+element+'。《Book T》在国王牌名下描述乘战车的王子，角色属风，上述区间随王子而定。另一种按宫廷位阶对照的版本把国王配给父王，角色属火，骑士则属风。');
  }
  window.Correspondences=out;
})();
