(()=>{
const el=id=>document.getElementById(id),dial=el('dial'),gold=getComputedStyle(dial).getPropertyValue('--accent').trim(),teal='#72cfbb'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const label=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#fff9eb" font-size="'+size+'">'+s+'</text>'
const draw=s=>el('diagram').innerHTML=s,num=n=>+n.toFixed(2)
const show=(a,b)=>{el('outcome').textContent=a;el('detailText').textContent=b}
function render(){
const x=+dial.value
el('valueNow').textContent=x+'°N'
document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.set===x))
const rad=Math.PI/180,k=1/Math.cos(x*rad),y=155-99*Math.sin(rad*x),p=155-48*Math.asinh(Math.tan(rad*x))
let g='<g fill="none" stroke="#75b5a7" stroke-opacity=".6"><circle cx="123" cy="155" r="99"/>'
for(let i=1;i<=5;i++)g+='<ellipse cx="123" cy="155" rx="'+(99*Math.sin(15*i*rad))+'" ry="99"/>'
for(let i=-75;i<=75;i+=15){const d=99*Math.cos(i*rad),u=155-99*Math.sin(i*rad),v=155-48*Math.asinh(Math.tan(rad*i));g+='<path d="M'+(123-d)+' '+u+'h'+2*d+' M282 '+v+'h200"/>'}
for(let i=0;i<=8;i++)g+='<path d="M'+(282+25*i)+' 57V253"/>'
draw(g+'</g><path stroke="'+gold+'" stroke-width="2" d="M'+(123-99/k)+' '+y+'h'+198/k+' M282 '+p+'h200"/><circle cx="123" cy="'+y+'" r="5" fill="'+gold+'"/><circle cx="382" cy="'+p+'" r="'+(11*k)+'" fill="'+gold+'" fill-opacity=".76" stroke="'+gold+'"/><circle cx="382" cy="155" r="11" fill="none" stroke="white" stroke-dasharray="3 2"/>'+label(123,285,'球面 · 纬线')+label(382,285,'图面 · 虚线为赤道参照',14))
show(num((k*Math.cos(22.5*rad))**2)+' 倍','相对深圳附近的图上面积 · 相对赤道为 '+num(k*k)+' 倍')
}
dial.oninput=render
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{dial.value=b.dataset.set;render()})
render()
})()
