'use strict'
;(()=>{
 // Displace selected pieces of the actual glyphs; no second copy of the text.
 function fault(id, bands, echo=0) {
   let passes='', mask='', strips=''
   bands.forEach(([x,y,width,height,dx,opacity=1],i)=>{
     passes+='<feFlood x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" flood-color="white" result="cut'+i+'"/>'
       +'<feComposite in="SourceGraphic" in2="cut'+i+'" operator="in" result="glyph'+i+'"/>'
       +'<feOffset in="glyph'+i+'" dx="'+dx+'" dy="0" result="line'+i+'"/>'
     if(opacity<1)passes+='<feComponentTransfer in="line'+i+'" result="line'+i+'"><feFuncA type="linear" slope="'+opacity+'"/></feComponentTransfer>'
     mask+='<feMergeNode in="cut'+i+'"/>'
     strips+='<feMergeNode in="line'+i+'"/>'
   })
   if(echo){
     // A cobalt trace follows just the displaced ink, never the whole word.
     passes+='<feMerge result="shifted">'+strips+'</feMerge>'
       +'<feFlood flood-color="#168acb" flood-opacity=".72" result="blue"/>'
       +'<feComposite in="blue" in2="shifted" operator="in" result="imprint"/>'
       +'<feOffset in="imprint" dx="'+echo+'" dy=".012" result="fringe"/>'
     strips='<feMergeNode in="fringe"/><feMergeNode in="shifted"/>'
   }
   return '<filter id="'+id+'" primitiveUnits="objectBoundingBox" x="-.06" y="-.06" width="1.12" height="1.12" color-interpolation-filters="sRGB">'+passes
     +'<feMerge result="breaks">'+mask+'</feMerge><feComposite in="SourceGraphic" in2="breaks" operator="out" result="base"/>'
     +'<feMerge><feMergeNode in="base"/>'+strips+'</feMerge></filter>'
 }
 function install(){
   const defs=document.createElementNS('http://www.w3.org/2000/svg','svg')
   defs.style.cssText='position:absolute;width:0;height:0;pointer-events:none;overflow:hidden'
   defs.setAttribute('aria-hidden','true')
   defs.innerHTML='<defs>'+fault('type-tide',[
     [.02,.342,.22,.015,-.009,.88],
     [.29,.462,.7,.02,.011],
     [0,.62,.64,.015,-.01,.82],
     [.61,.743,.33,.012,-.012,.65]
   ])+fault('type-break',[
     [0,.312,.28,.018,-.016,.81],
     [.27,.422,.73,.028,.012],
     [.54,.471,.45,.012,.024,.55],
     [0,.596,.61,.026,-.013],
     [.32,.739,.68,.014,-.021,.7]
   ])+fault('type-shear',[
     [.08,.242,.63,.024,-.024,.84],
     [.28,.32,.72,.028,.019,.72],
     [0,.408,1,.078,.046],
     [.21,.506,.76,.019,-.025,.78],
     [0,.613,.84,.061,-.032],
     [.34,.732,.66,.02,.02,.88]
   ],-.015)+fault('type-slip',[
     [.28,.292,.66,.026,.022,.94],
     [.03,.383,.72,.046,-.03],
     [0,.49,1,.062,-.042],
     [.21,.568,.69,.021,.028,.77],
     [.09,.692,.91,.05,.032]
   ],.015)+fault('type-wake',[[.11,.43,.83,.022,.009],[.48,.681,.52,.017,-.01,.8]])+'</defs>'
   document.body.appendChild(defs)
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true})
 else install()
 // Let the sea cue the next cut, with a short first cue and a limit on long silences.
 const root=document.documentElement
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let print=null, nextCue=0, timer
 const cancel=()=>{print?.cancel();print=null}
 function breakType(event){
   const now=performance.now()
   if(document.hidden||reduced.matches||now<nextCue||
      document.body.matches('.paused,.torn,.lost,.splice')||document.querySelector('dialog[open]'))return
   const onCover=document.body.classList.contains('home')
   const title=onCover?document.querySelector('.identity h1 a.signature'):
     document.querySelector('main :is(.section-head,.works-head) h1, main[data-page="work"] h1')
   const mark=document.querySelector('header a.brand')
   const visible=el=>{
     if(!el)return false
     const r=el.getBoundingClientRect()
     return r.height>0 && r.bottom>0 && r.top<innerHeight
   }
   let target=visible(title)?title:mark
   if(!onCover&&visible(mark)&&Math.random()<.15)target=mark
   if(!visible(target))return
   if(target.matches('.signature'))target=target.querySelector(target.hasAttribute('data-zh')?'[lang]':'.latin')
   if(!target?.animate)return
   const longTitle=target.closest('main[data-page="work"]')&&target.offsetWidth>520
   const reverse=Math.random()<.5
   const primary=longTitle?'type-break':reverse?'type-slip':'type-shear'
   const rebound=longTitle?'type-tide':reverse?'type-shear':'type-slip'
   const echo=event?.detail?.force>.65?'type-break':(longTitle?'type-wake':'type-break')
   const ms=540+Math.random()*140
   const frames=[[0,primary],[.33,rebound],[.49,null],[.68,echo],[.87,'type-tide'],[1,null]]
   cancel()
   print=target.animate(frames.map(([offset,id])=>({
     offset,filter:id?'url(#'+id+')':'none',easing:'steps(1,end)'
   })),{duration:ms,id:'signal-print'})
   nextCue=now+(onCover?5500:8100)+Math.random()*1300
   schedule((onCover?8500:11300)+Math.random()*2500)
 }
 function schedule(ms){
   clearTimeout(timer)
   if(document.hidden||reduced.matches)return
   timer=setTimeout(()=>{
     // Retry only if the cue falls in a scene change or over an open viewer.
     timer=null
     breakType()
     if(timer===null)schedule(1900)
   },ms)
 }
 function reset(){
   cancel()
   nextCue=0
   schedule(1950+Math.random()*550)
 }
 document.addEventListener('sea-interruption',breakType)
 document.addEventListener('visibilitychange',reset)
 reduced.addEventListener('change',reset)
 window.addEventListener('hashchange',reset)
 reset()
})()
