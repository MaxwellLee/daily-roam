(()=>{
const el=id=>document.getElementById(id),dial=el('dial'),play=el('animateYear')
const modes=[...document.querySelectorAll('[data-n]')],points=[...document.querySelectorAll('[data-t]')]
let spins=5,frame=null
const fmt=n=>Number(n.toFixed(3))
function render(){
 const v=+dial.value,t=v/1000,deg=360*t,rel=(spins-1)*v
 el('planet').setAttribute('transform','translate(208 158) rotate('+(-deg)+') translate(107 0)')
 el('hand').setAttribute('transform','rotate('+(-deg*(spins-1))+')')
 el('result').textContent='自转 '+fmt(spins*t)+' 圈 · 完整太阳日 '+Math.floor(rel/1000)+' 个'
 el('angles').textContent=spins===1?'店门一直正对太阳，尚未形成昼夜交替。':rel%1000===0?'白针与金线重合，店门正对太阳。':'白针再相对金线前进 '+fmt((1000-rel%1000)*.36)+'° 就到正午。'
 el('percent').textContent=fmt(v/10)+'%'
 dial.setAttribute('aria-valuetext',el('percent').textContent)
 points.forEach(b=>b.setAttribute('aria-pressed',!b.disabled&&+b.dataset.t===v))
}
function stop(){
 if(frame!==null)cancelAnimationFrame(frame)
 frame=null;play.textContent='▶ 播放一整年'
}
play.onclick=()=>{
 if(frame!==null){stop();return}
 let start
 function tick(now){
  start??=now
  dial.value=Math.min(1000,Math.floor((now-start)/12));render()
  if(+dial.value===1000)stop()
  else frame=requestAnimationFrame(tick)
 }
 play.textContent='Ⅱ 停在这里'
 frame=requestAnimationFrame(tick)
}
dial.oninput=()=>{stop();render()}
points.forEach(b=>b.onclick=()=>{stop();dial.value=b.dataset.t;render()})
modes.forEach(b=>b.onclick=()=>{
 stop();spins=+b.dataset.n
 modes.forEach(m=>m.setAttribute('aria-pressed',m===b))
 points[1].disabled=points[2].disabled=spins===1
 dial.value=spins===1?0:200;render()
})
render()
})()
