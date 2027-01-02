(()=>{
const el=id=>document.getElementById(id)
const modes=[...document.querySelectorAll('[data-mode]')]
const pairs=[...document.querySelectorAll('[data-hold]')]
let byStudent=false,hold='78'
function render(){
 const students=Array.from({length:8},(_,i)=>i+1)
 const all=students.flatMap(id=>Array.from({length:4},(_,page)=>({
   id,needs:id%2===1,test:byStudent?hold.includes(String(id)):page===3
 })))
 const book=new Map(all.filter(x=>!x.test).map(x=>[x.id,x.needs]))
 const predict=id=>book.get(id)??false
 const label=x=>x?'是':'否'
 const test=all.filter(x=>x.test)
 const right=test.filter(x=>predict(x.id)===x.needs).length
 const unseen=new Set(test.filter(x=>!book.has(x.id)).map(x=>x.id)).size
 el('records').innerHTML=students.map(id=>{
   const row=all.filter(x=>x.id===id),hasTest=row.some(x=>x.test)
   const good=predict(id)===row[0].needs
   const cells=row.map(x=>x.test?
     '<td><i class="'+(good?'ok':'err')+'" aria-label="'+(good?'答对':'答错')+'">'+(good?'✓':'×')+'</i></td>':
     '<td><i class="train" aria-label="训练">·</i></td>').join('')
   return '<tr class="'+(!book.has(id)?'held':'')+'"><th scope="row">0'+id+'</th>'+cells+'<td>'+label(row[0].needs)+'</td><td class="'+(hasTest?(good?'ok':'err'):'')+'">'+(hasTest?label(predict(id)):'—')+'</td></tr>'
 }).join('')
 el('points').textContent=right+' / '+test.length+' 张答对 · '+(100*right/test.length)+'%'
 el('context').textContent='测试涉及 '+new Set(test.map(x=>x.id)).size+' 人，其中训练时未见过 '+unseen+' 人。'
 el('groups').hidden=!byStudent
 el('memo').textContent=byStudent?'未见过的学号统一预测“否”。破折号表示该生没有测试照片。':'每人留一张作业，程序能从另外三张查到标签。'
 modes.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===(byStudent?'person':'page')))
 pairs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.hold===hold))
}
modes.forEach(b=>b.onclick=()=>{byStudent=b.dataset.mode==='person';hold='78';render()})
pairs.forEach(b=>b.onclick=()=>{hold=b.dataset.hold;render()})
render()
})()
