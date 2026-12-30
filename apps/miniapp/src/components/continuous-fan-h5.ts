import type {ContinuousFanWxs} from './continuous-fan'

// uni's H5 Button merges click listeners and drops the WXS owner argument.
// Use actual DOM descriptors on H5; the same gesture module stays native WXS on WeChat.
export function bindH5Fan(runtime:ContinuousFanWxs,root:HTMLElement,callMethod:(name:string,payload:unknown)=>void){
 runtime.setClock(()=>Date.now())
 type WxsElement=HTMLElement&{__wxsState?:Record<string,unknown>,__wxsStyle?:Record<string,string>,__wxsRemoveClass?:string[]}
 const wxsRoot=root as WxsElement
 const state=wxsRoot.__wxsState || (wxsRoot.__wxsState={})
 const describe=(element:HTMLElement)=>({
  setStyle(styles:Record<string,string>){
   // Match this pinned uni runtime's style ledger: a subsequent Vue patch must
   // preserve view-layer zoom, rather than restore stale pre-pinch dimensions.
   const node=element as WxsElement
   // One ledger per node. A flick updates a dozen cards on each scroll event.
   const ledger=node.__wxsStyle || (node.__wxsStyle={})
   for(const key in styles){
    ledger[key]=styles[key]
    element.style.setProperty(key,styles[key])
   }
  },
  removeClass(name:string){const node=element as WxsElement;node.__wxsRemoveClass ||= [];if(!node.__wxsRemoveClass.includes(name))node.__wxsRemoveClass.push(name);element.classList.remove(name)}
 })
 const owner={
  getState:()=>state,
  selectComponent(selector:string){const element=root.matches(selector)?root:root.querySelector<HTMLElement>(selector);return element?describe(element):null},
  callMethod:(name:string,payload:unknown):void=>{
   // A fling can coalesce the anchor's scroll event with the next offset.
   // Read back the actual (possibly rounded) DOM position at zoom end
   // so the gesture runtime won't keep compensating for a missing event.
   const target=name==='onFanZoom' && state.syncing ? state.syncTarget : undefined
   callMethod(name,payload)
   if(!scroller || typeof target!=='number')return
   const sync=()=>{scroller.scrollLeft=target;onNativeScroll()}
   sync()
   // WebKit can clamp to the old width until Vue flushes this same turn.
   // Retry only a still-pending anchor, never a new gesture.
   if(state.syncing)Promise.resolve().then(()=>{
    if(root.isConnected && state.syncing && state.syncTarget===target)sync()
   })
  },
  requestAnimationFrame(callback:()=>void){return window.requestAnimationFrame(()=>{if(root.isConnected)callback()})}
 }
 const scroller=[root,...Array.from(root.querySelectorAll<HTMLElement>('*'))].find(node=>node.scrollWidth>node.clientWidth+1&&/auto|scroll/.test(getComputedStyle(node).overflowX))
 if(scroller)scroller.style.overscrollBehaviorX='none' // bounces=false at both edges
 // A new offscreen SVG tile can hold Chromium's pending layer tree while
 // the arc changes. Limit paint to the viewport and overscan, never unmount
 // or hide a card, its number, button or hit target. Only its aria-hidden
 // background changes visibility. Use the actual WXS geometry during pinch.
 // Native scroll remains the source of position and momentum. Deliver the
 // horizontal translation, arc and backing changes in one transaction.
 // Otherwise a large compositor jump can expose the old paint window.
 const layer=root.querySelector<HTMLElement>('.continuous-fan-plane')
 const syncLayer=layer&&scroller&&typeof CSS!=='undefined'&&CSS.supports('(overflow:clip) and (position:sticky) and (translate:1px)')
 const backs=root.querySelectorAll<HTMLElement>('.continuous-fan-back')
 let viewWidth=0,first=-1,last=-1
 const unfoldUntil=Date.now()+2100 // 1800 ms animation + 240 ms stagger
 const paintBacks=()=>{
  const {width,zoom,left,nativeLeft}=state
  if(syncLayer&&typeof nativeLeft==='number')layer.style.translate=(-nativeLeft)+'px 0'
  if(!observer || typeof width!=='number'||typeof zoom!=='number'||typeof left!=='number')return
  const step=Math.max(24,Math.min(36,width/9))*Math.pow(zoom,1.65)
  const center=76*zoom-left
  // Rotation <=20.4 degrees about 50% 85% adds <=36 px to each
  // half-width at 1x. Keep the shadow plus 64 px for native travel.
  // Expanding this buffer can demote fresh SVG tiles to background
  // priority and stall layer activation during a fast fling.
  const pad=72*zoom+8+64
  const extra=Date.now()<unfoldUntil?144:0
  const start=Math.max(0,Math.ceil((-pad-center)/step))
  const end=Math.min(backs.length-1,Math.floor(((viewWidth||width)+pad+extra-center)/step))
  if(start!==first||end!==last){
   for(let i=0;i<backs.length;i++){
    const show=i>=start&&i<=end
    if(first<0||show!==(i>=first&&i<=last)){
     backs[i].style.visibility=show?'':'hidden'
     if(!show)backs[i].style.translate=''
    }
   }
   first=start;last=end
  }
  // Keep the complete buffer. Stage its outermost decorative SVGs close
  // enough to raster with the current frame, well beyond even a rotated
  // card and its shadow. Restore the exact pose before it enters view.
  // Never shift the control, number, selected index or unfolding artwork.
  const edge=pad-32
  for(let i=start;i<=end;i++){
   const x=center+i*step
   const shift=extra?0:Math.max(0,-edge-x)-Math.max(0,x-(viewWidth||width)-edge)
   const value=shift?shift+'px 0':''
   if(backs[i].style.translate!==value)backs[i].style.translate=value
  }
 }
 const observer=syncLayer&&backs.length===78&&typeof ResizeObserver!=='undefined'
  ?new ResizeObserver(([entry])=>{viewWidth=entry.contentRect.width;paintBacks()}):null
 if(observer&&scroller)observer.observe(scroller)
 let introFrame=0
 const cancelIntro=()=>{if(introFrame)cancelAnimationFrame(introFrame);introFrame=0}
 const animateForward=(target:number,duration:number)=>{
  if(!scroller)return
  cancelIntro();const start=scroller.scrollLeft,started=performance.now()
  const frame=(timestamp:number)=>{if(!root.isConnected)return;const progress=Math.min(1,(timestamp-started)/duration),eased=progress*progress*progress*(10-15*progress+6*progress*progress);scroller.scrollLeft=start+(target-start)*eased;if(progress<1)introFrame=requestAnimationFrame(frame);else introFrame=0}
  introFrame=requestAnimationFrame(frame)
 }
 const handlers={...runtime}
 handlers.tap=(event:unknown)=>runtime.tap(event,owner)
 // Read the actual compositor-owned DOM offset at scroll delivery. Sending it
 // through ScrollView's custom-event normalization is unnecessary on H5.
 // Native WeChat continues to use the WXS scroll binding unchanged.
 const onNativeScroll=()=>{if(scroller){runtime.scroll({detail:{scrollLeft:scroller.scrollLeft}},owner);paintBacks()}}
 if(scroller){
  scroller.addEventListener('scroll',onNativeScroll,{passive:true})
  handlers.scroll=()=>{} // Do not paint or reset the settle clock twice.
 }else{
  handlers.scroll=(event:unknown)=>runtime.scroll(event,owner)
 }
 // H5 ScrollView stops bubbling touchmove itself. Capture gestures before that
 // native scroller handler, consuming only two-finger motion.
 const listeners=(['start','move','end','cancel'] as const).map(name=>{
  const type={start:'touchstart',move:'touchmove',end:'touchend',cancel:'touchcancel'}[name]
  const listener=(event:TouchEvent)=>{
   if(name==='start')cancelIntro()
   const result=runtime[name](event,owner)
   if(state.pinching)paintBacks()
   if(result===false){if(event.cancelable)event.preventDefault();event.stopPropagation()}
  }
  root.addEventListener(type,listener as EventListener,{capture:true,passive:false})
  handlers[name]=()=>{}
  return {type,listener}
 })
 const interrupt=()=>{cancelIntro();runtime.start({touches:[]},owner)}
 for(const type of ['wheel','pointerdown','keydown'])root.addEventListener(type,interrupt,{capture:true,passive:true})
 handlers.configure=(config:unknown,oldConfig:unknown)=>{runtime.configure(config,oldConfig,owner);paintBacks()}
 return {handlers,configure:handlers.configure,animateForward,cancelIntro,dispose(){
  cancelIntro()
  observer?.disconnect()
  if(syncLayer)layer.style.translate=''
  if(first>=0)backs.forEach(back=>{back.style.visibility='';back.style.translate=''})
  scroller?.removeEventListener('scroll',onNativeScroll)
  for(const type of ['wheel','pointerdown','keydown'])root.removeEventListener(type,interrupt,true)
  for(const {type,listener} of listeners)root.removeEventListener(type,listener as EventListener,true)
 }}
}
