import './build.mjs'
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const read=p=>readFileSync(p,'utf8').replaceAll('\r\n','\n')
const days=JSON.parse(read('docs/archive.json'))
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
const dates=new Set(days.map(d=>d.date))
const missing=[]
for(let t=Date.parse('2026-12-23');t<=Date.parse(today);t+=86400000){
 const date=new Date(t).toISOString().slice(0,10)
 if(!dates.has(date))missing.push(date)
}
if(missing.length||days.at(-1).date!==today)throw Error('请补齐到北京时间今天 '+today+'，缺 '+missing.join(','))
const files=['build.mjs','publish.mjs',...['days','shared','docs'].flatMap(dir=>readdirSync(dir,{recursive:true,withFileTypes:true}).filter(e=>e.isFile()).map(e=>e.parentPath.replaceAll('\\','/')+'/'+e.name))]
.filter(p=>/^(?:build.mjs|publish.mjs|days\/\d{4}-\d\d-\d\d\/(?:meta.json|style.css|interactive.js|article.html)|shared\/(?:site.js|site.css|mark.svg|shell.html)|docs\/(?:(?:\d{4}-\d\d-\d\d\/)?index.html|site.css|site.js|archive.json|mark.svg|\.nojekyll))$/.test(p))
if(!files.includes('docs/index.html')||!files.includes('days/'+today+'/meta.json'))throw Error('检查本地文件路径')
const hash=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0'+s).digest('hex')
function publish(repo,initial,mirror){
 const state='.git/roam-'+repo+'.txt'
 const api=(path,body,method='POST')=>JSON.parse(execFileSync('gh',['api','repos/MaxwellLee/'+repo+'/'+path,...(body?['-X',method,'--input','-']:[])],{input:body?JSON.stringify(body):undefined,encoding:'utf8',timeout:65000,maxBuffer:16000000}))
 const branch=api('branches/main').commit,head=branch.sha
 const snapshot=api('git/trees/'+head+'?recursive=1')
 if(snapshot.truncated)throw Error('远端目录未完整读取')
 const remote=new Map(snapshot.tree.map(e=>[e.path,e.sha]))
 const tree=[]
 for(const file of files){
  if(mirror&&!file.startsWith('docs/'))continue
  const path=mirror?file.slice(5):file
  let content=read(file)
  if(mirror&&path.endsWith('.html'))content=content.replace(/<link rel="stylesheet" href="[^"]*site.css[^"]*">/,()=>'<style>'+read('docs/site.css')+'</style>').replace(/<script src="[^"]*site.js[^"]*"><\/script>/,()=>'<script>'+read('docs/site.js')+'</script>')
  if(remote.get(path)!==hash(content))tree.push({path,mode:'100644',type:'blob',content})
 }
 const expected=existsSync(state)?read(state).trim():initial
 if(tree.length&&expected!==head&&process.env.ROAM_REVIEWED_HEAD!==head)throw Error(repo+' 远端变化，先对照 '+head+' 审阅并合并，再设置 ROAM_REVIEWED_HEAD')
 let sha=head
 if(tree.length){
  const next=api('git/trees',{base_tree:branch.commit.tree.sha,tree})
  const commit=api('git/commits',{message:'Daily Roam · '+today+' · '+days.length+' editions',tree:next.sha,parents:[head]})
  sha=api('git/refs/heads/main',{sha:commit.sha,force:false},'PATCH').object.sha
 }
 writeFileSync(state,sha)
 console.log(repo,sha,tree.length,'files updated')
}
publish('daily-roam','90aa0f234f625978864d079f536e5866f3e87854',false)
publish('byliyuan-roam','13044d68992de5660ccacbf15b660009a33e1636',true)

