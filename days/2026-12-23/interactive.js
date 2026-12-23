(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let cut=false, guess='', progress=0, raf=0, currentSlack=2, initialSlack=2;
const scale=6.5, top=46, center=288, baseY=top+48*scale;
const line=(d,stroke,width,rest='')=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+rest+'/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const label=(x,y,val,cl='note',anchor='middle')=>'<text text-anchor="'+anchor+'" class="'+cl+'" x="'+x+'" y="'+y+'">'+val+'</text>';
const ring=(x,y)=>'<use href="#eye" x="'+x+'" y="'+y+'"/>';
const pointer=(x,y,a,b,t,color='#627676',align='start')=>line('M'+x+' '+y+' H'+((x+a)/2)+' L'+a+' '+b,color,1.15)+dot(a,b,2.6,color)+label(x,y-8,t,'note',align);
function spring(x,a,b){
 const r=26,h=b-a, pitch=(h-31)/9, front=[],back=[];
 for(let n=0;n<9;n++){
  let z=15+n*pitch;
  if(n<8)back.push('M '+r+' '+(z+pitch)+' C '+(r+2)+' '+(z+pitch*1.23)+' '+(-r-1)+' '+(z+pitch*.77)+' '+(-r)+' '+(z+pitch));
  front.push('M '+(-r)+' '+z+' C '+(-r-2)+' '+(z+pitch*.48)+' '+(r+2)+' '+(z+pitch*.52)+' '+r+' '+(z+pitch));
 }
 const backLine=back.join(' '), faceLine=front.join(' ');
 let out='<g transform="translate('+x+' '+a+')">';
 out+=line('M0 4V8 Q0 11 -12 11 Q-26 11 -26 15M26 '+(h-16)+'Q26 '+(h-12)+' 12 '+(h-12)+'Q0 '+(h-12)+' 0 '+(h-7)+'V'+(h-4),'#253b46',4);
 out+=line(backLine,'#1a2b35',6.7)+line(backLine,'#647988',4.6);
 out+=line(faceLine,'#102733',7.7)+line(faceLine,'url(#coil)',5.5);
 out+=line(faceLine,'#ffffff',.9,'opacity=".62" transform="translate(0 -1.2)"');
 return out+'</g>';
}
function rope(d){
 return line(d,'#776750',3.8)+line(d,'#ded3b8',1.65,'stroke-dasharray="2.4 3.5"');
}
function scaleArt(){
 let html=label(542,top+54*scale+24,'cm','units');
 for(let n=0;n<=54;n++){
  const y=top+n*scale,major=n%8===0,w=major?16:n%4===0?11:6;
  html+=line('M524 '+y+'h'+w,major?'#52655e':'#a7b1a9',major?1.5:1);
  if(major)html+=label(552,y+5,n,'units','start');
 }
 $('#ruler').innerHTML=html;
}
function paint(p){
 const s=currentSlack, left=center-77*p,right=center+77*p;
 const end=baseY+(s-6)*scale*p, midA=top+(22-6*p)*scale,midB=end-(22-6*p)*scale;
 let html='',bulge=(81+6*s)*(1-p);
 html+=line('M'+(center+54)+' '+baseY+'H524','#97a49e',1.3,'stroke-dasharray="5 5"');
 if(p>0.7){
  if(s!==6)html+=label(454,baseY+(s>6?-9:23),'原位置','units');
  if(s!==6){
   let x=396;
   html+=line('M'+x+' '+baseY+'V'+end+'m-5 '+(s<6?6:-6)+'L'+x+' '+end+'l5 '+(s<6?6:-6),'#d8421e',2.4);
  }
 }
 html+=line('M'+(center+5)+' '+end+'H540','#d34b25',1.65,'stroke-dasharray="4 5" opacity=".88"')+dot(524,end,3.5,'#d8421e');
 if(p>0.01)html+=line('M'+left+' '+end+'H'+right,'#263942',4);
 let tail='M'+left+' '+midA+' C '+(left-bulge*1.29)+' '+(midA+22)+' '+(left-bulge)+' '+(end-25)+' '+left+' '+end;
 let head='M'+right+' '+top+' C '+(right+bulge*1.25)+' '+(top+22)+' '+(right+bulge)+' '+(midB-25)+' '+right+' '+midB;
 html+=rope(head)+rope(tail);
 if(p<.025){
  html+='<g class="cutline">'+line('M'+center+' '+midA+'V'+midB,'#c43111',6)+line('M'+(center-1)+' '+midA+'V'+midB,'#ff7b45',2)+line('M'+(center-9)+' 202h87','#d8421e',1.15,'stroke-dasharray="3 4"')+
  '<g transform="translate(389 190) scale(-1 1)" fill="none" stroke="#d8421e" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><use href="#i-cut" width="24" height="24"/></g>'+label(399,208,'红绳','note red','start')+'<rect x="271" y="184" width="174" height="36" fill="transparent"/></g>';
 }else if(p<.47){
  html+=line('M'+left+' '+midA+'q0 6 8 8M'+right+' '+midB+'q0 -6 -8 -8','#d8421e',4,'opacity="'+(1-p/.47)+'"');
 }
 html+=spring(left,top,midA)+spring(right,midB,end);
 html+=ring(left,top)+ring(left,midA)+ring(right,midB)+ring(right,end);
 if(p>.06)html+=ring(right,top)+ring(left,end);
 html+='<use href="#weight" x="'+center+'" y="'+end+'"/>';
 if(p<.035){
  html+=pointer(79,127,center-38,108,'弹簧 A');
  html+=pointer(497,126,center+bulge*.848,128,'松弛的旁绳','#627676','end');
  html+=pointer(72,288,center-bulge*.86,288,'松弛的旁绳');
  html+=pointer(465,298,center+37,283,'弹簧 B','#627676','end');
  html+=label(457,baseY-10,'48 cm','units red');
 }else if(p>.96){
  html+=pointer(73,122,left-36,99,'弹簧 A');
  html+=pointer(488,midB+20,right+36,midB+32,'弹簧 B','#627676','end');
  html+=label(109,148,'3 N','units')+label(454,midB+44,'3 N','units');
  html+=label(430,114,'旁绳','note')+label(144,259,'旁绳','note');
  html+=label(467,end+(s>6?24:-10),(42+s)+' cm','units red');
 }
 $('#drawing').innerHTML=html;
}
function animateTo(to){
 cancelAnimationFrame(raf);
 const start=performance.now(),p=progress;
 function tick(now){
  let t=Math.max(0,Math.min(1,(now-start)/690));
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)t=1;
  progress=p+(to-p)*(t*t*(3-2*t));paint(progress);
  if(t<1)raf=requestAnimationFrame(tick);
 }
 raf=requestAnimationFrame(tick);
}
function readout(){
 $('#state').textContent=cut?'剪断后':'剪断前';
 $('#device').setAttribute('aria-label',cut?'两条承重路径并联，每根弹簧承担 3 牛，最终位置为距支点 '+(42+currentSlack)+' 厘米。':'两弹簧经红绳串联，每根承担 6 牛。两侧的旁绳各松弛 '+currentSlack+' 厘米。');
 const c=$('#cut');
 c.querySelector('use').setAttribute('href',cut?'#i-reset':'#i-cut');
 c.querySelector('span').textContent=cut?'恢复装置':'剪断红绳';
 $('#prediction').hidden=cut;
 const r=$('#result');r.hidden=!cut;
 const d=6-currentSlack, answer=d===0?'same':d>0?'up':'down';
 const msg=d===0?'高度不变':(d>0?'上升 ':'下降 ')+Math.abs(d)+' cm';
 const verdict=guess&&initialSlack===currentSlack?(guess===answer?'预测正确':'和预测不同'):'';
 r.innerHTML='<strong>'+msg+'</strong>'+verdict+'<small>弹簧缩短 6 cm，旁绳补上 '+currentSlack+' cm 余量。</small>';
 $('#slack').style.setProperty('--pct',(currentSlack-1)*100/9+'%');
 $('#slackValue').value=currentSlack+' cm';
}
function choose(g){
 guess=g;
 for(const b of all('[data-guess]'))b.setAttribute('aria-pressed',b.dataset.guess===g?'true':'false');
}
for(const b of all('[data-guess]'))b.onclick=()=>choose(b.dataset.guess);
$('#cut').onclick=()=>{
 cut=!cut;
 if(cut)initialSlack=currentSlack;
 else choose('');
 readout();animateTo(cut?1:0);
};
$('#device').onclick=e=>{if(!cut&&e.target.closest('.cutline'))$('#cut').click()};
$('#reset').onclick=()=>{
 $('#slack').value=2;currentSlack=2;choose('');cut=false;readout();animateTo(0);
};
$('#slack').oninput=e=>{
 currentSlack=Number(e.target.value);
 if(!cut)choose('');
 readout();paint(progress);
};
scaleArt();readout();paint(0);
const toggle=$('#roadToggle');
toggle.onclick=()=>{
 const closed=$('#map').classList.toggle('closed');
 toggle.setAttribute('aria-pressed',String(!closed));
 toggle.textContent=closed?'开放捷径':'关闭捷径';
 $('#routeLabel').textContent=closed?'两路各分一半车流':'全部走捷径';
 $('#routeEq').textContent=closed?'16 + 28':'22 + 4 + 22';
 $('#minutes').textContent=closed?'44 分钟':'48 分钟';
 $('#via').textContent=closed?'已关闭':'↓ 4 分';
 all('[data-slow]').forEach(s=>s.textContent=closed?'窄路 16 分':'窄路 22 分');
 const shortcut='M62 134 280 46V222L498 134';
 $('#car1').setAttribute('d',closed?'M62 134 280 46 498 134':shortcut);
 $('#car2').setAttribute('d',closed?'M62 134 280 222 498 134':shortcut);
};
})();
