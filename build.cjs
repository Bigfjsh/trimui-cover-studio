// Run with Node. The resulting HTML can be opened directly, including offline.
const fs=require('node:fs')
process.chdir(__dirname)
const src=name=>fs.readFileSync('src/'+name,'utf8').replace(/\r\n/g,'\n')
const subsets={
 latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
 'latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
 vietnamese:'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'
}
let css=''
for(const [name,font,style,weight] of [['inter','Inter','normal','100 900'],['title','Barlow','italic','900']]){
 for(const [subset,range] of Object.entries(subsets)){
   const data=fs.readFileSync('src/vendor/'+name+'-'+subset+'.woff2').toString('base64')
   css+='@font-face{font-family:'+font+';font-weight:'+weight+';font-style:'+style+';src:url(data:font/woff2;base64,'+data+') format("woff2");unicode-range:'+range+'}\n'
 }
}
const script=['landscape.js','case.js','sleeve.js','render.js','icons.js','app.js'].map(src).join('\n')
const licenses=['inter','barlow'].map(name=>src('vendor/'+name+'.txt')).join('\n')
const html=src('page.html').replace('/*styles*/',()=>css+src('style.css')).replace('/*script*/',()=>script)
const page=html+'\n<!--\n'+licenses+'\n-->\n'
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/index.html',page)
fs.writeFileSync('TrimUI-Cover-Studio.html',page)
