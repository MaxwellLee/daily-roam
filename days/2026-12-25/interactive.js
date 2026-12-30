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
draw([0,1].map(i=>{const c=Math.round(115+(i?1:-1)*x);return rect(16+i*238,18,238,251,'rgb('+[c,c,c]+')')+rect(98+i*238,107,74,74,'#8e8e8e')}).join(''))
show(x===0?'背景已统一':'再看两个中心','左、右方块的颜色始终相同')
}
dial.oninput=render
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{dial.value=b.dataset.set;render()})
render()
})()
