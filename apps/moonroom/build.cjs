/* Fixed inputs. No access to deployment configs, accounts, analytics, or private records. */
const fs=require('node:fs'),path=require('node:path');
require('./check-course-line.cjs');
const root=path.resolve(__dirname,'..','..'),dist=path.join(__dirname,'dist');
const list=['daily-content.js','offline-reading.js','reading-scenarios.js','spread-content.js','assets/cards.sha256',
 'assets/design/card-back.svg','assets/manifest.json','LICENSE','CONTENT_LICENSE.md','ARTWORK_LICENSE.md','LICENSES/CC-BY-SA-4.0.txt'];
const files=fs.readFileSync(path.join(root,'assets/cards.sha256'),'utf8').trim().split('\n').map(l=>l.split(/\s+/)[1]);
if(files.length!==78||!files.every(p=>/^assets\/cards\/[mwcsp][0-9]{2}\.webp$/.test(p)))throw Error('deck manifest');
const allowed=new Set();
function copy(src,dst){
 const out=path.join(dist,dst);fs.mkdirSync(path.dirname(out),{recursive:true});
 fs.copyFileSync(src,out);allowed.add(dst);
}
for(const file of [...list,...files])copy(path.join(root,file),file);
for(const n of [192,512])copy(path.join(root,'assets/icons/icon-'+n+'.png'),'assets/icon-'+n+'.png');
for(const name of fs.readdirSync(path.join(__dirname,'web'))){
 if(!/^[a-z-]+\.(js|css|webmanifest|html)$/.test(name))throw Error('Unknown source file '+name);
 copy(path.join(__dirname,'web',name),name);
}
const campus=name=>fs.readFileSync(path.join(__dirname,'prose','campus',name),'utf8');
// Optional training can start before the large lesson bank has loaded.
// Both clients use the same journal implementation, even offline.
const syllabus=path.join(dist,'curriculum.js');
fs.writeFileSync(syllabus,[campus('engine.js'),fs.readFileSync(syllabus,'utf8')].join('\n'));
const reserve=JSON.parse(campus('assessment.json'));
if(Object.keys(reserve).length!==78||Object.values(reserve).some(row=>row.cases.length!==8))throw Error('Incomplete independent papers');
const layouts=JSON.parse(campus('layouts.json'));
require('./prose/campus/check-layouts.cjs')(layouts,reserve);
const pack=require('./pack.cjs');
const academy=["'use strict';",campus('engine.js'),"window.CampusMount=function({root,where,esc,label,deck,roleNotes,suits,numbers,refs,archive=()=>null,learned,legacyDue,leave,studio}){",
 pack('const bank='+JSON.stringify(reserve)+';','const transferCases='+JSON.stringify(require('./prose/campus/check-transfer.cjs')(JSON.parse(campus('transfer.json')),reserve,JSON.parse(campus('fieldnotes.json'))))+';',
 'const fieldnotes='+JSON.stringify(require('./prose/campus/validate.cjs')(JSON.parse(campus('fieldnotes.json')),reserve))+';',
 'const tableCases='+JSON.stringify(layouts)+';'),
 ...['common','layouts','details','remedy','fieldnotes','retrieval','lessons','papers','route'].map(f=>campus(f+'.js')),'};'];
fs.writeFileSync(path.join(dist,'academy.js'),academy.join('\n'));
allowed.add('academy.js');
for(const name of fs.readdirSync(dist,{recursive:true})){
 if(fs.statSync(path.join(dist,name)).isFile()&&!allowed.has(name.replaceAll('\\','/'))&&name!=='sw.js')throw Error('Unexpected file '+name);
}
// Keep the on-demand ordinary-reading asset atomic. No new loader or
// cross-module dependencies for daily, study or the encyclopedia.
const contextFile=path.join(dist,'reading-context.js');
const prose=['motifs','voices','dialogue','position-checks'].map(name=>fs.readFileSync(path.join(__dirname,'prose',name+'.js'),'utf8'));
fs.writeFileSync(contextFile,[...prose,fs.readFileSync(contextFile,'utf8')].join('\n;\n'));
const studyFile=path.join(dist,'study.js');
const lessonSource=name=>fs.readFileSync(path.join(__dirname,'prose',name),'utf8');
const lab=lessonSource('card-lab.js');
// Keep original image evidence in every lesson. Exclude the retired
// two-card demonstration and its private navigation from the public build.
const anchors=lab.slice(lab.indexOf('window.CardAnchors='),lab.indexOf('window.pictureRound='));
if(!anchors.startsWith('window.CardAnchors='))throw Error('Missing card anchors');
const lessons=[lessonSource('practice-unit.js'),anchors];
const revisions=require('./prose/application.cjs')();
const studyIndex=require('./prose/study-index.cjs')(revisions);
fs.writeFileSync(studyFile,[pack(studyIndex,revisions),...lessons,fs.readFileSync(studyFile,'utf8')].join('\n'));
// These support files often survive an upgrade unchanged. The app may
// request them through an existing controller only with the new build's SRI.
const studioFile=path.join(dist,'studio-play.js');
const studio=fs.readFileSync(studioFile,'utf8').split('window.MemoryPractice=');
if(studio.length!==2)throw Error('Check legacy memory data boundary');
fs.writeFileSync(studioFile,studio[0]);
const support=['walkthrough','transfer','bridges','practice-prompts','chapter-cases','chapter-matrix','fresh-cases','studio-play'];
const integrity=Object.fromEntries(support.map(name=>[name,'sha256-'+require('node:crypto').createHash('sha256')
 .update(fs.readFileSync(path.join(dist,name+'.js'))).digest('base64')]));
const loader=path.join(dist,'app.js'),source=fs.readFileSync(loader,'utf8');
if(source.split('const lessonIntegrity={};').length!==2)throw Error('Missing lesson checksums');
fs.writeFileSync(loader,source.replace('const lessonIntegrity={};','const lessonIntegrity='+JSON.stringify(integrity)+';'));
require('./prepare.cjs');
