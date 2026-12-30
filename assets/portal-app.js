// All internal links, including newly rendered tabs and search results, live in the outer history.
const desk=parent.Yu;
let other='home';
function address(a){
 const raw=a.getAttribute('href');
 if(a.hasAttribute('data-door')) {
   if(raw?.startsWith('#'))a.setAttribute('href',desk.root+raw);
 }else if(a.hasAttribute('data-english')) {
   const href=desk.root+'#'+other;
   if(raw!==href)a.setAttribute('href',href);
 }else if(raw?.startsWith('#')&&raw!=='#content'){
   a.setAttribute('href',desk.root+'#zh/'+raw.slice(1));
 }
}
function prepare(el){
 if(el.nodeType!==1)return;
 if(el.matches('a[href]'))address(el);
 el.querySelectorAll('a[href]').forEach(address);
}
new MutationObserver(changes=>{
 for(const c of changes){
   if(c.type==='attributes'){if(c.target.matches('a'))address(c.target)}
   else c.addedNodes.forEach(prepare);
 }
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a)return;
 if(a.getAttribute('href')==='#content'){
   e.preventDefault();main.focus();main.scrollIntoView();return
 }
 address(a);
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 if(a.href.startsWith(desk.root+'#')){
   e.preventDefault();desk.route(a.hash,a.hasAttribute('data-door'));
 }
});
function showTrack(){
 const id=desk.selected;
 if(playing!==id){
   playing=id;player.hidden=!id;scrub=false;
   if(id){
     $('#now').textContent=name(id);$('#now').href='#work/'+id
     seek.max=recordings[id].seconds
   }
 }
 sync();progress()
}
audio.addEventListener('emptied',showTrack)
audio.addEventListener('loadedmetadata',showTrack)
audio.addEventListener('play',showTrack)
desk.register({
 track:showTrack,
 open(key,target){
   other=target;
   portalRoute.value='#'+key;
   render();
   showTrack();
   prepare(document.body);
   return document.title;
 },
 sleep(){
   clearInterval(cycler);
   if($('#viewer').open)$('#viewer').close();
   scrub=false;
 }
});
