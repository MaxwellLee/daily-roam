(()=>{
  const names=['星空','潮汐','候鸟']
  const get=id=>document.getElementById(id)
  const buttons=[...document.querySelectorAll('[data-pair]')]
  const change=get('changeOne')
  let first=1
  const seen=new Set()
  function render(){
    const ballots=['012','012','012','012','120','120','120','201',change.checked?'021':'201']
    const rounds=get('rounds')
    rounds.replaceChildren()
    function play(label,a,b){
      const votes=ballots.map(order=>order.indexOf(a)<order.indexOf(b)?a:b)
      const n=votes.filter(i=>i===a).length
      const row=document.createElement('div')
      row.className='tally'
      row.setAttribute('aria-label',label+'，'+names[a]+n+'票，'+names[b]+(9-n)+'票')
      const heading=document.createElement('div')
      heading.innerHTML='<b>'+names[a]+' '+n+'</b><small>'+label+'</small><b>'+(9-n)+' '+names[b]+'</b>'
      row.append(heading)
      const strip=document.createElement('div')
      strip.className='slips'
      votes.forEach((i,j)=>{
        const tag=document.createElement('span')
        tag.dataset.pick=i
        tag.textContent=names[i][0]
        tag.style.setProperty('--j',j)
        tag.title='第 '+(j+1)+' 位评委投给《'+names[i]+'》'
        strip.append(tag)
      })
      row.append(strip)
      rounds.append(row)
      return n>4?a:b
    }
    const survivor=play('首轮',first,(first+1)%3)
    const final=play('决赛',survivor,(first+2)%3)
    seen.add(first)
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===first))
    document.querySelectorAll('[data-film]').forEach((el,i)=>el.classList.toggle('selected',i===final))
    get('winner').textContent='压轴放映《'+names[final]+'》'
    get('log').textContent=seen.size<3?'已试 '+seen.size+' / 3 种顺序 · 试试另一场首轮对阵':change.checked?'三种顺序，星空全部胜出。':'三种顺序，三部片各赢一次。'
    get('changeNote').textContent=change.checked?'第 9 票现为 星空 ＞ 候鸟 ＞ 潮汐':'原始 9 票 · 方格从左到右对应甲组 4 人、乙组 3 人、丙组 2 人'
  }
  buttons.forEach((button,i)=>button.onclick=()=>{first=i;render()})
  change.onchange=()=>{seen.clear();render()}
  render()
})()
