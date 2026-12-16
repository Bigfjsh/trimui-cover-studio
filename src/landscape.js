// Original landscape for the starter cover. Draw at print resolution once.
function landscape(){
  const c=document.createElement('canvas')
  c.width=1800; c.height=1800
  const g=c.getContext('2d')
  g.scale(1.8,1.8)
  let seed=16483
  const r=()=> (seed=seed*16807%2147483647)/2147483647
  function paint(color,path){
    g.fillStyle=color; g.fill(new Path2D(path))
  }
  function rect(color,x,y,w,h){
    g.fillStyle=color;g.fillRect(x,y,w,h)
  }
  function gradient(a,b,stops){
    const v=g.createLinearGradient(0,a,0,b)
    stops.forEach(([x,color])=>v.addColorStop(x,color))
    return v
  }
  function line(color,x,y,u,v,w=1){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=color;g.lineWidth=w;g.stroke()
  }
  function pine(x,y,h,color){
    const w=h*(.12+r()*.09)
    g.fillStyle=color
    g.fillRect(x-h*.012,y-h,h*.024,h)
    g.beginPath()
    for(let s of [-1,1]){
      g.moveTo(x,y-h)
      for(let j=1;j<=24;j++){
        const t=j/27, yy=y-h+t*h, a=x+s*w*(.05+t)*(.5+r()*.65)
        g.lineTo(a,yy)
        g.lineTo((a+x)*.5,yy-h*.014)
        g.lineTo(a+s*h*.014,yy+h*.025)
        g.lineTo(x+(a-x)*.34,yy+h*.003)
      }
      g.lineTo(x,y-h*.13)
    }
    g.fill()
  }
  rect(gradient(0,610,[[0,'#d74b54'],[.25,'#ff7445'],[.48,'#ffb458'],[.7,'#ffe28c'],[1,'#ee7157']]),0,0,1000,1000)
  const light=g.createRadialGradient(405,317,120,405,317,433)
  light.addColorStop(0,'#ffdd6ab0');light.addColorStop(1,'#ff694100')
  rect(light,0,0,1000,660)
  // Swept illuminated clouds
  for(let i=0;i<48;i++){
    const x=r()*1330-200,y=r()*380,w=30+r()*360,h=2+r()*23
    g.save();g.translate(x,y);g.scale(w/200,h/20)
    paint(i%3?'#ffdf863d':'#fa61483d','M0 20 L60 15 L79 11 L94 11 Q112 -7 132 9 L152 12 L165 16 L200 18Z')
    g.restore()
    rect('#ffe09a6b',x+w*.3,y+h+3,r()*w*.65,r()*2.4)
  }
  g.fillStyle='#fff2ad';g.beginPath();g.arc(402,311,145,0,Math.PI*2);g.fill()
  for(let i=0;i<10;i++) rect('#ffa04a66',210+r()*200,313+i*10,230,1+i*.49)
  // The ridges recurse down to small, uneven rock faces.
  function ridge(points,color,trees=0,bottom=1000){
    let p=[]
    function split(x,y,u,v){
      if(u-x<4){p.push([x,y]);return}
      const a=(x+u)/2,b=(y+v)/2+(r()-.5)*(u-x)*.21
      split(x,y,a,b);split(a,b,u,v)
    }
    for(let i=1;i<points.length;i++)split(...points[i-1],...points[i])
    p.push(points.at(-1))
    g.fillStyle=color;g.beginPath()
    for(const [x,y] of p)g.lineTo(x,y)
    g.lineTo(1000,bottom);g.lineTo(0,bottom);g.fill()
    if(trees)for(const [x,y] of p)if(r()>.32)pine(x,y+3,trees*(.13+r()*.87),color)
  }
  ridge([[0,278],[138,313],[216,266],[295,337],[324,322],[391,373],[473,310],[515,340],[614,258],[709,335],[880,238],[1000,309]],'#fa8150')
  ridge([[0,339],[101,285],[222,382],[302,346],[395,412],[564,331],[661,408],[818,297],[1000,279]],'#dc5853')
  ridge([[0,293],[134,386],[248,410],[348,465],[504,409],[617,383],[717,343],[830,406],[1000,250]],'#aa4558',12)
  ridge([[0,356],[94,397],[202,443],[400,492],[547,448],[656,455],[1000,328]],'#723b58',21)
  rect(gradient(494,730,[[0,'#ffac62'],[.22,'#f76550'],[.7,'#793452'],[1,'#211d39']]),0,494,1000,506)
  for(let i=0;i<500;i++){
    const y=r()**2*200,x=400+(r()-.5)*(150+y)
    rect(i%4?'#ffdf7799':'#fff8b3',x,y+494,r()*76,1+r()*3)
    rect('#5d29563d',r()*1000,494+y,r()*100,r()*2)
  }
  ridge([[0,356],[135,455],[242,483],[312,517],[330,520],[0+1000,520]],'#482c4c',0,520)
  for(let i=0;i<78;i++){
    const x=r()*273
    pine(x,410+.4*x,15+r()*54,'#482c4c')
  }
  // Fire lookout
  const ink='#211d37'
  g.save();g.translate(727,426)
  for(const s of [-1,1]){
    line(ink,s*47,-173,s*82,25,10)
    line(ink,s*16,-173,s*32,13,5)
    line(ink,s*49,-155,-s*60,-89,5)
    line(ink,s*62,-86,-s*79,-7,5)
  }
  line(ink,-65,-88,65,-88,7)
  rect(ink,-81,-179,162,12)
  rect(ink,-56,-236,112,60)
  rect('#ffb443',-51,-227,65,25);rect('#ee6044',20,-227,30,25)
  for(let i=-32;i<=44;i+=22)rect(ink,i,-231,4,34)
  paint(ink,'M-72 -232L-18 -257H24L73 -232Z')
  rect(ink,25,-292,3,57);rect(ink,21,-272,13,2)
  rect(ink,-82,-197,164,4)
  for(let i=-80;i<=80;i+=16)rect(ink,i,-197,3,21)
  g.restore()
  ridge([[0,610],[412,570],[521,543],[582,490],[641,434],[686,425],[749,400],[806,407],[907,347],[1000,324]],ink,24)
  // Slivers of light on the cliff
  paint('#542b46','M547 544L649 435L716 418L660 453L621 504L633 470Z M504 568L590 520L572 548Z')
  for(let i=0;i<45;i++){
    const x=817+r()*200;pine(x,453,90+(x-800)*r()*1.2,ink)
  }
  ridge([[0,415],[128,513],[210,554],[324,609],[515,626],[715,557],[1000,485]],'#14172b',42)
  for(let i=0;i<36;i++){
    const x=r()*245;pine(x,560+x*.25,(315-x)*(.4+r()*.68),'#14172b')
  }
  pine(97,562,432,'#14172b');pine(182,572,295,'#14172b');pine(943,630,446,'#14172b')
  for(const [x,y,w] of [[312,188,17],[357,212,11],[272,207,10],[473,131,13],[514,108,9],[542,126,7]]){
    g.save();g.translate(x,y);g.scale(w/20,w/20);g.rotate(r()*.5-.3)
    paint(ink,'M-23 -8Q-7 -8 0 0Q6 -11 23 -12Q10 -8 0 6Q-8 -3 -23 -8');g.restore()
  }
  const data=g.getImageData(0,0,c.width,c.height),pixels=data.data
  for(let i=0;i<pixels.length;i+=4){
    const noise=(r()-.5)*19
    for(let j=0;j<3;j++)pixels[i+j]+=noise
  }
  g.putImageData(data,0,0)
  return c
}
