(()=>{
const el=id=>document.getElementById(id),dial=el('dial'),gold=getComputedStyle(dial).getPropertyValue('--accent').trim(),teal='#72cfbb'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const label=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#fff9eb" font-size="'+size+'">'+s+'</text>'
const draw=s=>el('diagram').innerHTML=s,num=n=>+n.toFixed(2)
const show=(a,b)=>{el('outcome').textContent=a;el('detailText').textContent=b}
function render(){
const x=+dial.value
el('valueNow').textContent=x+'%'
document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.set===x))
let h=0;const v=x*x+4*((100-x)/4)**2
draw([x,...Array(4).fill((100-x)/4)].map((n,i)=>{const seg='<circle cx="254" cy="147" r="99" fill="none" stroke="'+[gold,teal,'#fe9079','#c6b7fd','#d1eaf6'][i]+'" stroke-width="55" pathLength="100" stroke-dasharray="'+n+' '+(100-n)+'" stroke-dashoffset="'+(-h)+'" transform="rotate(-90 254 147)"/>';h+=n;return seg}).join('')+label(254,142,num(v/100)+'%',26)+label(254,167,'同一家'))
show('等效 '+num(10000/v)+' 家','其余四家各占 '+num((100-x)/4)+'% · HHI '+num(v))
}
dial.oninput=render
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{dial.value=b.dataset.set;render()})
render()
})()
