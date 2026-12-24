(()=>{
const el=id=>document.getElementById(id),demo=!!el('studio'), big=el('big')
const sample={title:'给 AI 提问，先说清三件事',body:'写给谁看？\n第一次参加读书会的同学。\n\n需要做什么？\n请大家在周五前回复是否参加。\n\n哪些信息不能猜？\n地点还没定，直接写“待通知”。',theme:0}
const fixed=[{key:'voice',title:'AI 可以随时听你说话，但你能随时开口吗？',body:'上午九点，办公室里第一个人按下了麦克风。十秒后，隔壁工位也传来了声音。假如二十个人同时用语音提高效率，整间办公室会更高效吗？',theme:0,cards:['AI 随时能听，\n你方便开口吗？','先想想，谁能听到？\n对面的同事，可能正是你想跟 AI 讨论的人。','差两个字，差多少？\n周五争取交第一版。\n周五交第一版。\n改稿时，记得检查承诺有没有变。','说到一半，有人来了\n先暂停听写，再用键盘补上不方便念出来的话。']},{key:'search',title:'搜“晚几天还”，怎么找到“续借”？',body:'图书馆的规定里没写“晚几天还”，搜索却找到了“到期前可申请续借”。用一个借书的例子，看看语义检索如何找到相关段落，又为什么必须核对原文。',theme:2,cards:['晚几天还，\n怎么搜到续借？','换一个说法\n书快到期了，能再看两天吗？\n规定中写的是“到期前可申请续借”。','为什么能找到？\n把问题和段落转成数字，再按相似度查找。','昨天就到期了呢？\n相关段落可能没变，但“到期前”的条件已经不成立。']}]
const notes=demo?[]:[...(typeof shelf==='undefined'?[]:shelf),...fixed]
let note,card=0
const thumbs=Array.from({length:4},(_,i)=>{const b=document.createElement('button'),c=document.createElement('canvas');b.append(c);b.title='查看第 '+(i+1)+' 张';b.setAttribute('aria-label',b.title);b.onclick=()=>{card=i;draw()};el('minis').append(b);return c})
function draw(){
const ok=paint(big,note.cards[card],card,note.theme)
thumbs.forEach((c,i)=>{paint(c,note.cards[i],i,note.theme);c.parentElement.classList.toggle('chosen',card===i)})
el('num').textContent=(card+1)+' / 4　·　1080 × 1440'
el('tip').textContent=ok?'点击缩略图切换':'文字太长，请缩短'
el('download').disabled=!ok
if(demo){el('which').textContent=card?'第 '+(card+1)+' 张 · 内页文字':'第 1 张 · 封面文字';if(el('cardInput').value!==note.cards[card])el('cardInput').value=note.cards[card];Array.from(el('tones').children).forEach((b,i)=>b.classList.toggle('chosen',i===note.theme))}
}
el('download').onclick=()=>{const a=document.createElement('a');a.download='Folio-0'+(card+1)+'.png';a.href=big.toDataURL();a.click()}
let sx;big.ontouchstart=e=>sx=e.touches[0].clientX;big.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45){card=(card+(d<0?1:3))%4;draw()}}
if(demo){
function fill(){const parts=note.body.trim().split(/\n\s*\n/);note.cards=[note.title,parts[0]||'',parts[1]||'',parts.slice(2).join('\n')];card=0;draw()}
function reset(){note={...sample};el('titleInput').value=note.title;el('bodyInput').value=note.body;fill()}
palettes.forEach(([name,color],i)=>{const b=document.createElement('button');b.textContent=name;b.style.color=color;b.onclick=()=>{note.theme=i;draw()};el('tones').append(b)})
el('titleInput').oninput=e=>{note.cards[0]=note.title=e.target.value;card=0;draw()}
el('bodyInput').oninput=e=>note.body=e.target.value
el('cardInput').oninput=e=>{note.cards[card]=e.target.value;draw()}
el('auto').onclick=()=>{if(note.body.trim().split(/\n\s*\n/).length<3)return alert('请用空行把正文分成至少三段。');if(confirm('使用标题和正文替换当前四张图的文字？'))fill()}
const storageKey='folio.trial.43'
const hint=document.createElement('small')
el('titleInput').before(hint)
function remember(){
 try{sessionStorage.setItem(storageKey,JSON.stringify({note,card}));hint.textContent='本标签页暂存 · 刷新可继续编辑'}catch{hint.textContent='当前无法暂存，离开前请下载图卡'}
}
el('reset').onclick=()=>{if(confirm('清除本标签页的试写并恢复示例？')){reset();remember()}}
reset()
try{
 const d=JSON.parse(sessionStorage.getItem(storageKey))
 if(d?.note?.cards?.length===4&&d.note.cards.every(x=>typeof x==='string')&&Number.isInteger(d.card)&&d.card>=0&&d.card<4){
 note=d.note;card=d.card;el('titleInput').value=note.title;el('bodyInput').value=note.body;draw();hint.textContent='已恢复本标签页的试写内容'
 }
}catch{}
for(const ev of ['input','click','touchend'])el('studio').addEventListener(ev,remember)

}else{
notes.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n.title;b.onclick=()=>{location.hash='note-'+n.key};el('titles').append(b)})
function select(){
const id=location.hash.slice(6),idx=Math.max(0,notes.findIndex(n=>n.key===id));note=notes[idx];card=0
el('kicker').textContent=note.key==='voice'?'办公观察':note.key==='search'?'概念图解':'折页新作'
el('headline').textContent=note.title;el('abstract').textContent=note.body.slice(0,116)+(note.body.length>116?'…':'')
Array.from(el('titles').children).forEach((b,i)=>b.classList.toggle('active',i===idx))
const a=el('readmore');a.href=fixed.includes(note)?note.key+'.html':'#note-'+note.key
a.onclick=fixed.includes(note)?null:e=>{e.preventDefault();const box=el('note');box.querySelector('h2').textContent=note.title;box.querySelector('p').textContent=note.body;box.showModal()}
draw();if(location.hash.startsWith('#note-'))el('works').scrollIntoView()
}
window.addEventListener('hashchange',select);select()
}
})()
