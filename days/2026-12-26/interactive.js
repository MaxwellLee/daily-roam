(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const facts=[
 {name:'时间',exact:'周五 16:20',general:'周五下午',action:5,story:1,drop:1},
 {name:'地点',exact:'3 号实验室',general:'实验室',action:5,story:1,drop:2},
 {name:'带领者',exact:'林老师',general:'一位老师',action:2,story:1,drop:3},
 {name:'人数',exact:'4 名学生',general:'几名学生',action:1,story:1,drop:2},
 {name:'准备条件',exact:'关上窗户',general:'先准备场地',action:5,story:0,drop:1},
 {name:'演示主题',exact:'塑料棒吸引气球',general:'静电小演示',action:4,story:3,drop:4},
 {name:'意外过程',exact:'先下落，后转向塑料棒',general:'气球被吸向塑料棒',action:1,story:5,drop:1},
 {name:'白板提醒',exact:'先记录现象，再猜原因',general:'先观察，再解释',action:3,story:4,drop:3}
];
const capacity=$('#capacity'),round=$('#round'),list=$('#itemList');
function scoreFor(state,key){
 const max=facts.reduce((a,f)=>a+f[key],0);
 const value=facts.reduce((sum,f,i)=>sum+f[key]*(state[i]==='exact'?1:state[i]==='general'?.5:0),0);
 return Math.round(value/max*100);
}
function render(){
 const n=Number(capacity.value),r=Number(round.value),goal=document.querySelector('input[name=lens]:checked').value;
 const otherKey=goal==='action'?'story':'action';
 $('#capacityOut').textContent=n+' 项';$('#roundOut').textContent='第 '+r+' 位';
 capacity.style.setProperty('--pct',(n-2)/6*100+'%');round.style.setProperty('--pct',(r-1)/4*100+'%');
 const priority=[...facts.keys()].sort((a,b)=>facts[b][goal]-facts[a][goal]||a-b);
 const held=new Set(priority.slice(0,n));
 const states=facts.map((f,i)=>held.has(i)?'exact':r<=f.drop?'general':'lost');
 const pct=scoreFor(states,goal),other=scoreFor(states,otherKey);
 $('#primaryScore').textContent=pct+'%';$('#otherScore').textContent=other+'%';
 $('#primaryMeter').style.width=pct+'%';$('#otherMeter').style.width=other+'%';
 const listener=goal==='action'?'照着办的听众':'讲给朋友的听众';
 $('.route .person.active')?.classList.remove('active');
 document.querySelector('.person[data-person="'+r+'"]').classList.add('active');
 const pieces=states.map((state,i)=>state==='exact'?facts[i].exact:state==='general'?facts[i].general:'').filter(Boolean);
 $('#retelling').innerHTML='<p class="retellingText">第 '+r+' 位听众可能会说：<em>'+pieces.join('；')+'。</em></p><p class="roundSummary">按“'+listener+'”的目标准确保留 '+states.filter(x=>x==='exact').length+' 项，概括 '+states.filter(x=>x==='general').length+' 项，遗漏 '+states.filter(x=>x==='lost').length+' 项。变化次序是本模型的设定。</p>';
 list.innerHTML=facts.map((f,i)=>'<div class="fact" data-state="'+states[i]+'"><span class="factName">'+f.name+' · '+(states[i]==='exact'?'准确':states[i]==='general'?'概括':'遗漏')+'</span><span class="factValue">'+(states[i]==='exact'?f.exact:states[i]==='general'?f.general:'未保留')+'</span></div>').join('');
}
capacity.oninput=render;round.oninput=render;
all('input[name=lens]').forEach(el=>el.onchange=render);
$('#resetSim').onclick=()=>{capacity.value=4;round.value=1;document.querySelector('input[name=lens][value=action]').checked=true;render()};
render();
})();
