// fbsgames' clear game case, served by xErik444x's original generator.
// Never send any user artwork. Only accept the overlay calibrated below.
const sleeveURL='https://xerik444x.github.io/caratula_generator/img/cover.png'
const sleeveHash='18c05b86a972d39caa9f9faaaf79142191ed107d1efb584d95445c18ae85b64f'
let clearFrame=null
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
   clearFrame=bareShell(ctx.getImageData(0,0,1024,1536).data)
   templates.case.h=1536
   $('credit').innerHTML='Khung hộp · <a href="https://xerik444x.github.io/caratula_generator/" target="_blank" rel="noreferrer">fbsgames / xErik444x</a>'
 }catch{
   $('credit').textContent='Đang dùng khung dự phòng ngoại tuyến'
 }finally{
   clearTimeout(timer)
 }
}
// Keep only the clear outer moulding. Both paper panels are cut out in
// full, including the old logos, icons and text underneath the new insert.
function bareShell(p){
 const c=surface(1024,1536),g=c.getContext('2d')
 for(let i=0;i<p.length;i+=4){
   if(p[i+3]<15){p[i+3]=0;continue}
   const gray=.27*p[i]+.54*p[i+1]+.19*p[i+2]
   p[i]=gray*.94+5;p[i+1]=gray*.97+6;p[i+2]=gray+10
 }
 g.putImageData(new ImageData(p,1024,1536),0,0)
 g.globalCompositeOperation='destination-out'
 g.fillStyle='#000'
 g.fill(new Path2D('M97 40L978 98Q991 99 991 113L991 1426Q991 1440 976 1442L97 1488Z'))
 g.fill(new Path2D('M16 72L71 40V1486L16 1463Z'))
 return c
}
// Reuse the original TrimUI GAME PORT design. Only the printed area is
// projected into the transparent shell, never the fallback's plastic rim.
function drawSleeve(g,s,img,t){
 const colors=caseInk(s.caseColor)
 const face=surface(940,1440)
 caseFace(face.getContext('2d'),s,img,t,colors)
 const projected=surface(1024,1536),out=projected.getContext('2d')
 const spine=surface(94,1440)
 caseSpine(spine.getContext('2d'),s,colors)
 // Align the print fold with the retained hinge.
 for(let x=0;x<58;x++){
   const u=(x+.5)/58
   out.drawImage(spine,13+u*75,70-37*u,1,1300+74*u,15+x,70-32*u,1,1396+61*u)
 }
 for(let x=0;x<900;x++){
   const u=(x+.5)/900,k=1-.074*u
   const sx=24+891*u*.926/k
   out.drawImage(face,sx,30,1,1380,94+x,39+58*u,1,1452*k)
 }
 out.drawImage(clearFrame,0,0)
 g.drawImage(projected,0,0)
}
