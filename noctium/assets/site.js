const el = s => document.querySelector(s)
const dialog = el('dialog')
const search = el('#query')
const nav = el('nav')
const menu = el('#menu')
menu.onclick = () => {
  const open=nav.classList.toggle('open')
  menu.setAttribute('aria-expanded',String(open))
}
function matches(){
  const terms=search.value.toLowerCase().trim().split(/\s+/)
  const links=[...dialog.querySelectorAll('a')]
  for(const link of links) link.hidden=!terms.every(t=>link.dataset.terms.includes(t))
  el('#empty').hidden=links.some(link=>!link.hidden)
}
function openSearch(){
  search.value=''
  matches()
  dialog.showModal()
  search.focus()
}
el('#search').onclick=openSearch
el('#close').onclick=()=>dialog.close()
search.oninput=matches
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('keydown', e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    openSearch()
  }
  if(e.key==='Enter' && document.activeElement===search){
    dialog.querySelector('a:not([hidden])')?.click()
  }
  if(e.key==='Escape'){
    nav.classList.remove('open')
    menu.setAttribute('aria-expanded','false')
  }
})
for(const block of document.querySelectorAll('pre')){
  const button=document.createElement('button')
  button.className='copy'
  button.title='Copy code'
  button.setAttribute('aria-label','Copy code')
  const icon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/></svg>'
  button.innerHTML=icon
  button.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(block.querySelector('code').textContent)
      button.textContent='Copied'
    } catch {
      const range=document.createRange()
      range.selectNodeContents(block.querySelector('code'))
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      button.textContent='Selected'
    }
    setTimeout(()=>button.innerHTML=icon,1700)
  }
  block.append(button)
}
const slider=el('#sum')
if(slider){
  function update(){
    const n=Number(slider.value), lo=Math.max(0,n-255), hi=Math.min(255,n)
    const count=hi-lo+1
    el('#n').textContent=n
    el('#pairs').textContent=count===1?'1 possible pair':count+' possible pairs'
    el('#example').textContent=count===1?'Both inputs must be '+lo+'.':lo+' + '+hi+' or '+(lo+1)+' + '+(hi-1)+', for example.'
    slider.style.setProperty('--pos',(100*n/510)+'%')
    for (const b of document.querySelectorAll('[data-n]')) b.setAttribute('aria-pressed',String(+b.dataset.n===n))
  }
  slider.oninput=update
  for(const b of document.querySelectorAll('[data-n]'))b.onclick=()=>{slider.value=b.dataset.n;update()}
  update()
  for(const tab of document.querySelectorAll('[data-panel]'))tab.onclick=()=>{
    for(const t of document.querySelectorAll('[data-panel]')){
      const selected=t===tab
      t.setAttribute('aria-pressed',String(selected))
      document.getElementById(t.dataset.panel).hidden=!selected
    }
  }
}
