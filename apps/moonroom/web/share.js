/* Deliberate, local-only export of the visible ordinary reading. No session
   object, browser URL, user-supplied question or storage is an export input. */
(() => {
'use strict';
const site='https://tarot.georgelu.cn/';
// QR version 3, byte mode, Q correction. Fixed public landing URL above.
// Pre-encoded with qrcode-terminal 0.12.0, no remote service or runtime library.
const modules=[
  "11111110010110100011001111111",
  "10000010011001001110101000001",
  "10111010101110011101101011101",
  "10111010011001010011101011101",
  "10111010110000101010001011101",
  "10000010110001001011001000001",
  "11111110101010101010101111111",
  "00000000000000011110000000000",
  "01001010101101101011110110100",
  "10000001100110001101101011111",
  "00011010000100100010110000101",
  "00001001101101011111110001011",
  "00100110110111011100100101001",
  "00000101001000111100001010111",
  "00110111011011011010000010001",
  "10110100101100100000110101000",
  "00110110111010001001110100011",
  "10111100011001000010101110101",
  "00100110101010110110000101101",
  "00111001110000111101100011010",
  "11101010100001000110111111001",
  "00000000100101011010100010101",
  "11111110011011010101101010001",
  "10000010010100000111100011001",
  "10111010100001000011111110010",
  "10111010011100101100000100110",
  "10111010000111101011110001011",
  "10000010110111100100111101011",
  "11111110010111110100111011010"
];
function qr(ctx,x,y,unit){
 ctx.fillStyle='#fff';
 ctx.fillRect(x,y,37*unit,37*unit);
 ctx.fillStyle='#261d34';
 modules.forEach((row,i)=>{
  for(let j=0;j<row.length;j++)if(row[j]==='1')ctx.fillRect(x+(4+j)*unit,y+(4+i)*unit,unit,unit);
 });
}
function element(tag,cls,text){
 const el=document.createElement(tag);
 el.className=cls;
 if(tag==='button')el.type='button';
 if(text)el.textContent=text;
 return el;
}
// Snapshot just the editorial nodes, in their original order. This includes
// extra paragraphs and the old record's original action, even after reframing.
function collect(root,prompt){
 const sections=[
  ['.answertxt .kicker','title'],['.answertxt h1','lead'],['.answertxt>span','label'],
  ['.reading-story','body'],['#whole .prompt','heading'],['#whole .links h3','heading'],
  ['#whole .links p','body'],['.rd-thread h2','heading'],['.rd-thread p','body'],
  ['#cards>h2','heading'],['.reason .kicker','label'],['.reason h3','name'],
  ['.reason h4','sub'],['.reason p','body'],['#action h2','heading'],['#action p','body'],
  ['.rd-close h2','heading'],['.rd-close p','body']
 ];
 return Array.from(root.querySelectorAll(sections.map(([s])=>s).join(',')),el=>{
  const role=sections.find(([s])=>el.matches(s))[1];
  const text=el.matches('.prompt')?prompt:el.textContent.trim();
  return {role,text};
 }).filter(b=>b.text);
}
function board(cards,layout){
 const width=Math.max(...layout.map(p=>p[0])),height=Math.max(...layout.map(p=>p[1]));
 const el=element('div','sheet-board');
 el.style.setProperty('--columns',width);
 const deck=cards.map(({id,reversed},i)=>{
   const [x,y]=layout[i],cell=element('div','sheet-card');
   cell.style.gridArea=y+' / '+x;
   const img=element('img','face'+(reversed?' rev':''));
   img.alt='第 '+(i+1)+' 张'+(reversed?'，逆位':'，正位');
   img.src='assets/cards/'+id+'.webp';
   cell.append(img,element('b','',String(i+1)));
   el.append(cell);
   return {img,reversed,x,y};
 });
 return {el,deck,width,height};
}

// Typeset once from the same ordered blocks as the preview and plain text.
// Keep Chinese closing punctuation with the preceding character.
const inks={
 title:[41,650,'#382846',62,6],lead:[36,600,'#4c355e',56,22],
 heading:[34,650,'#503568',53,34],name:[34,650,'#382846',51,4],
 label:[28,600,'#815725',45,27],sub:[28,600,'#805229',45,20],
 body:[30,400,'#30293e',49,9]
};
const width=1024,pad=65,measure=width-2*pad;
const font=role=>inks[role][1]+' '+inks[role][0]+'px '+(role==='title'||role==='lead'||role==='heading'?'"Songti SC", "Noto Serif CJK SC", serif':'"PingFang SC", "Microsoft YaHei", sans-serif');
function typeset(ctx,blocks,spread){
 const cell=Math.min(224,measure/spread.width,1080/(spread.height*1.72));
 const board={role:'board',cell,height:Math.ceil(cell*1.72*spread.height)+40,before:18};
 const items=[];
 for(const {role,text} of blocks){
   ctx.font=font(role);
   const lines=[];
   let line='',w=0;
   for(const char of text){
    const cw=ctx.measureText(char).width;
    if(char==='\n'||(w+cw>measure-32&&!/[，。、：！？；）》”」]/u.test(char))||w+cw>measure){
     if(line)lines.push(line);
     w=0;line='';
    }
    if(char!=='\n'){line+=char;w+=cw}
   }
   if(line)lines.push(line);
   lines.forEach((s,i)=>items.push({role,text:s,height:inks[role][3],before:i?0:inks[role][4]}));
   if(role==='title')items.push(board);
 }
 return items;
}
function paginate(items){
 const size=x=>x.before+x.height;
 const total=items.reduce((n,x)=>n+size(x),0);
 // A single poster for ordinary readings. Split very long readings into
 // phone-sized PDF pages; never truncate the end to fit a canvas.
 if(total<=7480)return [{items,height:total+405}];
 const pages=[],height=1800;
 let group=[],room=height-405;
 for(let i=0;i<items.length;i++){
   const item=items[i];
   let need=size(item);
   if(['heading','sub','label','name'].includes(item.role)){
    for(let j=i+1;j<items.length;j++){
     need+=size(items[j]);
     if(items[j].role==='body')break;
    }
   }
   if(group.length&&need>room){
     pages.push({items:group,height});
     group=[];room=height-405;
   }
   group.push(item);room-=size(item);
 }
 if(group.length)pages.push({items:group,height});
 return pages;
}
function drawBoard(ctx,y,cell,{deck,width:n}){
 const w=cell*.87,h=w*1.72;
 ctx.textAlign='center';
 for(const [i,{img,reversed,x,y:row}] of deck.entries()){
  const left=width/2+(x-.5-n/2)*cell,top=y+(row-.5)*cell*1.72+12;
  ctx.save();ctx.translate(left,top);
  if(reversed)ctx.rotate(Math.PI);
  ctx.shadowColor='#38203e44';ctx.shadowBlur=10;ctx.drawImage(img,-w/2,-h/2,w,h);
  ctx.restore();
  ctx.fillStyle='#503464';ctx.beginPath();ctx.arc(left,top+h/2,18,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='600 22px sans-serif';ctx.fillText(String(i+1),left,top+h/2+8);
 }
 ctx.textAlign='left';
}
function paint(ctx,{height,items},spread,index,count){
 const bg=ctx.createLinearGradient(0,0,0,720);
 bg.addColorStop(0,'#eee5f4');bg.addColorStop(1,'#fffcf7');
 ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
 ctx.lineWidth=2;ctx.strokeStyle='#ddcdae';ctx.strokeRect(23,23,width-46,height-46);
 ctx.fillStyle='#75502a';ctx.font='600 25px Georgia,serif';
 ctx.fillText('秘境梦屿   ✦   TAROT POCKET',pad,81);
 ctx.textAlign='right';ctx.fillText(count===1?spread.deck.length+' 张牌':(index+1)+' / '+count,width-pad,81);
 ctx.textAlign='left';
 let y=110;
 for(const item of items){
  y+=item.before;
  if(item.role==='board')drawBoard(ctx,y,item.cell,spread);
  else{
   ctx.fillStyle=inks[item.role][2];ctx.font=font(item.role);
   ctx.fillText(item.text,pad,y+inks[item.role][0]*1.12,measure);
  }
  y+=item.height;
 }
 if(y>height-280)throw Error('Page overflow');
 ctx.fillStyle='#e4d7bf';ctx.fillRect(pad,height-262,measure,2);
 ctx.fillStyle='#433350';ctx.font='600 32px sans-serif';
 ctx.fillText('扫码打开秘境梦屿',pad,height-152);
 ctx.font='28px Georgia,serif';ctx.fillStyle='#6a5475';ctx.fillText(site,pad,height-98);
 // Keep all modules aligned at both page resolution and 50% preview.
 qr(ctx,width-66-222,height-254,6);
}
// Minimal PDF 1.4 container for locally typeset JPEG pages. Never interpolates
// reading text into PDF syntax. Offsets count bytes, including binary streams.
function pdf(pages){
 const parts=[],offsets=[0];
 let bytes=0;
 function add(s){parts.push(s);bytes+=typeof s==='string'?s.length:s.size}
 function object(i,s,blob){
  offsets[i]=bytes;add(i+' 0 obj\n'+s);
  if(blob){add('\nstream\n');add(blob);add('\nendstream')}
  add('\nendobj\n');
 }
 add('%PDF-1.4\n');
 object(1,'<< /Type /Catalog /Pages 2 0 R >>');
 object(2,'<< /Type /Pages /Kids ['+pages.map((_,i)=>(3*i+3)+' 0 R').join(' ')+'] /Count '+pages.length+' >>');
 pages.forEach(({blob,height},i)=>{
  const id=3+i*3,w=width/2,h=height/2,cmd=`q ${w} 0 0 ${h} 0 0 cm /Photo Do Q`;
  object(id,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Photo ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`);
  object(id+1,`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${blob.size} >>`,blob);
  object(id+2,`<< /Length ${cmd.length} >>\nstream\n${cmd}\nendstream`);
 });
 const start=bytes;
 add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 for(const n of offsets.slice(1))add(String(n).padStart(10,'0')+' 00000 n \n');
 add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
 return new File(parts,'Tarot-Pocket.pdf',{type:'application/pdf'});
}
async function makeFile(blocks,spread,active){
 await Promise.all(spread.deck.map(({img})=>img.decode()));
 // Chrome schedules HTMLCanvasElement.toBlob in idle time. Sequential
 // conversion could cost over one second per PDF page during animations.
 // Encode only one small PDF page per task and reuse its backing store.
 const sheet=document.createElement('canvas');
 try{
  const ctx=sheet.getContext('2d',{alpha:false});
  const pages=paginate(typeset(ctx,blocks,spread)),out=[];
  for(const [i,page] of pages.entries()){
    if(!active())return;
    sheet.width=width;sheet.height=page.height;
    paint(ctx,page,spread,i,pages.length);
    let blob;
    if(pages.length===1)blob=await new Promise(resolve=>sheet.toBlob(resolve,'image/jpeg',.94));
    else{
      const data=sheet.toDataURL('image/jpeg',.92);
      if(!data.startsWith('data:image/jpeg;base64,'))throw Error('Image encoding failed');
      const binary=atob(data.slice(23)),bytes=new Uint8Array(binary.length);
      for(let k=0;k<binary.length;k++)bytes[k]=binary.charCodeAt(k);
      blob=new Blob([bytes],{type:'image/jpeg'});
      await new Promise(done=>setTimeout(done,0));
    }
    if(!blob||blob.type!=='image/jpeg')throw Error('Image encoding failed');
    out.push({blob,height:page.height});
  }
  return out.length===1?new File([out[0].blob],'Tarot-Pocket.jpg',{type:'image/jpeg'}):pdf(out);
 }finally{sheet.width=sheet.height=1}
}

function mount(container,{cards,layout,prompt}){
 const blocks=collect(container.closest('.reading'),prompt);
 const text=[...blocks.map(b=>b.text),'秘境梦屿 · Tarot Pocket',site].join('\n\n');
 const label='分享完整解读';
 const toggle=element('button','share-toggle');
 const name=element('span','',label);
 toggle.innerHTML=window.tpIcon('share');
 toggle.append(name);
 const panel=element('section','share-preview');
 panel.id='share-preview';
 panel.hidden=true;
 panel.setAttribute('aria-label','分享预览');
 toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-controls',panel.id);
 let revision=0;
 function show(){
  const current=++revision,active=()=>current===revision&&panel.isConnected&&!panel.hidden;
  const spread=board(cards,layout);
  const heading=element('div','sheet-title',blocks[0].text);
  const story=element('div','share-words');
  for(const b of blocks.slice(1))story.append(element('div','word-'+b.role,b.text));
  const expand=element('button','share-expand','展开完整解读');
  expand.setAttribute('aria-expanded','false');
  const excerpt=element('div','sheet-excerpt');
  excerpt.append(story);
  expand.onclick=()=>{
   const open=excerpt.classList.toggle('expanded');
   expand.textContent=open?'收起全文':'展开完整解读';
   expand.setAttribute('aria-expanded',String(open));
   if(!open)heading.scrollIntoView({block:'start'});
  };
  const mark=element('canvas','share-qr');
  mark.width=mark.height=222;
  mark.setAttribute('role','img');mark.setAttribute('aria-label','扫码打开秘境梦屿官网');
  const address=element('a','sheet-site',site);
  address.href=site;address.target='_blank';address.rel='noopener noreferrer';
  const caption=element('div','sheet-caption');
  caption.append(element('strong','','扫码打开秘境梦屿'),address);
  const footer=element('div','sheet-footer');
  footer.append(mark,caption);
  const notice=element('div','sheet-notice',`将分享全部 ${cards.length} 张牌和完整解读。扫码只打开网站首页。`);
  const actions=element('div','share-controls');
  const save=element('button','share-save','正在排版…');
  save.disabled=true;
  const copy=element('button','share-copy','复制全文');
  const notify=element('div','share-status');
  notify.setAttribute('role','status');
  copy.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(text);
    if(active())notify.textContent='已复制完整解读和网址';
   }catch{
    if(!active())return;
    const manual=element('div','share-manual',text);
    notify.replaceChildren(element('div','','长按下方文字即可全选复制。'),manual);
    const range=document.createRange();range.selectNodeContents(manual);
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
   }
  };
  actions.append(save,copy);
  panel.replaceChildren(heading,spread.el,excerpt,expand,footer,notice,actions,notify);
  function unavailable(){
    if(!active())return;
    save.textContent='重新生成';
    save.disabled=false;save.onclick=show;
    notify.textContent='暂时无法生成文件，可以重新生成或复制全文。';
  }
  try{qr(mark.getContext('2d',{alpha:false}),0,0,6)}
  catch{mark.hidden=true;unavailable();return}
  makeFile(blocks,spread,active).then(file=>{
    if(!file||!active())return;
    const format=file.type==='image/jpeg'?'长图':'PDF';
    save.textContent='保存'+format;save.disabled=false;
    save.onclick=()=>{
      const a=document.createElement('a'),url=URL.createObjectURL(file);
      a.href=url;a.download=file.name;
      a.target='_blank';a.rel='noopener noreferrer';
      document.body.append(a);
      try{a.click()}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
    };
    const payload={files:[file]};
    if(typeof navigator.share!=='function'||!navigator.canShare?.(payload))return;
    const send=element('button','share-native','分享'+format);
    send.onclick=async()=>{
      notify.replaceChildren();send.disabled=true;
      try{await navigator.share(payload)}
      catch(err){
        if(active())notify.textContent=err?.name==='AbortError'?'已取消分享':'暂时无法分享，可以保存文件或复制全文。';
      }finally{send.disabled=false}
    };
    actions.prepend(send);
  }).catch(unavailable);
 }
 toggle.onclick=()=>{
   panel.hidden=!panel.hidden;
   toggle.setAttribute('aria-expanded',String(!panel.hidden));
   name.textContent=panel.hidden?label:'收起预览';
   if(!panel.hidden)show();
   else {revision++;panel.replaceChildren()}
   toggle.scrollIntoView({block:panel.hidden?'nearest':'start'});
 };
 container.replaceChildren(toggle,panel);
}
window.PocketShare={mount};
})();
