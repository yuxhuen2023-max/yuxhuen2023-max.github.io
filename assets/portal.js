'use strict'
const portalRoute={value:'#home',get hash(){return this.value},set hash(v){parent.Yu.route('#zh/'+v.replace(/^#/,''))}}
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)]
const {items,shows,catalogueOnly,recordings,tv,text}=info, main=$('#content')
const today=new Date(), year=today.getFullYear(),pad=n=>String(n).padStart(2,'0')
const stamp=today.toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric'})
const dateStr=year+'-'+pad(today.getMonth()+1)+'-'+pad(today.getDate())
$('#today').textContent=stamp+'　星期'+'日一二三四五六'[today.getDay()]
$('.year').textContent=year
const cn={
 aphasia:['Aphasia in Amber','中音长笛、高音萨克斯与钢琴'],
 concerto:['‘Piano Concerto’','长笛、单簧管、两把小提琴、中提琴、大提琴与钢琴'],
 measured:['Measured Days','长笛、单簧管、小提琴、大提琴与钢琴'],
 quintet:['五重奏','单簧管与弦乐四重奏'],
 ripples:['Ripples… in the River of Time','箫与钢琴'],
 rising:['Rising from the Sea’s Depths to Touch the Celestial','长笛（兼中音长笛）、降 B 调单簧管、两把小提琴、中提琴、大提琴、低音提琴与钢琴'],
 swamp:['Swamp','马头琴独奏'],tides:['Tides That Rend','低音单簧管、长号与低音提琴'],
 tunnels:['Tunnels','玩具钢琴与钢琴'],lunar:['月晕','小提琴、大提琴与钢琴'],
 rut:['Rut','次中音萨克斯独奏'],restlessness:['The Restlessness on the Horizon','次中音萨克斯、中提琴、打击乐与钢琴'],
 tracks:['Tracks','长笛独奏'],'chu-sacrificial-rites':['楚祀·戀歌','高音笙、小提琴、大提琴、钢琴与打击乐'],
 sailing:['行舟…触寻绿岛','单簧管与钢琴'],sunset:['晚霞','单簧管与弦乐四重奏'],sky:['月下…风拂旷野','钢琴独奏'],
 dawn:['黎明：一首小诗','艺术歌曲，女高音与钢琴，海子词'],fugue:['Quartal Fugue in G','木管五重奏改编版（2020）'],
 tianmen:['天门画卷','管弦乐'],flyleaves:['扉页','长笛、小提琴、大提琴与钢琴']
}
const keys=['sailing','sunset','sky','dawn','fugue','tianmen','flyleaves']
const works=[...items,...catalogueOnly.map((v,i)=>({...v,id:v.archiveId||keys[i]}))].sort((a,b)=>b.year-a.year)
const find=id=>works.find(w=>w.id===id),name=id=>cn[id]?.[0]||find(id)?.title||id
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const numdate=s=>{const [y,m,d]=s.split(' ').reverse();return [y,m&&pad(1+'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m)/3),d&&pad(d)].filter(Boolean).join('-')}
const concertTitles=[
 '《Tides That Rend》在东京 Ftarri 举行世界首演','东京烤鸭第三场音乐会呈现《Aphasia in Amber》','《The Restlessness on the Horizon》在美国播出','《Tunnels》亮相东京「钢琴见闻录」',
 '马头琴独奏《Swamp》亮相北京 DMEW WEEK','钢琴三重奏《月晕》在北京上演','《‘Piano Concerto’》在上海音乐学院首演','《Tunnels》亮相首尔玩具钢琴节',
 '《五重奏》参加国际单簧管协会新音乐周展映','《Swamp》在中央音乐学院演出','《五重奏》在纽约皇后区再度上演','《五重奏》修订版在纽约举行世界首演',
 '马头琴独奏《Swamp》在上海首演','东京烤鸭委约作品《月晕》在清濑首演','箫与钢琴作品亮相上音「和尘同光」音乐会',
 '余铸恩作品 NOMAD 特别版在东京歌剧城上演','《Rut》入选 Fifteen Minutes of Fame 录播项目','《楚祀·戀歌》亮相哈尔滨作曲年会音乐会',
 'Ensemble NOMAD 在成都城市音乐厅首演余铸恩作品','《楚祀·戀歌》参加荆楚风格钢琴室内乐决赛音乐会','《扉页》在武汉音乐学院演出','《五重奏》初版在武汉音乐学院内部首演','艺术歌曲《黎明：一首小诗》在武汉音乐学院演出'
]
shows.forEach((e,i)=>{e.title=concertTitles[i]||name(e.id);e.date=numdate(e.date);e.route='show/'+i})
const notices={
 move:['关于启用新版作品试听服务系统有关事项的通知','余作办〔2024〕9 号',[
 '各位听众：','为进一步简化试听流程，原分散在各作品介绍页的试听事项统一纳入网上服务大厅办理。原有播放入口继续保留。','一、进入“试听服务”，在曲目右侧点击“试听”，即可收听。办理过程中切换本站栏目，原录音继续播放。','二、听众如需留存纸质批复，请在“自助签批”中选取曲目和事由。申请人、审批人为同一人的，暂不适用回避规定。','三、历史目录及依申请公开事项仍在原信息公开系统办理。原系统显示的浏览器建议仅供参考。']],
 review:['关于《最后八小节集中攻坚行动的通知》的解读','余作解〔本期〕1 号',[
 '问：最后八小节从何处起算？','答：从目前的终止线向前数。终止线尚未确定的，暂按光标当前位置倒推。','问：逐步减慢能否折算为工作量？','答：原则上按实际小节数认定。因演奏者对渐慢幅度理解不同而产生的时长差异，不重复计算。','问：尾声写长了怎么办？','答：请先将超出部分静音。如次日仍然觉得好听，可以另存为新作品的开头。']],
 
 meeting:['余铸恩主持召开作曲工作专题会议','余作纪〔本期〕1 号',[
 '日前，余铸恩在上海主持召开作曲工作专题会议。会议应到一人，实到一人。余铸恩出席会议并讲话，余铸恩作工作报告。会议由余铸恩记录。',
 '会议听取了《关于某一和弦是否还需要加一个音的情况汇报》。与会人员先后听取了原版、加音版和去掉该音后重新导出的原版。经充分讨论，大家一致认为，第三版明显好于第一版。',
 '会议指出，要切实解决开头多、结尾少，片段多、连接少的突出问题。对脑海中突然出现的具体音响，实行随到随记。对凌晨三点作出的重大配器决定，原则上应于次日上午复核。',
 '会议强调，作品有没有进步，最终还要看能否打动自己。对几年前完成的作品，要充分尊重当时那位余铸恩的意见。鉴于其本人已无法到会，原则上不再调整作品结构。',
 '会议审议通过了《最后八小节集中攻坚方案》。散会后，余铸恩又写了一个开头。']],
 eight:['关于开展最后八小节集中攻坚行动的通知','余作发〔本期〕8 号',[
 '各声部、各分谱及有关踏板：',
 '经研究，决定集中力量解决作品主体基本完成、最后八小节长期处于“差不多了”状态的问题。现将有关事项通知如下。',
 '一、从倒数第八小节开始播放。严禁以“听一下整体”为由退回第一小节。确需从头听起的，当天不得超过三次。',
 '二、严格控制尾声规模。未经论证，不得在尾声中另起一个具有独立发展潜力的新主题。已经形成的，转入下一部作品储备。',
 '三、已经结束的声部先行休息。不得以增加参与感为由，要求三角铁在最后一个和弦上补打一下。',
 '四、当作曲者本人确实不想再改时，视为办结。印发本通知后新增的八小节，另行研究。']],
 quiet:['关于进一步规范休止符期间有关工作的通知','余作办〔本期〕4 号',[
 '各声部：','经核查，部分声部在长休止期间存在提前翻页、反复清嗓、以眼神询问小节数等情况。','请各有关声部把休止纳入排练。休止期间，音乐继续向前。连续数错两次的，可向同桌申请小节号援助，原则上不得直接询问台下作曲者。','本通知自指挥抬手之日起施行。']],
 final:['关于清理“最终版”及各类衍生文件的公示','余作档〔本期〕3 号',[
 '经初步清点，现将拟保留的文件类别公示如下。','“最终版”作为历史版本留存。“最终版2”作为校订依据留存。“最终版2真的不改了”作为重要思想转折材料留存。','本次清理实际减少文件零个。为防止误删，已将上述文件另行备份一份。']],
 moon:['关于继续保留海、夜、月等常用意象的决定','余作艺〔本期〕2 号',[
 '近期，有意见提出，海、夜、月在本人的创作中出现较为频繁，建议适当控制使用总量。','经研究，海与一次去海边的经历有关，夜与月亮和童年有关。上述经历尚未用完，暂不实行数量管理。','同一个人隔几年再想起同一件事，想起来的已经有些不同。原则上允许重复，具体怎么重复，交由下一部作品决定。']],
 audit:['关于开展钢琴踏板使用情况专项检查的工作提示','余作督〔本期〕5 号',[
 '本次检查采取现场听辨方式进行。检查重点为谱面已标明换踏板、作曲者本人试听时却始终踩住不放的段落。','对空间混响足以承担部分踏板职责的音乐厅，允许因地制宜。对“糊一点比较好”的个别小节，由作曲者在排练现场当面说明糊到什么程度。']],
 seat:['关于明确首演期间作曲者座位安排的复函','余作函〔本期〕6 号',[
 '关于作曲者首演时坐在哪里的问题，收悉。','建议在最后三排靠过道处安排一个座位，便于作曲者在谢幕时走上台去，也便于在个别段落来临之前调整坐姿。','演出期间，作曲者虽有大量意见，原则上不得从观众席参与指挥。演毕请向演奏者致谢。']],
 listen:['关于全面取消作品试听前置审批的公告','余作服〔本期〕7 号',[
 '即日起，本站全部开放录音实行即点即听，免登录、免填表、免提交听后感。','为照顾仍然希望走完流程的听众，原审批窗口予以保留。申请人无需提供身份证明，选定曲目后即可自行批准。','听到一半决定换一首的，无需说明理由。']],
 rules:['网站声明与使用说明','余铸恩个人网站',[
 '本网站由作曲家余铸恩个人维护。作品名称、创作年份、编制、演出记录及录音以作品档案为准。','本站所载谱页仅供阅览。完整乐谱及演出事宜，请通过主任信箱联系本人。','站内检索、试听签批及办件查询均在当前页面内完成，无需提交个人资料。']]
}
const nav=[['home','首 页'],['news','工作要闻'],['profile','个人概况'],['open','信息公开'],['works','作品公开'],['events','演出动态'],['honors','荣誉出版'],['service','试听服务'],['mail','互动交流']]
const routes={...Object.fromEntries(nav),map:'网站地图',search:'站内搜索',notices:'通知公告',departments:'机构设置',leaders:'领导分工',guide:'公开指南',catalogue:'公开目录',report:'年度报告',request:'依申请公开',history:'网站建设沿革',fix:'网站纠错',receipts:'办件查询',commercial:'影视与应用音乐',upcoming:'近期演出',statement:'创作指导意见',listen:'试听审批',work:'作品详情',show:'演出档案',bulletin:'工作文件',media:'图片新闻',proof:'试听批复'}
const path=(key,label,cls='')=>'<a class="'+cls+'" href="#'+key+'">'+label+'</a>'
const glyphs={home:'M2 11 12 3l10 8M5 10v11h5v-7h4v7h5V10',play:'M7 4l13 8-13 8Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',headphones:'M3 15v-3a9 9 0 0 1 18 0v3M3 14h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2z',paper:'M5 2h10l4 4v16H5zM15 2v5h4M8 11h8m-8 4h8m-8 4h5',mail:'M2 5h20v14H2zM3 6l9 7 9-7',calendar:'M3 5h18v16H3zM7 2v6m10-6v6M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2m3 0h2',music:'M8 17V5l13-3v14M8 9l13-3M8 17c0 5-7 6-7 2 0-2 4-4 7-2zm13-2c0 5-7 6-7 2 0-2 4-4 7-2z',arrow:'M8 5l7 7-7 7',close:'M4 4l16 16M20 4 4 20',user:'M12 12a5 5 0 1 0-.01 0M3 22a9 8 0 0 1 18 0',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6'}
const icon=k=>'<svg class="ico '+k+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>'
$('#navigation').innerHTML=nav.map(([k,l],i)=>path(k,(i?'':icon('home'))+l)).join('')
$$('.close').forEach(n=>n.innerHTML=icon('close'))
const clock=n=>Math.floor(n/60)+':'+pad(Math.floor(n%60))
const rec=id=>recordings[id]?'<button type="button" class="sound" data-play="'+id+'"></button>':''
const linkMore=(r,l='更多')=>path(r,l+icon('arrow'),'more')
const head=(title,route)=>'<div class="cap"><h2>'+title+'</h2>'+(route?linkMore(route):'')+'</div>'
const pics=[
 ['nomad-photo',15,'余铸恩在东京歌剧城参加音乐会谢幕'],
 ['11A',18,'成都城市音乐厅　Ensemble NOMAD 首演现场'],
 ['04A',6,'上海音乐学院　《‘Piano Concerto’》首演'],
 ['07C',11,'纽约　《五重奏》修订版世界首演'],
 ['02A',1,'东京烤鸭第三场音乐会演出现场']
]
const row=(route,title,when='')=>'<li>'+path(route,title)+(when?'<time>'+when+'</time>':'')+'</li>'
const noticeRow=k=>row('bulletin/'+k,notices[k][0],k==='meeting'?'纪要':'公文')
const eventRow=e=>row(e.route,e.title,e.date)
const fileOrder=['move','eight','quiet','final','moon','audit','seat','listen','review']
const leadItems=[
 ['bulletin/meeting','余铸恩主持召开作曲工作专题会议','纪要'],
 ['show/0',shows[0].title,shows[0].date],
 ['show/1',shows[1].title,shows[1].date],
 ['show/3',shows[3].title,shows[3].date],
 ['show/5',shows[5].title,shows[5].date],
 ['show/6',shows[6].title,shows[6].date],
 ['show/15',shows[15].title,shows[15].date],
 ['show/11',shows[11].title,shows[11].date],
 ['show/13',shows[13].title,shows[13].date]
]
const services=[['headphones','service','在线试听'],['paper','listen','试听审批'],['music','works','曲目查询'],['calendar','events','演出查询'],['mail','mail','主任信箱']]
const bar=()=>'<section class="services"><h2>一网通办</h2>'+services.map(([i,r,t])=>path(r,icon(i)+t)).join('')+'</section>'

let photoIndex=0,newsTab=0,cycler,rotate=true
const tabs=['工作要闻','演出动态','通知公告']
const tabRoutes=['news','events','notices']
function selectPhoto(i){
 photoIndex=(i+pics.length)%pics.length
 const [file,e,label]=pics[photoIndex]
 const img=$('#newsPhoto')
 img.src='archive/'+file+'.jpg';img.alt=label;img.parentNode.href='#show/'+e
 $('#caption').innerHTML=path('show/'+e,label)
 $$('.dots button').forEach((b,n)=>b.setAttribute('aria-pressed',n===photoIndex))
}
function startPhotos(){
 clearInterval(cycler)
 const panel=$('.slider');if(!panel||!rotate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 cycler=setInterval(()=>{if(!document.hidden&&!panel.matches(':hover,:focus-within'))selectPhoto(photoIndex+1)},6900)
}
const signer='<span class="signature" tabindex="0"><span>余铸恩</span><span lang="en">YU Zhuen</span></span>'
const tasks={honors:['honors','profile','statement'],
 profile:['profile','statement','honors'],works:['works','commercial','service'],news:['news','notices','media'],service:['service','listen','mail'],events:['upcoming','events','media'],mail:['mail','listen','map']
}
const owners={upcoming:'events',statement:'profile',fix:'mail',receipts:'service',work:'works',commercial:'works',media:'events',show:'events',notices:'news',bulletin:'news',listen:'service',proof:'service'}
function layout(current,content,title=routes[current],side=true){
 const owner=owners[current]||current
 const sidebar=(tasks[owner]||tasks.profile)
 const crumbs=path('home','首页')+(owner!==current?icon('arrow')+path(owner,routes[owner]):'')+icon('arrow')+'<span>'+title+'</span>'
 return '<div class="crumbs">当前位置　'+crumbs+'</div><div class="'+(side?' columns':'page')+'">'+(side?'<aside class="side"><h2>'+routes[owner]+'</h2>'+sidebar.map(k=>path(k,routes[k]+icon('arrow'),current===k?'here':'')).join('')+'</aside>':'')+'<section class="document">'+(side?'<h1>'+title+'</h1>':'')+content+'</section></div>'
}
function collection(filter='all'){
 let filtered=works.filter(w=>filter==='all'||(filter==='listen'?recordings[w.id]:filter==='leaf'?w.page:filter==='entry'?!w.note:false))
 return '<div class="filters">'+[['all','全部作品'],['listen','可试听'],['leaf','附谱页'],['entry','仅目录']].map(([k,l])=>path('works/'+k,l,k===filter?'active':'')).join('')+path('commercial','影视与应用音乐')+'</div><div class="works">'+filtered.map(w=>'<div class="entry"><time>'+w.year+'</time>'+path('work/'+w.id,(w.image?'<img alt="" loading="lazy" src="'+w.image+'">':'')+'<span><b>'+name(w.id)+'</b><small>'+cn[w.id][1]+'</small></span>')+rec(w.id)+'</div>').join('')+'</div>'
}
function service(){
 return '<p class="intro">本窗口提供 '+Object.keys(recordings).length+' 份完整录音。即点即听，也可自愿'+path('listen','办理试听批复')+'。</p><div class="works">'+works.filter(w=>recordings[w.id]).map(w=>'<div class="entry"><time>'+clock(recordings[w.id].seconds)+'</time>'+path('work/'+w.id,'<span><b>'+name(w.id)+'</b><small>'+cn[w.id][1]+'</small></span>')+rec(w.id)+'</div>').join('')+'</div>'
}
const zoom=(file,caption,cls='')=>'<button class="zoom '+cls+'" data-view title="点击放大"><img src="'+file+'" alt="'+esc(caption)+'" loading="lazy"></button>'
function eventBody(e){
 return '<div class="evt"><time>'+e.date+'</time><div><h3>'+e.place+'</h3>'+(e.players?.length?'<p>'+e.players.join('<br>')+'</p>':'')+'</div>'+(e.photos.length?'<div class="pics">'+e.photos.map(([k,l])=>zoom('archive/'+k+'.jpg',l)).join('')+'</div>':'')+'</div>'
}
function work(w){
 const events=shows.filter(e=>e.id===w.id)
 return '<div class="workIntro">'+(w.image?zoom(w.image,w.title,'cover'):'')+'<div><h2>'+name(w.id)+'</h2>'+(w.title!==name(w.id)?'<p>'+w.title+'</p>':'')+'<p>'+w.year+' 年　'+cn[w.id][1]+'</p><p lang="en">'+(w.instruments||w.forces)+'</p>'+rec(w.id)+'</div></div>'+
 (w.note?head(['tracks','swamp'].includes(w.id)?'题献（原文）':'作品说明（原文）')+'<p class="note" lang="en">'+esc(w.note)+'</p>':'')+(events.length?head('演出档案')+events.map(eventBody).join(''):'')+(w.page?head('乐谱选页')+zoom(w.page,w.title+' · 乐谱首页','page1'):'')+path('works','返回作品目录','back')
}
function performance(e){
 return '<h2>'+e.title+'</h2>'+eventBody(e)+'<div class="actions">'+path('work/'+e.id,'作品详情','action')+rec(e.id)+'</div>'+path('events','全部演出','back')
}
function archive(yr){
 const years=[...new Set(shows.map(e=>e.date.slice(0,4)))]
 return '<div class="filters">'+path('events','全部',yr?'':'active')+years.map(y=>path('events/'+y,y,yr===y?'active':'')).join('')+'</div><ul class="list full">'+shows.filter(e=>!yr||e.date.startsWith(yr)).map(eventRow).join('')+'</ul>'
}
const awardCN=['釜山 MARU 国际音乐节作曲比赛','国际单簧管协会作曲比赛','第十九届中国“阳光杯”新作品作曲比赛','AIMA 国际作曲比赛','第二届中国钢琴新作品作曲比赛','第四届伊势志摩国际作曲比赛','武汉音乐学院“荆楚风格钢琴室内乐作品征集比赛”']
const win=['2025 年　二等奖','2024 年　室内乐组荣誉奖','2023 年　一等奖<br>2023 年　Ensemble NOMAD 特别奖','2023 年　大奖','三等奖','特别奖','一等奖']
function bio(){
 return `<div class="bio"><img src="images/portrait-office.png" alt="余铸恩在办公室审阅乐谱的合成工作照" width="1086" height="1448" style="height:auto">
 <h2>${signer}</h2>
 <p>余铸恩，作曲家，2000 年生于广西玉林，现居上海。</p>
 <p>在独奏、重奏及室内乐创作中，他关注音色与节奏的细微变化如何影响听者的时间感，尤其对熟悉的音型在一次次重复中逐渐变化所产生的戏剧张力感兴趣。</p>
 <p>2023 年，Ensemble NOMAD 在成都城市音乐厅首演其作品${path('work/rising','《Rising from the Sea’s Depths to Touch the Celestial》')}。该作获第十九届中国“阳光杯”新作品作曲比赛一等奖及 Ensemble NOMAD 特别奖。2024 年，该团在东京歌剧城再次演出这部作品。</p>
 <p>余铸恩是东京烤鸭（Tokyo Duck）的核心成员。钢琴三重奏${path('work/lunar','《月晕》')}受该团第二场音乐会委约而作。</p>
 <p>其作品曾在中国、日本、美国、德国等地演出，并曾与 Ensemble Free Labo、Contemporary Art Music Project 等团体合作首演。乐谱由人民音乐出版社、北京现代出版社及德国硕特音乐出版社（Schott Music）等出版。</p>
 <p>2018 年至 2023 年在武汉音乐学院学习作曲，师从 Luo Yi 和 Zhao Xi。现于上海音乐学院攻读作曲硕士学位，师从周湘林教授。</p>
 <p>他也为${path('commercial','影视及其他媒体')}作曲、编曲。</p>
 ${head('主要生活地')}<p>玉林　·　南京（2017）　·　武汉（2018）　·　上海（2023）</p>
 <div class="actions">${path('statement','关于进一步明确个人作曲工作指导思想的若干意见','action')}${path('honors','荣誉出版','action')}</div></div>`
}
function honors(){
 return head('获奖情况')+text.awards.map(([label],i)=>'<div class="award"><div>'+awardCN[i]+'<small>'+label+'</small></div><p>'+win[i]+'</p></div>').join('')+head('乐谱出版')+'<p class="prose">人民音乐出版社、北京现代出版社、德国硕特音乐出版社（Schott Music）。</p>'
}
function commercial(){return '<p class="prose">余铸恩从事影视配乐、编曲与音乐制作。他对器乐音色的关注也延伸至荧幕，在配乐中结合管弦乐、中国民族乐器和电子音响。</p>'+head('影视作品')+tv.map(([src,title,role,company])=>'<div class="film"><img alt="" src="'+src+'"><div><b>'+title+'</b><p>'+role+'</p><small>'+company+'</small></div></div>').join('')+head('其他项目')+text.projects.map(([y,who,what])=>'<div class="award"><div>'+who+'<small>'+what+'</small></div><p>'+y+'</p></div>').join('')}

function seal(label){
 return '<svg class="seal" viewBox="0 0 150 150" role="img" aria-label="余铸恩个人作曲办公室 '+label+'"><defs><path id="sealrim" d="M28 85a48 48 0 1 1 94 0"/></defs><circle cx="75" cy="75" r="70" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="75" cy="75" r="66.5" fill="none" stroke="currentColor" stroke-width=".8"/><g fill="currentColor" text-anchor="middle" font-family="SimSun,serif" font-weight="bold"><text font-size="16"><textPath href="#sealrim" startOffset="50%" textLength="151">余铸恩个人作曲办公室</textPath></text><text x="75" y="111" font-size="18" letter-spacing="1.2">'+label+'</text><text font-size="10" x="75" y="126" letter-spacing="2">个人用印</text></g><path fill="currentColor" d="M62 77V50l31-7v33c0 9-18 12-18 4 0-6 11-9 15-6V54l-25 5v21c0 8-16 12-17 5 0-6 10-10 14-8z"/></svg>'
}
function filePage(k){
 const [title,n,body]=notices[k]
 return '<article class="official"><div class="redhead">余铸恩个人作曲办公室</div><div class="serial">'+n+'</div><h1>'+title+'</h1>'+body.map(t=>'<p>'+t+'</p>').join('')+'<div class="sealbox"><span>余铸恩个人作曲办公室<br>综合办公室印发</span>'+seal('作曲专用')+'</div></article><div class="actions center">'+path('notices','返回公告','action')+'<button data-print class="action">打印本页</button>'+path(k==='moon'?'work/lunar':'service',k==='moon'?'聆听《月晕》':'前往试听','action')+'</div>'
}
function apply(){
 return '<div class="form"><h2>个人音乐作品试听申请表</h2><p>受理范围　所有想听的人　　　办结时限　当场办结</p><form id="apply"><label>申请人<span>听众本人（免实名）</span></label><label>申请曲目<select name="piece">'+works.filter(w=>recordings[w.id]).map(w=>'<option value="'+w.id+'" '+(w.id==='lunar'?'selected':'')+'>'+name(w.id)+'　'+clock(recordings[w.id].seconds)+'</option>').join('')+'</select></label><label>申请事由<select name="why">'+reasons.map((r,i)=>'<option value="'+i+'">'+r+'</option>').join('')+'</select></label><label>审批人<span>听众本人（兼）</span></label><div class="actions center"><button type="submit" class="action">同意本人试听</button>'+path('service','跳过审批，直接听')+'</div></form><small>本表无需填写个人信息。签批结果仅供本人留存。</small></div>'
}
const reasons=['本人确有欣赏音乐的需要','前来检查最后八小节落实情况','核实作曲者是否又写了月亮','拟在工作时间开展听觉调研']
function approval(id,n){
 const w=find(id), t=recordings[id]
 return '<article class="official approval"><div class="redhead">余铸恩个人作曲办公室</div><div class="serial">余作听〔'+year+'〕'+pad(items.indexOf(w)+1)+' 号</div><h1>关于同意听众本人试听作品的批复</h1><p class="salute">听众本人：</p><p>你提出的“'+reasons[n]+'”申请收悉。经你本人研究，原则同意你本人试听余铸恩作品《'+name(id)+'》。</p><p>核定单次完整试听时长为 '+Math.floor(t.seconds/60)+' 分 '+t.seconds%60+' 秒。允许暂停、回听及改变主意。听完后不要求作出积极评价。</p><p>此复。</p><div class="sealbox"><span>听众本人签批<br>'+stamp+'</span>'+seal('同意试听')+'</div><small>余铸恩个人作曲办公室　听众留存联</small></article><div class="actions center">'+rec(id)+'<button class="action" data-print>打印批复</button>'+path('listen','重新办理','action')+'</div>'
}
const summaryPage=()=>`<article class="official">
<div class="redhead">余铸恩个人作曲办公室</div>
<div class="serial">余作发〔2026〕1 号</div>
<h1><span>关于进一步明确个人作曲</span><wbr><span>工作指导思想的若干意见</span></h1>
<p class="salute">余铸恩本人：</p>
<p>根据近年来个人创作实际，现就今后一个时期的作曲工作，提出如下意见。</p>
<p>一、妥善处理理性与感性的关系。本人在日常生活中遇事多作理性考虑。具体到一部作品，最为珍视的，仍是其中能够打动自己的感性部分。至于通过何种手段实现，不作统一规定。</p>
<p>二、关于创作的记录作用。动笔前一般不设记录任务。一部作品完成一段时间后，本人重新听到它，才逐渐认出自己当时的精神状态，以及那时感受世界的方式。</p>
<p>三、凡因某一技术问题引起兴趣而写成的作品，亦在上述范围之内。事后回听，仍能从中辨认出那段时间里什么吸引着自己，自己又对什么格外敏感。</p>
<p>四、历年作品按创作时间先后排列，已逐渐成为本人的一部日记。本人对音乐以及对本人作品的认识，仍在变化之中。</p>
<p>以上意见，供本人今后创作时参考。</p>
<div class="sealbox"><span>余铸恩个人作曲办公室<br>余铸恩</span>${seal('作曲专用')}</div>
</article><div class="actions center">${path('profile','个人概况','action')}<button data-print class="action">打印本页</button>${path('works','查阅作品','action')}</div>`
const mail=()=>'<div class="mail"><h2>主任信箱</h2><p>受理事项　作品交流、演出联系及其他来信</p><p>收件人　余铸恩本人</p><a class="email" href="mailto:yuxhuen2023@gmail.com">yuxhuen2023@gmail.com</a><div class="actions"><button data-copy class="action">复制邮箱</button><a class="action" href="mailto:yuxhuen2023@gmail.com">打开邮件应用</a></div>'+head('个人平台')+'<div class="social">'+text.social.replaceAll('</svg></a>','</svg><span></span></a>')+'</div></div>'
const news=k=>'<ul class="list full">'+(k==='news'?leadItems.map(n=>row(...n)).join(''):['meeting',...fileOrder,'rules'].map(noticeRow).join(''))+'</ul>'
const media=()=>'<div class="press">'+shows.flatMap((e)=>e.photos.map(([file,title])=>path(e.route,'<img alt="'+esc(title)+'" loading="lazy" src="archive/'+file+'.jpg"><p>'+e.title+'</p><time>'+e.date+'</time>'))).join('')+'</div>'
function results(needle){
 const q=needle.toLowerCase().trim()
 const index=[['statement','关于进一步明确个人作曲工作指导思想的若干意见','艺术家自述 创作自述 记录 感性 日记'],...Object.entries(routes).filter(([k])=>!['show','work','proof','bulletin','search','article'].includes(k)),...works.map(w=>['work/'+w.id,name(w.id),w.title+' '+w.year+' '+cn[w.id][1]+' '+w.forces]),...shows.map(e=>[e.route,e.title,e.place+' '+e.players.join(' ')+' '+e.date]),['profile','余铸恩个人概况','YU Zhuen 玉林 上海音乐学院 周湘林 武汉音乐学院'],['honors','获奖与出版',awardCN.join(' ')+' '+win.join(' ')+' 硕特 Schott 人民音乐出版社 北京现代出版社'],...Object.entries(notices).map(([key,[t,n,b]])=>['bulletin/'+key,t,b.join('')]),...tv.map(([file,t,desc,place])=>['commercial',t,desc+' '+place])]
 const found=q?index.filter(([,label,keywords])=>(label+' '+(keywords||'')).toLowerCase().includes(q)):[]
 return '<p class="intro">'+(q?'“'+esc(needle)+'” 的搜索结果，共 '+found.length+' 条。':'请在顶部输入作品、地点、乐器或公告关键词。')+'</p>'+(found.length?'<ul class="list full">'+found.map(([key,t])=>row(key,t,routes[key.split('/')[0]])).join('')+'</ul>':'<p>试试　'+['月晕','钢琴','东京','休止符'].map(t=>path('search/'+encodeURIComponent(t),t,'action')).join(' ')+'</p>')
}
function render(){
 clearInterval(cycler);$('#viewer').close()
 let [key,arg='',extra='']=portalRoute.hash.slice(1).split('/')
 if(!Object.hasOwn(routes,key))key='home'
 if(key!=='search')$('#search input').value=''
 let html=officeRoute(key,arg,extra)
 if(key==='statement')html=layout('statement',summaryPage(),routes.statement,false)
 if(key==='work'&&find(arg))html=layout(key,work(find(arg)))
 if(key==='show'&&shows[+arg])html=layout(key,performance(shows[+arg]))
 if(key==='bulletin'&&Object.hasOwn(notices,arg))html=layout(key,filePage(arg),routes[key],false)
 if(key==='proof'&&Object.hasOwn(recordings,arg)&&Number.isInteger(+extra)&&typeof reasons[+extra]==='string')html=layout(key,approval(arg,+extra),routes[key],false)
 if(key==='search'){let query='';try{query=decodeURIComponent(arg)}catch{};$('#search input').value=query;html=layout(key,results(query),routes[key],false)}
 const pages={upcoming:()=>'<p class="prose">近期演出安排另行通知。</p>'+head('往期演出','events')+'<ul class="list full">'+shows.slice(0,2).map(eventRow).join('')+'</ul>'+path('events','查阅全部演出档案','back'),profile:bio,works:()=>collection(['entry','listen','leaf'].includes(arg)?arg:'all'),service,events:()=>archive(arg),commercial,statement:summaryPage,mail,honors,news:()=>news('news'),notices:()=>news('notices'),listen:apply,media,map:()=>'<div class="map">'+Object.entries(routes).filter(([k])=>!['article','proof','show','work','bulletin','search'].includes(k)).map(([r,l])=>path(r,l)).join('')+path('bulletin/rules','网站声明')+'</div>'}
 if(!html&&Object.hasOwn(pages,key))html=layout(key,pages[key](),routes[key],key!=='map')
 if(!html){key='home';html=front()}
 document.title=(key==='home'?'':routes[key]+' - ')+'余铸恩作曲工作网'
 $$('#navigation a').forEach(a=>{if(a.hash==='#'+(owners[key]||key))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 main.innerHTML=html
 mountOffice(key,arg,extra)
 if(key==='home'){fillNews(0);selectPhoto(0);startPhotos()}
 $$('.social a').forEach(a=>$('span',a).textContent=a.title||a.getAttribute('aria-label'))
 sync()
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
const audio=parent.Yu.sound,player=$('#player'),seek=$('#seek')
let playing='',timer,scrub=false
function notify(s){clearTimeout(timer);$('#alert').textContent=s;$('#alert').hidden=false;timer=setTimeout(()=>$('#alert').hidden=true,2700)}
function sync(){
 $$('.sound').forEach(b=>{
 const id=b.dataset.play, active=playing===id&&!audio.paused
 b.setAttribute('aria-label',(active?'暂停':'试听')+' '+name(id))
 b.innerHTML=icon(active?'pause':'play')+'<span>'+(active?'暂停':'试听')+'</span>'
 })
 $('.playerButton').innerHTML=icon(audio.paused?'play':'pause')
 $('.playerButton').setAttribute('aria-label',audio.paused?'播放':'暂停')
}
function listen(id){
 if(!Object.hasOwn(recordings,id))return
 if(parent.Yu.selected===id&&!audio.paused){audio.pause();return}
 parent.Yu.select(id);showTrack()
 audio.play().catch(e=>{if(e.name!=='AbortError')notify('录音暂时无法播放，请稍后再试。')})
}
function progress(){if(!playing)return
 if(!scrub)seek.value=audio.currentTime
 if(isFinite(audio.duration))seek.max=audio.duration
 $('#clock').textContent=clock(+seek.value)+' / '+clock(+seek.max)
 seek.style.setProperty('--fraction',100*seek.value/seek.max+'%')
}
for(const k of ['play','pause','ended'])audio.addEventListener(k,sync)
for(const k of ['timeupdate','loadedmetadata'])audio.addEventListener(k,progress)
seek.oninput=()=>{scrub=true;progress()}
seek.onchange=()=>{parent.Yu.seek(+seek.value);scrub=false}
seek.addEventListener('pointercancel',()=>{scrub=false})
$('#larger').onclick=()=>changeType()
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='search'){let q=$('#search input').value.trim();if(!q){$('#search input').focus();notify('请先输入搜索关键词');return}const key='search/'+encodeURIComponent(q);if(portalRoute.hash==='#'+key)render();else portalRoute.hash=key}
 if(e.target.id==='apply'){const data=new FormData(e.target);rememberReceipt(data.get('piece'),data.get('why'))}
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if('slide' in d){selectPhoto(+d.slide);startPhotos()}
 if('dir' in d){selectPhoto(photoIndex+Number(d.dir));startPhotos()}
 if('tab' in d)fillNews(+d.tab)
 if(d.play)listen(d.play)
 if(b.classList.contains('playerButton'))listen(playing)
 if('stop' in d){parent.Yu.close();showTrack()}
 if('view' in d){const img=$('img',b),dlg=$('#viewer');$('img',dlg).src=img.src;$('img',dlg).alt=img.alt;$('p',dlg).textContent=img.alt;dlg.showModal()}
 if('dismiss' in d)$('#viewer').close()
 if('top' in d)window.scrollTo(0,0)
 if('print' in d)window.print()
 if('copy' in d){const range=document.createRange();range.selectNodeContents($('.email'));const s=window.getSelection();s.removeAllRanges();s.addRange(range);try{if(document.execCommand('copy')){s.removeAllRanges();notify('邮箱已复制');return}}catch{}notify('已选中邮箱，请按 Ctrl+C 复制')}
})
$('#viewer').addEventListener('click',e=>{if(e.target.id==='viewer')e.currentTarget.close()})


