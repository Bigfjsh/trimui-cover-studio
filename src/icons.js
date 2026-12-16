// Brick Pro StockOS 1.1.1. The grid renders icontop into a 240px square
// above the label. A regular icon uses the whole 300px tile instead.
const profiles={
 icontop:{x:50,y:50,edge:200,tip:'App mới nên dùng kiểu này. Hình 200 × 200 px, lề đều 50 px như app mặc định.'},
 icon:{x:70,y:40,edge:160,tip:'Giữ cấu hình icon hiện có. Căn hình 160 × 160 px ở giữa vùng nhám của lưới 3 × 2.'}
}
const iconState={profile:'icontop',view:'grid',fit:'contain',zoom:1,x:0,y:0,trim:true,round:true,
 name:'',url:'',filename:'icon.png',config:null,label:'',img:null,crop:null}
let appMode=false
function appSource(){
 return iconState.img||demoIcon
}
function appFilename(){
 return iconState.filename.split(/[\\/]/).pop()||'icon.png'
}
function appLabel(){
 return iconState.label||iconState.name.replace(/\.[^.]+$/,'')||'Tape Deck'
}
function stockShape(g,x,y,w){
 // The stock corner is smoother where it meets the flat edges than a circle.
 const a=.25*w,b=.057*w,r=x+w,d=y+w
 g.beginPath();g.moveTo(x+a,y);g.lineTo(r-a,y)
 g.bezierCurveTo(r-b,y,r,y+b,r,y+a);g.lineTo(r,d-a)
 g.bezierCurveTo(r,d-b,r-b,d,r-a,d);g.lineTo(x+a,d)
 g.bezierCurveTo(x+b,d,x,d-b,x,d-a);g.lineTo(x,y+a)
 g.bezierCurveTo(x,y+b,x+b,y,x+a,y);g.closePath()
}
function alphaBounds(img){
 const scale=Math.min(1,2048/Math.max(img.width,img.height))
 const c=surface(Math.max(1,Math.round(img.width*scale)),Math.max(1,Math.round(img.height*scale)))
 const g=c.getContext('2d',{willReadFrequently:true})
 g.drawImage(img,0,0,c.width,c.height)
 const p=g.getImageData(0,0,c.width,c.height).data
 let peak=0
 for(let i=3;i<p.length;i+=4)peak=Math.max(peak,p[i])
 if(!peak)throw Error('Ảnh trống. Hãy chọn ảnh có nội dung.')
 const threshold=Math.max(1,Math.round(peak*.5))
 let l=c.width,t=c.height,r=-1,b=-1
 for(let y=0;y<c.height;y++){
   for(let x=0;x<c.width;x++){
     if(p[4*(y*c.width+x)+3]<threshold)continue
     l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
   }
 }
 const u=img.width/c.width,v=img.height/c.height
 return [l*u,t*v,(r-l+1)*u,(b-t+1)*v]
}
function appLayout(){
 const s=iconState,img=appSource()
 const crop=s.trim&&s.crop?s.crop:[0,0,img.width,img.height]
 const [, ,iw,ih]=crop
 const {x,y,edge}=profiles[s.profile]
 const k=edge/(s.fit==='contain'?Math.max(iw,ih):Math.min(iw,ih))*s.zoom
 const w=iw*k,h=ih*k
 const mx=Math.abs(edge-w)/2,my=Math.abs(edge-h)/2
 return {img,crop,x,y,edge,w,h,mx,my,left:x+(edge-w)/2+mx*s.x,top:y+(edge-h)/2+my*s.y}
}
function appOutput(){
 const {img,crop,x,y,edge,w,h,left,top}=appLayout()
 const c=surface(300,300),g=c.getContext('2d')
 g.imageSmoothingQuality='high'
 if(iconState.round)stockShape(g,x,y,edge)
 else g.rect(x,y,edge,edge)
 g.clip()
 g.drawImage(img,...crop,left,top,w,h)
 return c
}
// Original reference tiles for alignment. They never enter the exported PNG.
function exampleTile(kind){
 const c=surface(400,400),g=c.getContext('2d')
 stockShape(g,0,0,400);g.clip()
 const colors=[['#ffba56','#ff712b','#df4120'],['#4edbc2','#13ae9a','#0a827e'],['#55b6ff','#4d78ef','#5450cc']][kind]
 panel(g,0,0,400,400,0,blend(g,100,0,190,400,colors))
 g.shadowColor='#14233e42';g.shadowBlur=20;g.shadowOffsetY=13
 if(kind===0){
   panel(g,42,85,316,238,26,'#361c16')
   g.shadowColor='transparent'
   panel(g,42,79,316,235,26,blend(g,0,80,0,235,['#fff9e9','#ead9bd']))
   panel(g,60,101,280,150,15,'#25252d')
   for(let i=0;i<3;i++)panel(g,61,119+10*i,278,8,0,colors[i])
   panel(g,88,165,224,64,33,'#d4c2a2')
   panel(g,102,174,196,46,24,'#47372e')
   for(const x of [123,277]){
     for(const [r,color] of [[31,'#282630'],[26,'#ffe8c3'],[15,'#302d35']]){
       g.fillStyle=color;g.beginPath();g.arc(x,197,r,0,7);g.fill()
     }
     for(let n=0;n<6;n++){
       g.save();g.translate(x,197);g.rotate(n*Math.PI/3)
       panel(g,-3,11,6,7,1,'#ffe8c3');g.restore()
     }
   }
   panel(g,169,186,62,22,4,'#17191f')
   g.fillStyle='#cdbb9f';g.fill(new Path2D('M91 314L111 265H289L309 314Z'))
   for(const x of [133,267])panel(g,x-9,281,18,18,9,'#3f3428')
   for(const x of [62,328])for(const y of [87,290])panel(g,x,y,10,10,5,'#9d8975')
 }else if(kind===1){
   panel(g,70,69,260,262,51,'#fff')
   g.shadowColor='transparent'
   for(let i=0;i<5;i++){
     const h=[50,110,170,96,42][i]
     panel(g,103+43*i,200-h/2,22,h,11,colors[1])
   }
 }else{
   panel(g,64,87,272,226,33,'#fff')
   g.shadowColor='transparent'
   panel(g,87,110,226,180,15,colors[1])
   panel(g,224,128,58,58,29,'#ffd976')
   g.fillStyle='#fff';g.fill(new Path2D('M87 265L158 173L220 244L258 203L313 263V293H87Z'))
 }
 return c
}
const demoIcon=exampleTile(0),leftReference=exampleTile(1),rightReference=exampleTile(2)
function appPreview(canvas){
 const png=appOutput(),grid=iconState.view==='grid'
 canvas.width=grid?1024:300;canvas.height=grid?468:300
 const g=canvas.getContext('2d')
 if(!grid){g.drawImage(png,0,0);return}
 const bg=g.createRadialGradient(515,320,10,515,230,580)
 bg.addColorStop(0,'#176e68');bg.addColorStop(1,'#112642')
 panel(g,0,0,1024,468,0,bg)
 for(let j=0;j<4;j++)panel(g,45+20*(j%2),34+20*Math.floor(j/2),15,15,4,'#2bf6bc')
 g.font='660 31px Inter';g.fillStyle='white';g.fillText('Apps',99,63)
 g.textAlign='right';g.fillStyle='#d3e1ec';g.font='520 21px Inter';g.fillText('Brick Pro   /   3 × 2',979,60)
 for(let j=0;j<3;j++){
   const x=42+j*320,y=99,active=j===1
   panel(g,x,y,300,300,21,active?'#08bd8360':'#ffffff19')
   if(active){g.strokeStyle='#20ffc1';g.lineWidth=4;g.stroke()}
   panel(g,x+20,y+20,260,200,12,'#ffffff1b')
   if(active){
     if(iconState.profile==='icontop')g.drawImage(png,x+30,y,240,240)
     else g.drawImage(png,x,y)
   }else g.drawImage(j===0?leftReference:rightReference,x+70,y+40,160,160)
   g.font='520 32px Inter';g.textAlign='center';g.fillStyle='white'
   let text=['Audio',appLabel(),'Gallery'][j]
   if(g.measureText(text).width>273){
     while(text.length&&g.measureText(text+'…').width>273)text=text.slice(0,-1)
     text+='…'
   }
   g.fillText(text,x+150,y+264)
 }
}
function iconProfile(key){
 const s=iconState
 s.profile=key
 s.filename=s.config?.path||'icon.png'
 refresh()
}
function updateApp(){
 const s=iconState,profile=profiles[s.profile]
 for(const b of $('profiles').children)b.setAttribute('aria-pressed',b.dataset.profile===s.profile)
 for(const b of $('views').children)b.setAttribute('aria-pressed',b.dataset.view===s.view)
 $('profileHint').textContent=profile.tip
 const name=JSON.stringify(s.filename)
 $('snippet').textContent=s.profile==='icontop'?'"icon": "",\n"icontop": '+name:
   (s.config?.key==='icontop'?'"icontop": "",\n':'')+'"icon": '+name
 $('configResult').hidden=!s.config
 if(s.config)$('configResult').querySelector('span').textContent=(s.label||'config.json')+' · '+(s.config.key===s.profile?s.filename:'Cần đổi sang '+s.profile+' trong config.json')
 $('saveLabel').textContent='Tải '+appFilename()
 $('hintText').textContent=s.view==='grid'?'Mô phỏng lưới Apps · Brick Pro StockOS':'Lưới caro là phần trong suốt'
 art.classList.toggle('checker',s.view==='png')
 appPreview(art)
}
let profileRequest=0
function resetConfig(){
 profileRequest++
 const s=iconState
 s.config=null;s.filename='icon.png';s.label=''
 iconProfile('icontop')
}
async function readProfile(file){
 const request=++profileRequest
 try{
   if(file.size>1024*1024)throw Error()
   const config=JSON.parse((await file.text()).replace(/^\uFEFF/,''))
   if(!appMode||request!==profileRequest)return
   const key=typeof config.icontop==='string'&&config.icontop.trim()?'icontop':'icon'
   const path=config[key]?.trim()
   if(!path||path.length>512||/[\x00-\x1f]/.test(path)||!/^.+\.png$/i.test(path.split(/[\\/]/).pop()))throw Error()
   iconState.label=typeof config.label==='string'?config.label.slice(0,80):''
   iconState.config={key,path}
   iconProfile(key)
 }catch{message('Cần config.json có đường dẫn PNG ở trường icon hoặc icontop.')}
}
