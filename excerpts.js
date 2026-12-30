;(()=>{
const titles={'human-ai.html':'当AI越来越像人，人会越来越像什么？','voice-keyboard.html':'AI语音输入越来越方便，为什么我们还离不开键盘？'}
const path=location.pathname.split('/').pop(),bar=document.querySelector('.reader45'),home=document.querySelector('#collectionTitle')
if(!bar&&!home)return
const key='folio.excerpts.1'
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
const button=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b}
const style=el('style',`
.fclip{font:15px/1.65 "Microsoft YaHei",sans-serif;color:#17264a;background:#fff;border:1px solid #dce3f3;border-radius:20px;width:min(620px,94vw);max-width:94vw;padding:0;box-shadow:0 20px 80px #0d214433;box-sizing:border-box;overflow:hidden}
.fclip[open]{display:flex;flex-direction:column;height:min(75dvh,700px);margin:auto}
.fclip::backdrop{background:#08163080}
.fclip .fcHead,.fclip .fcRow{display:flex;justify-content:space-between;align-items:center;gap:8px}
.fclip .fcHead{padding:16px 18px 10px;font-size:19px;font-weight:700}
.fclip .fcTools{padding:0 18px 12px;border-bottom:1px solid #dde5f5}
.fclip button,.fcOpen{font:600 14px/1.5 "Microsoft YaHei",sans-serif;color:#2448cf;background:#edf2ff;border:0;border-radius:9px;padding:9px 12px;cursor:pointer;white-space:nowrap}
.fclip button:hover,.fclip [aria-pressed=true],.fcOpen:hover{background:#2549d8;color:white}
.fclip input{width:100%;box-sizing:border-box;font-size:16px;padding:11px 12px;border:1px solid #acbcdf;border-radius:10px;background:transparent;color:inherit;margin:0 0 10px}
.fclip .fcList{overflow:auto;overscroll-behavior:contain;flex:1;padding:0 18px 12px}
.fclip .fcItem{padding:15px 0;border-bottom:1px solid #cad5eb80;overflow-wrap:anywhere}
.fclip .fcText{margin:6px 0 10px;white-space:pre-wrap}
.fclip .fcMeta{font-size:13px;opacity:.8}
.fclip .fcFoot{font-size:13px;padding:10px 18px;background:#f1f5ff;color:#3a5176}
.fclip mark{color:#17264a;background:#ffe4a2}
.fclip a{color:inherit;text-decoration:underline;text-underline-offset:4px;padding:6px 0}
.dark45 .fclip{background:#18263a;color:#eef4ff}
body:has(.fclip[open]){overflow:hidden}
article .fcTarget{outline:2px solid #ff874b;outline-offset:4px;border-radius:4px}
.reader45{flex-wrap:wrap}
@media(max-width:480px){.reader45 button{padding:7px 5px}.fcOpen{padding:7px 9px;font-size:13px}.fclip[open]{height:85dvh}}
@media print{.fcOpen,.fclip[open]{display:none}article .fcTarget{outline:none}}`)
document.head.append(style)
const records=new Map()
if(bar){
 let heading='开篇'
 for(const n of document.querySelectorAll('article h2,article p')){
  if(n.tagName==='H2'){heading=n.textContent.trim();continue}
  const text=n.textContent.trim()
  if(text.length<8||/配图均?由\s*AI\s*生成/.test(text)||n.closest('#readerpoll,aside,footer,figure,nav,button'))continue
  let h=2166136261
  for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619)
  const id='fc-'+(h>>>0).toString(36)
  if(!records.has(id))records.set(id,{id,text,path,heading,n})
 }
}
let saved=[],blocked=false,only=!!home
function read(){if(blocked)return;
 try{
 const a=JSON.parse(localStorage.getItem(key)||'[]')
 saved=a.filter(x=>x&&Object.hasOwn(titles,x.path)&&/^fc-[a-z0-9]+$/.test(x.id)&&typeof x.text==='string')
 blocked=false
 }catch{blocked=true}
}
function jump(id){
 const n=records.get(id)?.n
 if(!n)return
 document.querySelector('.fcTarget')?.classList.remove('fcTarget')
 n.classList.add('fcTarget')
 n.setAttribute('tabindex','-1');n.focus({preventScroll:true})
 window.scrollBy(0,n.getBoundingClientRect().top-bar.offsetHeight-20)
 setTimeout(()=>n.classList.remove('fcTarget'),4000)
}
if(bar){
 const follow=()=>{if(location.hash.startsWith('#fc-'))jump(location.hash.slice(1))}
 window.addEventListener('hashchange',follow)
 if(document.readyState==='complete')follow();else window.addEventListener('load',follow)
}
const modal=el('dialog',null,'fclip'),head=el('div',null,'fcHead'),tools=el('div',null,'fcTools'),input=el('input'),list=el('div',null,'fcList'),foot=el('div',null,'fcFoot'),line=el('div',null,'fcRow'),count=el('span',null,'fcMeta')
modal.setAttribute('aria-label','段落查找与摘录')
input.type='search';input.placeholder=home?'搜索已摘录的文字或篇名':'输入关键词，查找正文段落';input.setAttribute('aria-label',input.placeholder)
foot.setAttribute('role','status')
head.append(el('strong',home?'我的摘录':'查找与摘录'),button('关闭',()=>modal.close()))
const toggle=button('只看本篇摘录',()=>{only=!only;draw()})
if(bar)line.append(toggle)
line.append(count);tools.append(input,line);modal.append(head,tools,list,foot);document.body.append(modal)
const open=button('',()=>{
 read();input.value='';only=!!home;draw();modal.showModal()
 if(innerWidth<600)head.querySelector('button').focus()
 else input.focus()
})
function label(){open.textContent=home?'我的摘录 · '+saved.length:'查找摘录'}
open.setAttribute('aria-haspopup','dialog')
if(home&&document.getElementById('panel48')){
 const panel=document.getElementById('panel48')
 new MutationObserver(()=>{
  const tabs=panel.querySelector('.tabs48')
  if(!tabs||tabs.querySelector('.fcAccess'))return
  const link=button('我的摘录',()=>{panel.close();open.click()})
  link.className='fcAccess'
  tabs.append(link)
 }).observe(panel,{childList:true})
}
if(home){open.className='fcOpen';home.parentNode.querySelector('span')?.before(open)}
else bar.querySelector('span').before(open)
function draw(keep=false){
 const y=keep?list.scrollTop:0,q=input.value.trim().toLowerCase()
 const items=(home?saved:[...records.values()]).filter(x=>(home||!only||saved.some(s=>s.id===x.id&&s.path===path))&&(x.text+(home?titles[x.path]:'')).toLowerCase().includes(q))
 label();toggle.setAttribute('aria-pressed',String(only))
 count.textContent=items.length+' 段';list.replaceChildren()
 foot.textContent=blocked?'存储不可用，摘录仅在本页暂存。':'摘录仅保存在当前浏览器。移除后可在原文重新摘录。'
 if(!items.length){
 list.append(el('div',q?'没有找到匹配的段落，试试更短的关键词。':home?'打开一篇公众号作品，点击顶部「查找摘录」，即可保存喜欢的段落。':'还没有摘录，切换到全部段落后点「摘录」。','fcItem'))
 if(q)list.append(button('清空搜索',()=>{input.value='';draw();input.focus()}))
 if(home&&!q)for(const [url,t] of Object.entries(titles)){const a=el('a',t);a.href=url;list.append(el('br'),a)}
 }
 for(const x of items){
 const box=el('div',null,'fcItem'),txt=el('div',null,'fcText'),actions=el('div',null,'fcRow')
 const idx=q?x.text.toLowerCase().indexOf(q):-1
 if(idx<0)txt.textContent=x.text
 else txt.append(x.text.slice(0,idx),el('mark',x.text.slice(idx,idx+q.length)),x.text.slice(idx+q.length))
 const a=el('a',home?'回到原文 ↗':'定位原文')
 a.href=x.path+'#'+x.id
 if(bar)a.onclick=ev=>{ev.preventDefault();modal.close();jump(x.id)}
 const match=s=>s.id===x.id&&s.path===x.path
 const has=saved.some(match)
 const b=button(has?'移除摘录':'摘录',()=>{
 read()
 saved=saved.filter(s=>!match(s))
 if(!has)saved.unshift({id:x.id,path:x.path,text:x.text})
 try{localStorage.setItem(key,JSON.stringify(saved));blocked=false}catch{blocked=true}
 draw(true)
 })
 actions.append(a,b)
 box.append(el('div',home?titles[x.path]:x.heading,'fcMeta'),txt,actions);list.append(box)
 }
 list.scrollTop=y
}
input.oninput=()=>draw()
function refresh(){read();label();if(modal.open)draw(true)}
window.addEventListener('pageshow',refresh);window.addEventListener('storage',ev=>{if(ev.key===key||!ev.key)refresh()});refresh()
})()


