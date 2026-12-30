/* Ordinary readings only. A position constrains the question. Observable
   behaviour can change the conclusion, including in an otherwise warm hand. */
(function(w){
 'use strict';
 const prompts={
  3:'我卡在了哪里？先改变哪件事才有用？',4:'从当初到现在，哪件事变了？照这样走下去呢？',
  5:'我在两条路之间犹豫，选了以后各要面对什么？',6:'为什么我很想推进，事情却走成了现在这样？',
  7:'我们相处得舒服吗？是哪一边一直在迁就？',8:'我们会更进一步，还是会一直停在现在？',
  9:'我们还有机会复合吗？和好后会不会又回到原点？',10:'这次求职有机会吗？对方会看中我什么？',
  11:'工作推不动，问题出在我这里，还是配合上？',12:'这两份工作，哪一份更适合我长期做？',
  13:'花了这么多时间，为什么成绩还是上不去？',14:'这次考试我准备得怎么样，最容易在哪里丢分？',
  15:'这件事能做成吗？现在还差哪一步？',19:'新的感情机会可能在哪里？怎么知道值得继续了解？',
  20:'对方是客气地回应，还是也想主动靠近我？',22:'留在这里还有成长空间吗？我能带走什么？',
  23:'为什么我们总是配合不到一起？',26:'事情怎么走到今天的，转折可能在哪里？',
  28:'我们想要的是同一种关系吗？',29:'别人眼里的我，和我真正在意的有什么不同？',
  30:'明明彼此都有想法，为什么会停在这里？',34:'我喜欢的人有回应吗？现在适合再靠近一点吗？',
  35:'对方说的和做的对得上吗？什么值得相信？',36:'我想要的，和对方愿意给的差在哪里？',
  37:'重新联系以后，怎样才算真的有机会和好？',38:'继续会有什么代价？分开后最难放下什么？',
  39:'刚闹了矛盾，现在开口会不会更糟？'
 };
 const angles={
  general:'这件事里，我可能忽略了什么？',love:'我们现在算是走近了，还是我想多了？',
  view:'我给对方留下了什么印象？',attitude:'对方对我有好感吗？哪些表现值得当真？',
  future:'照现在这样相处，我们有机会更进一步吗？',career:'最近我在工作上处得怎么样？',
  evaluation:'上司会怎么看我的表现？',colleagues:'和同事合作，哪里最容易有误会？',
  prospects:'这份工作还有上升空间吗？',money:'最近的钱够用吗？哪一笔容易估错？',
  academic:'我学到的东西，换道题还用得上吗？'
 };
 function question(id,l){
  const n=Number(id.slice(2));
  if(n===1)return angles[l];
  if([2,33].includes(n)&&l!=='general')return angles[l];
  if([3,4,5,6,21,26,27,31].includes(n)&&angles[l]&&l!=='general'){
   const aspect={3:'最容易卡在哪里？',4:'接下来会怎么变？',5:'两个选择各有什么不同？',6:'哪些因素分量最重？',21:'三条路分别要看什么？',26:'现在这一幕是怎么来的？',27:'两道难处哪一道更急？',31:'周围的条件会怎样影响结果？'};
   return angles[l]+aspect[n];
  }
  if(l==='general')return prompts[n];
 }
 const paths={
 // A tentative reading, an observation that tests it, and an appropriate invitation.
  试:['有试着靠近的意思，还看不出是不是想长期交往。','兴头过去以后，对方还会不会自己把这件事提起来','从上次都觉得有趣的小事聊起，留一点空间让对方接话。'],
  热:['吸引力有迹可循，热络能维持多久还得再看。','离开热闹的场合，对方还愿不愿单独为你留时间','你也开心就直接表达，不急着把这次见面定成关系的起点。'],
  明:['有机会把关系说清楚，答案也可能只是朋友。','对方有没有正面回应你在意的那件事，之后又照着去做','可以把自己的想法说清楚，也让对方有说不的余地。'],
  合:['有来有回，值得看看双方能不能各往前走一步。','碰到安排不合适时，对方会不会另提一个你也方便的办法','一人定一件事。比如你说哪天有空，地点由对方来提。'],
  行:['对方的行动比场面话更值得留意。','没有你催促的时候，说过的事会不会被办到','挑件彼此本来就想做的事，看看能不能定下时间。'],
  养:['能看见关照，关照是不是出于喜欢还不能定。','当你不再需要帮忙时，对方还会不会特意来找你','先回应那份好意，别用一次很重的回礼给彼此压力。'],
  约:['这段来往有一定稳定性，关系的名字还要双方一起定。','计划临时生变时，两个人是否都愿意为下次作安排','聊聊各自喜欢怎样联系，看看什么频率双方都舒服。'],
  变:['有个重新靠近的窗口，时机变了，心意未必变了。','等这次巧合过去，对方会不会主动创造下一次见面的机会','机会合适就聊聊近况，不沿用上一次见面时的默契。'],
  界:['如果对方已划出界限，就先把这份分寸当真。','对方是否主动说出哪种相处方式让自己舒服','先讲清自己能接受的距离，对方划出的线也同样有效。'],
  等:['眼下还读不出明确的意愿，沉默没有替谁作答。','留出空间以后，对方会不会自己回来把话说完','让话停在这里，等双方都想继续时再谈。'],
  退:['目前更像在退开，先别把疏远理解成欲擒故纵。','在没有追问的情况下，对方是否主动重启联系','给彼此一段安静的时间，先照顾自己的安排。'],
  累:['看起来有些吃力，联系减少的原因还不能断定。','压力小一点的时候，联系有没有自然恢复','先减掉一件勉强自己撑着的事，不靠额外付出来换回应。'],
  雾:['如果对方说得含糊，先别按自己期待的意思理解。','同一个问题换个时间再碰到，对方的说法和做法能否对上','只确认一句最容易误会的话，听听对方原本想表达什么。'],
  散:['当下有动静，暂时还接不成稳定的来往。','临时起意过后，有没有人愿意把没落地的安排接下去','没有约定的时间留给自己，不为一句可能的邀约空出一整天。'],
  岔:['你们对亲近的理解可能有差别，眼下还不能默认彼此同意。','说起同一件具体的事，两个人理解的约定是不是相同','把分歧缩到一件小事，先听完双方各自想怎么做。'],
  压:['有人在决定节奏，先看另一方还能不能自在地说不。','一方拒绝后，另一方能不能停下来并尊重这次选择','如果说不都很难，先和信得过的人商量怎样保护自己的界限。']
 };
 const shape=x=>w.PocketMotifs[x.card.id][x.dir==='upright'?1:2];
 const path=x=>paths[shape(x)];
 const voice=x=>w.PocketVoices[x.card.id][Number(x.dir==='reversed')];
 const picture=x=>w.PocketMotifs[x.card.id][0];
 const proof=x=>picture(x)+(x.dir==='reversed'?'逆位时，另一种可能是，'+x.entry.state+'。':'');
 const is=(x,kinds)=>kinds.includes(shape(x));
 // Does the second card strengthen, restrict or reframe the first?
 function relation(a,b){
  if(is(b,'压')||is(a,'压'))return '如果只有顺着一方才能保持亲近，这份亲近就很难说明两个人都乐意。能不能安心地拒绝一次，比多见几面更有分量。';
  if(is(b,'退界'))return is(a,'行热试合约')?'你越想借一次靠近看清心意，对方越可能把它当成需要防守的压力。退后一步，反倒能看出哪些联系是对方自己想维持的。':'两边都留着距离时，很难分辨是各自需要空间，还是一边在等另一边。先尊重已经讲明的界限。';
  if(is(b,'雾岔散'))return is(a,'明约合行')?'如果你在等一个明确的答复，一句「我也喜欢和你在一起」可能听起来像是答应了。可喜欢一起相处和想要确立关系，分量差得很远。贸然按最亲近的那种去安排下一步，容易让双方都觉得对方变了卦。':'两个人可能都在猜对方没说完的话。一次聊得投机可以是真的，可你们给这次交谈的分量可能完全不同。';
  if(is(b,'累等'))return is(a,'养行合')?'你多做一点能让联系维持下去，也会让人更难看出对方主动愿意做多少。留下一件小事不代办，答案反而清楚。':'等待本身给不了答案。对方有没有意愿、眼下有没有余力，是两道不同的问题。';
  if(is(b,'变'))return '就算这一次比以前顺利，也可能只是见面的条件变好了。把这层便利拿掉再想一想，谁还愿意为下一次挪出时间？';
  if(is(a,'退界等累雾岔压'))return '你有顾虑时，对方即使做了一点表示，也可能把你的谨慎理解成不想继续。你可以说清舒服的节奏，保留自己的选择。';
  if(is(b,'明'))return '能谈关系是一种进展。可愿意谈，也包括愿意说明只想做朋友。听清对方给出的答案，比猜对方为什么突然开口重要。';
  if(is(b,'热试'))return '一次气氛很好就足以让人想靠近。要判断有没有进一步的可能，还得看兴致过去以后，是否有人愿意把下一次约定落下来。';
  if(is(b,'养'))return '在需要帮忙时得到照顾很容易让人心动。回到没有人需要照顾的日常，两个人还愿意为彼此留时间，那才多了一层线索。';
  return '如果平时有来有往，最能说明问题的反倒是一次没约成的时候。谁愿意另想办法，谁只是顺口答应？';
 }
 function approach(b,c){
  if(c.key==='s09r')return '先找一位信得过的朋友聊聊，让不安缓一缓。想要安心和想要跟对方在一起，可以分开想。';
  if(is(b,'退界压'))return '先尊重对方已经表达的距离。'+(is(c,'养累等退界压')?path(c)[2]:'等双方都愿意继续来往，再考虑这一步。'+path(c)[2]);
  if(is(c,'退界压等累')||is(b,'等累'))return path(c)[2]+(is(b,'等累')&&!is(c,'退界压等累')?'这一步可以留到两个人都有余力的时候。':'');
  return path(c)[2];
 }
 function crush(a,b,c){
  const [, , , ,signal,reply]=voice(b);
  const guarded=is(b,'退界压等累')||is(c,'退界压等累');
  const contact=guarded||c.key==='s09r'?approach(b,c)+'只有对方主动重启联系、也愿意谈这件事时，再考虑下面的做法。'+reply:
   reply+(shape(b)===shape(c)?'':'只有两个人都想继续时，才往前走这一步。'+path(c)[2]);
  const canMove=guarded?'先缓一缓，给双方留点余地。':is(b,'雾岔散')?'先问清楚，再决定要不要约。':'可以试着靠近一点，留意下一步是不是双方都在走。';
  return {
   headline:path(b)[0]+canMove,
   story:a.name+'里，你盼的是「'+a.ok+'」。'+b.face+'给了一个可以对照的情形。'+signal+c.name+'落在靠近的方式上，提醒你看「'+c.ok+'」。',
   links:[relation(a,b),b.name+'和'+c.name+'要放在一起看。'+(is(b,'退界压')?'即使你很清楚自己想怎么靠近，眼下更重要的是让对方保有不继续的选择。':is(c,'退界压等累')?'对方释放了怎样的信号，和你有没有余力接住这份回应，要分开判断。':shape(b)===shape(c)?'两张牌都指向相近的节奏。能否在日常里重复出现，比一次特别的表现更说明问题。':'如果对方'+b.entry.other+'，有个细节尤其值得留意。'+c.interaction+'？')],
   heading:'你能从这次回应里读到多少',body:[proof(b),'即便看见了「'+b.ok+'」，也只说明那一刻的选择。想不想进一步交往，还是要听本人怎么说。'],
   action:contact,last:'下一次，留意一个细节',closing:path(b)[1]+'？如果对方明确拒绝了，就停在这里。'
  };
 }
 function single(ctx,o,x){
  const {l,n}=ctx,[moment,development,,exam,signal,reply]=voice(x);
  const {entry:t}=x;
  const idea={
   general:[x.core,moment,t.move+'。','这件事哪里有了变化',t.test+'。'],
   love:[t.love+'。','你可以对照这样一次互动。'+signal,'把最近一次让你觉得亲近的事放回当时的场合。'+path(x)[2],'这份亲近能不能延续',development],
   view:['在对方眼里，你可能是个'+t.trait+'的人。','比如，'+t.view+'。','可以问一句「我那天给你的感觉是怎样的？」听对方提起哪个细节，再和你当时的本意对照。','印象能说明多少','一个人觉得你'+t.trait+'，和愿意发展一段关系，是两个问题。要判断后者，得看对方愿不愿意把自己的想法也告诉你。'],
   attitude:[(is(x,'雾等散岔')?'单看联系的次数，还不足以判断对方喜欢你。':'')+path(x)[0],'拿一个场景作对照。'+signal,is(x,'退界压')?'先留出空间。只有对方主动重新联系、愿意聊的时候，才考虑这一步。'+reply:reply,'比猜心意更有用的线索',path(x)[1]+'？如果对方明确说不愿意，就以这个答复为准。'],
   future:[development,'现在的相处里，可能已经有了这样的苗头。'+t.love+'。',path(x)[2],'什么会改变走向','下次再碰到同样的情形，留意'+x.interaction+'。如果做法变了，原来的趋势也会跟着变。'],
   career:[t.work+'。','你可能碰上这样的事。'+t.career+'。',x.step+'。','工作有没有往前走',x.evidence+'？'],
   evaluation:['上司可能最在意你'+x.ability+'。','让这个印象形成的，可能是「'+t.work+'」。','挑一件你亲手处理的事，说清你当时做了哪个决定，问上司最希望保留哪一步。','评价里缺的那块证据',x.evidence+'？有了具体的反馈，才分得清对方在意的是结果还是过程。'],
   colleagues:['你们最容易在「'+x.standard+'」上有不同理解。',t.career+'。','找最近一次交接，双方各自说说当时以为对方会做哪一步。','分歧到底在哪里',x.evidence+'？'],
   prospects:[t.work+'。','下一步能不能多担一部分责任，要看你'+x.ability+'。','下次谈发展时，拿「'+x.standard+'」做例子，问清下一层职责要独立完成什么。','值得争取的变化','如果只是接到更多同样的事，却没有更多决定权，成长的空间可能比看上去小。'],
   money:[t.money+'。','眼下最值得核实的是，'+x.check+'。',x.step+'。','哪些钱能算进去','把已经到账的和仍在等的分开，再看原来的安排是否还成立。'],
   academic:[t.study+'。','放到下一次独立答题时，可能是这样。'+exam,x.step+'。','懂了和能用之间','把例子盖住，拿一道问法不同的题试一遍。第一次停住的地方，往往比最后的分数更有用。']
  }[l];
  if(!idea)return;
  const [title,example,step,last,closing]=idea;
  if(n===18){
   // The established yes/no vote is the only verdict. Add a topic-specific
   // condition without inferring a second vote from positive imagery.
   o.links.push((l==='general'?moment:title)+(l==='general'?'':'如果现实里没有这个前提，先别按这个倾向下决定。'));
   o.depth.body.push(proof(x));
   return;
  }
  o.headline=title;
  o.story=example;
  o.links=[proof(x)];
  o.depth.heading={view:'你表现出来的和你心里想的',attitude:'什么容易被误读',future:'这段关系的转折点',love:'相处里的另一面',career:'真正影响工作的地方',academic:'容易漏掉的那一步'}[l]||'还有一面值得看';
  o.depth.body=[l==='view'?'如果你只是因为当时的处境才那样做，对方看到的可能只是那一面。你当时面对的是怎样的局面？'+moment:l==='attitude'?'就算对方'+t.other+'，也可能只是出于当时的需要。一次回应还不能替代对方亲口表达的意愿。':l==='general'?x.m.obstacle:moment];
  o.action=step;
  o.depth.last=last;
  o.depth.closing=closing;
  // Keep the evidence about the two people in the question. The picture
  // supports uncertainty, not the existence of an outside adviser.
  if(l==='attitude'&&x.key==='s02r'){
   o.links=['牌上的人蒙着眼，把两把剑交叉在胸前。倒过来看，原来勉强维持的平衡可能松动了。两个人终于肯聊起这件事，也就有机会发现彼此的想法并不一样。'];
   o.depth.body=['你可以回想一下，最近多出来的联系是谁先发起的？如果一直是你在约，对方愿意接话，这说明你们聊得来。对方也主动约你，才多了一层想见面的意思。'];
   o.positions[0].lead='放在好感这个问题里，要分清愿意继续聊、愿意单独见面和想成为伴侣。前一步有了回应，后一步仍要听对方怎么说。';
   o.depth.closing='如果对方说「我也想见你」，你们说的是朋友小聚，还是一次约会？对方明确说只想做朋友，就尊重这个答案。';
  }
  // Avoid repeating an example in the answer, the role and its notes.
  if(l==='career')o.depth.positions[0]=o.depth.positions[0].filter(v=>v.label!=='一种可能的工作情境');
  const p=o.positions[0];
  if(l==='general')p.lead='放到眼下，值得留意的是「'+x.risk+'」。'+t.state+'。';
  else if(l==='love')p.lead=t.love+'。'+path(x)[0]+'再看'+x.interaction+'。';
  else if(l==='view')p.lead='对方可能觉得'+t.view+'。这个印象容易从「'+x.ok+'」这样的片段里形成。';
  else if(l==='money')p.lead='这张牌牵涉的是'+x.issue+'。影响收支的，可能正是「'+t.state+'」这一点。';
  else if(l==='academic')p.lead='你在学习时可能遇到「'+t.study+'」这样的情形。需要分辨的是，'+x.check+'。';
  else if(l==='future')p.lead='如果「'+x.ok+'」逐渐变得稳定，就有推进的余地。若反复出现的却是「'+x.risk+'」，先弄清实际改变了什么。'+t.love+'。';
  p.text=p.lead;
 }
 // A particular role changes what counts as supporting evidence. On an
 // unpositioned spread the decisive contrast is invariant to display order.
 function romance(ctx,o,ranked){
  const {l,n,xs,free}=ctx;
  const [a,b,c,d,e]=free?ranked:xs;
  const trend=xs.at(-1);
  if(n===34)return;
  if(n===9||n===37)return reconcile(ctx,o);
  if(free){
   const evidence=[a,b,c,d,e].filter(Boolean);
   const caution=evidence.find(x=>is(x,'退压界'))||evidence.find(x=>is(x,'雾岔累等散'))||c;
   const other=evidence.find(x=>x!==caution);
   if(l==='view'){
    o.depth.body.push('对方可能是从一个小动作开始有这种印象的。比如，'+c.entry.view+'。这里说的是你给人的感觉，不能据此推断好感。');
   }else if(l==='attitude'){
    if(!xs.some(x=>x.key==='w10')){
     o.headline=path(caution)[0];
     o.links=[relation(other,caution),...o.links.slice(1)];
     o.action=is(caution,'退压界')?'先停下追问。只有对方主动重新联系，并且愿意谈时，再考虑这件事。'+voice(caution)[5]:voice(caution)[5];
     o.depth.closing=path(caution)[1]+'？如果对方已表示不想继续，就尊重这个答复。';
    }
    o.depth.body.push('拿'+caution.name+'对照一个可能的场景。'+voice(caution)[4]);
   }else if(l==='future'){
    o.headline=voice(caution)[1];o.links=[relation(other,caution),...o.links.slice(1)];
    o.action=path(caution)[2];o.depth.closing='决定走向的一个问题是，'+path(other)[1]+'？';
   }else{
    o.headline=path(caution)[0];
    o.links=[relation(other,caution),...o.links.slice(1)];
    o.action='从你们最近共同安排的一件小事开始。'+path(caution)[2];o.depth.closing='下一次相处时，可以留意'+other.interaction+'。';
   }
   return;
  }
  if(n===3){
   const move=l==='view'?'你可以说说当时的本意，再听对方是怎么理解的。':l==='attitude'?voice(b)[5]:path(b)[2];
   o.headline=({view:'对方可能觉得你'+a.entry.trait+'，但有一处容易看偏。',attitude:path(a)[0],future:voice(a)[1],love:a.entry.love+'。'})[l];
   o.story=a.face+'里，'+a.state+'。'+b.face+'落在阻碍上。'+(l==='view'?'即使对方觉得'+b.entry.view+'，也可能只看见了当时的反应。':l==='attitude'?'有一种表现容易让人拿不准。'+voice(b)[4]:'当「'+b.risk+'」反复出现，两个人就很难再往前走。');
   o.links=[relation(a,b),c.name+'给出的办法，是让「'+c.ok+'」有机会发生。'+proof(c)];
   o.depth.heading='把这三张牌放回同一次相处里';
   o.depth.body=['如果当时的情况是「'+b.entry.love+'」，试着换一个角度想。'+(l==='view'?'对方知道你为什么那样做吗？':l==='future'?voice(b)[1]:path(b)[0])];
   const coreCase=a.key==='w07'&&b.key==='w05'&&c.key==='p03';
   if(!coreCase)o.action=move+(shape(b)===shape(c)?'':'如果你们都想再谈，'+path(c)[2]);
   o.depth.closing=path(b)[1]+'？如果连这一点都没有改变，先别忙着判断关系已经好转。';
   return;
  }
  if([7,20,35,36,28,8,30,38,39,19].includes(n)){
   const them=n===30?a:b;
   const dynamic=[8,19].includes(n)?d:[38,39].includes(n)?a:c;
   const current=dynamic.entry.love+'。';
   const situation=voice(them)[4], how=voice(them)[5],shift=voice(trend)[1];

   const decision={
    7:()=>[path(c)[0],'你在意的是「'+a.ok+'」。再看对方，可能有过这样的时刻。'+situation,'相处中谁在迁就','你们的互动可能是这样。'+current,'如果你少做一件平常都由你做的事，接下来会怎样？'+path(c)[2]],
    8:()=>[shift,'从前，'+c.entry.love+'。到了现在，'+current,'从那时到现在，变在哪里','你盼的是「'+a.ok+'」。关于对方，有个比口头表态更具体的线索。'+situation,path(d)[2]],

    19:()=>['遇到让你留意的人，关系可能从这样的接触开始。'+c.q.meeting,'你现在看重「'+a.ok+'」。让你心动的，可能是这样的人。'+situation,'相识以后，看两个人怎样单独相处',current+shift,path(d)[2]],
    20:()=>[path(b)[0],'你想确认的是「'+a.ok+'」。有个细节可以拿来对照。'+situation,'当时的回应和之后的主动','你们平常相处，可能是「'+c.entry.love+'」。把那一次回应放回日常，才看得出它特别在哪里。',how],
    28:()=>['你盼着「'+a.ok+'」，对方可能更在意「'+b.ok+'」。','你们现在的相处里，'+current,'两份期待能走到一起吗',shift,'可以从下一次见面说起，各自说说最想怎样度过。'+path(c)[2]],
    30:()=>['影响走向的不光是心意，眼前还隔着「'+c.risk+'」。','你这一边看重「'+b.ok+'」。另一边只能从表现来推想。比如，'+situation,'两个人之外还有哪些条件',d.q.environment+shift,path(c)[2]],
    35:()=>[path(b)[0],'表面上，也许出现过这一幕。'+voice(a)[4]+'更值得留意的是，换个场合时有没有这样的表现。'+situation,'说到与做到之间','落差常常出现在日常里。'+current+'如果和说过的话不一致，先问清发生了什么。',how],
    36:()=>['你想要「'+a.ok+'」，对方可能在意「'+b.ok+'」。','把需要说成一件日常小事，你们就能看出差别。比如，'+current,'能不能找到彼此都舒服的方式','对方有没有这种需要，可以从一个细节谈起。'+situation,path(c)[2]],

    38:()=>['选择留下，要面对「'+c.risk+'」。选择离开，需要时间安顿失去的部分。','眼下，'+current+'最难处理的地方在「'+b.risk+'」。','留下与分开，各有什么代价','如果继续，'+voice(c)[1]+'如果分开，'+d.q.afterSeparation,'先想清哪件事再发生一次你会很难承受，再看彼此有没有意愿改变它。'+path(b)[2]],
    39:()=>[is(b,'压界退累')?'先暂停争论，给双方一个能安心停下来的空间。':'先把这次矛盾缩到一件能说清楚的事。','刚才的局面可能是这样。'+current+'真正刺痛人的地方，可能和「'+b.risk+'」有关。','这次还可以依靠什么','如果曾有「'+c.ok+'」的时刻，回忆那一次两个人是怎样把话接下去的。',path(d)[2]]
   }[n]();
   const [answer,story,title,body,step]=decision;
   Object.assign(o,{headline:answer,story,action:step,links:[relation(n===30?b:a,them),proof(them)]});
   Object.assign(o.depth,{heading:title,body:[body],last:'下一次相处时',closing:path([37,38,39].includes(n)?c:them)[1]+'？'+('如果现实和推测不一致，以对方实际表达的意思为准。')});
  }
 }
 // Each column compares what a past pattern enabled with the present
 // constraint. The forecast stays conditional on both.
 const handles={
  试:['先试一小步','眼前的尝试能不能得到一次真实反馈','拿一个从没做过的任务，讲清你会先问谁、第一步怎样试','完整做一道没见过的新题，圈出第一处拿不准的条件'],
  行:['让约定兑现','说好的事有没有按时发生','举一个你从接手做到收尾的例子，点出当初答应的期限','计时独立做完一小组题，把来不及做的和不会做的分开'],
  练:['检查做过的那一步','同一处疏漏还会不会出现','拿一个改过两次的成果，讲清第二次为什么比第一次好','隔一天再做同类变式，看看上次失分的地方有没有改掉'],
  辨:['把依据问清楚','缺少的信息是否拿到了','请对方举例说明入职后怎样算做得好，再对照自己做过的事','先划出题目让你求什么，再看每个条件分别用在哪里'],
  说:['把要求说具体','同一件事，双方理解的条件是否一致','用两句话说清岗位最难的事，请对方补充遗漏','用自己的话讲一遍理由，再对照评分点看少了哪一步'],
  合:['留出相互配合的余地','分工之后有没有人接住下一步','举一次分工的例子，说明自己具体承担了哪一步，成果如何被接手','和同伴各自解一次同一道题，找出两种解法第一次分开的地方'],
  守:['分清哪些不能让','最重要的一项条件有没有保住','先核实那条不能让步的条件，再谈可以商量的部分','把一段最不容易受打扰的时间留给薄弱题型，做完再看消息'],
  停:['给等待一个期限','等来的消息是不是足以改变决定','按对方说好的时间确认一次进度，同时保留别的面试机会','给卡住的题留个标记，整卷做完再回来查它缺哪一步'],
  养:['留够持续投入的余力','忙起来后还能不能稳定做到','向未来的同事了解一次正常的工作日，再比较自己能否长期适应','把练习拆到几天里，最后一次不翻答案，看能否从头做到尾'],
  变:['按新条件重算','原先的条件有没有变','再确认岗位为什么空出来、实际由谁带，有没有改过职责','给旧题换一个条件，看看原来的办法在哪一步不再成立'],
  调:['给不同要求排个先后','两项要求撞在一起时谁先让路','问清两项任务同时到期时谁定先后，举个你处理冲突的例子','按分值和耗时重新排一次顺序，看看能不能把会做的分拿全'],
  收:['把旧问题收好尾','原先最费力的那一步是否已经结束','把上一段经历为什么结束、下一份工作想保留什么说清楚','只回看最后两次都出错的那一类，重新做出完整过程']
 };
 // Corroborating evidence for a job application and a transfer exercise for
 // an exam. These describe different risks even for cards of the same theme.
 const verification={
  试:['把最接近岗位的小作品带到下一轮','对方是否愿意给一次试做的机会','先做一道从未见过的新题，再回去补知识点'],
  行:['主动约清下一次沟通的时间','双方约定的下一步有没有如期发生','完整计时一遍，把想法变成能得分的步骤'],
  热:['趁对方还记得谈话细节，补充一个当时提到的成果','热情的评价之后，有没有人负责跟进','先做最有把握的一组，给容易看漏的条件留一点检查时间'],
  明:['用一句话复述你理解的岗位难题，请对方纠正','你和面试官说的工作重点是不是同一件事','把题目改写成一句问话，再逐条核对条件'],
  合:['挑一个与人配合的例子，说明自己独立解决的那部分','未来一起工作的人是否也认可这套分工','先自己解一遍，再对照同伴的另一种思路'],
  约:['向对方确认负责范围和具体到岗安排','谈好的条件有没有出现在正式通知里','照考试规定的时间和材料做一次完整模拟'],
  养:['问问入职前几周能获得怎样的带教','入职后的支持有没有具体的人和时间','把练习分两天做，第二天先凭记忆还原关键一步'],
  变:['一有新安排，就问清这轮空缺为何出现、谁来拍板','空缺重新出现之后，有没有排定实际面谈的日期','把两章知识合进同一道新题，先找出它们相接的地方'],
  散:['把口头意向落实到一个跟进日期，到期没消息就继续看其他岗位','对方上次说要做的事有没有下文','暂时只练一个题型，做完再换，找出最容易跳步的地方'],
  岔:['如果同一环节反复重来，先问清卡在谁的决定上，再给等待设个期限','不同轮次的面试官有没有给出一致的职责和时间表','找两道只差一个条件的题，判断从哪一步起必须换办法'],
  雾:['把还没说准的职责挑一条，问对方最近实际在做什么','原先模糊的要求能不能用一个具体例子讲清楚','把题目明确给出的信息和自己默认的前提分开再算'],
  界:['先说清最在意的一项条件，再决定是否接下一轮','提出边界后，对方有没有给你考虑和协商的空间','给最难的一题设个停笔时间，先把能拿到的分拿稳'],
  等:['等到约定日期再跟进一次，期间继续面试','等待期间有没有收到足以改变选择的新资料','隔一晚再独立解一次，看看还会不会卡在同一处'],
  退:['确认这个岗位是否仍在招，同时把时间分给其他机会','流程暂停后，对方是否明确重启了下一步','先停下没有反馈的刷题，弄明白一道旧错题再换新题'],
  累:['向未来的同事打听一个真实工作日，再比较自己能长期承受多少','原来堆在一个人身上的工作有没有人能分担','把计时练习拆成两段，比较前后半段失分的差别'],
  压:['问清任务互相冲突时谁有权调整优先级','你将承担的责任有没有相应的决定权','先跳过最容易让自己慌乱的一题，留到第二遍再看']
 };
 function timeline(ctx,o,bridge){
  const {xs,n,field,l}=ctx,[a,b,c]=xs;
  const job=n===10,exam=n===14;
  const check=handles[c.theme][1];
  const [interview,confirmed,quiz]=verification[shape(c)];
  const early=job?a.entry.work:exam?a.entry.study:a.state;
  const current=job?b.entry.work:exam?b.entry.study:b.state;
  const opening=is(c,'试行合养约热明');
  if(job||exam){
   const t=o.positions;
   t[0].lead=t[0].text=(job?'你可以带进这场面试的一段经历是，':'回头看你原来的准备方式，')+early+'。'+(job?'能讲清当时你做了哪一次取舍，这段经历才有说服力。':'它会影响你更愿意练哪一种题。');
   if(exam)t[1].lead=t[1].text='对照最近一次练习，是否有过这样的情况？'+current+'。'+handles[b.theme][3]+'。';
   if(job)t[2].lead=t[2].text='下一轮可能需要回应「'+c.entry.work+'」这样的局面。可以具体想想，'+c.evidence+'？';
  }
  const conditional=job?voice(c)[2]:exam?voice(c)[3]:field==='love'&&['love','future'].includes(l)?voice(c)[1]:field==='general'||field==='life'?voice(c)[0]:c.state+'。';
  const answer=job?(opening?'值得继续争取。':is(c,'变')?'这次有转机，先看机会能不能落实。':'这个机会还有一个地方要问清。')+conditional:
   exam?conditional:n===15?(opening?'有往前走的条件。':'现在还不适合断言结果。')+conditional:conditional;
  o.headline=answer;
  o.story='先对照一种可能的经历。'+a.name+'里，'+early+'。到了'+b.name+'，要看眼下有没有这样的变化。'+current+'。';
  o.depth.last=job?'什么时候才算有了进展':exam?'再试一次时':'什么会改变这个判断';
  if(!job&&!exam){
   o.links=[field==='love'?relation(a,b):bridge(a,b,field),c.face+'让判断多了一层条件。'+proof(c)];
   o.depth.heading='从现在到下一步';
   o.depth.body=[field==='love'?relation(b,c):bridge(b,c,field)];
   o.action=field==='love'?path(c)[2]:c.step+'。';
   o.depth.closing=field==='love'?path(c)[1]+'？':check+'？'+c.entry.test+'。';
   return;
  }
  if(job){
   o.depth.heading='面试时，什么能让人记住你';
   const ended=['s10','m13','c08'].includes(b.key);
   const priorEnd=['s10','m13','c08'].includes(a.key);
   const delay=is(b,'等雾散岔');
   const recover=priorEnd&&!ended;
   o.headline=ended?'先确认岗位是否还在招。后续有机会，不代表已经结束的招聘会重开。':
    (recover?'上一次的结果不决定这一轮。':delay?'眼下还有条件没说准。':is(b,'累压界退')?'眼前的阻力得先解决。':'')+answer;
   o.story='假如之前碰到的是「'+early+'」，现在要看局面有没有变。'+b.face+'让我想到一个可能的情况。'+voice(b)[2];
   o.links=[ended?'把已经结束的机会和下一次机会分开看。'+a.name+'可能留下了经验，'+b.name+'提示眼前这条路有走到尽头的可能。':
    is(b,'热')?a.name+'让我留意你'+a.ability+'。'+b.name+'让成果更容易被看见，可面试官怎么知道你亲自做了哪一步？如果只讲最后的成绩，对方可能只记住了整个团队。':
    '如果说'+a.name+'关乎你'+a.ability+'，那么'+b.name+'会让面试官多问一句。'+b.evidence+'？',
    c.face+'给出的线索是有条件的。'+picture(c)+(ended?'放到下一次应聘里，'+conditional:'能不能往前走，还要看「'+c.standard+'」。')];
   o.depth.body=['举例时，选一次亲自应对过的难处，比如「'+early+'」。当时你做了哪个关键决定，结果又怎么验证？让这段经历对得上对方真正要解决的问题。'];
   o.action=ended?'如果收到明确的终止通知，就停止跟进这轮流程，把可核实的成绩用于下一份申请。':(delay?'先核实现在还缺哪一项条件。':recover?'换到这次机会，先说明你从上一段经历里学到了什么。':is(b,'累压界退')?'先确认能得到哪些支持，不要在压力下立刻答应。':'')+interview+'。';
   o.depth.closing=ended?'有没有一份新的邀请，明确了岗位、负责人和时间？没收到之前，不把原先的肯定当成录用。':(delay?'原来搁着的问题有明确答复了吗？':recover?'这次的条件与上次相比，哪一点真的变了？':'')+confirmed+'？这比一句肯定更有分量。收到正式结果之前，保留其他选择。';
   const t=o.positions;
   t[1].lead=t[1].text='眼下要留意「'+current+'」这种局面。'+(ended?'先确定招聘还在进行，还是已经收到明确的结束通知。':'面试中可以特别留意对方是否追问「'+b.standard+'」。');
   if(ended)t[2].lead=t[2].text='把这张牌读作下次求职能用的方向。'+c.entry.work+'。它不能替已经关闭的岗位改写招聘结果。';
  }
  if(exam){
   const practice=handles[b.theme][3];
   const examTasks={试:'试一道新题',行:'按时答完',练:'查清错在哪一步',辨:'抓住题目条件',说:'交代推导过程',合:'独立还原思路',守:'稳住能拿到的分',停:'给卡住的题设时限',养:'隔天独立作答',变:'辨认变式',调:'分配答题时间',收:'把旧错题重新做通'};
   const risk=is(b,'等累压退岔散雾');
   const first=examTasks[b.theme];
   const concern=shape(b)==='退'?'上一道失手，最怕把挫败感带进下一道。':shape(b)==='累'?'精力不够时，要防的是会做的题也丢分。':shape(b)==='雾'?'眼前更容易丢在读题和取舍上。':risk?'眼前更要留心被一道卡住的题拖乱节奏。':is(b,'热明行')?'思路有了，别省掉拿分的步骤。':'临场发挥还要看平时的方法能不能迁移。';
   o.headline=concern+conditional;
   o.links=[a.name+'里，先前的经验可能有这样一面。'+voice(a)[3]+b.name+'再把注意力拉回现在。'+voice(b)[3],
     c.face+'值得细看。'+picture(c)+(c.theme==='变'?'题目换了问法，熟悉的解法却会先跳出来。条件一变，原本能用的那一步还成立吗？':'放到考试里，这提醒你要'+examTasks[c.theme]+'。')];
   o.depth.heading='怎样知道这次真的会了';
   o.depth.body=['我会把检验放在「'+first+'」这一步。把已经看过解析的原题和条件改变的新题放在一起，比一比自己哪一步需要翻回去看。'];
   o.action=practice+'。'+(practice===quiz?'再做一道换过条件的新题，独立讲清每一步。':quiz+'。');
   const selfCheck={试:'换一道从没见过的题，能不能独立找到起点',行:'限时交卷时，步骤是否仍然完整',热:'最熟悉的一类题还有没有看漏条件',明:'题目的已知、所求和限制，能不能各用一句话说清',合:'拿掉同伴的提示，自己还能走到结论吗',约:'严格按规定的材料和时间，还能不能做完',养:'隔一天再试，关键的一步还能不能想起来',变:'换成跨章节的综合题，能不能看出知识点的联系',散:'同一类小题里，跳步丢分的次数是否下降',岔:'改动的那个条件，会不会让原来的办法失效',雾:'有没有把自己默认的前提当成题目给的条件',界:'遇到难题，能不能及时留出时间去拿别的分',等:'没有刚看过的答案，第二天还会不会停在原处',退:'同一类错题里，能不能指出第一次走偏的那一步',累:'在最后几道题上，失分会不会突然变多',压:'碰到一道完全不会的题，能不能稳住下一道的节奏'};
   o.depth.closing='先看「'+first+'」这一步。'+selfCheck[shape(c)]+'？如果只记得原题的选项，就回到最先说不清的一步。';
   o.positions[2].lead=o.positions[2].text='放到考场上，要特别留心「'+examTasks[c.theme]+'」。'+voice(c)[3];
  }
 }
 // An old fault, today's contact and the later trend are different kinds
 // of evidence. A future card can qualify, never validate, a repair.
 const repair={
  试:['先对照当初谁想试、谁还没答应的那件事。','两个人有没有在不勉强的情况下自己说愿意'],
  行:['把上次没做到的约定挑一件出来，各自说清这次能承担什么。','有人说要改变后，这件事是否真的做到了'],
  明:['重谈当初结束谈话的那句话，分别说说当时听成了什么。','双方能不能听完解释再下判断'],
  热:['回想热情消退以后，彼此还愿意做哪些日常小事。','兴致过去以后，联系有没有继续'],
  合:['谈谈上次究竟是谁在维持联系，哪一部分能换另一方来承担。','少了一方的张罗，另一方还会不会主动接住'],
  约:['把过去默认的约定说出来，各自确认还愿意保留哪些。','安排生变时，双方能否协商新约定'],
  养:['找出当初总由一方照料另一方的时刻，商量如何轮换。','付出较多的人能不能安心地说自己也需要照顾'],
  变:['先核清上一次变故或争执里，双方以为对方作了什么承诺。','计划突然改变时，有没有人愿意第一时间解释、重谈安排'],
  散:['挑一次突然失联或计划落空的经历，问清当时双方各自等的是什么。','下次临时有事，能不能给出明确答复'],
  岔:['把双方上次谈不拢的那件事拿出来，各自说一条可以让步、一条不能让步的条件。','重遇分歧时，能不能找出双方都接受的做法'],
  雾:['把亲眼见到的事和后来猜测的动机分开，只向本人确认前一部分。','说法前后不同时，能否给出彼此理解的解释'],
  界:['想想上次说出界限后发生了什么，不必拿一次让步换复合。','一方不想继续时，另一方能不能当场停下'],
  等:['确认上次搁置的事有没有新答案。如果仍然没有，不妨暂时保留距离。','再次停下来时，等待有没有带来新信息'],
  退:['先尊重分开时说过的距离。双方都想恢复联系，再谈当时为什么要离开。','重新见面是双方都愿意，还是一方反复请求的结果'],
  累:['先谈当初让人最累的一件事，确认这次谁能少承担一点。','压力回来的时候，原来那个人是否还得独自扛下全部'],
  压:['先看一次拒绝能不能被尊重。如果说不以后仍被逼着解释、让步，先保护自己的界限。','你说不的时候，对方能否停止施压']
 };
 function reconcile(ctx,o){
  const {n,xs}=ctx,[a,b,c,d,e]=xs;
  const fault=n===9?c:b,now=n===9?d:a,need=n===9?b:c,end=n===9?e:d;
  const [talk,checkpoint]=repair[shape(fault)];
  const pause=is(now,'退界压')||is(need,'退压')||is(end,'压');
  const caution=is(fault,'压界')||is(end,'压界');
  const change=is(end,'变')?'有重新接触的机会，能不能和好还得看上次的问题有没有松动。':
   is(end,'试养合行约热明')?'可以留一点重新了解的余地，先看看彼此能不能换个做法。':'现在还不适合把恢复联系当作和好的信号。';
  o.headline=caution?(is(end,'变')?'有重新接触的机会。先看这一次彼此的界限能不能被尊重，再决定要不要复合。':'先看这一次能否尊重彼此的选择。仅仅恢复联系，还不足以判断适不适合复合。'):
   pause?'先留出距离。双方都自愿恢复联系，才谈得上修复。':change;
  o.story='就算分开后重新说上话，也可能只是熟悉感回来了。'+fault.face+'让我在意的是，过去有没有出现过「'+fault.entry.love+'」这样的情形？如果有，原先的难处可能和「'+fault.risk+'」有关。';
  o.links=[now.name+'说的是目前的相处。比如，'+now.entry.love+'。'+(is(now,'等雾岔')?'这样的联系能维持下去，也可能一直绕开真正谈不拢的事。':'眼前能相处，并不说明旧的分歧已经处理好。'),
   end.name+'放在后续方向上，要多看一层。'+picture(end)+voice(end)[1]];
  o.depth.heading='上次分开的原因，这一次有变化吗？';
  o.depth.body=[n===9?'你或许盼着「'+a.ok+'」。对方这一边，可以留意对方是否真的愿意把过去的事说开。比如，'+voice(b)[4]+'如果愿意再见，却仍然不愿谈当初分开的原因，先把这次见面当作恢复联系。':
   c.name+'放在修复条件上，我会留意有没有这样的改变。'+c.ok+'。'+(is(c,'养')?'谁受了伤，谁才有权说那件事有没有过去。一句道歉不能替对方决定已经原谅。':'这要在下一次遇见相同难题时才看得出来。')];
  o.action=(pause?'先照顾好自己的界限，不必主动联系。':'')+'只有双方都愿意谈时，才适合做这一步。'+talk;
  o.depth.last='判断这次有没有不同';
  o.depth.closing=checkpoint+'？'+(is(end,'压')?'如果一靠近又得牺牲自己的选择来换安心，短暂的热络反而遮住了原来的委屈。':is(end,'变')?'如果只有见面的机会变了，遇到冲突时的处理方式照旧，先别急着恢复原来的关系。':'要是只能在气氛好时答应，等到分歧重来就做不到，先保留各自的空间。')+'对方已经拒绝，就以这次答复为准。';
 }
 const checks={
  试:'先前只停在想象里的事，有没有经过一次实际试验',行:'冲得很快的那一步，有没有带来可确认的结果',热:'当时热烈的回应有没有变成持续的行动',
  明:'最影响决定的分歧，能不能被一句清楚的话说出来',合:'原来需要相互配合的那一步，是不是有人真正接下来了',约:'原来默认的条件，现在能不能一条条确认',
  养:'长期在花力气的地方，是否也得到了一点补充',变:'原来依赖的条件变了以后，是否已经找到替代办法',散:'同时摊开的几件事里，是否有一件真正完成了',
  岔:'能不能排除一条不合适的路，并说清排除它的依据',雾:'有没有核实一条原来只凭猜测的信息，或排除一个不现实的选项',界:'有没有分清必须守住的部分和可以调整的部分',
  等:'这次等待有没有换来新信息，足以让你作一个决定',退:'有没有停止对已经结束的事继续投入',累:'负担有没有实际减少，最重要的事是否重新有了时间',压:'原先难以拒绝的要求，现在能不能说不'
 };
 function obstacle(a,b,c,o){
  if(b.key==='c07'){
   o.headline='眼下缺的是筛掉选项的理由。再多一种可能，反而要多分一份心。';
   o.links=[a.name+'说的是「'+a.entry.state+'」。'+b.name+'里，每只杯子装着不同的可能，却都还在云上。现在花在比较上的心力，可能已经挤掉了验证的时间。',
    c.name+'给出的方向是「'+c.ok+'」。'+(is(c,'等')?'停一下的用处，是换个标准看手里的选择。等到另一个看起来更好的选项出现，只会把难题再推远一点。':picture(c))];
  }
  if(!['w05','w07'].includes(b.key)&&/^阻力开始松动/.test(o.headline))o.headline='眼下卡住的地方，可能在于「'+b.risk+'」。';
  if(!['w05','w07','c04r','p07'].includes(b.key)){
   o.depth.closing='原来要防的是「'+b.risk+'」。'+checks[shape(b)]+'？再对照一个细节。'+c.entry.test+'。';
  }
 }
 function unplaced(hand,o){
  // A free hand can contain several instances of the same motif.
  // Resolve ties by card identity. Keep display order and the record intact.
  const xs=hand.slice().sort((a,b)=>a.key.localeCompare(b.key));
  // Reciprocity and continuity are two different claims. Let the
  // remaining cards test the connection without assigning fixed places.
  const mutual=xs.find(x=>x.key==='c02');
  const steady=xs.find(x=>is(x,'约'));
  if(mutual&&steady&&xs.every(x=>is(x,'合约养热'))){
   const rest=xs.filter(x=>x!==mutual&&x!==steady);
   o.headline='能接住彼此的心意，还要看日常的选择能不能合拍。';
   o.story=mutual.name+'里，'+picture(mutual)+steady.name+'把目光放得更远。'+picture(steady);
   o.links=['一次愉快的回应能说明当下有默契。等到各自的安排发生冲突，还愿不愿意为同一件事留出时间，才看得出这份默契有多稳。',
     ...rest.map(x=>x.face+'还给了一个线索。'+picture(x))];
   o.depth.heading='值得多看一眼的细节';
   o.depth.body=rest.map(x=>x.key==='m06'?'恋人把问题放在选择上。两个人都愿意让对方开心，和两个人各自说出想要什么、再商量怎么兼顾，是两种不同的默契。':x.name+'给了一个可以对照的情形。比如，'+x.entry.test+'。');
   const joint=rest.some(x=>x.key==='p03'), choice=rest.some(x=>x.key==='m06');
   o.action=joint?'挑一件需要一起完成的小事，先各自说说怎样才算做好，再商量谁来接哪一步。':
    choice?'两人各自说一件最想保留的安排，看看下次时间撞在一起，怎样才能给彼此都留出余地。':
    '从一件双方都愿意做的小事开始，各自说说能做到哪一步，约好下次怎样配合。';
   o.depth.closing=joint?'两部分接到一起时，彼此说的「做好了」是同一个意思吗？如果双方能一起调整做法，才说明最初谈好的标准真的管用。':
    '等到原先的安排有变，双方还会一起另想办法吗？如果总是同一个人在迁就，就先别把一次合拍当成长久的共识。';
   return;
  }
  const fog=xs.find(x=>is(x,'雾')),repeat=xs.find(x=>is(x,'累')),exit=xs.find(x=>is(x,'退'));
  if(fog&&repeat&&exit){
   o.headline='继续花力气，会带来新的答案吗？先分清看不清方向和已经不值得继续。';
   o.story=fog.name+'里，'+voice(fog)[0]+repeat.name+'又提醒你，'+voice(repeat)[0];
   o.links=[exit.name+'让「停下来」有了另一层意思。'+picture(exit)+'如果每次重来都缺同一条信息，坚持就只是在重复原来的困局。'];
   o.depth.heading='什么情况下值得再试一次';
   o.depth.body=['有新条件能验证原来的猜测，才值得再投一小份力。只有累积的时间变多，缺口却照旧，就给自己留一个退出的选择。',...xs.filter(x=>![fog,repeat,exit].includes(x)).map(x=>x.face+'带来的另一个条件是「'+x.entry.state+'」。')];
   o.action='先挑出一个反复拿不准的地方。'+fog.entry.move+'。只再试一次，事先定好什么样的结果才值得继续。';
   o.depth.closing='这一次有没有得到原来不知道的事实？如果还是只能靠猜，就不必用更多重复来证明自己已经尽力。';
  }
 }
 function compose(ctx,o,contrast,bridge){
  const {xs,n,field,l,free}=ctx;
  // Personal style and locating lost items have their own evidence.
  if(n===24||n===40)return o;
  const [a,b,c]=xs;
  if(n===1||n===18)single(ctx,o,a);
  else if([4,10,14,15,26].includes(n))timeline(ctx,o,bridge);
  else if(field==='love')romance(ctx,o,free?contrast(xs):null);
  if(free&&field!=='love'){
   const [x,y,z]=contrast(xs);
   if(l==='general'){
    // There is no supplied question. Keep the scene hypothetical and
    // retain the other pair's contribution in a five-card hand.
    o.story=x.face+'和'+y.face+'让人想到这样一种可能。'+voice(x)[0]+voice(y)[0];
    o.links=[x.name+'和'+y.name+'放在一起，'+bridge(x,y,field),z.name+'带来的另一种可能是，'+voice(z)[0],...o.links.slice(1)];
   }else if(l==='academic'){
    o.depth.body.push('如果换到考场上，'+voice(z)[3]);
    o.action=handles[z.theme][3]+'。';
   }else if(l==='money')o.action=y.step+'。再看'+z.check+'。';
   else if(l==='colleagues'||l==='prospects')o.depth.body.push('从你们最近做过的一件事看，'+z.evidence+'？');
  }
  if(n===11||n===13){
   const work=n===11;
   o.action=(work?b.step:handles[b.theme][3])+'。'+(b.theme===c.theme?'接下来看看'+c.check+'。':(work?c.step:handles[c.theme][3])+'。');
   o.depth.closing=work?b.evidence+'？如果这一步仍旧说不清，先别把问题都归给自己。':'用一道没见过的题来检验。'+voice(c)[3];
  }
  if(n===3&&l==='general'){
   obstacle(a,b,c,o);
   o.depth.body=[...o.depth.body, b.name+'之所以会成为阻碍，可以从画面里找个线索。'+picture(b)+(b.key==='w07'?'上次有人提修改时，你有没有还没听清它会不会碰到底线，就先拒绝了？如果已经听完，而对方确实要你放弃事先说好的条件，那就有理由坚持。':'如果「'+b.risk+'」正在发生，'+c.name+'给出的这一步才有针对性。')];
  }
  if(n===5||n===12||n===16||n===21){
   const plans=n===21?xs:xs.slice(3);
   o.depth.body.push('把选择放到同一天来比较。'+plans.map((p,i)=>String.fromCharCode(65+i)+' 要确认的是，'+(field==='career'?p.evidence:field==='love'?path(p)[1]:p.check)+'？').join(''));
  }
  if(n===6||n===27||n===31){
   const end=xs.at(-1);
   const pivot=n===31?xs[4]:b;
   o.links.push('把「'+pivot.slot.label.replace(/^\d+ · /,'')+'」和「'+end.slot.label.replace(/^\d+ · /,'')+'」放在一起看。'+bridge(pivot,end,field)+'尤其要留意'+end.check+'。');
  }
  if([17,22,23,25,29,32].includes(n)){
   const pivot=xs[n===22?3:n===29?2:n===17?0:1];
   o.depth.body.push('再看'+pivot.name+'。'+picture(pivot)+(n===22?'如果你最在意未来的发展，有个问题值得问。'+pivot.evidence+'？':voice(pivot)[0]));
  }
  if(free&&l==='general')unplaced(xs,o);
  if(n===34){
   const v=o.positions[2];
   v.lead='这张牌落在靠近的方式上，要看「'+c.ok+'」。'+(is(b,'退界压')?'现在先以对方愿意的距离为准，别把需要空间理解成邀请你再坚持一下。':is(c,'合约')?'两个人都参与安排，才知道这次接触是不是都想要。':is(c,'明雾岔')?'先弄清楚双方怎么理解这次接触，再考虑进度。':'适不适合再往前一步，可以看'+c.interaction+'。');
   v.text=v.lead;
  }
  if(xs.length>1){
   for(const x of xs){
    const notes=o.depth.positions[x.i];
    const motif=picture(x);
    if(o.links.some(p=>p.includes(motif))||o.depth.body.some(p=>p.includes(motif)))continue;
    const m=notes.find(v=>v.label==='牌面中的线索');
    if(!m)notes.push({label:'从画面看',text:motif});
   }
  }
  return o;
 }
 w.PocketDialogue={question,crush,compose};
})(window);
