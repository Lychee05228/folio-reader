
const palettes=[
 ['晴空蓝','#2448d9','#101f5b','#ff6939','#fff9e9','#accaff'],
 ['山茶红','#c63248','#51182d','#ffad36','#fff3e7','#ffb8b4'],
 ['松石绿','#007869','#0a3736','#fba933','#fff9e4','#9ae3be'],['墨蓝手册','#245698','#102440','#f46c45','#fffaf0','#b7d7f5']]
function paint(c,txt,i,key=0){
 c.width=1080;c.height=1440
 const g=c.getContext('2d'),[,blue,ink,sun,paper,mist]=palettes[key]||palettes[0]
 const dark=i===2,fg=dark?paper:ink,bg=[paper,mist,blue,paper][i]
 function poly(col,...p){g.beginPath();for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);g.closePath();g.fillStyle=col;g.fill()}
 function dot(x,y,r,col){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()}
 function line(x,y,X,Y,w,col){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=col;g.stroke()}
 function font(n,b=800){g.font=b+' '+n+'px "Microsoft YaHei",sans-serif'}
 function put(t,x,y,n,color=fg,b=800){font(n,b);g.fillStyle=color;g.fillText(t,x,y)}
 function fit(t,x,y,w,h,max,min,col){
 for(let n=max;n>=min;n-=2){
 font(n);let rows=[]
 for(const p of t.split('\n')){let row='';for(const k of p.trim()){if(g.measureText(row+k).width>w&&row){rows.push(row);row=''}row+=k}if(row)rows.push(row)}
 if(rows.some(s=>/^[，。；：？！、,.?!）】\u201d》]/u.test(s)))continue; if(rows.length*n*1.26<=h){rows.forEach((s,j)=>put(s,x,y+n*(1+1.26*j),n,col));return true}
 }return false}
 g.fillStyle=bg;g.fillRect(0,0,1080,1440)
 const [head,...rest]=txt.trim().split('\n'),p=rest.filter(x=>x.trim())
 let ok=!!head&&!!p.length
 const fold=dark?mist:blue
 poly(fold,72,76,159,56,103,119);poly(sun,103,119,159,56,135,126)
 put('AI 观察笔记',187,112,40);put('0'+(i+1)+'  /  04',830,112,36)
 line(72,163,1008,163,3,fg)
 if(key===3){
 const accent=dark?mist:blue
 if(!i){
  if(head==="AI 观察"){put(head,72,306,60,blue);ok=fit(p.join("\n"),72,375,930,440,128,42,ink)&&ok}else{ok=fit(head||'标题',72,220,932,344,138,52,ink)&&ok
  ok=fit(p.join('\n')||'一句话概括',72,580,930,285,92,42,blue)&&ok}
  g.fillStyle=ink;g.fillRect(0,920,1080,520)
  for(let j=0;j<3;j++){
   g.save();g.translate(410+j*136,1280);g.rotate((j-1)*.35)
   g.fillStyle=[blue,mist,paper][j];g.fillRect(-160,-295,320,360)
   dot(-95,-230,30,sun)
   for(let k=0;k<4;k++)line(-115,-145+k*43,100-(k%2)*58,-145+k*43,10,ink)
   g.restore()
  }
 }else{
  ok=fit(head||'小标题',72,204,930,274,106,46,fg)&&ok
  const parts=p.length>3?[p[0],p[1],p.slice(2).join('\n')]:p
  const step=805/Math.max(1,parts.length)
  parts.forEach((t,j)=>{
   const y=510+j*step
   g.fillStyle=dark?ink:'#e5eff9';g.fillRect(72,y,936,step-22)
   dot(139,y+70,31,sun);put(String(j+1),127,y+84,37,paper)
   ok=fit(t,204,y+24,755,step-78,64,32,fg)&&ok
  })
 }
 line(72,1370,1008,1370,4,i?accent:mist);line(72,1370,72+234*(i+1),1370,10,sun)
 }

 else if(!i){
 ok=fit(head||'写下你的标题',68,198,950,300,137,52,ink)&&ok
 font(137);const y=g.measureText(head||'写下你的标题').width<=950?395:528
 ok=fit(p.join('\n')||'换行补充一句话',70,y,942,632-y,108,38,blue)&&ok
 dot(779,925,202,sun)
 for(let j=0;j<8;j++)line(0,1070+j*31,1080,870+j*40,3,mist)
 poly(mist,0,1190,224,1085,469,1167,806,1038,1080,1145,1080,1440,0,1440)
 poly(blue,0,1289,333,1193,675,1261,1080,1151,1080,1440,0,1440)
 g.save();g.translate(20,-15)
 poly(ink,437,1028,179,766,550,976)
 poly(blue,489,1023,219,636,642,934)
 poly(mist,219,636,510,864,642,934)
 poly(ink,108,1187,489,1023,855,874,713,1032)
 poly(blue,108,1187,395,995,687,938,489,1023)
 poly(paper,395,995,296,823,564,962)
 poly(mist,397,994,296,823,467,980)
 poly(ink,648,1013,810,842,938,880,842,885,714,1032)
 poly(paper,810,842,842,885,938,880)
 g.restore()
 put('01',72,1380,44,paper);line(160,1365,930,1365,3,paper);dot(988,1365,17,sun)
 }else{
 ok=fit(head||'小标题',72,212,940,298,112,48,fg)&&ok
 const panels=p.length>3?[p[0],p[1],p.slice(2).join('\n')]:p
 const h=Math.min(400,760/Math.max(1,panels.length))
 panels.forEach((t,j)=>{
 let y=535+j*h
 line(72,y,1008,y,3,fg);put('0'+(j+1),72,y+85,47,dark?mist:blue)
 ok=fit(t,196,y+27,805,h-54,66,32,fg)&&ok
 })
 poly(sun,918,1440,1080,1278,1080,1440);poly(dark?ink:blue,918,1440,918,1278,1080,1278)
 for(let j=0;j<4;j++)line(72+125*j,1350,180+125*j,1350,14,i===j?sun:fg)
 }
 return ok
}

