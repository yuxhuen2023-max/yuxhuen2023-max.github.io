// Two presentations. Only this top-level document owns the audio and URL.
(()=>{
 const prefix='zh/';
 const catalogueKeys=['sailing','sunset','sky','dawn','fugue','tianmen','flyleaves'];
 const peer={home:'home',works:'works',commercial:'works/projects',profile:'biography',
   statement:'biography/statement',honors:'biography/awards',upcoming:'performances',
   events:'performances/archive',mail:'contact'};
 const opposite=Object.fromEntries(Object.entries(peer).map(([k,v])=>[v,k]));
 const page=()=>location.hash.slice(1)||landingPage;
 const frame=document.createElement('iframe');
 frame.id='portalFrame';frame.title='余铸恩作曲工作网';frame.lang='zh-CN';
 let cn, remembered;
 function language(hold=false){
   document.documentElement.lang=chineseNow?'zh-CN':'en';
   document.documentElement.toggleAttribute('data-portal',chineseNow);
   frame.hidden=!chineseNow&&!hold;
 }
 function chinese(key){
   if(remembered?.from===key)return remembered.to;
   if(key==='biography/publications')return 'honors';
   if(Object.hasOwn(opposite,key))return opposite[key];
   const [root,id,extra]=key.split('/');
   if(root==='works')return find(id)||catalogueKeys.includes(id)?'work/'+id:'works';
   if(root==='performances'&&id==='archive')return /^\d+$/.test(extra)&&events[+extra]?'show/'+extra:'events';
   return Object.hasOwn(opposite,root)?opposite[root]:'home';
 }
 function english(key){
   const [root,id]=key.split('/');
   if(root==='work'&&(find(id)||catalogueKeys.includes(id)))return 'works/'+id;
   if(root==='show'&&/^\d+$/.test(id)&&events[+id])return 'performances/archive/'+id;
   if(root==='proof'&&Object.hasOwn(recordings,id))return 'works/'+id;
   if(root==='events'&&/^\d{4}$/.test(id))return 'performances/archive/y'+id;
   if(Object.hasOwn(peer,root))return peer[root];
   if(root==='bulletin'&&id==='principles')return peer.statement;
   const fallback={service:'works',listen:'works',receipts:'works',catalogue:'works',request:'works',
     media:'performances/archive',leaders:'biography',departments:'biography',fix:'contact',open:'biography',report:'works'};
   return Object.hasOwn(fallback,root)?fallback[root]:'home';
 }
 function updateLink(){
   document.querySelector('#toZh').href='#'+prefix+chinese(page());
 }
 function openOffice(){
   if(!cn)return;
   const key=page().slice(prefix.length)||'home';
   const next=english(key);
   remembered={from:next,to:key};
   document.title=cn.open(key,next);
   frame.toggleAttribute('data-statement',key==='statement');
 }
 function focusEntry(){
   const [group,sub,entry]=page().split('/');
   let target;
   if(group==='performances'&&sub==='archive'&&entry){
     if(/^y\d{4}$/.test(entry))target=[...main.querySelectorAll('section>h2')].find(n=>n.textContent===entry.slice(1));
     else if(/^\d+$/.test(entry))target=main.querySelectorAll('.concert')[Number(entry)];
   }else if(group==='works'&&catalogueKeys.includes(sub)){
     const piece=catalogueOnly[catalogueKeys.indexOf(sub)];
     target=[...main.querySelectorAll('.works-entry')].find(row=>row.querySelector('.piece-title')?.textContent===piece.title);
   }
   if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({behavior:'instant',block:'center'})}
 }
 function halt(){
   cancelAnimationFrame(raf);releasePage();releasePage=()=>{};closeMenu();stopEcho();clearTimeout(hover);pass=null;burst=null;
   clearDamage();then=-1;
   if(photoDialog.open)photoDialog.close();
 }
 // A single transmission from the office into the English scene. Use the
 // visible rules of this edition of the portal as the first scan lines.
 let shutter=null;
 function officeRules(){
   const lines=[0,innerHeight];
   for(const node of frame.contentDocument.querySelectorAll('.hero,.nav,#line,.headline,.tit,.cap,.links')){
     const y=Math.round(node.getBoundingClientRect().bottom);
     if(y>0&&y<innerHeight&&lines.every(v=>Math.abs(v-y)>18))lines.push(y);
   }
   return lines.sort((a,b)=>a-b);
 }
 function spliceOffice(lines){
   const bands=[];
   for(let i=1;i<lines.length;i++){
     const start=lines[i-1],height=lines[i]-start;
     const count=Math.ceil(height/(innerHeight/26));
     let y=start;
     for(let j=1;j<=count;j++){
       const end=j===count?lines[i]:Math.round(start+height*(j+rand(-.38,.38))/count);
       bands.push({y,end,torn:j===count&&i<lines.length-1,
         delay:Math.abs((y+end)/2/innerHeight-.43)*.60+rand(.06,.39)});
       y=end;
     }
   }
   // Each held frame cuts gaps out of the live page. Rows at the masthead
   // and the concert notices hang on briefly after the centre drops out.
   function slit(offset,amount,shift,colour){
     const edges=['0 0'];
     for(const {y,end,torn,delay} of bands){
       const gap=torn?Math.round(2+amount*12):0;
       const top=y+Math.floor((end-y)*Math.max(0,(amount-delay)*2.1));
       const bottom=end-gap;
       if(top<bottom)edges.push('0 '+top+'px','100% '+top+'px','100% '+bottom+'px','0 '+bottom+'px');
     }
     return {offset,clipPath:'polygon('+edges.join(',')+',0 0,0 0)',
       transform:'translateX('+shift+'px)',filter:colour,easing:'steps(1,end)'};
   }
   const steel='grayscale(1) sepia(.85) hue-rotate(157deg) saturate(3) brightness(.72)';
   const sign=direction();
   return [slit(0,0,0,'none'),slit(.16,.15,2*sign,'none'),
     slit(.28,.35,-7*sign,'saturate(.74)'),slit(.40,.29,2*sign,'saturate(.74)'),
     slit(.53,.58,0,steel),slit(.70,.78,11*sign,steel),slit(.85,.93,-3*sign,steel),
     slit(1,1.25,0,steel)];
 }
 function hideOffice(){
   const previous=shutter;
   shutter=null;
   frame.hidden=!chineseNow;
   frame.inert=false;
   previous?.cancel();
 }
 function endReturn(){
   if(shutter)hideOffice();
   if(pass?.kind!=='english')return;
   pass=null;clearDamage();resetRaster();
 }
 function transmit(lines){
   // Reuse the sea's return signal, including its no-WebGL fallback.
   // The destination is already rendered. Never navigate or reload audio here.
   output?.remember();
   const cuts=signalBreak(false,true).cuts.slice(1);
   for(const shot of cuts)shot.at+=278;
   const first=cuts[0];
   cuts.unshift({...first,at:0,x:.79,force:.46},{...first,at:130,x:.92,force:.58},
     {...first,at:212,x:1,force:.27});
   if(scene===2)for(const shot of cuts)shot.x*=.62;
   frame.inert=true;
   const mask=shutter=frame.animate(spliceOffice(lines),{duration:340,fill:'both'});
   mask.onfinish=mask.oncancel=()=>{if(mask===shutter)hideOffice()};
   const signal=pass={kind:'english',at:performance.now(),cuts,index:-1,switched:true};
   advance(signal.at);
   // Shader warm-up can delay the first paint. Start both clocks on that paint.
   requestAnimationFrame(now=>{
     if(pass===signal&&shutter===mask)mask.startTime=signal.at=now;
   });
 }
 function resume(lines){
   cn?.sleep();
   noiseAt=nextRest(performance.now());marginAt=performance.now()+rand(3000,6500);
   show();focusEntry();
   if(lines)transmit(lines);
   raf=requestAnimationFrame(clock);
 }
 function change(){
   endReturn();
   const movingToCN=page().startsWith(prefix);
   if(!movingToCN&&!chineseNow){
     remembered=null;englishNavigation();return;
   }
   if(movingToCN&&!chineseNow)halt();
   const reveal=!movingToCN&&cn&&!still&&!quietMotion.matches&&!document.hidden&&frame.animate;
   const lines=reveal?officeRules():null;
   chineseNow=movingToCN;
   language(!!lines);
   if(chineseNow)openOffice();else resume(lines);
 }
 function shared(data){
   const old=new Map(data.items.map(w=>[w.id,w]));
   data.items=works.map(w=>({...old.get(w.id),id:w.id,title:w.title,year:w.year,forces:w.forces,
       instruments:w.instruments,note:w.note,page:w.pages?.length?old.get(w.id)?.page||w.pages[0]:null}));
   data.catalogueOnly=catalogueOnly.map((w,i)=>({...w,archiveId:w.archiveId||catalogueKeys[i]}));
   data.shows=events.map(([date,id,place,players=[]])=>({date,id,place,players,
      photos:(archiveMedia[id+'|'+date]||(id==='chu-sacrificial-rites'&&date==='2022'?chuMedia:[])).slice(1)}));
   data.recordings=recordings;
   return data;
 }
 window.Yu={
   shared,sound,updateLink,trackChanged(){if(chineseNow)cn?.track()},get selected(){return current},
   select(id){if(Object.hasOwn(recordings,id))selectRecording(id)},
   close(){dock.querySelector('.dismiss')?.click()},
   seek:seekTo,english,root:location.href.split('#')[0],
   register(api){cn=api;if(chineseNow)openOffice()},
   route(hash,door=false){if(door)remembered=null;if(hash==='#'+page()){frame.contentWindow.scrollTo(0,0);return}location.hash=hash}
 };
 document.querySelector('footer .identities').addEventListener('click',e=>{
   const a=e.target.closest('a');
   if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
   remembered=null;
   if(a.hash==='#'+page()){e.preventDefault();window.scrollTo(0,0)}
 });
 window.addEventListener('hashchange',change);
 document.addEventListener('visibilitychange',endReturn);
 quietMotion.addEventListener('change',endReturn);
 window.addEventListener('beforeprint',()=>{
   endReturn();
   if(chineseNow&&frame.contentDocument)frame.style.height=frame.contentDocument.body.scrollHeight+'px';
 });
 window.addEventListener('afterprint',()=>frame.style.removeProperty('height'));
 language();
 if(!chineseNow){resume();settlePrint()}
 frame.srcdoc=window.officeDocument;
 document.body.append(frame);
})();
