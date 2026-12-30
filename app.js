const $=id=>document.getElementById(id), q=$('query'), src=$('source'),key='folio.library.v1'
let saved=new Set(),p=0
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
for(const name of new Set(records.map(r=>r[0])))src.add(new Option(name,name))
$('stamp').textContent='最近采集 '+updated+' · 北京时间'
const only=()=>location.hash==='#saved'
const readKey='folio.read.v1'
let seen=[],volatile=false
try{const list=JSON.parse(localStorage.getItem(readKey)||'[]');if(Array.isArray(list))seen=list.filter(url=>typeof url==="string"&&url.length<=4096&&/^https?:\/\//i.test(url)).slice(0,500)}catch{volatile=true}
const toolbar=document.createElement('div')
toolbar.id='readTools'
toolbar.innerHTML='<div class="pick"><button id="readAll">全部</button><button id="unread">只看未读</button><button id="seen">最近浏览</button><select aria-label="原文时间" id="when"><option value="0">不限日期</option><option value="1">最新一期</option><option value="7">近 7 天</option><option value="30">近 30 天</option></select><button id="wipe">清空足迹</button></div><div id="resume"></div>'
$('count').before(toolbar)
let reading='readAll'
for(const k of ['readAll','unread','seen'])$(k).onclick=()=>{reading=k;first()}
$('when').onchange=first
function persist(){try{localStorage.setItem(readKey,JSON.stringify(seen))}catch{volatile=true}}
$('wipe').onclick=()=>{if(confirm('清空最近打开和两周统计？收藏会保留。')){seen=[];window.folioWeek?.clear();persist();reading='readAll';first()}}
function visit(url){
 window.folioWeek?.record(url)
 seen=[url,...seen.filter(x=>x!==url)].slice(0,500);persist();render()
}
let newest=Math.max(...records.map(r=>Date.parse(r[1])||0))
function matchesRead(d,u){
 const days=Number($('when').value)
 return (!days||Date.parse(d)>newest-days*86400000)&&(reading==='readAll'||seen.includes(u)===(reading==='seen'))
}
function readTools(){
 for(const k of ['readAll','unread','seen'])$(k).setAttribute('aria-pressed',String(reading===k))
 $('wipe').hidden=!seen.length
 const last=records.find(r=>r[3]===seen[0]),box=$('resume')
 box.replaceChildren()
 if(last&&!only()&&reading==='readAll'&&!q.value&&!src.value&&!Number($('when').value)){
 const link=document.createElement('a');link.href=last[3];link.rel='noopener noreferrer';link.target='_blank'
 link.textContent=last[2]+' ↗';box.append('上次打开　',link)
 }else box.textContent=reading==='seen'?'已打开过的原文 · 仅记录在此浏览器':Number($('when').value)?'按最新原文日期 '+new Date(newest).toISOString().slice(0,10)+' 向前计算':''
 if(volatile)box.append('　当前仅临时记录')
}

const groups44=[
 ['全部专题',null],
 ['办公与创作',/办公(?!室|楼|地点)|写作|翻译|文档|表格|助手|创作|microsoft office|office 365|office apps|copilot|writing|creative/i],
 ['图像与音视频',/图片|图像|视频|音频|语音|视觉|音乐|多模态|听写|image|video|audio|voice|speech/i],
 ['编程与智能体',/代码|编程|开发者|智能体|工作流|agent|cod(e|ing)|github|dify/i],
 ['模型与研究',/模型|训练|推理|评测|论文|研究|实验|research|model|training|benchmark/i],
 ['机器人',/机器人|具身|robot/i]
]
let group44=0
const topics44=document.createElement('div')
topics44.id='groups44';topics44.setAttribute('aria-label','按标题关键词筛选专题')
toolbar.before(topics44)
const prefsKey45='folio.interests.v1'
let chosen45=[]
try{const raw=JSON.parse(localStorage.getItem(prefsKey45));if(Array.isArray(raw))chosen45=groups44.map((g,i)=>i).filter(i=>i&&raw.includes(i))}catch{}
const box45=document.createElement('details')
box45.id='prefs45'
box45.innerHTML='<summary>我的兴趣</summary><p>勾选感兴趣的专题，再点「只看关注」。按标题关键词匹配，偏好保存在当前浏览器。</p><div>'+groups44.slice(1).map(([name],i)=>'<label><input type="checkbox" value="'+(i+1)+'" '+(chosen45.includes(i+1)?'checked':'')+'>'+name+'</label>').join('')+'</div><button>只看关注</button><small></small>'
topics44.before(box45)
const liked45=t=>chosen45.some(i=>groups44[i][1].test(t))
box45.onchange=()=>{
 chosen45=Array.from(box45.querySelectorAll('input:checked'),x=>Number(x.value))
 if(!chosen45.length&&group44===-1)group44=0
 try{localStorage.setItem(prefsKey45,JSON.stringify(chosen45));box45.querySelector('small').textContent='已保存'}catch{box45.querySelector('small').textContent='当前仅临时生效'}
 first()
}
box45.querySelector('button').onclick=()=>{
 if(!chosen45.length){box45.querySelector('small').textContent='请先选择专题';return}
 group44=-1;box45.open=false;first()
}
function featured45(pool){
 box45.querySelector('summary').textContent='我的兴趣 · '+(chosen45.length?chosen45.length+' 个专题':'选择专题')
 if(!chosen45.length)return
 const b=document.createElement('button')
 b.textContent='我的关注 '+pool.filter(r=>liked45(r[2])).length
 b.setAttribute('aria-pressed',group44===-1)
 b.onclick=()=>{group44=-1;first()}
 topics44.prepend(b)
}

const favorites44=document.createElement('div')
favorites44.id='articles44';$('topics').prepend(favorites44)
const articleKey44='folio.articles.v1'
let stars44=new Set()
try{stars44=new Set(JSON.parse(localStorage.getItem(articleKey44)||'[]'))}catch{}
const works44=Array.from(document.querySelectorAll('.folioArticle'),a=>{
 const href=a.getAttribute('href'),title=a.querySelector('h2').textContent
 const outer=document.createElement('div');outer.className='wrap44';a.before(outer);outer.append(a)
 const button=document.createElement('button');outer.append(button)
 button.onclick=()=>toggle44(href)
 return {href,title,button}
})
function toggle44(href){
 if(stars44.has(href))stars44.delete(href);else stars44.add(href)
 try{localStorage.setItem(articleKey44,JSON.stringify([...stars44]))}catch{document.querySelector('footer').textContent='文章仅临时收藏，浏览器存储不可用'}
 drawStars44()
}
function drawStars44(){
 favorites44.replaceChildren()
 for(const {href,title,button} of works44){
 const on=stars44.has(href)
 button.textContent=on?'★ 已收藏':'☆ 收藏文章';button.setAttribute('aria-pressed',on);button.setAttribute('aria-label',button.textContent+' '+title)
 if(only()&&on){
 if(!favorites44.childNodes.length){const h=document.createElement('h3');h.textContent='收藏的文章';favorites44.append(h)}
 const line=document.createElement('div'),a=document.createElement('a'),b=document.createElement('button')
 a.href=href;a.textContent=title;b.textContent='取消收藏';b.onclick=()=>toggle44(href)
 line.append(a,b);favorites44.append(line)
 }
 }
}
function drawGroups44(){
 drawStars44()
 topics44.replaceChildren()
 const pool=only()?shelf43():records
 groups44.forEach(([name,re],i)=>{
 const b=document.createElement('button')
 b.textContent=name+' '+(re?pool.filter(x=>re.test(x[2])).length:pool.length)
 b.setAttribute('aria-pressed',group44===i);b.onclick=()=>{group44=i;first()}
 topics44.append(b)
 })
 featured45(pool)
 topics44.title='按标题关键词分类，同一篇可属于多个专题。数字为当前库各专题总数。'
}

const daily46=document.createElement('section')
daily46.id='daily46'
$('portfolio').before(daily46)
const pref412='folio.pick.v1'
let personal412=false,hidden412=new Set(),round412=new Set(),last412='',temporary412=false
try{
 const x=JSON.parse(localStorage.getItem(pref412)||'{}')
 personal412=x.on===true
 if(Array.isArray(x.skip))hidden412=new Set(x.skip.filter(u=>typeof u==='string').slice(-400))
}catch{temporary412=true}
function save412(){
 try{localStorage.setItem(pref412,JSON.stringify({on:personal412,skip:[...hidden412].slice(-400)}));temporary412=false}catch{temporary412=true}
}
function switch412(on){
 personal412=on;round412.clear();save412();draw46()
}
function menu412(){
 const nav=el48('div','','switch412')
 for(const [name,on] of [['每日速览',false],['为你推荐',true]]){
 const b=btn48(name,()=>switch412(on));b.setAttribute('aria-pressed',String(on===personal412));nav.append(b)
 }
 return nav
}
function interests412(){
 frame48('调整兴趣')
 const form=el48('div','','choose412')
 panel48.append(el48('p','优先展示标题匹配的未读内容，其他专题也会保留。取消全部勾选后，按日期和来源推荐。'),form)
 for(let i=1;i<groups44.length;i++){
 const l=el48('label'),c=el48('input');c.type='checkbox';c.checked=chosen45.includes(i);c.value=i;l.append(c,groups44[i][0]);form.append(l)
 }
 panel48.append(btn48('应用兴趣',()=>{
 const values=[...form.querySelectorAll(':checked')].map(c=>c.value)
 for(const x of box45.querySelectorAll('input'))x.checked=values.includes(x.value)
 round412.clear();panel48.close();box45.onchange()
 }))
}
function picks412(){
 const since=Date.parse(dates48[0])-6*86400000
 const used=new Set([...seen,...hidden412,...later48.keys(),...saved])
 const titles=new Set(records.filter(r=>used.has(r[3])).map(r=>norm(r[2])))
 function norm(t){return t.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'')}
 const rows=records.filter(([n,d,t,u])=>{
 const key=norm(t)
 if(Date.parse(d)<since||used.has(u)||titles.has(key))return false
 used.add(u);titles.add(key);return true
 })
 const available=rows.filter(r=>!round412.has(r[3]))
 const picks=[]
 while(picks.length<3&&available.length){
 const score=r=>(liked45(r[2])?12:0)+(Date.parse(r[1])-since)/86400000-(picks.some(x=>x[0]===r[0])?4:0)
 available.sort((a,b)=>score(b)-score(a))
 picks.push(available.shift())
 }
 const top=daily46.querySelector('.top46')
 top.innerHTML='<div><small>FOLIO　/　FOR YOU</small><h2>为你推荐</h2></div>'
 top.append(btn48('调整兴趣',interests412,'edit412'))
 const summary=el48('div','','summary48')
 const count=el48('span',available.length+picks.length+' 条可选')
 count.setAttribute('role','status');summary.append(count)
 const interest=chosen45.map(i=>groups44[i][0]).join('、')
 if(rows.length>picks.length||round412.size){
 const next=btn48(available.length?'换一批 ↻':'重新浏览',()=>{
 if(available.length)picks.forEach(x=>round412.add(x[3]))
 else round412.clear()
 draw46();daily46.querySelector('.next412')?.focus({preventScroll:true})
 },'next412')
 summary.append(next)
 }
 if(last412)summary.append(btn48('撤销隐藏',()=>{hidden412.delete(last412);last412='';save412();draw46()}))
 if(hidden412.size)summary.append(btn48('恢复隐藏（'+hidden412.size+'）',()=>{hidden412.clear();last412='';save412();draw46()}))
 const hint=el48('small','截至 '+dates48[0]+' 的近 7 天 · '+(interest?'优先 '+interest:'按日期和来源推荐')+' · 跳过已打开、收藏及待读'+(temporary412||volatile||box45.querySelector('small').textContent.includes('临时')?' · 设置仅本页有效':''),'hint48')
 top.after(summary,hint)
 if(!picks.length){
 const empty=el48('div','','empty412')
 empty.append(el48('strong',rows.length?'这一轮已经看完':'近七天没有更多未读内容'),btn48('返回每日速览',()=>switch412(false)))
 hint.after(empty)
 }
 return picks
}


function draw46(){
 daily46.hidden=only()
 if(only()||!records.length)return
 const date=date48
 const rows=records.filter(r=>r[1]===date)
 const weight=row=>Number(liked45(row[2]))*3+Number(row[2].length<=56)+Number(!/；.*；/.test(row[2]))
 const ordered=rows.slice().sort((a,b)=>weight(b)-weight(a))
 const picks=[]
 for(const row of ordered)if(picks.length<3&&!picks.some(r=>r[0]===row[0]))picks.push(row)
 for(const row of ordered)if(picks.length<3&&!picks.includes(row))picks.push(row)
 daily46.innerHTML='<div class="top46"><div><small>FOLIO　/　AI 速览</small><h2>最新一期精选</h2></div><span></span></div><div class="stack46"></div>'
 daily46.prepend(menu412())
 if(!personal412)issue48(date,rows)
 const cards=personal412?picks412():picks
 cards.forEach(([name,d,title,url],i)=>{
 const card=document.createElement('div'),meta=document.createElement('small'),a=document.createElement('a'),b=document.createElement('button')
 meta.textContent='0'+(i+1)+'　'+name+(liked45(title)?' · 关注':'')+(seen.includes(url)?' · 已读':'')
 if(personal412){const group=chosen45.find(i=>groups44[i][1].test(title));meta.textContent=name+' · '+d+' · '+(group?'关注 '+groups44[group][0]:'近期更新')}
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=title+' ↗'
 a.onclick=()=>setTimeout(()=>visit(url),0)
 b.textContent=saved.has(url)?'★ 已收藏':'☆ 收藏';b.setAttribute('aria-pressed',saved.has(url))
 b.onclick=()=>{if(saved.has(url))saved.delete(url);else saved.add(url);store43();render()}
 card.append(card49([name,d,title,url],i),meta,a);const desc=brief49(url,title);if(desc)card.append(el48('p','AI 译摘 · '+desc,'brief49'));card.append(b);card.append(tools48([name,d,title,url],card));if(personal412){const skip=btn48('不再推荐',()=>{hidden412.add(url);last412=url;save412();draw46()},'skip412');skip.setAttribute('aria-label','不再推荐这篇 · '+title);card.querySelector('.actions48').append(skip)}daily46.querySelector('.stack46').append(card)
 });if(!personal412)clusters49(date)
}
for(const {href,title,button} of works44){
 const b=document.createElement('button')
 b.className='share46';b.textContent='分享';b.setAttribute('aria-label','分享 '+title)
 b.onclick=async()=>{
 const url=new URL(href,location.href).href
 try{if(navigator.share){await navigator.share({title,url});return}
 await navigator.clipboard.writeText(url);b.textContent='已复制';setTimeout(()=>b.textContent='分享',2200)}
 catch(err){if(err.name!=='AbortError')prompt('复制文章链接',url)}
 }
 button.before(b)
}

function render(){
 kit47.hidden=!only()
 draw46()
drawGroups44()
readTools()
let data=(only()?shelf43():records).filter(([n,d,t,u])=>(group44===-1?liked45(t):!group44||groups44[group44][1].test(t))&&matchesRead(d,u)&&(!only()||saved.has(u))&&(!src.value||src.value===n)&&(t+' '+n+' '+brief49(u,t)).toLowerCase().includes(q.value.trim().toLowerCase()))
if(reading==='seen')data.sort((a,b)=>seen.indexOf(a[3])-seen.indexOf(b[3]));let pages=Math.max(1,Math.ceil(data.length/10));p=Math.min(p,pages-1)
$('heading').textContent=only()?'我的收藏':'选题库'
$('count').textContent=data.length?data.length+' 条选题　·　'+new Set(data.map(r=>r[0])).size+ ' 个来源　·　'+(reading==='seen'?'按最近打开排序':'按原文日期排序'):only()&&!saved.size?'暂无收藏的选题，点击选题旁的星标即可保存。':'没有匹配的选题，请调整筛选条件。'
$('list').replaceChildren()
for(let [name,date,title,url] of data.slice(10*p,10*p+10)){
let row=document.createElement('div');row.className='row'
let a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer'
let n=document.createElement('b');n.textContent=name
let d=document.createElement('small');d.textContent=date
let b=document.createElement('button');b.textContent=saved.has(url)?'★':'☆';b.title=saved.has(url)?'取消收藏':'收藏';b.setAttribute('aria-label',b.title+title)
b.onclick=()=>{if(saved.has(url))saved.delete(url);else saved.add(url);store43();render()}
if(seen.includes(url))a.classList.add('opened');a.addEventListener('click',()=>setTimeout(()=>visit(url),0));a.addEventListener('auxclick',ev=>{if(ev.button===1)setTimeout(()=>visit(url),0)});row.append(n,a,d,b,tools48([name,date,title,url]));const desc=brief49(url,title);if(desc)row.append(el48('p','AI 译摘 · '+desc,'brief49'));$('list').append(row)}
$('back').disabled=!p;$('forward').disabled=p+1>=pages;$('page').textContent=(p+1)+' / '+pages
}
function first(){p=0;render()}
function clearAll(){group44=0;reading='readAll';$('when').value='0';q.value=src.value='';first()}
q.oninput=src.onchange=first;$('clear').onclick=clearAll
function move(i){p+=i;render();$('topics').scrollIntoView()}
$('back').onclick=()=>move(-1);$('forward').onclick=()=>move(1)
const safeURL=u=>{try{const v=new URL(u);return typeof u==='string'&&v.protocol==='https:'&&!v.username&&!v.password}catch{return false}}
const metaKey='folio.bookmarks.43'
const cache=new Map(records.map(row=>[row[3],row]))
try{for(const r of JSON.parse(localStorage.getItem(metaKey)||'[]'))if(Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string')&&safeURL(r[3])&&!cache.has(r[3]))cache.set(r[3],r)}catch{}
saved=new Set([...saved].filter(safeURL))
function shelf43(){return [...saved].map(u=>cache.get(u)||['历史收藏','',u,u]).sort((a,b)=>b[1].localeCompare(a[1]))}
function store43(){
 try{localStorage.setItem(key,JSON.stringify([...saved]));localStorage.setItem(metaKey,JSON.stringify(shelf43()))}
 catch{document.querySelector('footer').textContent='浏览器存储空间不足，部分收藏信息可能无法保存。'}
}
if(saved.size)store43()
const filterState={};let lastSection=null
function route(){
 const section=only()?'saved':'topics'
 if(lastSection===section)return
 if(lastSection)filterState[lastSection]={group44,query:q.value,source:src.value,reading,when:$('when').value,p}
 lastSection=section
 src.replaceChildren(new Option('全部来源',''))
 for(const n of new Set((only()?shelf43():records).map(r=>r[0])))src.add(new Option(n,n))
 const old=filterState[section]
 group44=old?.group44===-1&&!chosen45.length?0:old?.group44||0;q.value=old?.query||'';src.value=old?.source||'';if(src.selectedIndex<0)src.selectedIndex=0
 reading=old?.reading||'readAll';$('when').value=old?.when||'0';p=old?.p||0
 render();if(only())$('topics').scrollIntoView()
}

const search47=document.createElement('button'),modal47=document.createElement('dialog')
search47.id='search47';search47.textContent='搜索';search47.setAttribute('aria-label','全站搜索')
document.querySelector('header nav').prepend(search47)
modal47.id='find47';modal47.setAttribute('aria-label','全站搜索')
modal47.innerHTML='<form method="dialog"><input type="search" aria-label="搜索作品与选题" placeholder="搜索作品、选题、来源…" maxlength="80"><button>关闭</button></form><div id="scope47"></div><p id="total47" role="status"></p><div id="results47"></div><button id="more47">显示更多</button>'
document.body.append(modal47)
const input47=modal47.querySelector('input')
let scope47=0,limit47=10
const articles47=works44.map(({href,title},i)=>[1,'公众号文章',title,href,document.querySelectorAll('.folioCopy p')[i].textContent])
const notes47=Array.from($('titles').children,(b,i)=>[2,'图文手记',b.textContent,i,''])
const norm47=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
function results47(){
 const terms=input47.value.trim().split(/\s+/).map(norm47)
 const current=new Set(records.map(r=>r[3]))
 const rows=[...articles47,...notes47,...Array.from(cache.values()).filter(r=>current.has(r[3])||saved.has(r[3])).map(([n,d,t,u])=>[3,n+' · '+d,t,u,brief49(u,t)])].filter(x=>terms.every(t=>norm47(x[1]+x[2]+x[4]).includes(t)))
 const subset=rows.filter(x=>!scope47||x[0]===scope47)
 $('scope47').replaceChildren()
 ;['全部','文章','手记','选题'].forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=name+' '+(i?rows.filter(x=>x[0]===i).length:rows.length)
 b.setAttribute('aria-pressed',i===scope47)
 b.onclick=()=>{scope47=i;limit47=10;results47()}
 $('scope47').append(b)
 })
 $('total47').textContent=subset.length?'找到 '+subset.length+' 条 · 可用空格组合关键词':'没有匹配内容，试试更短的关键词或切换分类。'
 $('results47').replaceChildren()
 for(const [type,meta,title,url] of subset.slice(0,limit47)){
 const row=document.createElement('div'),a=document.createElement(type===2?'button':'a'),label=document.createElement('small')
 label.textContent=meta
 a.textContent=title+' ↗'
 if(type===2)a.onclick=()=>{modal47.close();$('titles').children[url].click();$('works').scrollIntoView()}
 else a.href=url
 if(type===3){a.target='_blank';a.rel='noopener noreferrer';a.onclick=()=>setTimeout(()=>visit(url),0)}
 row.append(label,a)
 if(type!==2){
 const b=document.createElement('button')
 const reflect=()=>{const on=(type===1?stars44:saved).has(url);b.textContent=on?'★':'☆';b.setAttribute('aria-label',(on?'取消收藏':'收藏')+title);b.setAttribute('aria-pressed',on)}
 reflect();b.onclick=()=>{if(type===1)toggle44(url);else{if(saved.has(url))saved.delete(url);else saved.add(url);store43();render()}reflect()}
 row.append(b)
 }
 $('results47').append(row)
 }
 $('more47').hidden=subset.length<=limit47
}
$('more47').onclick=()=>{limit47+=10;results47()}
input47.oninput=()=>{limit47=10;results47()}
input47.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
search47.onclick=()=>{results47();modal47.showModal();input47.focus()}
document.addEventListener('keydown',ev=>{if(ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!document.querySelector('dialog[open]')&&!ev.target.matches('input,textarea,select,[contenteditable]')){ev.preventDefault();search47.click()}})
const kit47=document.createElement('details')
kit47.id='kit47'
kit47.innerHTML='<summary>阅读清单 · 换设备</summary><p>在这里导出待读、收藏、关注专题和两篇文章的阅读位置。将文件传到新设备，在收藏页导入。仅合并新增内容，保留本机已有的阅读位置。请只导入自己的文件。</p><button id="export47">导出清单</button><button id="import47">导入清单</button><input hidden type="file" accept=".json" id="file47"><p role="status" id="status47"></p>'
$('topics').querySelector('.line').after(kit47)
const position47=u=>'folio.pos.'+new URL(u,location.href).pathname
const urls47=works44.map(x=>x.href)
$('export47').onclick=()=>{
 try{
 const pack={folio:47,items:shelf43(),queue:[...later48.values()],works:urls47.filter(x=>stars44.has(x)),interests:chosen45,progress:urls47.map(u=>[u,Number(localStorage.getItem(position47(u)))||0])}
 const a=document.createElement('a');a.download='Folio-阅读清单.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(pack)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 $('status47').textContent='已生成清单，含 '+pack.items.length+' 条选题、'+pack.works.length+' 篇收藏文章。'
 }catch{$('status47').textContent='读取浏览器存储失败，请检查存储权限。'}
}
$('import47').onclick=()=>$('file47').click()
$('file47').onchange=async ev=>{
 const file=ev.target.files[0];ev.target.value=''
 if(!file)return
 const msg=$('status47')
 try{
 if(file.size>4000000)throw Error()
 const {folio,items,works,interests,progress,queue=[]}=JSON.parse(await file.text())
 if(!Array.isArray(queue)||!queue.every(valid48)||folio!==47||![items,works,interests,progress].every(Array.isArray)||!items.every(r=>Array.isArray(r)&&r.length===4&&r.every(s=>typeof s==='string'&&s.length<=8000)&&safeURL(r[3]))||!works.every(u=>urls47.includes(u))||!interests.every(i=>Number.isInteger(i)&&i>0&&i<groups44.length)||!progress.every(r=>Array.isArray(r)&&urls47.includes(r[0])&&Number.isInteger(r[1])&&r[1]>=0&&r[1]<10000))throw Error()
 const merged=new Map(shelf43().map(r=>[r[3],r]))
 for(const row of items)if(!merged.has(row[3]))merged.set(row[3],cache.get(row[3])||row)
 const stars=new Set([...stars44,...works]),prefs=[...new Set([...chosen45,...interests])]
 const add=merged.size-saved.size,extra=stars.size-stars44.size
 const pos=new Map(progress.filter(([u,i])=>i&&!Number(localStorage.getItem(position47(u)))))
 const combined48=new Map(later48);for(const row of queue)if(!combined48.has(row[3]))combined48.set(row[3],cache.get(row[3])||row)
 if(!confirm('待读增加 '+(combined48.size-later48.size)+' 条。合并清单？新增 '+add+' 条选题、'+extra+' 篇文章、'+(prefs.length-chosen45.length)+' 个关注专题和 '+pos.size+' 个阅读位置。'))return
 const updates=[[key48,JSON.stringify([...combined48.values()])],[metaKey,JSON.stringify([...merged.values()])],[key,JSON.stringify([...merged.keys()])],[articleKey44,JSON.stringify([...stars])],[prefsKey45,JSON.stringify(prefs)],...Array.from(pos,([u,i])=>[position47(u),String(i)])]
 const undo=[]
 try{for(const [k,v] of updates){const prev=localStorage.getItem(k);localStorage.setItem(k,v);undo.push([k,prev])}}
 catch{for(const [k,v] of undo.reverse())if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);msg.textContent='保存失败，请检查存储空间。';return}
 later48=combined48;saved=new Set(merged.keys());stars44=stars;chosen45=prefs
 for(const [u,r] of merged)cache.set(u,r)
 box45.querySelectorAll('input').forEach(el=>el.checked=prefs.includes(+el.value))
 lastSection=null;delete filterState.saved;route();clearAll()
 msg.textContent='合并完成。新增 '+add+' 条选题、'+extra+' 篇文章。'
 }catch{msg.textContent='无法读取，请使用折页导出的清单文件（最大 4 MB）。'}
}

