'use strict'
const sys=['open','guide','catalogue','leaders','departments','report','request','history']
const hall=['service','listen','receipts']
const years=[...new Set([...works.map(w=>w.year),...shows.map(e=>+e.date.slice(0,4))])].sort((a,b)=>b-a)
const dept=[
 ['综合办公室','统筹年度创作计划，协调各声部意见，决定何时散会。','bulletin/meeting'],
 ['创作研究室','负责独奏、重奏及室内乐作品的创作，承担未完成动机的保管和接续工作。','works'],
 ['舞台与对外联络处','负责排练、首演和演出资料的整理工作。','events'],
 ['应用音乐工作室','承担影视配乐、编曲、音乐制作及其他合作项目。','commercial'],
 ['信息与档案室','负责作品版本管理、录音归档及“最终版”的认定工作。','bulletin/final']
]
const newWindow=['关于启用新版作品试听服务系统有关事项的通知','办事指南','常见问题']
const openLinks=[['guide','公开指南','paper'],['catalogue','公开目录','search'],['departments','机构设置','home'],['leaders','领导分工','user'],['report','年度报告','calendar'],['request','依申请公开','mail']]
const initial=()=>'<div class="network">'+[['内设机构',dept.map(([t],i)=>['departments/'+i,t])],['直属业务平台',[['open','作曲工作信息公开网'],['service','作品试听服务大厅'],['receipts','个人办件查询']]],['历史专题',[['history','网站建设沿革'],['bulletin/eight','最后八小节专项攻坚'],['bulletin/moon','常用文学意象专题'],['report','历年工作报告']]],['作品与资料',[['works','艺术作品'],['commercial','影视与应用音乐'],['media','演出图集'],['honors','荣誉出版']]]].map(([label,links])=>'<select class="jump" aria-label="'+label+'"><option value="">— '+label+' —</option>'+links.map(([key,l])=>'<option value="'+key+'">'+l+'</option>').join('')+'</select>').join('')+'</div>'
$('#groups').innerHTML='<span>网站群导航</span>'+initial()
function fillNews(i){
 newsTab=i
 $$('.tit button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 $('.tit .more').href='#'+tabRoutes[i]
 const data=[
 [['bulletin/meeting','作曲工作专题会议在上海召开','置顶'],...leadItems.slice(1,8)],
 shows.slice(0,8).map(e=>[e.route,e.title,e.date]),
 fileOrder.slice(0,8).map(k=>['bulletin/'+k,notices[k][0],k==='move'?'置顶':'通知'])
 ][i]
 $('#newsList').innerHTML='<ul class="list">'+data.map(([r,t,d])=>row(r,t,d.length>7?d.slice(5):d)).join('')+'</ul>'
}
const moreBox=(t,k)=>'<div class="cap"><h2>'+t+'</h2>'+linkMore(k)+'</div>'
function front(){
 return `<section class="headline">
 <h1>${path('bulletin/meeting','余铸恩主持召开作曲工作专题会议')}</h1>
 <div>${path('bulletin/meeting','研究部署近期重点创作工作')}<i></i>${path('bulletin/eight','审议通过专项行动方案')}<i></i>${path('bulletin/review','相关文件解读')}</div></section>
 <div class="focus">
 <section class="slider" aria-label="图片新闻">
 <a class="imageLink"><img id="newsPhoto" alt=""></a>
 <div class="caption"><span id="caption"></span><div class="dots">${pics.map((v,i)=>'<button aria-label="图片新闻第'+(i+1)+'条" data-slide="'+i+'">'+(i+1)+'</button>').join('')}</div></div>
 <button data-dir="-1" aria-label="上一张">${icon('arrow')}</button><button data-dir="1" aria-label="下一张">${icon('arrow')}</button>
 </section>
 <section class="news"><div class="tit">${tabs.map((v,i)=>'<button data-tab="'+i+'">'+v+'</button>').join('')}${linkMore('news')}</div><div id="newsList"></div></section>
 <section class="disclose">${moreBox('信息公开','open')}<div class="officegrid">${openLinks.map(([k,v,i])=>path(k,icon(i)+v)).join('')}</div>
 ${path('mail',icon('mail')+'<div><b>主任信箱</b><span>欢迎您来信</span></div>'+icon('arrow'),'inbox')}</section></div>
 <div class="slogans">
 ${path('bulletin/eight','<span>凝心聚力　攻坚克难</span><strong>坚决打好最后八小节攻坚战</strong>','campaign')}
 ${path('service','<span><b>作品试听服务大厅</b><small>网上办理　全程服务</small></span><i>试运行</i>','upgrade')}</div>
 <div class="thirds">
 <section>${moreBox('通知公告','notices')}<ul class="list">${['move','quiet','final','moon','audit','seat'].map(k=>row('bulletin/'+k,notices[k][0])).join('')}</ul></section>
 <section>${moreBox('作品公开','works')}<div class="briefs">${['lunar','quintet','tunnels','swamp','chu-sacrificial-rites','rut'].map(id=>'<div>'+path('work/'+id,name(id))+'<small>'+find(id).year+'</small>'+rec(id)+'</div>').join('')}</div></section>
 <section class="personal">${moreBox('个人概况','profile')}<div class="boss">${path('profile','<img src="images/portrait-blue.png" alt="余铸恩蓝底正装照">')}<div><h3>${signer}</h3><p>作曲家，2000 年生，广西玉林人，现居上海。创作涵盖独奏、重奏及室内乐等体裁。${path('profile','[详细]')}</p></div></div><div class="links3">${path('profile','个人履历')}${path('statement','创作指导')}${path('honors','荣誉出版')}</div></section>
 </div>${bar()}
 <section class="strip">${moreBox('图片新闻','media')}<div>${pics.slice(1).map(([file,n,t])=>path('show/'+n,'<img alt="" src="archive/'+file+'.jpg" loading="lazy"><span>'+t+'</span>')).join('')}</div></section>`
}
const allWorks=y=>works.filter(w=>w.year===+y)
const allConcerts=y=>shows.filter(e=>e.date.startsWith(y))
const workRef=w=>path('work/'+w.id,'《'+name(w.id)+'》')
const selectYear=yr=>'<div class="pickyear">'+years.map(y=>path('report/'+y,y+'年',y===yr?'marked':'')).join('')+'</div>'
const artIntro='<p>本系统受理作品编制、谱页选登、演出与录音等资料查询。专栏资料按个人作品档案编排，原曲名、节目单及作品说明以详情页所载为准。</p>'
function legacyHeader(k){
 return `<div class="oldbar"><span>余铸恩作曲工作网　&gt;　信息公开</span><div>${path('home','返回门户首页')}　|　${path('map','网站地图')}</div><a data-english href="#home" lang="en" hreflang="en" aria-label="English"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20M4.3 5.6Q12 9.5 19.7 5.6M4.3 18.4Q12 14.5 19.7 18.4"/></svg>ENGLISH</a></div>
 <div class="sky"><a href="#open"><strong>余铸恩作曲工作信息公开网</strong><span>YU ZHUEN · INFORMATION DISCLOSURE</span></a></div>
 <nav class="blueMenu">${['open','guide','catalogue','departments','leaders','report','request','home'].map(t=>path(t,t==='open'?'首　页':t==='home'?'返回主站':routes[t],k===t?'selected':'')).join('')}</nav>
 <div class="trail"><span>您现在的位置　${path('home','门户首页')} &gt; ${path('open','信息公开')} ${k==='open'?'':'&gt; '+routes[k]}</span><time>${$('#today').textContent}</time></div>`
}
const legacySide=k=>`<aside class="oldSide"><h3>信息公开栏目</h3>${[...openLinks.map(x=>x[0]),'history'].map(t=>path(t,routes[t],t===k?'selected':'')).join('')}<h3>公开工作联系</h3><div>责任部门　信息与档案室<br>受理方式　${path('mail','网上联系')}<br>工作地点　上海</div></aside>`
const table=(labels,rows)=>'<div class="tablebox"><table><thead><tr>'+labels.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
function legacy(k,arg){
 let body='', title=routes[k]
 const activeDept=arg!==''&&/^\d$/.test(arg)&&dept[+arg]
 const yr=years.includes(+arg)?+arg:years[0]
 if(k==='open'){
 title='最新公开信息'
 body='<ul class="fileIndex">'+['leaders','departments','guide','request'].map((t,i)=>row(t,['余铸恩个人作曲办公室领导班子成员及工作分工','内设机构和工作职责一览表','作曲工作信息公开指南（修订）','关于个人作品资料依申请公开有关事项的说明'][i],'常年公开')).join('')+years.map(y=>row('report/'+y,y+' 年度作曲工作信息公开年度报告','年度报告')).join('')+'</ul>'
 }
 if(k==='leaders'){
 title='个人作曲办公室领导班子成员及工作分工'
 body='<div class="by">发布机构：综合办公室　　公开形式：主动公开</div>'+table(['职务','姓名','工作分工'],[
 ['主　任',path('profile','余铸恩'),'主持全面工作。联系综合办公室。'],
 ['分管创作副主任',path('profile','余铸恩'),'负责作品构思、材料组织及曲式结构。协助主任做好开头工作。'],
 ['分管收尾副主任',path('profile','余铸恩'),'负责将上述开头发展成一部完整的作品。因工作需要，暂由主任兼任。'],
 ['办公室主任',path('profile','余铸恩'),'负责会议记录、文件印发和督促本人落实会议决定。'],
 ['监督员',path('profile','余铸恩'),'负责对以上人员的工作提出意见。本人原则上保留不同意见。']
 ])+'<p>说明：本次分工调整不增加人员编制。班子成员互为工作备份，第一责任人外出期间，各项工作随同外出。</p>'+path('departments','相关信息：内设机构及职责')
 }
 if(k==='departments'){
 if(activeDept){
 title=activeDept[0]
 body='<h4>主要职责</h4><p>'+activeDept[1]+'</p><p>负 责 人　余铸恩<br>联系地址　上海<br>业务入口　'+path(activeDept[2],'进入相关栏目')+'</p>'+path('departments','返回机构设置')
 }else body=table(['机构名称','主要职责','相关业务'],dept.map(([name,desc,link],i)=>[path('departments/'+i,name),desc,path(link,'查看')]))+'<p>注：以上机构实行合署办公，共用一张书桌。人员分工详见'+path('leaders','领导分工')+'。</p>'
 }
 if(k==='guide')body='<h4>一、主动公开</h4>'+artIntro+'<p>查阅途径：'+path('catalogue','作品公开目录')+'、'+path('events','演出档案')+'、'+path('report','年度报告')+'。已开放的录音也可在'+path('service','新版服务大厅')+'直接试听。</p><h4>二、依申请公开</h4><p>请选择所需曲目和资料类别。系统仅核对本站已公开内容，不扩大原有公开范围。'+path('request','进入申请页面')+'</p><h4>三、意见反馈</h4><p>涉及曲名、日期或演出者等资料的更正，欢迎通过'+path('fix','网站纠错')+'反馈。</p>'
 if(k==='catalogue')body=table(['年度','名称','资料类别'],works.map(w=>[w.year,workRef(w),[recordings[w.id]&&'录音',w.page&&'谱页',w.note&&'说明'].filter(Boolean).join('、')||'目录']))
 if(k==='report'){
 const a=allWorks(yr),b=allConcerts(yr),total=a.filter(w=>recordings[w.id]).length
 title=yr+' 年度作曲工作信息公开年度报告'
 body=selectYear(yr)+'<div class="by">编制单位：信息与档案室　　统计范围：本站收录资料　　<button data-print>打印本页</button></div><h4>一、总体情况</h4><p>按作品标注年份统计，本站收录 '+yr+' 年作品 '+a.length+' 部，其中 '+total+' 部开放录音试听。演出及展播档案收录当年记录 '+b.length+' 条。跨年度演出按事件发生年份另行统计。</p><h4>二、作品公开情况</h4>'+(a.length?table(['作品','编制','公开录音'],a.map(w=>[workRef(w),cn[w.id][1],rec(w.id)||'—'])):'<p>本年度暂无新作列入本站目录。</p>')+'<h4>三、演出及展播情况</h4>'+(b.length?'<ul class="fileIndex">'+b.map(eventRow).join('')+'</ul>':'<p>本年度暂无收录记录。</p>')+'<h4>四、存在问题和下一步工作</h4><p>“已完成”和“暂时不想再改”两个统计口径仍需统一。经征求作曲者本人意见，下一年度暂按同一口径执行。</p>'
 }
 if(k==='request'){
 title='作品资料依申请公开'
 body='<p>本窗口只查询本站现有公开资料。申请人无需实名，结果当场显示，不发送、不保存。</p><form id="ask"><label>作品名称<select name="work">'+works.map(w=>'<option value="'+w.id+'">'+name(w.id)+'</option>').join('')+'</select></label><label>申请内容<select name="kind"><option value="page">乐谱选页</option><option value="audio">录音试听</option><option value="show">演出档案</option><option value="score">完整总谱</option><option value="thought">作曲者当时到底在想什么</option></select></label><button type="submit">提交申请</button></form><div id="reply" role="status"></div>'
 }
 if(k==='history')body='<div class="by">整理单位　信息与档案室</div>'+table(['时间','建设情况'],[['2014 年','信息公开系统正式开通。当年暂无作品可公开，先行公开系统本身。'],['2019 年','门户网站完成改版。原信息公开系统因运行稳定，维持现状。'],['2024 年','作品试听服务上线。个人作曲办公室由此进入“一网通办、两套系统、三个首页”的新阶段。'],['至今','据统计，维护本网站花费的时间尚未计入作曲工时。']])
 const control='<div class="legacyTools">字号　<button data-font="20">大</button> <button data-font="16">中</button> <button data-font="14">小</button>　<button data-print>打印</button></div>'
 return '<div class="oldCols">'+legacySide(k)+'<article class="sheet"><div class="sheetBar">'+routes[k]+control+'</div><div class="sheetBody"><h1>'+title+'</h1>'+body+'</div></article></div>'
}

function paperReply(form){
 const data=new FormData(form),id=data.get('work'),kind=data.get('kind'),w=find(id),list=shows.filter(e=>e.id===id)
 if(!w)return
 const answers={
 page:w.page?'该作品已公开乐谱首页。'+path('work/'+id,'前往作品详情查看'):'该作品未开放谱页。'+workRef(w),
 audio:recordings[id]?'录音已经公开。'+rec(id):'该作品暂无公开录音。'+workRef(w),
 show:list.length?'<ul class="fileIndex">'+list.map(eventRow).join('')+'</ul>':'本站暂未收录该作品的演出记录。',
 score:'完整总谱不在本站公开范围内。'+(w.page?'可查阅已公开的'+path('work/'+id,'乐谱首页')+'。':'该作品未开放谱页。'),
 thought:'经向本人核实，现任余铸恩无法代表当时的余铸恩作出答复。'+(w.note?'建议以当时留下的'+path('work/'+id,'作品说明')+'为准。':'建议保留这一疑问。')
 }
 $('#reply').innerHTML='<h4>关于《'+name(id)+'》的答复</h4>'+answers[kind]
 sync()
}
let receipts=[]
function rememberReceipt(id,why){
 if(!recordings[id]||!reasons[why])return
 const r='proof/'+id+'/'+why
 receipts.unshift({route:r,id,why,time:new Date().toLocaleTimeString('zh-CN',{hour12:false})})
 portalRoute.hash=r
}
const hallHeader=k=>`<div class="hallTop"><div class="wrap"><a href="#home">${icon('home')} 返回主站</a><div><button data-aux>无障碍</button>　|　${path('receipts','我的办件（'+receipts.length+'）')}</div><a data-english href="#home" lang="en" hreflang="en" aria-label="English"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20M4.3 5.6Q12 9.5 19.7 5.6M4.3 18.4Q12 14.5 19.7 18.4"/></svg>ENGLISH</a></div></div><div class="wrap bureau"><a href="#service">${icon('headphones')}<strong>作品试听服务大厅</strong></a><nav>${hall.map((r,i)=>path(r,['服务首页','自助签批','办件查询'][i],r===k?'here':'')).join('')}</nav></div>`
function lobby(k){
 const head='<div class="guideLine">'+path('home','门户首页')+'　/　'+path('service','试听服务')+'　/　'+(k==='listen'?'自助签批':'办件查询')+'</div>'
 if(k==='listen')return head+apply()
 if(k==='receipts')return head+'<section class="records"><h1>本次访问的办件</h1>'+(receipts.length?table(['时间','事项','状态','结果'],receipts.map(t=>[t.time,'《'+name(t.id)+'》作品试听','已办结',path(t.route,'查看批复')])):'<p>暂无办件。直接试听无需审批，不产生办件记录。</p>')+'<p class="muted">本页记录仅在本次打开期间保留，刷新后清空。</p><div class="actions">'+path('listen','办理试听批复','action')+path('service','返回大厅')+'</div></section>'
 return `<section class="hallBanner"><div><h1>作品试听一件事</h1><p>免登录　　零材料　　即时办理</p></div><div>${path('listen',icon('paper')+' 自助签批')}${path('receipts',icon('search')+' 办件查询')}</div></section>
 <div class="deskcols"><section><div class="deskhead"><h2>录音试听</h2><label><input id="need" type="search" placeholder="输入曲名或乐器" aria-label="筛选录音">${icon('search')}</label></div>
 <div class="tunes">${works.filter(w=>recordings[w.id]).map(w=>'<div class="tune" data-id="'+w.id+'">'+path('work/'+w.id,(w.image?'<img src="'+w.image+'" alt="">':'')+'<div><b>'+name(w.id)+'</b><small>'+cn[w.id][1]+'</small></div>')+'<time>'+clock(recordings[w.id].seconds)+'</time>'+rec(w.id)+'</div>').join('')}</div>
 <p hidden id="emptyResult">没有匹配的录音。可尝试搜索“钢琴”或“月晕”。</p></section>
 <aside><h2>办事指南</h2><dl><dt>服务对象</dt><dd>全体听众</dd><dt>受理条件</dt><dd>有听的意愿</dd><dt>事项类型</dt><dd>公共文化服务</dd><dt>办理时限</dt><dd>当场办结</dd><dt>收费标准</dt><dd>不收费</dd></dl><h2>常见问题</h2>
 <details><summary>试听需要申请吗？</summary>请直接点击试听。需要纸质批复的听众可自愿办理签批。</details>
 <details><summary>听到一半可以暂停吗？</summary>可以。暂停期间作品剩余时长不变。</details>
 <details><summary>不喜欢是否需要说明理由？</summary>无需说明。只听一遍没有听懂的，可以再听一次。听了两遍依然没有听懂的，责任暂由作曲者承担。</details>
 ${path('bulletin/listen','查看取消前置审批的公告','hallLink')}</aside></div>`
}
function correction(){
 return layout('fix','<div class="atdesk"><p>请填写需要核对的内容。本站只生成纠错文本，您可复制后自行决定是否联系。</p><form id="correct"><label>所属栏目<select name="area">'+[...nav,['notice','通知公告']].map(([,n])=>'<option>'+n+'</option>').join('')+'</select></label><label>问题描述<textarea name="words" maxlength="500" required placeholder="请填写具体位置和建议更正的内容"></textarea></label><button type="submit" class="action">生成纠错单</button></form><div id="fixResult" hidden><h3>网站纠错单</h3><textarea readonly aria-label="纠错单"></textarea><div class="actions"><button class="action" data-copyfix>复制纠错单</button>'+path('mail','查看联系方式')+'</div></div></div>')
}
function officeRoute(k,a){
 if(sys.includes(k))return legacy(k,a)
 if(hall.includes(k))return lobby(k)
 if(k==='fix')return correction()
}
let flyout=true
function mountOffice(k,a){
 const old=sys.includes(k),modern=hall.includes(k)
 document.body.dataset.scheme=old?'old':modern?'hall':'red'
 document.body.dataset.route=k
 $('#outside').innerHTML=old?legacyHeader(k):modern?hallHeader(k):''
 $('#head').hidden=$('#base').hidden=!!(old||modern)
 $('#legacyfoot').innerHTML=old?'<p>'+path('home','返回主站')+'　|　'+path('mail','联系我们')+'　|　'+path('history','网站建设沿革')+'</p><p>余铸恩作曲工作信息公开网　版权所有　© 2014　信息与档案室维护<br>建议使用 1024 × 768 以上分辨率浏览本站　　余铸恩个人网站</p>':modern?'<p>'+path('home','门户首页')+'　|　'+path('open','信息公开')+'　|　'+path('fix','网站纠错')+'</p><p>余铸恩个人作曲办公室　作品试听服务系统 V2.0（2024）　余铸恩个人网站</p>':''
 $('#edges').innerHTML=k==='home'&&flyout?'<aside class="edge"><button data-noedge>关闭</button>'+path('report','<small>历年</small><b>作曲工作<br>年度报告</b>','flier')+path('fix',icon('paper')+'网站纠错','errorLink')+'</aside>':''
 if(old||modern)$('#legacyfoot').insertAdjacentHTML('beforeend',"<span class=\"identities\"><a href=\"#home\" data-door lang=\"en\" hreflang=\"en\">Composer</a><span aria-hidden=\"true\">/</span><a href=\"#zh/home\" data-door lang=\"zh-CN\" hreflang=\"zh-CN\">个人作曲办公室</a></span>")
 if(k==='proof')$('.approval + .actions')?.insertAdjacentHTML('beforeend',path('receipts','查看办件','action'))
 if(k==='service')$('#need').oninput=e=>{
 const q=e.target.value.trim().toLowerCase();let count=0
 $$('.tune').forEach(v=>{const w=find(v.dataset.id);v.hidden=![w.title,w.forces,...cn[w.id]].join(' ').toLowerCase().includes(q);if(!v.hidden)count++})
 $('#emptyResult').hidden=!!count
 }
 if(old)$('#legacyfoot').insertAdjacentHTML('afterbegin','<button class="accessibleOld" data-aux>无障碍辅助工具</button>')
 $$('[data-aux]').forEach(b=>b.setAttribute('aria-expanded',!$('#reading').hidden))
}
function changeType(){
 const b=$('#larger'),on=document.documentElement.classList.toggle('large')
 b.setAttribute('aria-pressed',on);b.textContent=on?'退出长者版':'长者版'
 $('[data-eye=type]').textContent=on?'正常字号':'放大文字'
 document.documentElement.style.removeProperty('--legacySize')
}
function toggleAux(enabled){
 $('#reading').hidden=!enabled
 $$('[data-aux]').forEach(b=>b.setAttribute('aria-expanded',enabled))
 if(enabled){$('#reading button').focus();window.scrollTo(0,0)}
}
document.addEventListener('change',e=>{
 if(e.target.matches('.network select')&&e.target.value){portalRoute.hash=e.target.value;e.target.selectedIndex=0}
})
document.addEventListener('submit',e=>{
 if(e.target.id==='ask')paperReply(e.target)
 if(e.target.id==='correct'){
 const data=new FormData(e.target),words=String(data.get('words')).trim()
 if(!words){notify('请填写具体内容');return}
 $('#fixResult textarea').value='网站纠错单　'+stamp+'\n所属栏目　'+data.get('area')+'\n问题描述　'+words
 $('#fixResult').hidden=false;$('#fixResult textarea').focus()
 }
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const d=btn.dataset
 if('noedge' in d){flyout=false;$('#edges').replaceChildren()}
 if('copyfix' in d){const a=$('#fixResult textarea');a.select();let copied=false;try{copied=document.execCommand('copy')}catch{}notify(copied?'纠错单已复制':'已选中，可手动复制')}
 if('font' in d)document.documentElement.style.setProperty('--legacySize',d.font+'px')
 if('aux' in d)toggleAux($('#reading').hidden)
 if(d.eye==='type')changeType()
 if(d.eye==='contrast')btn.setAttribute('aria-pressed',document.documentElement.classList.toggle('contrast'))
 if(d.eye==='motion'){rotate=!rotate;btn.textContent=rotate?'暂停轮播':'恢复轮播';btn.setAttribute('aria-pressed',!rotate);startPhotos()}
 if(d.eye==='quit'){
 if(document.documentElement.classList.contains('large'))changeType()
 if(document.documentElement.classList.contains('contrast'))$('[data-eye=contrast]').click()
 if(!rotate)$('[data-eye=motion]').click()
 document.documentElement.style.removeProperty('--legacySize');toggleAux(false)
 }
})
