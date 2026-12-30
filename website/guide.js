const tabs=Array.from(document.querySelectorAll('.guide-menu [role=tab]'))
function selectGuide(){
 const active=location.hash==='#license'?tabs[1]:tabs[0]
 for(const tab of tabs){
  const selected=tab===active
  tab.setAttribute('aria-selected',String(selected))
  tab.tabIndex=selected?0:-1
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected
 }
 syncLocaleLink()
 window.scrollTo(0,0)
}
tabs.forEach((tab,i)=>{
 tab.onclick=()=>{
  const hash='#'+tab.id.slice(4)
  if(location.hash!==hash)history.pushState(null,'',hash)
  selectGuide()
 }
 tab.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  const next=tabs[e.key==='Home'?0:e.key==='End'?1:1-i]
  next.focus()
  next.click()
 }
})
window.addEventListener('hashchange',selectGuide)
selectGuide()
document.querySelectorAll('.language').forEach(group=>{
 const buttons=group.querySelectorAll('button')
 group.addEventListener('click',event=>{
  if(!event.target.matches('button'))return
  for(const button of buttons){
   const selected=button===event.target
   button.setAttribute('aria-pressed',String(selected))
   document.getElementById(button.getAttribute('aria-controls')).hidden=!selected
  }
 })
})
