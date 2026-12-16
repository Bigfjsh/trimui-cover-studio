// A printed insert under a clear sleeve, seen slightly from the spine.
function caseEdge(g,path,colors){
 for(const [width,color] of colors){
   g.lineWidth=width;g.strokeStyle=color;g.stroke(path)
 }
}
function caseFace(g,s,img,t){
 const edge=new Path2D()
 edge.roundRect(12,13,916,1414,25)
 const acrylic=blend(g,0,0,940,1440,['#f9ffff','#8996ae','#f3faff','#b4c5db','#65748d','#f4fbff','#9aaabd'])
 g.fillStyle=acrylic;g.fill(edge)
 caseEdge(g,edge,[[22,'#536078'],[19,acrylic],[13,'#ffffffbc'],[10,'#95a8c4'],[7,acrylic],[3,'#ffffffdf']])
 g.save()
 g.beginPath();g.roundRect(24,29,892,1382,10);g.clip()
 panel(g,24,29,892,1382,0,'#15131c')
 printArtwork(g,s,img,t)
 // Die-cut header, separated from the artwork by a narrow foil line.
 const ribbon=new Path2D('M24 29H554L478 123Q462 143 440 143H24Z')
 g.fillStyle=blend(g,25,20,480,125,['#b7290a','#f94613','#ff7533']);g.fill(ribbon)
 g.save();g.translate(58,114);g.transform(1,0,-.22,1,0,0)
 g.fillStyle='#fff';g.font='1000 81px Inter';g.letterSpacing='-4px';g.fillText('TRIMUI',0,0)
 for(let i=0;i<3;i++)panel(g,315+24*i,-59,16,60,1,['#ffe5cd','#ffc29a','#ff9f6a'][i])
 g.restore()
 g.fillStyle='#fff';g.textAlign='right';g.letterSpacing='2px';g.font='850 38px Inter'
 g.fillText(s.model,880,88,275)
 g.fillStyle='#ff9765';g.font='700 17px Inter';g.letterSpacing='5px'
 g.fillText('GAME PORT',882,119)
 g.textAlign='start';g.letterSpacing='0px'
 panel(g,24,142,892,3,0,'#ff7344')
 // Curved reflections on the clear sleeve.
 panel(g,24,29,892,1382,0,blend(g,24,0,57,0,['#050d1d94','#e3f3ff55','#fff1','#fff0']))
 panel(g,875,29,41,1382,0,blend(g,875,0,41,0,['#eefaff00','#e6f4ff11','#0105159a']))
 const sheen=g.createLinearGradient(144,0,850,1260)
 for(const [at,c] of [[0,'#ffffff0b'],[.23,'#ffffff04'],[.36,'#ffffff1a'],[.361,'#ffffff02'],[.65,'#ffffff00'],[.96,'#b1c9eb13'],[1,'#ffffff03']])sheen.addColorStop(at,c)
 panel(g,24,29,892,1382,0,sheen)
 g.restore()
 const seam=new Path2D()
 seam.roundRect(22,26,896,1388,11)
 caseEdge(g,seam,[[6,'#37476388'],[3,'#fafcffcd']])
 for(const y of [6,1415]){
   panel(g,36,y,865,18,7,blend(g,36,y,0,18,['#ffffffc9','#c8d9f77a','#4458788c','#eafaff','#8598af']))
   for(const x of [62,172,702,813])panel(g,x,y+4,56,7,3,'#fff9')
 }
}
function caseSpine(g,s){
 const edge=new Path2D('M91 2L21 35Q2 44 2 67V1373Q2 1396 21 1405L91 1438Z')
 g.fillStyle=blend(g,0,0,92,0,['#73869f','#fff','#8891a5','#eff6ff','#8c9caf','#fff','#c3d1e7'])
 g.fill(edge)
 g.save();g.clip(edge)
 const insert=new Path2D('M12 68L90 29V1411L12 1372Z')
 g.fillStyle=blend(g,0,0,92,0,['#10101b','#363340','#171422','#171421','#2d2835','#0d0c15'])
 g.fill(insert)
 g.fillStyle=blend(g,0,0,90,0,['#a53c1c','#ea5226','#b3340e'])
 g.fill(new Path2D('M12 68L90 29V143L12 174Z'))
 g.save();g.translate(51,720);g.rotate(Math.PI/2)
 g.transform(1,0,-.18,1,0,0);g.textAlign='center';g.fillStyle='#fcfbff'
 g.font='1000 63px Inter';g.letterSpacing='-2px';g.fillText('TRIMUI',-128,22)
 g.font='700 26px Inter';g.letterSpacing='3px';g.fillText(s.model,131,11,222)
 g.restore()
 for(let i=0;i<3;i++)panel(g,33,1260+20*i,38,12,1,s.accent)
 panel(g,6,34,18,1372,8,blend(g,6,0,18,0,['#ffffff15','#fff8','#bbc7fd00']))
 panel(g,74,8,14,1424,5,blend(g,74,0,14,0,['#fcffff00','#ebfbff80','#fff0']))
 g.restore()
}
// Project vertical lines with perspective-correct texture coordinates.
// Each output column is filled once, avoiding seams between triangles.
function renderCase(g,s,img,t){
 const face=document.createElement('canvas')
 face.width=940;face.height=1440
 caseFace(face.getContext('2d'),s,img,t)
 const result=document.createElement('canvas')
 result.width=t.w;result.height=t.h
 const out=result.getContext('2d')
 caseSpine(out,s)
 const left=82,span=t.w-left,farScale=.906
 for(let x=0;x<span;x++){
   const u=(x+.5)/span,scale=1-u*(1-farScale)
   const tx=face.width*u*farScale/scale
   out.drawImage(face,Math.max(0,Math.min(face.width-1,tx-.5)),0,1,face.height,
     left+x,(1-scale)*t.h/2,1,t.h*scale)
 }
 panel(out,84,16,24,1408,10,blend(out,84,0,24,0,['#15193472','#fff9','#cedff47b','#7789a6ab','#fff9','#fff0']))
 g.drawImage(result,0,0)
}
