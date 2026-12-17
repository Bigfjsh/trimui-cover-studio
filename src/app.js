const $=id=>document.getElementById(id)
const stage=document.querySelector('.stage'),art=$('art')
const demo=landscape()
let picture=demo,objectURL='',serial=0,drag=null,messageTimer,example=true
const state={type:'case',model:'BRICK PRO',accent:'#ff6429',caseColor:'#fa5925',fit:'cover',x:0,y:0,zoom:1}
const palette=[
 ['Cam','#fa5925'],['Tím','#8739da'],['Xanh dương','#1e88e5'],['Đỏ','#e43750'],
 ['Xanh lá','#20ac74'],['Hồng','#e62293'],['Đen','#272932'],['Bạc','#d2d7df']
]
for(const [name,color] of palette){
 const b=document.createElement('button')
 b.title=name;b.setAttribute('aria-label',name)
 b.dataset.color=color
 b.style.setProperty('--paint',color)
 b.style.setProperty('--ring',color)
 b.onclick=()=>setCaseColor(color)
 $('swatches').insertBefore(b,$('customColor'))
}
function syncColor(){
 const hex=state.caseColor
 $('color').value=hex
 if(document.activeElement!==$('hex'))$('hex').value=hex.slice(1).toUpperCase()
 for(const b of $('swatches').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.color===hex)
 const custom=!palette.some(([,value])=>value===hex)
 $('customColor').classList.toggle('active',custom)
 $('customColor').style.setProperty('--inside',custom?hex:'#ffffff')
 $('customColor').style.setProperty('--ring',hex)
}
function setCaseColor(hex){
 state.caseColor=hex.toLowerCase()
 if($('toast').textContent.startsWith('Mã HEX'))$('toast').hidden=true
 syncColor()
 refresh(true)
}
$('color').oninput=e=>setCaseColor(e.target.value)
$('hex').onfocus=e=>e.target.select()
$('hex').oninput=e=>{
 const value=e.target.value.trim().replace(/^#/,'')
 if(/^[a-f\d]{6}$/i.test(value))setCaseColor('#'+value)
}
$('hex').onblur=e=>{
 const value=e.target.value.trim().replace(/^#/,'')
 if(/^[a-f\d]{3}$/i.test(value))setCaseColor('#'+value.replace(/./g,'$&$&'))
 else if(!/^[a-f\d]{6}$/i.test(value))message('Mã HEX cần 3 hoặc 6 ký tự từ 0–9 và A–F.')
 e.target.value=state.caseColor.slice(1).toUpperCase()
}
$('hex').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
syncColor()
const cap=(v,a=-1,b=1)=>Math.min(b,Math.max(a,v))
function sizeOf(s){
 const t=templates[s.type]
 if($('size').value==='ports')return [200,200]
 if($('size').value==='portsLarge')return [500,500]
 return $('size').value==='native'?[t.w,t.h]:$('size').value.split('x').map(Number)
}
function message(txt){
 clearTimeout(messageTimer);$('toast').textContent=txt;$('toast').hidden=false
 messageTimer=setTimeout(()=>$('toast').hidden=true,3400)
}
function resize(){
 const t=appMode?{w:art.width,h:art.height}:templates[state.type],css=getComputedStyle(stage)
 const innerW=stage.clientWidth-2*parseFloat(css.paddingLeft)
 const innerH=stage.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom)
 const limit=appMode?(iconState.view==='png'?1.65:1):.51
 const k=Math.max(.02,Math.min(innerW/t.w,innerH/t.h,document.body.classList.contains('focus')?2.2:limit))
 art.style.width=t.w*k+'px';art.style.height=t.h*k+'px'
}
new ResizeObserver(resize).observe(stage)
function refresh(minis=false){
 const editing=appMode?iconState:state
 $('zoom').value=Math.round(editing.zoom*100)
 $('zoom').style.setProperty('--progress',(($('zoom').value-100)/2.5)+'%')
 $('percent').textContent=$('zoom').value+'%'
 for(const btn of $('fit').children)btn.setAttribute('aria-pressed',btn.dataset.mode===editing.fit)
 if(appMode){updateApp();resize();return}
 $('caseColors').hidden=state.type!=='case'
 $('credit').hidden=state.type!=='case'
 state.title=example?'Sunset Trails':$('title').value
 state.subtitle=example?'Adventure':$('sub').value
 state.showTitle=state.showSub=example||$('withText').checked
 draw(art,state,picture)
 $('deviceName').textContent=$('model').value
 const size=$('size').value
 const label={ports:'Ports · 200 × 200','500x500':'Ports · 500 × 500',portsLarge:'500 × 500 · Mức lớn'}
 $('dim').textContent=label[size]||sizeOf(state).join(' × ')+' px'
 for(const btn of $('types').children){
   const type=btn.dataset.type
   btn.setAttribute('aria-pressed',type===state.type)
   if(minis)draw(btn.querySelector('canvas'),{...state,type,x:0,y:0,zoom:1},picture,.19)
 }
 resize()
}
function center(mode=!appMode&&picture===demo?'cover':'contain'){
 Object.assign(appMode?iconState:state,{fit:mode,x:0,y:0,zoom:1})
 refresh(true)
}
for(const [type,t] of Object.entries(templates)){
 const btn=document.createElement('button')
 btn.dataset.type=type
 btn.innerHTML='<canvas aria-hidden="true"></canvas><span>'+t.name+'</span><svg><use href="#check"/></svg>'
 btn.onclick=()=>{state.type=type;center(state.fit)}
 $('types').append(btn)
}
for(const btn of $('fit').children)btn.onclick=()=>center(btn.dataset.mode)
$('reset').onclick=()=>center()
function scaleTo(z){(appMode?iconState:state).zoom=cap(Math.round(z),100,350)/100;refresh()}
$('less').onclick=()=>scaleTo(Number($('zoom').value)-10)
$('more').onclick=()=>scaleTo(Number($('zoom').value)+10)
$('zoom').oninput=e=>scaleTo(e.target.value)
$('model').onchange=e=>{state.model=e.target.value.toUpperCase();refresh(true)}
$('size').onchange=()=>refresh()
$('withText').onchange=()=>{
 if(example){
   $('title').value=state.title
   $('sub').value=state.subtitle
   example=false
 }
 $('textFields').hidden=!$('withText').checked
 if($('withText').checked)$('title').focus()
 refresh(true)
}
$('title').oninput=$('sub').oninput=()=>refresh(true)
art.onpointerdown=e=>{
 if(e.button!==0||drag)return
 art.setPointerCapture(e.pointerId)
 const s=appMode?iconState:state
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:s.x,b:s.y}
}
art.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const t=templates[state.type],s=appMode?iconState:state
 const {mx,my}=appMode?appLayout():placement(state,picture,t)
 const factor=appMode&&s.view==='grid'&&s.profile==='icontop'?1.25:1
 const k=art.width/art.getBoundingClientRect().width*factor
 s.x=mx>0.001?cap(drag.a+(e.clientX-drag.x)*k/mx):0
 s.y=my>0.001?cap(drag.b+(e.clientY-drag.y)*k/my):0
 refresh()
}
art.onlostpointercapture=()=>drag=null
art.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 const d=e.shiftKey?.2:.05
 const s=appMode?iconState:state
 s.x=cap(s.x+d*((e.key==='ArrowRight')-(e.key==='ArrowLeft')))
 s.y=cap(s.y+d*((e.key==='ArrowDown')-(e.key==='ArrowUp')))
 refresh()
}
$('picker').onclick=$('swap').onclick=()=>$('file').click()
$('file').onchange=e=>{loadFile(e.target.files[0]);e.target.value=''}
let coverName=''
function showSource(){
 const url=appMode?iconState.url:objectURL
 const img=appMode?appSource():picture
 const name=appMode?iconState.name:coverName
 $('picker').hidden=!!url;$('chosen').hidden=!url
 if(url)$('thumbnail').src=url
 else $('thumbnail').removeAttribute('src')
 $('fileName').textContent=name;$('pixels').textContent=img.width+' × '+img.height+' px'
}
function changePicture(img,url='',name=''){
 if(appMode){
   const crop=url?alphaBounds(img):null
   if(iconState.url)URL.revokeObjectURL(iconState.url)
   Object.assign(iconState,{img:url?img:null,url,name,crop})
   showSource();center();return
 }
 if(objectURL)URL.revokeObjectURL(objectURL)
 objectURL=url;picture=img;example=img===demo;coverName=name
 showSource()
 $('withText').checked=false;$('textFields').hidden=true
 $('title').value=$('sub').value=''
 center()
}
$('clear').onclick=()=>{serial++;$('save').disabled=false;changePicture(demo)}
async function loadFile(file){
 if(!file)return
 if(!/^image\/(png|jpeg|webp)$/i.test(file.type))return message('Hãy chọn ảnh PNG, JPG hoặc WebP.')
 const request=++serial,url=URL.createObjectURL(file),img=new Image()
 $('save').disabled=true
 img.src=url
 try{await img.decode()}catch{
   URL.revokeObjectURL(url)
   if(request===serial)$('save').disabled=false
   return message('Không đọc được ảnh. Hãy thử tệp khác.')
 }
 if(request!==serial){URL.revokeObjectURL(url);return}
 $('save').disabled=false
 try{changePicture(img,url,file.name)}
 catch(error){URL.revokeObjectURL(url);message(error.message||'Không thể xử lý ảnh.')}
}
window.addEventListener('paste',e=>{
 const img=Array.from(e.clipboardData.files).find(f=>f.type.startsWith('image/'))
 if(img){e.preventDefault();loadFile(img)}
})
window.ondragover=e=>{
 e.preventDefault()
 if(e.dataTransfer.types.includes('Files'))$('drop').hidden=false
}
window.ondragleave=e=>{if(!e.relatedTarget)$('drop').hidden=true}
window.ondrop=e=>{
 e.preventDefault();$('drop').hidden=true
 const files=Array.from(e.dataTransfer.files)
 if(!appMode)return loadFile(files[0])
 const config=files.find(f=>/\.json$/i.test(f.name))
 if(config)readProfile(config)
 loadFile(files.find(f=>!f.name.toLowerCase().endsWith('.json')))
}
let sleeveReady
$('save').onclick=async()=>{
 $('save').disabled=true
 const mode=appMode,filename=mode?appFilename():'icon.png'
 if(!mode&&state.type==='case')await sleeveReady
 if(mode!==appMode){$('save').disabled=false;return}
 const output=mode?appOutput():outputCanvas(state,picture)
 output.toBlob(blob=>{
   $('save').disabled=false
   if(!blob)return message('Không tạo được PNG. Hãy thử ảnh khác.')
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download=filename
   document.body.append(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 },'image/png')
}
$('guide').onclick=()=>$('info').showModal()
$('dismiss').onclick=()=>$('info').close()
$('full').onclick=()=>{
 const full=document.body.classList.toggle('focus')
 $('full').querySelector('use').setAttribute('href',full?'#close':'#expand')
 $('full').title=full?'Đóng bản xem trước':'Phóng to bản xem trước'
 $('full').setAttribute('aria-label',$('full').title)
 resize()
}
window.onkeydown=e=>{if(e.key==='Escape'&&document.body.classList.contains('focus'))$('full').click()}
for(const b of $('profiles').children)b.onclick=()=>iconProfile(b.dataset.profile)
for(const b of $('views').children)b.onclick=()=>{iconState.view=b.dataset.view;refresh()}
$('trim').onchange=e=>{iconState.trim=e.target.checked;center(iconState.fit)}
$('round').onchange=e=>{iconState.round=e.target.checked;refresh()}
$('readConfig').onclick=()=>$('configFile').click()
$('configFile').onchange=e=>{
 const f=e.target.files[0]
 if(f)readProfile(f)
 e.target.value=''
}
$('forgetConfig').onclick=resetConfig
$('copySnippet').onclick=async()=>{
 try{await navigator.clipboard.writeText($('snippet').textContent);message('Đã sao chép các trường icon.')}
 catch{const r=document.createRange();r.selectNodeContents($('snippet'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);message('Nhấn Ctrl + C để sao chép.')}
}
function openTool(){
 serial++;drag=null;$('save').disabled=false
 appMode=location.hash==='#apps'
 document.body.classList.toggle('appMode',appMode)
 for(const b of document.querySelectorAll('header nav a')){
   if(b.id===(appMode?'appsLink':'portsLink'))b.setAttribute('aria-current','page')
   else b.removeAttribute('aria-current')
 }
 $('imageTitle').textContent=appMode?'Ảnh ứng dụng':'Ảnh bìa'
 $('saveLabel').textContent='Tải icon.png'
 $('hintText').textContent='Kéo ảnh để căn vị trí'
 $('toast').hidden=true
 art.classList.remove('checker')
 art.setAttribute('aria-label',appMode?'Xem trước icon ứng dụng':'Xem trước bìa game')
 if(!appMode&&!sleeveReady)sleeveReady=loadSleeve().then(()=>refresh(true))
 document.querySelector('aside').scrollTop=0
 showSource();refresh(true)
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',openTool)
openTool()
Promise.all([document.fonts.load('italic 900 200px Barlow','Sunset Đường'),document.fonts.load('750 32px Inter','TrimUI Ảnh')])
  .then(()=>document.fonts.ready).then(()=>refresh(true))
