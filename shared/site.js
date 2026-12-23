(()=>{
const $=q=>document.querySelector(q);
const {date,base}=document.documentElement.dataset;
const list=JSON.parse($('#catalog').textContent);
const months=[...new Set(list.map(d=>d.date.slice(0,7)))];
const url=d=>base+d.date+'/';
const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const time=$('#calendar time');
time.textContent=date.replaceAll('-','.');
let mi=months.indexOf(date.slice(0,7)),timer;
function notify(s){
 $('#notice').textContent=s;$('#notice').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#notice').hidden=true,3200);
}
if(list.at(-1).date!==now && now>list.at(-1).date) $('.today').textContent='最新';
$('#random').onclick=()=>{
 const opts=list.filter(x=>x.date!==date);
 if(!opts.length)return notify('今天是第一篇。第二篇上线后，就可以随机漫游了。');
 location.assign(url(opts[Math.floor(Math.random()*opts.length)]));
};
const modal=$('#archive');
$('#calendar').onclick=()=>{mi=months.indexOf(date.slice(0,7));monthView();modal.showModal()};
$('#closeDialog').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
$('#prev').onclick=()=>{mi--;monthView()};
$('#next').onclick=()=>{mi++;monthView()};
function monthView(){
 const [y,m]=months[mi].split('-').map(Number),data=list.filter(d=>d.date.startsWith(months[mi]));
 $('#prev').disabled=mi<=0;$('#next').disabled=mi>=months.length-1;
 $('#month').textContent=y+' 年 '+m+' 月';
 const grid=$('#grid'),entries=$('#entries');
 grid.innerHTML=Array.from('一二三四五六日',d=>'<small>'+d+'</small>').join('');
 for(let i=0;i<(new Date(y,m-1,1).getDay()+6)%7;i++)grid.append(document.createElement('span'));
 for(let n=1;n<=new Date(y,m,0).getDate();n++){
 const d=data.find(x=>+x.date.slice(-2)===n),el=document.createElement(d?'a':'span');el.textContent=n;
 if(d){el.href=url(d);el.title=d.title;el.setAttribute('aria-label',d.date+' '+d.title);if(d.date===date)el.setAttribute('aria-current','page')}
 grid.append(el);
 }
 entries.replaceChildren();
 for(const d of [...data].reverse()){
 const a=document.createElement('a');a.href=url(d);a.textContent=d.date.slice(-2)+' 日　'+d.title;entries.append(a);
 }
}
const key='roam:v1:'+date,qs=[...document.querySelectorAll('.question')];
let saved={};
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
function score(){
 const val=qs.filter(q=>q.classList.contains('done'));
 const right=val.filter(q=>q.classList.contains('right')).length;
 $('#score').textContent='已答 '+val.length+' / 3'+(val.length?'　答对 '+right+' 题':'');
 $('#again').hidden=!val.length;
 if($('#advice'))$('#advice').textContent=val.length===3?(right===3?$('#advice').dataset.pass:$('#advice').dataset.retry):'';
}
qs.forEach((q,i)=>{
 const opts=[...q.querySelectorAll('button')],answer=Number(q.dataset.answer);
 const feedback=q.querySelector('.feedback');
 function pick(index){
 const ok=index===answer;
 q.classList.add('done');q.classList.toggle('right',ok);
 opts.forEach((b,j)=>{b.classList.toggle('correct',j===answer);b.classList.toggle('wrong',!ok&&index===j);b.setAttribute('aria-pressed',j===index?'true':'false');b.disabled=true});
 feedback.querySelector('strong').textContent=ok?'答对了。':'正确答案是 '+String.fromCharCode(65+answer)+'。';
 feedback.hidden=false;
 saved[i]=index;persist();score();
 }
 opts.forEach((b,j)=>b.onclick=()=>pick(j));
 if(Number.isInteger(saved[i])&&opts[saved[i]])pick(saved[i]);
});
$('#again').onclick=()=>{
 saved={};persist();
 qs.forEach(q=>{
 q.classList.remove('done','right');q.querySelector('.feedback').hidden=true;
 q.querySelectorAll('button').forEach(b=>{b.classList.remove('correct','wrong');b.disabled=false;b.setAttribute('aria-pressed','false')});
 });
 score();$('#quiz').scrollIntoView({block:'start'});
};
score();
})();
