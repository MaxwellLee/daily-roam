(()=>{
const $=s=>document.querySelector(s),N=100000,fmt=new Intl.NumberFormat('zh-CN');
const prevalence=$('#prevalence'),sens=$('#sensitivity'),spec=$('#specificity');
const pct=(n,d)=>d?100*n/d:0,showPct=n=>(Math.round((Number(n)+1e-10)*10)/10).toFixed(1).replace(/\.0$/,'')+'%';
function render(){
 const prev=Number(prevalence.value)/100,s=Number(sens.value)/100,c=Number(spec.value)/100;
 const bad=Math.round(N*prev),good=N-bad,tp=Math.round(bad*s),fn=bad-tp,tn=Math.round(good*c),fp=good-tn;
 const pos=tp+fp,neg=fn+tn,ppv=pct(tp,pos),accuracy=pct(tp+tn,N),realSensitivity=pct(tp,bad);
 const assign={
  '#sensOut':showPct(Number(sens.value)),'#specOut':showPct(Number(spec.value)),
  '#tp':fmt.format(tp),'#fn':fmt.format(fn),'#fp':fmt.format(fp),'#tn':fmt.format(tn),
  '#badTotal':fmt.format(bad),'#goodTotal':fmt.format(good),
  '#positiveTotal':fmt.format(pos),'#negativeTotal':fmt.format(neg),
  '#positiveN':fmt.format(pos),'#ppv':showPct(ppv),'#barTP':fmt.format(tp),'#barFP':fmt.format(fp),
  '#sensCheck':showPct(realSensitivity),'#accuracy':showPct(accuracy)
 };
 for(const [q,val] of Object.entries(assign))$(q).textContent=val;
 const share=pos?pct(tp,pos):0;$('#trueShare').style.width=share+'%';
 $('#falseShare').style.flex='1';
 $('.positiveBar').setAttribute('aria-label','阳性 '+fmt.format(pos)+' 件，其中真阳性 '+fmt.format(tp)+' 件，占 '+showPct(share)+'；误报 '+fmt.format(fp)+' 件');
 $('#liveExplanation').textContent=pos?'报警的 '+fmt.format(pos)+' 件里，有 '+fmt.format(tp)+' 件确实有缺陷，阳性预测值为 '+showPct(ppv)+'。':'当前设置下没有阳性报警。';
 sens.style.setProperty('--pct',(Number(sens.value)-80)/20*100+'%');
 spec.style.setProperty('--pct',(Number(spec.value)-90)/9.9*100+'%');
}
prevalence.onchange=render;sens.oninput=render;spec.oninput=render;
$('#resetCalc').onclick=()=>{prevalence.value='1';sens.value='99';spec.value='99';render()};
render();
})();
