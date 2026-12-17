const templates={
 sd:{name:'Thẻ SD',w:960,h:1248,box:[51,157,858,1016,31]},
 case:{name:'Hộp 3D',w:1024,h:1440,box:[24,143,892,1268,6]},
 wide:{name:'Ngang',w:1200,h:900,box:[0,108,1200,792,0]},

}
function panel(g,x,y,w,h,r,color){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill()
}
function blend(g,x,y,w,h,stops){
 const grad=g.createLinearGradient(x,y,x+w,y+h)
 stops.forEach((v,i)=>grad.addColorStop(i/(stops.length-1),v))
 return grad
}
function mark(g,s,x,y,right){
 g.save()
 g.translate(x,y)
 g.transform(1,0,-.22,1,0,0)
 for(let i=0;i<3;i++)panel(g,13+i*21,-44,15,45,1,s.accent)
 g.font='1000 61px Inter, sans-serif';g.fillStyle='#f1f2f5';g.letterSpacing='-3px'
 g.fillText('TRIMUI',86,1)
 g.restore()
 g.save()
 g.font='bold 30px Inter, sans-serif';g.letterSpacing='3px';g.textAlign='right'
 g.fillStyle='#e5e6e9';g.fillText(s.model,right,y-9)
 g.restore()
}
function shell(g,s){
 if(s.type==='sd'){
   const edge=new Path2D('M42 2H806 Q822 2 834 14 L945 125 Q958 138 958 157 V1188 Q958 1246 905 1246 H55 Q2 1246 2 1192 V509 H24 V399 H2 V330 H23 V144 H2 V43 Q2 2 42 2Z')
   g.fillStyle='#101115';g.fill(edge)
   g.save();g.clip(edge)
   g.translate(0,-10)
   g.fillStyle=blend(g,0,0,700,1248,['#63646a','#181a20','#25272c','#0b0c10','#42444c'])
   g.fill(edge)
   g.translate(7,15);g.scale(.985,.984)
   g.fillStyle=blend(g,0,0,670,1050,['#44454b','#2b2c32','#1d1f24','#232529'])
   g.fill(edge);g.strokeStyle='#ffffff33';g.lineWidth=4;g.stroke(edge)
   g.restore()
   panel(g,3,153,22,90,3,'#15161b')
   for(let i=0;i<5;i++)panel(g,6,165+13*i,18,5,2,'#44464d')
   panel(g,40,147,880,1039,42,'#ffffff28')
   panel(g,40,144,880,1039,42,'#101115')
   panel(g,46,151,868,1027,35,'#27292c')
   mark(g,s,74,100,843)
   for(let i=0;i<13;i++){
     panel(g,327+i*25,1196,11,25,4,'#ffffff23')
     panel(g,327+i*25,1194,11,24,4,'#101115')
   }
   g.fillStyle='#797b80';g.fill(new Path2D('M87 1198H132L109 1218Z'))
   g.fillStyle='#939599';g.font='800 22px Inter';g.fillText('SD',842,1217)
 }else if(s.type==='wide'){
   panel(g,0,0,1200,900,36,'#1e2027')
   g.save();g.scale(.86,.86);mark(g,s,44,86,1349);g.restore()
 }
}
function lettering(g,s,w,h,wide){
 const text=s.title.trim().toUpperCase(),sub=s.subtitle.trim().toUpperCase()
 const title=s.showTitle&&text,tag=s.showSub&&sub
 if(!title&&!tag)return
 const mid=w*.5
 const y=tag?h*.895:h*.935
 const shade=g.createLinearGradient(0,h*(title?.48:.76),0,h)
 shade.addColorStop(0,'#07091a00');shade.addColorStop(.65,'#0809198a');shade.addColorStop(1,'#060920ec')
 panel(g,0,0,w,h,0,shade)
 if(title){
   const words=text.split(/\s+/)
   g.save()
   g.font='italic 900 200px Barlow, Impact, sans-serif'
   g.letterSpacing='-3px'
   let lines=[text]
   if(!wide&&words.length>1&&g.measureText(text).width>740){
     let best=Infinity
     for(let i=1;i<words.length;i++){
       const pair=[words.slice(0,i).join(' '),words.slice(i).join(' ')]
       const delta=Math.abs(g.measureText(pair[0]).width-g.measureText(pair[1]).width)
       if(delta<best){best=delta;lines=pair}
     }
   }
   g.translate(mid,y-(wide?22:34));g.rotate(wide?-.026:-.063)
   g.textAlign='center';g.lineJoin='round'
   const lineHeight=(lines.length===2?.157:.195)*h
   const metrics=lines.map(t=>g.measureText(t))
   const asc=Math.max(...metrics.map(m=>m.actualBoundingBoxAscent||148))
   const desc=Math.max(0,...metrics.map(m=>m.actualBoundingBoxDescent||0))
   const scale=lineHeight/(asc+desc+6)
   const maxWidth=w*(wide?.84:.82)
   lines.forEach((t,i)=>{
     g.save()
     g.translate(-8,(i+1-lines.length)*lineHeight)
     const sx=Math.min(scale*1.36,maxWidth/(metrics[i].width+16))
     g.scale(sx,Math.min(scale,sx*1.55))
     g.strokeStyle='#111224';g.lineWidth=16
     g.strokeText(t,0,9-desc);g.strokeText(t,0,-desc)
     g.fillStyle='#090b16';g.fillText(t,0,9-desc)
     g.fillStyle=i===0?'#fff5d7':s.accent
     g.fillText(t,0,-desc)
     g.restore()
   })
   g.restore()
 }
 if(tag){
   g.save();g.fillStyle='#fff8e9';g.font='750 32px Inter, sans-serif'
   g.textAlign='center';g.letterSpacing='7px'
   const tw=Math.min(g.measureText(sub).width,w*.72)
   g.fillText(sub,mid,h*.952,tw)
   for(const side of [-1,1])panel(g,mid+side*(tw/2+59)-33,h*.94-4,66,5,2,s.accent)
   g.restore()
 }
}
function placement(s,img,t){
 const [, ,w,h]=t.box
 const k=(s.fit==='contain'?Math.min:Math.max)(w/img.width,h/img.height)*s.zoom
 const iw=img.width*k,ih=img.height*k
 return {iw,ih,mx:Math.abs(iw-w)/2,my:Math.abs(ih-h)/2}
}
// Reuse the soft background while dragging or zooming an uncropped image.
const backdrops=new WeakMap()
function backdrop(img,t){
 if(!backdrops.has(img))backdrops.set(img,new Map())
 const cache=backdrops.get(img)
 if(cache.has(t))return cache.get(t)
 const c=document.createElement('canvas')
 c.width=t.box[2]/4;c.height=t.box[3]/4
 const g=c.getContext('2d'),k=1.4*Math.max(c.width/img.width,c.height/img.height)
 g.filter='blur(12px)'
 g.drawImage(img,(c.width-img.width*k)/2,(c.height-img.height*k)/2,img.width*k,img.height*k)
 g.filter='none'
 panel(g,0,0,c.width,c.height,0,'#12152760')
 cache.set(t,c)
 return c
}
function draw(canvas,s,img,scale=1){
 const t=templates[s.type],wide=s.type==='wide'
 canvas.width=Math.round(t.w*scale);canvas.height=Math.round(t.h*scale)
 const g=canvas.getContext('2d')
 g.scale(canvas.width/t.w,canvas.height/t.h)
 g.imageSmoothingQuality='high'
 if(s.type==='case')return clearFrame?drawSleeve(g,s,img,t):renderCase(g,s,img,t)
 shell(g,s)
 printArtwork(g,s,img,t,wide)
}
function printArtwork(g,s,img,t,wide=false){
 const [x,y,w,h,r]=t.box
 g.save();g.translate(x,y);g.beginPath();g.roundRect(0,0,w,h,wide?[0,0,36,36]:r);g.clip()
 const {iw,ih,mx,my}=placement(s,img,t)
 panel(g,0,0,w,h,0,'#191a20')
 if(iw<w-.01||ih<h-.01)g.drawImage(backdrop(img,t),0,0,w,h)
 g.drawImage(img,(w-iw)/2+s.x*mx,(h-ih)/2+s.y*my,iw,ih)
 lettering(g,s,w,h,wide)
 g.restore()
}
function outputCanvas(s,img){
 const [w,h]=sizeOf(s)
 const temp=document.createElement('canvas')
 draw(temp,s,img)
 return fitOutput(temp,w,h,$('size').value)
}
// StockOS fits a 500 px square into 300 px in the six-tile view.
// At 60% height the art ends near row 230, above the label at row 237.
// Preserve the same center as the large preset across all three views.
function fitOutput(source,w,h,size){
 if(w===source.width&&h===source.height)return source
 const c=surface(w,h),g=c.getContext('2d')
 const ports=size==='ports'||size==='portsLarge'||size==='500x500'
 const heightRatio=size==='500x500' ? .60 : ports ? .75 : 1
 const k=Math.min(w*(ports ? .92 : 1)/source.width,h*heightRatio/source.height)
 const width=Math.round(source.width*k),height=Math.round(source.height*k)
 const left=Math.round((w-width)/2),top=Math.round(h*(ports ? .465 : .5)-height/2)
 g.putImageData(shrinkCover(source,width,height),left,top)
 return c
}

