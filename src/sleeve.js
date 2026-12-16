// fbsgames' clear game case, served by xErik444x's original generator.
// Never send any user artwork. Only accept the overlay calibrated below.
const sleeveURL='https://xerik444x.github.io/caratula_generator/img/cover.png'
const sleeveHash='18c05b86a972d39caa9f9faaaf79142191ed107d1efb584d95445c18ae85b64f'
let sleevePixels=null,inkCache=null
const fullInsert={box:[0,0,900,1440,0]}
const safeInsert={box:[0,124,900,1120,0]}
function surface(w,h){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 return c
}
async function loadSleeve(){
 const timeout=new AbortController()
 const timer=setTimeout(()=>timeout.abort(),10000)
 try{
   const response=await fetch(sleeveURL,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:timeout.signal,cache:'force-cache'})
   if(!response.ok)throw Error('Unavailable')
   const bytes=await response.arrayBuffer()
   const hash=await crypto.subtle.digest('SHA-256',bytes)
   if(Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')!==sleeveHash)throw Error('Unknown layout')
   const frame=await createImageBitmap(new Blob([bytes],{type:'image/png'}))
   const ctx=surface(1024,1536).getContext('2d')
   ctx.drawImage(frame,0,0)
   frame.close()
   sleevePixels=ctx.getImageData(0,0,1024,1536).data
   clearLettering(sleevePixels)
   templates.case.h=1536
   $('credit').innerHTML='Khung hộp · <a href="https://xerik444x.github.io/caratula_generator/" target="_blank" rel="noreferrer">fbsgames / xErik444x</a>'
 }catch{
   $('credit').textContent='Đang dùng khung dự phòng ngoại tuyến'
 }finally{
   clearTimeout(timer)
 }
}
// Sample the adjacent printed material, keeping the transparent hinge,
// original fascia, controller badges and the snap corners intact.
function clearLettering(p){
 function patch(x,y,u,v){
   const a=(y*1024+x)*4,b=(v*1024+u)*4
   p[a]=p[b];p[a+1]=p[b+1];p[a+2]=p[b+2];p[a+3]=p[b+3]
 }
 for(let i=3;i<p.length;i+=4)if(p[i]<15)p[i]=0
 for(let x=108;x<408;x++){
   const offset=Math.round((x-108)*.054)
   for(let row=59;row<135;row++){
     const a=((row+offset)*1024+x)*4
     const b=(1024*(row+17)+411+(x-108)%28)*4
     const c=(1024*(row-1)+98+(x-108)%9)*4
     const factor=(x-108)/300
     const opacity=Math.min(1,(x-108)/6,(408-x)/6,(row-59)/6,(135-row)/5)
     for(let j=0;j<3;j++)p[a+j]=p[a+j]*(1-opacity)+(p[c+j]*(1-factor)+p[b+j]*factor)*opacity
   }
 }
 for(let x=21;x<=67;x++)for(let y=544;y<820;y++)patch(x,y,x,473+y%62)
 for(let x=849;x<951;x++)for(let y=117;y<163;y++)patch(x,y,x,108+y%8)
 for(let x=811;x<967;x++)for(let y=1310;y<1369;y++)patch(x,y,x,1304+y%5)
}
function sleeveOverlay(s){
 const key=s.caseColor+s.model
 if(inkCache?.key===key)return inkCache.canvas
 const canvas=surface(1024,1536),g=canvas.getContext('2d')
 const p=new Uint8ClampedArray(sleevePixels)
 const rgb=s.caseColor.slice(1).match(/../g).map(x=>parseInt(x,16))
 // Map purple ink density to the selected stock, retaining neutral reflections.
 if(s.caseColor!=='#8739da'){
   for(let i=0;i<p.length;i+=4){
     const r=p[i],green=p[i+1],b=p[i+2]
     if(p[i+3]<15||b<=green+9||b<=r)continue
     const density=(b-green)/255
     const strength=Math.min(1,(b-green-9)/32)
     for(let j=0;j<3;j++)p[i+j]+=(green+rgb[j]*density-p[i+j])*strength
   }
 }
 g.putImageData(new ImageData(p,1024,1536),0,0)
 const {ink,light}=caseInk(s.caseColor)
 function stamp(label,x,y,span,height,slope,color,vertical=false){
   g.save()
   g.translate(x,y)
   if(vertical)g.rotate(Math.PI/2)
   g.transform(1,slope,0,1,0,0)
   g.font='1000 88px Inter, sans-serif'
   g.letterSpacing='-3px'
   const m=g.measureText(label)
   g.scale(span/m.width,height/(m.actualBoundingBoxAscent||64))
   g.fillStyle=color;g.fillText(label,0,0);g.restore()
 }
 stamp('TRIMUI',113,125,285,56,.054,ink)
 stamp('TRIMUI',27,551,257,33,0,'white',true)
 stamp(s.model,853,153,103,23,.055,'white')
 stamp('TRIMUI',819,1360,142,37,-.035,light(.23))
 inkCache={key,canvas}
 return canvas
}
function drawSleeve(g,s,img){
 const insert=surface(900,1440),face=insert.getContext('2d')
 const t=s.fit==='contain'?safeInsert:fullInsert
 const {iw,ih,mx,my}=placement(s,img,t)
 const [,y,w,h]=t.box
 face.fillStyle='#151321';face.fillRect(0,0,900,1440)
 if(t===safeInsert)face.drawImage(backdrop(img,fullInsert),0,0,900,1440)
 face.drawImage(img,(w-iw)/2+s.x*mx,y+(h-ih)/2+s.y*my,iw,ih)
 lettering(face,s,900,1275,false,1440)
 const projected=surface(1024,1536),out=projected.getContext('2d')
 // Upper and lower edges converge slightly towards the right.
 for(let x=0;x<892;x++){
   const u=(x+.5)/892,k=1-.078*u
   const sx=Math.min(899,Math.max(0,900*u*.922/k-.5))
   out.drawImage(insert,sx,0,1,1440,96+x,57+54*u,1,1432*k)
 }
 out.drawImage(sleeveOverlay(s),0,0)
 g.drawImage(projected,0,0)
}
