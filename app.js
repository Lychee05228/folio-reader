const $=id=>document.getElementById(id), q=$('query'), src=$('source'),key='folio.library.v1'
let saved=new Set(),p=0
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
for(const name of new Set(records.map(r=>r[0])))src.add(new Option(name,name))
$('stamp').textContent='最近采集 '+updated+' · 北京时间'
const only=()=>location.hash==='#saved'
const readKey='folio.read.v1'
let seen=[],volatile=false
try{const list=JSON.parse(localStorage.getItem(readKey)||'[]');if(Array.isArray(list))seen=list.filter(url=>records.some(r=>r[3]===url))}catch{volatile=true}
const toolbar=document.createElement('div')
toolbar.id='readTools'
toolbar.innerHTML='<div class="pick"><button id="readAll">全部</button><button id="unread">只看未读</button><button id="seen">最近浏览</button><select aria-label="原文时间" id="when"><option value="0">不限日期</option><option value="1">最新一期</option><option value="7">近 7 天</option><option value="30">近 30 天</option></select><button id="wipe">清空足迹</button></div><div id="resume"></div>'
$('count').before(toolbar)
let reading='readAll'
for(const k of ['readAll','unread','seen'])$(k).onclick=()=>{reading=k;first()}
$('when').onchange=first
function persist(){try{localStorage.setItem(readKey,JSON.stringify(seen))}catch{volatile=true}}
$('wipe').onclick=()=>{if(confirm('清空此浏览器的阅读记录？收藏会保留。')){seen=[];persist();reading='readAll';first()}}
function visit(url){
 seen=[url,...seen.filter(x=>x!==url)].slice(0,500);persist();render()
}
const newest=Math.max(...records.map(r=>Date.parse(r[1])||0))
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

function render(){
readTools()
let data=(only()?shelf43():records).filter(([n,d,t,u])=>matchesRead(d,u)&&(!only()||saved.has(u))&&(!src.value||src.value===n)&&(t+' '+n).toLowerCase().includes(q.value.trim().toLowerCase()))
if(reading==='seen')data.sort((a,b)=>seen.indexOf(a[3])-seen.indexOf(b[3]));let pages=Math.max(1,Math.ceil(data.length/10));p=Math.min(p,pages-1)
$('heading').textContent=only()?'我的收藏':'选题库'
$('count').textContent=data.length?data.length+' 条选题　·　'+new Set(data.map(r=>r[0])).size+ ' 个来源　·　'+(reading==='seen'?'按最近打开排序':'按原文日期排序'):only()&&!saved.size?'这里还没有收藏。到选题库点击星标即可保存。':'没有匹配的选题，请调整筛选条件。'
$('list').replaceChildren()
for(let [name,date,title,url] of data.slice(10*p,10*p+10)){
let row=document.createElement('div');row.className='row'
let a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer'
let n=document.createElement('b');n.textContent=name
let d=document.createElement('small');d.textContent=date
let b=document.createElement('button');b.textContent=saved.has(url)?'★':'☆';b.title=saved.has(url)?'取消收藏':'收藏';b.setAttribute('aria-label',b.title+title)
b.onclick=()=>{if(saved.has(url))saved.delete(url);else saved.add(url);store43();render()}
if(seen.includes(url))a.classList.add('opened');a.addEventListener('click',()=>setTimeout(()=>visit(url),0));a.addEventListener('auxclick',ev=>{if(ev.button===1)setTimeout(()=>visit(url),0)});row.append(n,a,d,b);$('list').append(row)}
$('back').disabled=!p;$('forward').disabled=p+1>=pages;$('page').textContent=(p+1)+' / '+pages
}
function first(){p=0;render()}
function clearAll(){reading='readAll';$('when').value='0';q.value=src.value='';first()}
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
 if(lastSection)filterState[lastSection]={query:q.value,source:src.value,reading,when:$('when').value,p}
 lastSection=section
 src.replaceChildren(new Option('全部来源',''))
 for(const n of new Set((only()?shelf43():records).map(r=>r[0])))src.add(new Option(n,n))
 const old=filterState[section]
 q.value=old?.query||'';src.value=old?.source||'';if(src.selectedIndex<0)src.selectedIndex=0
 reading=old?.reading||'readAll';$('when').value=old?.when||'0';p=old?.p||0
 render();if(only())$('topics').scrollIntoView()
}

window.onhashchange=route;route()
