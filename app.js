const $=id=>document.getElementById(id), q=$('query'), src=$('source'),key='folio.library.v1'
let saved=new Set(),p=0
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
for(const name of new Set(records.map(r=>r[0])))src.add(new Option(name,name))
$('stamp').textContent='最近采集 '+updated+' · 北京时间'
const only=()=>location.hash==='#saved'
function render(){
let data=records.filter(([n,d,t,u])=>(!only()||saved.has(u))&&(!src.value||src.value===n)&&(t+' '+n).toLowerCase().includes(q.value.trim().toLowerCase()))
let pages=Math.max(1,Math.ceil(data.length/10));p=Math.min(p,pages-1)
$('heading').textContent=only()?'我的收藏':'选题库'
$('count').textContent=data.length?data.length+' 条选题　·　'+new Set(data.map(r=>r[0])).size+' 个来源　·　按原文日期排序':only()&&!saved.size?'这里还没有收藏。到选题库点击星标即可保存。':'没有匹配的选题，请调整筛选条件。'
$('list').replaceChildren()
for(let [name,date,title,url] of data.slice(10*p,10*p+10)){
let row=document.createElement('div');row.className='row'
let a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer'
let n=document.createElement('b');n.textContent=name
let d=document.createElement('small');d.textContent=date
let b=document.createElement('button');b.textContent=saved.has(url)?'★':'☆';b.title=saved.has(url)?'取消收藏':'收藏';b.setAttribute('aria-label',b.title+title)
b.onclick=()=>{if(saved.has(url))saved.delete(url);else saved.add(url);try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{document.querySelector('footer').textContent='当前浏览器仅支持临时收藏'}render()}
row.append(n,a,d,b);$('list').append(row)}
$('back').disabled=!p;$('forward').disabled=p+1>=pages;$('page').textContent=(p+1)+' / '+pages
}
function first(){p=0;render()}
function clearAll(){q.value=src.value='';first()}
q.oninput=src.onchange=first;$('clear').onclick=clearAll
function move(i){p+=i;render();$('topics').scrollIntoView()}
$('back').onclick=()=>move(-1);$('forward').onclick=()=>move(1)
function route(){clearAll();if(only())$('topics').scrollIntoView()}
window.onhashchange=route;route()
