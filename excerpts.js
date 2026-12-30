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
input.type='search';input.placeholder=home?'搜索摘录、笔记、标签或篇名':'搜索正文、笔记或标签';input.setAttribute('aria-label',input.placeholder)
foot.setAttribute('role','status')
head.append(el('strong',home?'我的摘录':'查找与摘录'),button('关闭',()=>modal.close()))
const toggle=button('只看本篇摘录',()=>{only=!only;draw()})
if(bar)line.append(toggle)
line.append(count);tools.append(input,line);modal.append(head,tools,list,foot);document.body.append(modal)
const open=button('',()=>{
 read();filter='';input.value='';only=!!home;draw();modal.showModal()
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
let removed=null,filter='',exportRows=[]
const same=(a,b)=>a.path===b.path&&a.id===b.id
const tagsOf=x=>Array.isArray(x?.tags)?x.tags.filter(t=>typeof t==='string'):[]
const noteOf=x=>typeof x?.note==='string'?x.note:''
const editor=el('dialog',null,'fclip fcEditor')
editor.setAttribute('aria-label','编辑阅读笔记')
document.body.append(editor)
style.textContent+=`
.fclip .fcActions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.fclip .fcActions a{margin-right:auto;font-size:14px}
.fclip .fcActions .fcRemove{background:transparent;color:inherit;font-weight:400}
.fclip .fcNote{padding:10px 14px;margin:10px 0;background:#edf3ff;color:#1c3669;border-left:3px solid #3357cc;white-space:pre-wrap;border-radius:4px 10px 10px 4px}
.fclip .fcNote small{display:block;color:#2549c9}
.fclip .fcRow{flex-wrap:wrap}
.fclip select{background:#edf2ff;color:#2448cf;border:0;border-radius:9px;padding:10px;font-size:14px;max-width:40%}
.fcEditor[open]{height:auto;max-height:88dvh;width:min(540px,94vw)}
.fcEditor .fcExcerpt{max-height:105px;overflow:auto;margin-bottom:10px;border-left:3px solid #ff7946;padding-left:12px;font-size:14px;opacity:.86}
.fcEditor textarea{box-sizing:border-box;display:block;width:100%;font:inherit;font-size:16px;color:inherit;background:transparent;min-height:120px;resize:vertical;border:1px solid #acbcdf;border-radius:10px;padding:10px;margin:5px 0 12px}
.fcEditor label{display:block;font-weight:600}
.fclip .fcPrimary{background:#2448cf;color:white}
.fclip .fcFoot button{padding:5px 9px}
.fclip .fcRow button:disabled{opacity:.55;cursor:default}
@media(max-width:480px){.fclip .fcActions button{padding:10px 8px}.fclip .fcRow button{padding:9px}.fclip .fcRow{gap:4px}.fclip .fcTools{padding:0 12px 10px}.fclip .fcList{padding:0 12px 12px}}
`
const select=el('select')
select.setAttribute('aria-label','按标签筛选')
select.onchange=()=>{filter=select.value;draw()}
function write(){
 try{localStorage.setItem(key,JSON.stringify(saved));blocked=false}catch{blocked=true}
 draw(true)
}
function edit(x){
 const before=saved.find(s=>same(s,x))
 const title=el('div',null,'fcHead'),body=el('div',null,'fcList'),buttons=el('div',null,'fcFoot fcRow')
 const n=el('textarea'),t=el('input'),error=el('small')
 n.value=noteOf(before);n.maxLength=3000;n.placeholder='这段话让你想到了什么？'
 t.value=tagsOf(before).join('，');t.maxLength=150;t.placeholder='例如：工作方法，写作灵感'
 const initial=[n.value,t.value]
 const cancel=()=>{if((initial[0]===n.value&&initial[1]===t.value)||confirm('放弃尚未保存的修改？'))editor.close()}
 editor.oncancel=ev=>{ev.preventDefault();cancel()}
 title.append(el('strong','阅读笔记'),button('取消',cancel))
 const nl=el('label','我的想法'),tl=el('label','标签 · 用逗号分隔')
 nl.append(n);tl.append(t);body.append(el('div',x.text,'fcExcerpt'),nl,tl)
 error.setAttribute('role','status')
 const save=button('保存笔记',()=>{
  const tags=[...new Set(t.value.split(/[，,、]/).map(v=>v.trim()).filter(Boolean))]
  if(tags.length>6||tags.some(v=>v.length>20)){error.textContent='最多 6 个标签，每个不超过 20 字';return}
  read()
  const i=saved.findIndex(s=>same(s,x))
  if(JSON.stringify(saved[i])!==JSON.stringify(before)&&!confirm('这条摘录已在其他页面修改，仍要覆盖吗？'))return
  const v={path:x.path,id:x.id,text:x.text,note:n.value.trim(),tags}
  if(i<0)saved.unshift(v);else saved[i]=v
  if(removed&&same(v,removed))removed=null
  editor.close();write()
  if(!blocked)foot.prepend('笔记已保存。')
 })
 save.className='fcPrimary'
 buttons.append(error,save);editor.replaceChildren(title,body,buttons);editor.showModal();n.focus()
}
function download(){
 const escapeMD=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/([\\`*_[\]#!~|])/g,'\\$1')
 const md=exportRows.map(s=>{
 const url='https://lychee05228.github.io/folio-reader/'+s.path+'#'+s.id
 return ['## ['+titles[s.path]+']('+url+')','> '+escapeMD(s.text).replaceAll('\n','\n> '),noteOf(s)&&'我的想法\n\n'+escapeMD(noteOf(s)),tagsOf(s).map(t=>'#'+escapeMD(t)).join(' ')].filter(Boolean).join('\n\n')
 }).join('\n\n---\n\n')
 const a=el('a');a.href=URL.createObjectURL(new Blob(['# 折页 · 我的摘录\n\n'+md],{type:'text/markdown;charset=utf-8'}))
 a.download='折页-阅读笔记.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const dump=button('导出笔记',download)
dump.title='将当前筛选结果和个人笔记下载为 Markdown 文件'
if(home)line.prepend(select,dump)
function draw(keep=false){
 const y=keep?list.scrollTop:0,q=input.value.trim().toLowerCase()
 const tags=[...new Set(saved.flatMap(tagsOf))]
 if(!tags.includes(filter))filter=''
 select.replaceChildren(new Option('全部标签',''),...tags.map(t=>new Option(t,t)));select.value=filter
 const items=(home?saved:[...records.values()]).filter(x=>{
 const s=saved.find(a=>same(a,x))
 return (home||!only||s)&&(!filter||tagsOf(s).includes(filter))&&[x.text,noteOf(s),...tagsOf(s),home?titles[x.path]:''].some(t=>t.toLowerCase().includes(q))
 })
 exportRows=items;dump.disabled=!items.length
 label();toggle.setAttribute('aria-pressed',String(only))
 count.textContent=items.length+' 段';list.replaceChildren()
 foot.textContent=blocked?'存储不可用，笔记仅在本页暂存。':home?'仅存本浏览器 · 当前结果可导出为 Markdown 文档。':'笔记仅存本浏览器，可在「我的摘录」中导出。'
 if(removed){
  const undo=button('撤销移除',()=>{
   read();if(!saved.some(s=>same(s,removed)))saved.unshift(removed)
   removed=null;write()
  })
  foot.replaceChildren(blocked?'仅临时移除。':'已移除一条摘录。',undo)
 }
 if(!items.length){
 list.append(el('div',q?'没有匹配结果，试试更短的关键词。':home?'打开公众号作品，点击「查找摘录」保存段落或写笔记。':'还没有摘录，请切换到全部段落。','fcItem'))
 if(q)list.append(button('清空搜索',()=>{input.value='';draw();input.focus()}))
 if(home&&!q)for(const [url,t] of Object.entries(titles)){const a=el('a',t);a.href=url;list.append(el('br'),a)}
 }
 for(const x of items){
 const box=el('div',null,'fcItem'),txt=el('div',null,'fcText'),actions=el('div',null,'fcActions')
 const idx=q?x.text.toLowerCase().indexOf(q):-1
 if(idx<0)txt.textContent=x.text
 else txt.append(x.text.slice(0,idx),el('mark',x.text.slice(idx,idx+q.length)),x.text.slice(idx+q.length))
 const a=el('a',home?'回到原文 ↗':'定位原文')
 a.href=x.path+'#'+x.id
 if(bar)a.onclick=ev=>{ev.preventDefault();modal.close();jump(x.id)}
 const match=s=>same(s,x),s=saved.find(match)
 const annotated=noteOf(s)||tagsOf(s).length
 const b=button(s?'移除':'摘录',()=>{
 read()
 const i=saved.findIndex(match)
 if(s){
 if(i<0){draw(true);return}
 if((noteOf(saved[i])||tagsOf(saved[i]).length)&&!confirm('同时移除摘录和个人笔记？可立即撤销。'))return
 removed=saved.splice(i,1)[0]
 }else if(i<0){
 if(removed&&match(removed)){saved.unshift(removed);removed=null}
 else saved.unshift({id:x.id,path:x.path,text:x.text})
 }
 write()
 })
 if(s)b.className='fcRemove'
 actions.append(a,button(annotated?'编辑笔记':'写笔记',()=>edit(x)),b)
 box.append(el('div',home?titles[x.path]:x.heading,'fcMeta'),txt)
 if(annotated){
 const note=el('div',noteOf(s),'fcNote')
 if(tagsOf(s).length)note.append(el('small',tagsOf(s).map(t=>'#'+t).join(' ')))
 box.append(note)
 }
 box.append(actions);list.append(box)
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