;(()=>{
 const key='folio.week.1',off=key+'.paused',day=86400000
 const date=t=>new Date(t+28800000).toISOString().slice(0,10)
 let broken=false
 function paused(){try{return localStorage.getItem(off)==='1'}catch{broken=true;return true}}
 function load(){
  try{
   const raw=JSON.parse(localStorage.getItem(key)||'{}'),min=date(Date.now()-13*day)
   const rows=Object.entries(raw).filter(([d,v])=>d>=min&&d<=date(Date.now())&&Array.isArray(v?.links)&&Array.isArray(v?.books)&&Number.isFinite(v.ms))
   if(rows.length!==Object.keys(raw).length)localStorage.setItem(key,JSON.stringify(Object.fromEntries(rows)))
   return Object.fromEntries(rows)
  }catch{broken=true;return {}}
 }
 function add(t,fn){
  if(paused())return
  const data=load(),k=date(t)
  fn(data[k]??={links:[],books:[],ms:0})
  try{localStorage.setItem(key,JSON.stringify(data))}catch{broken=true}
 }
 function clear(){try{localStorage.removeItem(key)}catch{broken=true}}
 const page=location.pathname.split('/').pop()
 if(['human-ai.html','voice-keyboard.html'].includes(page)){
  let prev=Date.now(),active=prev,visible=!document.hidden&&document.hasFocus()
  function tick(){
   const now=Date.now(),end=Math.min(now,active+60000)
   if(visible&&now-prev<=12000&&end>prev){
    const midnight=Date.parse(date(prev)+'T00:00:00+08:00')+day
    const log=(t,ms)=>add(t,row=>{if(!row.books.includes(page))row.books.push(page);row.ms+=ms})
    log(prev,Math.min(end,midnight)-prev)
    if(end>midnight)log(midnight,end-midnight)
   }
   prev=now
  }
  function sync(){tick();visible=!document.hidden&&document.hasFocus();if(visible)active=prev}
  for(const ev of ['keydown','pointerdown','scroll','touchstart'])window.addEventListener(ev,()=>{if(Date.now()-active>60000)tick();active=Date.now()},{passive:true})
  for(const ev of ['focus','blur','pageshow'])window.addEventListener(ev,sync)
  window.addEventListener('pagehide',()=>{tick();visible=false})
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('storage',ev=>{if(ev.key===key||ev.key===off)prev=Date.now()})
  setInterval(tick,5000)
  return
 }
 if(!document.querySelector('#collectionTitle'))return
 window.folioWeek={
  clear,
  record(url){
   const row=cache.get(url)||later48.get(url)
   add(Date.now(),r=>{if(!r.links.some(x=>x[0]===url))r.links.push([url,row?groups48(row[2]):[]])})
  },
  show(offset=0){
   const rows=load(),until=Date.now()-offset*day
   const days=Array.from({length:7},(_,i)=>date(until-(6-i)*day))
   const links=new Map(),books=new Set(),topics=new Map()
   let total=0,active=0
   const series=days.map(d=>{
    const r=rows[d]||{links:[],books:[],ms:0}
    for(const x of r.links)if(Array.isArray(x)&&Array.isArray(x[1]))links.set(x[0],x[1])
    r.books.forEach(x=>books.add(x));total+=r.ms
    if(r.ms||r.links.length)active++
    return r
   })
   links.forEach(tags=>tags.forEach(t=>topics.set(t,(topics.get(t)||0)+1)))
   const ranked=[...topics].sort((a,b)=>b[1]-a[1]).slice(0,3)
   const duration=ms=>ms>=60000?Math.floor(ms/60000)+' 分 '+Math.floor(ms/1000)%60+' 秒':Math.floor(ms/1000)+' 秒'
   const box=el48('section','','week413')
   panel48.append(box)
   const range=days[0]+' — '+days[6]
   const controls=el48('div','','row413')
   for(const [title,n] of [['近七天',0],['前七天',7]]){
    const b=btn48(title,()=>{box.remove();this.show(n)})
    b.setAttribute('aria-pressed',String(offset===n));controls.append(b)
   }
   controls.append(el48('small',range));box.append(controls)
   const stats=el48('div','','stat413')
   for(const [label,value] of [['活跃天数',active+' 天'],['打开选题',links.size+' 条'],['站内长文',books.size+' 篇']]){
    const cell=el48('div');cell.append(el48('small',label),el48('strong',value));stats.append(cell)
   }
   box.append(stats,el48('h3','长文活跃时长 · 约 '+duration(total)))
   const chart=el48('div','','chart413'),max=Math.max(1000,...series.map(r=>r.ms))
   const info=el48('div','','info413')
   series.forEach((r,i)=>{
    const b=btn48('',()=>{
     for(const x of chart.children)x.setAttribute('aria-pressed',String(x===b))
     info.textContent=b.getAttribute('aria-label')
    })
    b.setAttribute('aria-label',days[i].slice(5)+' · 选题 '+r.links.length+' 条 · 长文 '+duration(r.ms))
    const track=el48('span'),bar=el48('i')
    bar.style.height=r.ms?Math.max(5,100*r.ms/max)+'%':'0'
    track.append(bar);b.append(track,el48('small',days[i].slice(5).replace('-','/')));chart.append(b)
   })
   box.append(chart,info);chart.lastChild.click()
   const names=ranked.map(([t,n])=>t+' '+n+' 条').join('、')
   if(names)box.append(el48('p','常看专题 · '+names+'（按标题分类，可重叠）'))
   if(!active)box.append(el48('p','这七天还没有记录。打开选题原文或阅读公众号作品后，再来看看。'))
   const actions=el48('div','','row413'),tip=el48('p')
   tip.setAttribute('role','status')
   const copy=btn48('复制周报',async()=>{
    const text=['折页阅读周报 · '+range+'（北京时间）','活跃 '+active+' 天，打开 '+links.size+' 条不同选题，浏览 '+books.size+' 篇站内长文，估计活跃时长 '+duration(total)+'。',names?'常看专题（可重叠） · '+names:'','仅统计本浏览器记录，外站仅计打开。'].filter(Boolean).join('\n')
    try{await navigator.clipboard.writeText(text);tip.textContent='已复制周报'}
    catch{const field=el48('textarea');field.readOnly=true;field.value=text;tip.replaceChildren(field);field.select()}
   })
   const pause=btn48(paused()?'恢复统计':'暂停统计',()=>{
    try{localStorage.setItem(off,paused()?'0':'1')}catch{broken=true}
    box.remove();this.show(offset)
   })
   const reset=btn48('清空周报',()=>{if(confirm('清空两周统计？最近打开、阅读位置、收藏和摘录都会保留。')){clear();box.remove();this.show(offset)}})
   actions.append(copy,pause,reset);box.append(actions,tip)
   if(broken)tip.textContent='浏览器存储不可用或记录异常，统计可能不完整。'
   else if(paused())tip.textContent='统计已暂停，原有记录仍可查看。'
   box.append(el48('small','按北京时间统计，仅保留本浏览器最近 14 天的数据。选题按链接去重。两篇公众号长文只估算前台活跃时间，离开页面或 60 秒无操作即暂停。旧记录不补算。'))
  }
 }
})()
