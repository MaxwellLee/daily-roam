(()=>{
const el=id=>document.getElementById(id),dial=el('dial'),gold=getComputedStyle(dial).getPropertyValue('--accent').trim(),teal='#72cfbb'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const label=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#fff9eb" font-size="'+size+'">'+s+'</text>'
const draw=s=>el('diagram').innerHTML=s,num=n=>+n.toFixed(2)
const show=(a,b)=>{el('outcome').textContent=a;el('detailText').textContent=b}
function render(){
const x=+dial.value
el('valueNow').textContent=x+'份'
document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.set===x))
draw(Array.from({length:200},(_,i)=>rect(25+(i%20)*23,38+Math.floor(i/20)*21,17,14,i<x?[gold,teal,'#ff997c','#b8abff','#eff2da'][Math.floor(i/40)]:'#284546')).join('')+label(254,277,'每两行代表一天的交回量'))
show(num(x/40)+' 天','每格一份作业，每天交回 40 份')
}
dial.oninput=render
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{dial.value=b.dataset.set;render()})
render()
})()
