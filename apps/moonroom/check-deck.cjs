'use strict';
const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'web','app.js'),'utf8'),controller=source.slice(source.indexOf('const thumbnails='),source.indexOf('const thumbnail=c=>'));
const seen=[],waiting=[];let handle;
class IntersectionObserver{
 constructor(cb){handle=cb}
 disconnect(){}
 observe(){}
 unobserve(){}
}
const p=vm.runInNewContext(controller+';thumbnails',{IntersectionObserver,part:'lib'});
const imgs=Array.from({length:78},(_,i)=>({isConnected:true,complete:false,dataset:{art:'art-'+i},set src(v){seen.push(v);waiting.push(this)}}));
const show=(list,isIntersecting=true)=>handle(list.map(target=>({target,isIntersecting})));
show(imgs.slice(0,23));a.equal(seen.length,2,'full images in flight when opening deck');
show(imgs.slice(2,23),false);show(imgs.slice(-3));
function finish(bad=false){const img=waiting.shift();img.complete=true;img[bad?'onerror':'onload']()}
finish(true);finish();finish();
a.deepEqual(seen,['art-0','art-1','art-75','art-76','art-77']);
show(imgs.slice(2,23));p.disconnect();const count=seen.length;
for(const img of waiting){img.complete=true;img.onload?.()}
a.equal(seen.length,count,'stale grid initiated new requests');
console.log('PASS two requests, scroll, failed thumbnail, disconnect and stale completion');

// Replacing the main content alone can leave detached card images downloading.
const render=source.slice(source.indexOf('async function render(next'),source.indexOf('  stopMotion(true);clearFlight()'));
a.ok(render.includes('thumbnails?.disconnect()'));
const order=[];
const art=complete=>({complete,removeAttribute(key){order.push([complete,key])}});
const main={querySelectorAll(selector){
  a.equal(selector,'img[src^="assets/cards/"]');
  return [art(false),art(true),art(false)];
}};
vm.runInNewContext(render.slice(render.indexOf('{')+1),{main,thumbnails:{disconnect(){order.push('stop queue')}}});
a.deepEqual(order,['stop queue',[false,'src'],[false,'src']]);
console.log('PASS release only unfinished artwork from the previous view');