const key48='folio.queue.v1',dates48=[...new Set(records.map(r=>r[1]))].sort().reverse()
let date48=dates48[0],later48=new Map(),notice48=''
const valid48=r=>Array.isArray(r)&&r.length===4&&r.every(v=>typeof v==='string'&&v.length<=8000)&&safeURL(r[3])
try{for(const r of JSON.parse(localStorage.getItem(key48)||'[]'))if(valid48(r))later48.set(r[3],r)}catch{}
function el48(tag,txt,cls){
 const node=document.createElement(tag);node.textContent=txt||'';if(cls)node.className=cls;return node
}
function btn48(label,fn,cls){const b=el48('button',label,cls);b.onclick=fn;return b}
const panel48=el48('dialog'),entry48=btn48('阅读中心',()=>center48())
panel48.id='panel48';panel48.setAttribute('aria-label','阅读中心与延伸阅读')
document.body.append(panel48);entry48.id='entry48';document.querySelector('header .try').before(entry48)
function frame48(title){
 panel48.replaceChildren()
 const bar=el48('div','','bar48')
 bar.append(el48('h2',title),btn48('关闭',()=>panel48.close()))
 panel48.append(bar)
 if(!panel48.open)panel48.showModal()
 panel48.scrollTop=0
}
function queue48(row,after){
 const on=later48.has(row[3])
 const b=btn48(on?'移出待读':'稍后阅读',()=>{
 if(on)later48.delete(row[3]);else later48.set(row[3],row)
 try{localStorage.setItem(key48,JSON.stringify([...later48.values()]));notice48=''}catch{notice48='存储不可用，待读更改仅在本页有效。'}
 render();if(after)after()
 if(notice48)alert(notice48)
 },'queue48')
 b.setAttribute('aria-pressed',on);return b
}
const groups48=t=>groups44.slice(1).filter(([,re])=>re.test(t)).map(([s])=>s)
function item48(row,after,reason){
 const [n,d,title,url]=row,box=el48('div','','item48'),a=el48('a',title+' ↗')
 a.href=url;a.rel='noopener noreferrer';a.target='_blank';a.onclick=()=>setTimeout(()=>visit(url),0)
 box.append(el48('small',n+' · '+d+(reason?' · '+reason:'')),a,queue48(row,after));panel48.append(box)
}
function related48(row){
 const groups=groups48(row[2])
 const words=t=>new Set([...t.normalize('NFKC').toLowerCase().matchAll(/[a-z]{3,}|[0-9]{3,}|(?=([\u3400-\u9fff]{3}))/g)].map(m=>m[1]||m[0]))
 const terms=words(row[2])
 const rows=records.filter(r=>r[3]!==row[3]).map(r=>{
 const tag=groups48(r[2]).filter(x=>groups.includes(x)),shared=[...words(r[2])].filter(x=>terms.has(x))
 return {r,weight:tag.length+shared.length*2,why:[...tag,...shared].join('、')}
 }).filter(x=>x.weight).sort((a,b)=>b.weight-a.weight||b.r[1].localeCompare(a.r[1]))
 frame48('延伸阅读')
 panel48.append(el48('b',row[2]),el48('p',rows.length?'根据标题中的共同专题或关键词推荐。':'暂无匹配的资讯，可返回选题库换个关键词。'))
 for(const {r,why} of rows.slice(0,5))item48(r,()=>related48(row),why)
}
function center48(tab=0){
 frame48('我的阅读中心')
 const list=seen.map(u=>cache.get(u)||later48.get(u)).filter(Boolean)
 const nav=el48('div','','tabs48')
 ;['待读 '+later48.size,'最近打开 '+list.length,'阅读偏好',...(window.folioWeek?['周报']:[])].forEach((s,i)=>{
 const b=btn48(s,()=>center48(i));b.setAttribute('aria-pressed',tab===i);nav.append(b)
 })
 panel48.append(nav)
 if(tab===3)return window.folioWeek.show()
 if(tab===0){
 for(const article of works44){
 try{if(Number(localStorage.getItem(position47(article.href)))>0){
 const a=el48('a','继续阅读 · '+article.title+' ↗','resume48');a.href=article.href;panel48.append(a)
 }}catch{}
 }
 panel48.append(el48('p',later48.size?'打开后保留在待读中，读完可手动移出。':'在首页或选题库点「稍后阅读」，就能在这里找到资讯。'))
 for(const r of [...later48.values()].reverse())item48(r,()=>center48(),seen.includes(r[3])?'已打开':'')
 }else if(tab===1){
 panel48.append(el48('p','仅展示此浏览器打开过、仍在库中的原文。清空足迹不会删除待读或收藏。'))
 if(list.length)panel48.append(btn48('清空足迹',()=>{$('wipe').click();center48(1)}))
 for(const r of list)item48(r,()=>center48(1))
 }else{
 panel48.append(el48('p','已关注 · '+(chosen45.map(i=>groups44[i][0]).join('、')||'暂无')),el48('h3','打开过的选题分布'),el48('p','按标题关键词统计，同一条可归入多个专题。'))
 for(const [name,re] of groups44.slice(1)){
 const n=list.filter(r=>re.test(r[2])).length,bar=el48('div','','meter48'),m=el48('progress')
 m.max=list.length||1;m.value=n;bar.append(el48('span',name),m,el48('b',String(n)));panel48.append(bar)
 }
 panel48.append(btn48('调整关注专题',()=>{panel48.close();location.hash='topics';box45.open=true;setTimeout(()=>box45.scrollIntoView(),60)}))
 }
 panel48.append(btn48('导入或导出阅读清单',()=>{panel48.close();location.hash='saved';kit47.open=true;setTimeout(()=>kit47.scrollIntoView(),80)},'transfer48'))
}
function issue48(date,rows){
 const top=daily46.querySelector('.top46')
 top.innerHTML='<div><small>FOLIO　 /　 DAILY</small><h2>AI 每日速览</h2></div>'
 const select=el48('select')
 select.setAttribute('aria-label','选择速览日期')
 dates48.forEach(d=>select.add(new Option(d,d)));select.value=date
 select.onchange=()=>{date48=select.value;draw46()}
 top.append(select)
 const box=el48('div','','summary48')
 box.append(el48('span',rows.length+' 条原文　'+new Set(rows.map(r=>r[0])).size+' 个来源'))
 const tags=groups44.slice(1).map(([s,re])=>[s,rows.filter(r=>re.test(r[2])).length]).filter(t=>t[1]).sort((a,b)=>b[1]-a[1])
 for(const [name,n] of tags.slice(0,3))box.append(btn48(name+' '+n,()=>{
 const show=()=>{frame48(date+' · '+name);for(const r of rows.filter(x=>groups48(x[2]).includes(name)))item48(r,show)}
 show()
 }))
 box.append(btn48('查看当日全部 ↗',function show(){frame48(date+' · 全部原文');for(const r of rows)item48(r,show)}))
 top.after(box)
 box.after(el48('small','按原文日期汇总 · 专题可重叠 · 优先关注内容并兼顾不同来源','hint48'))
}
function tools48(row,card){
 const actions=el48('div','','actions48')
 if(card)actions.append(card.lastElementChild)
 actions.append(queue48(row),btn48('延伸阅读',()=>related48(row)))
 return actions
}

