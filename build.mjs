import {readFileSync as read, writeFileSync as write, mkdirSync as mkdir, readdirSync, copyFileSync as copy} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const get=p=>read(p,'utf8');
const safe=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const days=readdirSync('days').filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(s)).sort().map((date,i)=>({date,no:String(i+1).padStart(3,'0'),...JSON.parse(get('days/'+date+'/meta.json'))}));
if(!days.length)throw Error('没有文章');
mkdir('docs',{recursive:true});
for(const file of ['site.css','site.js','mark.svg'])copy('shared/'+file,'docs/'+file);
write('docs/.nojekyll','');
write('docs/archive.json',JSON.stringify(days,null,2)+'\n');
const tpl=get('shared/shell.html');
function render(d,base){
const dir='days/'+d.date+'/';
const html=tpl.replaceAll('@base',base).replaceAll('@title',safe(d.title)).replaceAll('@desc',safe(d.desc)).replaceAll('@date',d.date).replaceAll('@number',d.no).replaceAll('@subjects',safe(d.subjects))
.replace('@archive',JSON.stringify(days).replaceAll('<','\\u003c'))
.replace('@styles',get(dir+'style.css')).replace('@body',get(dir+'article.html').replace(/NO[.] 00[123]/,'NO. '+d.no).replaceAll('@number',d.no)).replace('@logic',get(dir+'interactive.js'));
if((html.match(/class="question"/g)||[]).length!==3) throw Error(d.date+' 请检查三道自测题');
return html;
}
for(const d of days){
mkdir('docs/'+d.date,{recursive:true});
write('docs/'+d.date+'/index.html',render(d,'../'));
}
write('docs/index.html',render(days.at(-1),'./'));
console.log('Published files ready:',days.length,days.at(-1).date);
