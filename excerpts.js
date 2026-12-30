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