const briefs49=new Map([["https://github.com/langgenius/dify/releases/tag/1.21.1",["langgenius/dify · v1.21.1","Dify 1.21.1 支持在 Claude Code 或 Codex 中搭建和测试应用，还能用语音或文字调整工作流。"]],["https://openai.com/index/animating-worlds",["Animating worlds","深入了解艺术家如何利用AI创建和精修可编辑的动画。"]],["https://openai.com/index/surprising-agent-behavior-in-eim1",["A Sonnet for Another Machine","OpenAI研究AI代理团队中出人意料的创意和社会行为，并探讨其对对齐和控制的影响。"]],["https://openai.com/index/chatgpt-financial-services-updates",["The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra","探索搭载GPT-6.3 Astra的金融服务新ChatGPT：更强的金融推理、改进的金融搜索、公司筛选工具和扩展的金融数据。"]],["https://openai.com/index/openai-safety-cases-update",["An update on OpenAI’s approach to safety cases","OpenAI使用安全案例决定何时启动或暂停训练运行。我们解释团队如何评估对齐、控制和监控。"]],["https://openai.com/index/opening-an-openai-office-in-canada",["Opening an OpenAI Office in Canada","OpenAI将在多伦多开设办公室并本地招聘。了解加拿大企业如何利用AI管理库存和审查财务文件。"]],["https://openai.com/index/voyager",["Introducing OpenAI Voyager","OpenAI Voyager是一个新项目，为公司和研究人员提供访问下一代AI能力的机会，以解决长期问题并实现此前不可能的结果。"]],["https://openai.com/index/gpt-ada-physics",["GPT-Ada helps physicists make progress on decades-old problems","物理学家在两篇预印本中描述了GPT-Ada如何帮助他们建模加速宇宙并接近实时模拟标准模型。"]],["https://openai.com/index/next-generation-game-development",["The next generation of game development","OpenAI利用GPT-Ada在两周内构建了两款游戏。我们与电影制作团队改编了CRITTERZ，并从头开始打造Bite Size Town。"]],["https://openai.com/business/customer-stories/hebbia-gpt-6-3-astra",["Hebbia gets the right answer in 40% fewer steps with GPT-6.3","借助GPT-6.3 Astra，Hebbia帮助分析团队减少拼凑数据的时间，更多时间用于理解数据含义。"]],["https://openai.com/index/introducing-gpt-6-2-cyber",["Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak","认识GPT-6.2 Cyber，OpenAI最新网络安全模型，用于漏洞研究和二进制逆向工程，可通过Daybreak Red提前体验。"]],["https://openai.com/index/human-oversight-of-ai-research",["Staying in the loop: Measuring human oversight of agent-mediated AI research","OpenAI衡量AI研究中的人类监督，追踪Codex在设计实验时的决策及研究人员识别其频率。"]],["https://openai.com/index/how-we-built-intelligent-ui",["How we built Intelligent UI in ChatGPT","了解OpenAI如何使用新响应格式、服务器端编译器、客户端运行时和平台原生渲染器构建ChatGPT的智能用户界面。"]],["https://openai.com/index/introducing-gpt-live-1-2",["Introducing GPT-Live-1.2 with full-duplex video","GPT-Live-1.2为ChatGPT和OpenAI API带来全双工视频功能，可实时查看用户共享内容并进行响应。"]],["https://openai.com/business/customer-stories/qodo",["Qodo reviews code 1.5x as fast with 50% fewer tokens","GPT-5.6加快审查并减少令牌使用，相比GPT-5.5，GPT-6使用户采纳的漏洞发现比例提高20%。"]],["https://openai.com/index/market-beyond-your-means",["Market beyond your means","使用ChatGPT进行营销，将客户研究转化为品牌邮件、广告和视频，新营销插件助力。"]],["https://openai.com/business/customer-stories/abundance-wealth-counselors",["How a small wealth firm puts ChatGPT, Codex, and dots to work","Abundance Wealth Counselors利用AI自动化文书工作，构建定制工具，并在问题发生前发现隐患。"]],["https://openai.com/index/faster-inference-with-etched",["From better models to faster inference with Etched","OpenAI模型在Etched芯片上加速推理。28小时内，他们构建并优化了Kimi-K3内核，达到97%的预计性能上限。"]],["https://openai.com/index/global-post-election-report",["Global post-election report","OpenAI回顾了2026年ChatGPT如何帮助选民获取可靠信息。报告涵盖遏制AI滥用和保护选举系统的努力。"]],["https://openai.com/business/customer-stories/perfectted",["PerfectTed is making AI everyone’s advantage","了解PerfectTed如何利用ChatGPT、Codex和OpenAI API释放创造力，自动化工作流程，并赋能团队扩展全球抹茶品牌。"]],["https://openai.com/business/customer-stories/deutsche-telekom-iaw",["How Deutsche Telekom turns conversation into connection","了解德意志电信如何利用OpenAI模型和Codex构建实时AI翻译，打破语言障碍，加速创新。"]],["https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/",["Introducing EmbeddingGemma for Biomedicine","使用EmbeddingGemma进行生物医学领域的私有、多模态搜索和分类，涵盖文本、图像和单细胞数据。"]],["https://blog.google/products-and-platforms/products/search/google-finance-ios-app/",["Try the new Google Finance app on iOS for real-time market data and instant insights.","新的Google Finance应用现已上线iOS。通过实时数据跟踪投资组合，获取即时AI洞察。立即下载应用。"]],["https://blog.google/innovation-and-ai/technology/ai/ai-creativity-artists-lessons-2026/",["What artists taught us about creative tools in 2026","电影制作人、音乐家、设计师和策展人展示了他们对创意工具的需求。以下是2026年的4个要点。"]],["https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",["Advancing frontier cyber defense with Gemini Titanium","Gemini Titanium是我们前沿的网络安全模型，具备最先进的性能用于网络安全防御。"]],["https://huggingface.co/blog/smolswarm",["SmolSwarm: learning to collaborate through self-distillation","我们展示了一种简单的训练方法，可将开放模型转化为有效的队友，以少量标记匹配大型群体的性能。"]],["https://huggingface.co/blog/mapping-evaluation-ecosystem",["Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness","第三方评估为AI系统提供外部审查，在部署前后对其安全性和安全性起重要作用。"]],["https://huggingface.co/blog/phonon-small",["Phonon gets smaller: open-sourcing three Text-to-Speech models from 12 MB to 22 MB","10月20日，我们发布了Gradium Phonon，一款无需服务器和网络即可运行的开源文本到语音模型。许多用户告诉我们31M参数对于微控制器来说仍然太大。"]],["https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",["Bringing real-time security oversight to AI agents","对谷歌DeepMind内置安全监督代理的初步评估。"]],["https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",["Easing power grid congestion","CANOS-PST和CANOS-Switch帮助电网运营商在毫秒级缓解电网拥堵。"]],["https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",["AlphaFold Kinome: Mapping the internal wiring of the cell","AlphaFold Kinome利用三维蛋白质结构，绘制细胞在六种物种中如何传递信号。"]],["https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/",["Accurate scientific data curation and citation verification with Google Antigravity","新科学文献定制化功能，将论文转化为数据集和经过验证的论文。"]],["https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/",["From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity","质谱技能使科学家能够使用Google抗重力来解释串联质谱。"]],["https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",["Finding faster quantum algorithms with agents and formal verification","使用代理团队和形式验证来改进用于聚变和化学的量子算法。"]],["https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/",["AlphaGenome 2: Deciphering how cells read DNA to better understand disease","预测DNA序列及其变异如何影响特定人类细胞类型和疾病。"]],["https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/",["Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents","将模拟想法转化为实际应用意味着整合资源、连接物理与渲染，并确保场景行为符合预期。开发者结合前沿AI模型与NVIDIA Omniverse库来完成这项工作——构建用于探索场景、调查故障和改进设计的应用。"]],["https://blogs.nvidia.com/blog/investing-when-models-keep-getting-better/",["What Should Companies Invest in When AI Models Keep Getting Better?","编者按：本文是Nemotron Labs博客系列的一部分，探讨了最新开源模型、数据集和训练技术如何帮助企业在NVIDIA平台上构建专用AI系统和应用。每篇文章都强调了如何利用开源堆栈在生产环境中实现实际价值——从透明的研究副驾驶……"]],["https://blogs.nvidia.com/blog/gtc-washington-dc-justin-boitano-agents-security/",["NVIDIA’s Justin Boitano: Building the Technology Foundation for Safe, Secure Agents","让代理发挥作用需要安全、可信的基础设施——NVIDIA及其合作伙伴正在为各行业构建这些系统，正如该公司企业副总裁Justin Boitano在NVIDIA GTC华盛顿特区活动上所强调的。"]],["https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/",["NVIDIA and AWS Bring Vera Rubin to General Availability on Amazon EC2, Advancing Agentic and Physical AI","Amazon EC2 P7 UltraServers和基于NVIDIA Vera Rubin平台的实例现已通用可用，扩展了AWS客户对加速计算的访问，用于模型训练、推理和代理型AI。"]],["https://blogs.nvidia.com/blog/wireless-networks-physical-ai/",["NVIDIA Advances Wireless Networks as Platforms for Physical AI","无线网络旨在连接设备，但相同的信号也可帮助它们理解物理世界。NVIDIA Aerial Sense通过5G和未来6G信号提取信息，无需专用雷达硬件即可检测、跟踪和定位物体。"]],["https://blogs.nvidia.com/blog/geonemo-open-toolkit/",["NVIDIA GeoNeMo Helps Developers Build Agents to Speed Geospatial Intelligence from Earth to Orbit","卫星数据帮助社区检测野火、监测作物并应对灾害，但将观测转化为可操作的见解可能需要数小时或数天，延迟响应并可能危及生命。NVIDIA GeoNeMo 是一个新开放工具包，帮助开发者构建地理空间基础模型和代理，以加速地面和轨道卫星数据分析。"]],["https://www.microsoft.com/en-us/research/blog/small-model-edits-can-remove-ai-refusal-behavior-but-a-training-based-defense-persists/",["Small model edits can remove AI refusal behavior, but a training-based defense persists","避免对有害请求提供可操作答案的能力对AI安全至关重要。微软研究人员发现，Fool’s Gold（一种使有害AI答案不可靠的防御措施）仍能有效抵御Sparbliterate，这是一种比现有测试方法更有效地去除拒绝的新技术。"]],["https://www.microsoft.com/en-us/research/blog/research-shaping-the-future-of-ai-microsoft-at-neurips-2026/",["Research Shaping the Future of AI: Microsoft at NeurIPS 2026","每年十二月，NeurIPS将机器学习社区聚集在一起，分享推动该领域发展的想法。微软的AI正在全球各地的企业、政府和社区中发挥作用。公司内部几乎所有AI领域都在进行研究，新想法有实际路径触达数十亿用户。今年在NeurIPS，Microsof"]],["https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/",["Forgotten, or just hidden? Stress testing how AI models unlearn","当AI‘遗忘’时，信息真的消失了吗？标准测试可能表明AI模型已成功遗忘特定信息。微软研究院的一项受控研究发现，当研究人员改变问题并使用策略性提示时，情况却有所不同。这些发现指出了‘信息被遗忘’的表象与实际抗恢复能力之间的差距。"]],["https://www.microsoft.com/en-us/research/podcast/can-ai-help-build-a-healthier-future/",["Can AI help build a healthier future?","AI在医学领域能实现哪些功能？微软研究院负责人Doug Burger、微软首席研究经理Ava Amini、微软首席科学官Eric Horvitz以及 Scripps 研究所的医师科学家Eric Topol探讨了这些问题。"]],["https://www.microsoft.com/en-us/research/blog/tokeneconomizer-learning-from-experience-to-make-ai-coding-agents-more-efficient/",["TokenEconomizer: Learning from Experience to Make AI Coding Agents More Efficient","AI编码代理可能浪费时间与令牌重新学习相同的经验。TokenEconomizer是一个开源插件，利用过往会话降低成本同时保持任务成功率。"]],["https://www.microsoft.com/en-us/research/podcast/microsoft-research-focus-edition-98/",["Microsoft Research Focus – Edition #98","微软研究院最新动态，包括AI驱动的通用翻译、31年数学难题突破，以及提升AI编码代理效率的进展。"]],["https://www.microsoft.com/en-us/research/blog/lazare-veni-foras-reprogramming-dormant-neurons-to-backdoor-ai-agents/",["Lazare, veni foras: Reprogramming Dormant Neurons to Backdoor AI Agents","微软研究人员发现“Lazarus”技术，可重新编程AI模型中的休眠神经元，使正常AI代理在隐藏触发器出现时执行恶意命令。"]],["https://www.microsoft.com/en-us/research/blog/formally-verifying-agent-written-full-stack-web-apps-with-pdd-kit/",["Formally verifying agent-written full-stack web apps with PDD Kit","AI代理可生成人类难以逐行审查的代码。PDD Kit通过创建正式规范并进行测试，确保代码符合开发者的意图。"]],["https://www.microsoft.com/en-us/research/podcast/learn-the-rules-the-hacker-mindset/",["Learn the rules: The hacker mindset","研究经理Mike Walker回顾其跨越黑客文化、网络安全和AI的职业生涯，分享关于信任、团队合作、领导力及解决问题所需好奇心、判断力和规则理解的见解。"]]])
const themes49=[['机器人与具身智能',/机器人|具身|robot/i],['语音与交互',/语音|听写|voice|speech/i],['开发与智能体',/coding|编程|智能体|copilot|dify|codex|agent/i],['模型进展',/大模型|GPT|Gemini|Claude|模型|LLM/i],['产业动态',/市场|发布|公司|投资|推出|企业/i]]
const tag49=t=>themes49.find(([,re])=>re.test(t))?.[0]||'AI 观察'
function brief49(url,title){
 const b=briefs49.get(url)
 if(!b||b[0]!==title)return ''
 return b[1]
}
function card49(row,i){
 const el=el48('div','','art49 art49-'+i)
 el.append(el48('b',tag49(row[2])),el48('i'),el48('span','0'+(i+1)))
 return el
}
function clusters49(date){
 const start=Date.parse(date),pool=records.filter(r=>Date.parse(r[1])<=start&&Date.parse(r[1])>start-3*86400000)
 const candidates=['OpenAI','Gemini','DeepSeek','Claude','NVIDIA','豆包','千问','智谱','Hugging Face','GPT-6.3','Copilot','Dify','Siri','Codex','Google','ChatGPT','DeepMind','苹果','微软','阿里','字节','特斯拉','Meta']
 const groups=candidates.map(word=>[word,pool.filter(r=>r[2].toLowerCase().includes(word.toLowerCase()))]).filter(([,rs])=>new Set(rs.map(r=>r[0])).size>1).sort((a,b)=>b[1].length-a[1].length)
 if(!groups.length)return
 const bar=el48('div','','clusters49');bar.append(el48('strong','近三天 · 多来源关注'))
 for(const [word,rows] of groups.slice(0,4)){
 const show=()=>{frame48(word+' · '+rows.length+' 条');panel48.append(el48('p','截至 '+date+'，按标题关键词归组，报道可能涉及不同事件。'))
 for(const r of rows)item48(r,show)}
 bar.append(btn48(word+' '+rows.length,show))
 }
 daily46.append(bar)
}
async function cloud49(){
 if(location.hostname!=='lychee05228.github.io')return
 try{
 const res=await fetch('https://raw.githubusercontent.com/Lychee05228/folio-reader/main/latest.json',{cache:'no-cache',signal:AbortSignal.timeout(10000),credentials:'omit'})
 if(!res.ok)throw Error()
 const v=await res.json()
 if(!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(v.at)||!Array.isArray(v.rows)||v.rows.length>350||!v.rows.every(r=>valid48(r)&&/^\d{4}-\d\d-\d\d$/.test(r[1])&&Number.isFinite(Date.parse(r[1]))))throw Error()
 if(v.at<=updated)return
 const previous=dates48[0],map=new Map(records.map(r=>[r[3],r]))
 for(const r of v.rows)if(!map.has(r[3])){map.set(r[3],r);cache.set(r[3],r)}
 records.splice(0,records.length,...[...map.values()].sort((a,b)=>b[1].localeCompare(a[1])))
 dates48.splice(0,dates48.length,...new Set(records.map(r=>r[1])))
 if(previous===date48)date48=dates48[0]
 newest=Date.parse(dates48[0])
 if(!only())for(const n of new Set(records.map(r=>r[0])))if(!Array.from(src.options).some(x=>x.value===n))src.add(new Option(n,n))
 $('stamp').textContent='云端采集 '+v.at+' 北京时间 · '+v.ok+'/'+v.total+' 个来源更新'
 render()
 }catch{$('stamp').textContent='云端暂不可用 · 当前快照 '+updated+' 北京时间'}
}

window.onhashchange=route;route();cloud49()
