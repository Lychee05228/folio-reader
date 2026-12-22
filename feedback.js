const feedback=document.createElement('dialog')
feedback.innerHTML='<form method="dialog"><strong>反馈问题</strong><p>请描述做了什么、遇到了什么。请勿填写账号或密码。</p><textarea rows="4" maxlength="650" placeholder="例如，图解翻到第二张时，图片没有显示。"></textarea><p>复制后请发给作者，本站不会自动上传。</p><button>关闭</button> <button type="button" id="copyIssue">复制反馈</button><small role="status"></small></form>'
document.body.append(feedback)
document.querySelector('.feedback').onclick=()=>feedback.showModal()
const note=feedback.querySelector('textarea'),msg=feedback.querySelector('small')
document.querySelector('#copyIssue').onclick=async()=>{
 if(!note.value.trim()){msg.textContent='请先填写问题描述';return}
 const summary='折页 · '+document.title+' · '+new Date().toLocaleString()+' · '+innerWidth+'×'+innerHeight+'\n'+note.value.trim()
 try{await navigator.clipboard.writeText(summary);msg.textContent='已复制，请发给作者。'}catch{let box=feedback.querySelector('pre')||feedback.appendChild(document.createElement('pre'));box.textContent=summary;msg.textContent='请选中下面的文本复制。'}
}
