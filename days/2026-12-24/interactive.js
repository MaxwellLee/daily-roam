(()=>{
const el=id=>document.getElementById(id),dial=el('dial'),gold=getComputedStyle(dial).getPropertyValue('--accent').trim(),teal='#72cfbb'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const label=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#fff9eb" font-size="'+size+'">'+s+'</text>'
const draw=s=>el('diagram').innerHTML=s,num=n=>+n.toFixed(2)
const show=(a,b)=>{el('outcome').textContent=a;el('detailText').textContent=b}
function render(){
const x=+dial.value
el('valueNow').textContent=x+'张'
document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.set===x))
const a=6-x/2,b=x/3
draw([0,1].map((i)=>{const y=63+110*i,n=i?(6-x)*10:x*5;return label(45,y+30,i?'乙':'甲')+rect(81,y,384,46,teal)+rect(81,y,n*6.4,46,gold)+label(120,y+75,'作图 '+n+' 分钟')+label(374,y+75,'写题 '+(60-n)+' 分钟')}).join(''))
show('共写 '+num(a+b)+' 道题','甲写 '+num(a)+' 道，乙写 '+num(b)+' 道')
}
dial.oninput=render
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{dial.value=b.dataset.set;render()})
render()
})()