// Each destination pixel integrates the source over a scaled Lanczos-3
// footprint. Cache weights per axis, never resize an earlier thumbnail.
function filterAxis(input,output){
 const step=input/output,radius=3*step
 return Array.from({length:output},(_,i)=>{
   const center=(i+.5)*step-.5
   const first=Math.max(0,Math.ceil(center-radius))
   const end=Math.min(input,Math.floor(center+radius)+1)
   const weights=new Float32Array(end-first)
   const coverage=new Float32Array(end-first)
   let total=0
   for(let j=first;j<end;j++){
     const x=Math.PI*(j-center)/step
     const weight=x===0?1:3*Math.sin(x)*Math.sin(x/3)/(x*x)
     weights[j-first]=weight
     // Pixel coverage has no negative lobes or echoes in transparent space.
     coverage[j-first]=Math.max(0,Math.min(j+1,(i+1)*step)-Math.max(j,i*step))/step
     total+=weight
   }
   for(let j=0;j<weights.length;j++)weights[j]/=total
   return {first,weights,coverage}
 })
}
function shrinkCover(source,w,h){
 const sw=source.width,sh=source.height
 const pixels=source.getContext('2d').getImageData(0,0,sw,sh).data
 const columns=filterAxis(sw,w),rows=filterAxis(sh,h)
 const line=new Float32Array(w*sh*4)
 const opacity=new Float32Array(w*sh)
 const result=new ImageData(w,h),out=result.data
 // Premultiply before filtering, so transparent margins can't bleed
 // into the plastic rim. Keep signed floats until both passes finish.
 for(let y=0;y<sh;y++)for(let x=0;x<w;x++){
   const {first,weights,coverage}=columns[x]
   let at=(y*sw+first)*4,r=0,g=0,b=0,a=0,area=0
   for(let j=0;j<weights.length;j++,at+=4){
     const f=weights[j]*pixels[at+3]
     area+=coverage[j]*pixels[at+3]
     r+=pixels[at]*f;g+=pixels[at+1]*f;b+=pixels[at+2]*f;a+=f
   }
   const i=(y*w+x)*4
   opacity[y*w+x]=area
   line[i]=r;line[i+1]=g;line[i+2]=b;line[i+3]=a
 }
 for(let y=0;y<h;y++){
   const {first,weights,coverage}=rows[y]
   for(let x=0;x<w;x++){
     let at=(first*w+x)*4,r=0,g=0,b=0,a=0,area=0
     for(let j=0;j<weights.length;j++,at+=w*4){
       const f=weights[j]
       area+=coverage[j]*opacity[at/4]
       r+=line[at]*f;g+=line[at+1]*f;b+=line[at+2]*f;a+=line[at+3]*f
     }
     if(a<.5||area<.5)continue
     const i=(y*w+x)*4
     out[i]=r/a;out[i+1]=g/a;out[i+2]=b/a;out[i+3]=area
   }
 }
 sharpenPrint(out,w,h)
 return result
}
// Restore a little local contrast to small print. Limit the change near
// strong edges and leave the translucent outline and alpha untouched.
function sharpenPrint(p,w,h){
 const light=new Float32Array(w*h)
 for(let i=0;i<light.length;i++){
   light[i]=.2126*p[i*4]+.7152*p[i*4+1]+.0722*p[i*4+2]
 }
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const i=y*w+x,j=i*4
   if(Math.min(p[j+3],p[j-1],p[j+7],p[j-4*w+3],p[j+4*w+3])<250)continue
   const avg=(light[i-1]+light[i+1]+light[i-w]+light[i+w])*.25
   const delta=Math.max(-10,Math.min(10,(light[i]-avg)*.38))
   p[j]+=delta;p[j+1]+=delta;p[j+2]+=delta
 }
}
