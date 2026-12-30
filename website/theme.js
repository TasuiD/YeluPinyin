const localize=(zh,en)=>document.documentElement.lang==='en'?en:zh
const localeLink=document.querySelector('.locale-link')
function syncLocaleLink(){
 localeLink.hash=location.hash
}
window.addEventListener('hashchange',syncLocaleLink)
syncLocaleLink()

const themeButton=document.querySelector('#theme')
const systemDark=matchMedia('(prefers-color-scheme: dark)')
function renderTheme(){
 const mode=document.documentElement.dataset.theme
 const dark=mode==='dark'||(mode!=='light'&&systemDark.matches)
 document.documentElement.classList.toggle('dark',dark)
 themeButton.title=dark?localize('切换至日间模式','Switch to light mode'):localize('切换至夜间模式','Switch to dark mode')
 themeButton.setAttribute('aria-label',themeButton.title)
}
themeButton.onclick=()=>{
 const mode=document.documentElement.classList.contains('dark')?'light':'dark'
 document.documentElement.dataset.theme=mode
 try{localStorage.setItem('yelu-theme',mode)}catch{}
 renderTheme()
}
systemDark.addEventListener('change',renderTheme)
renderTheme()

const mast=document.querySelector('.mast')
const menuToggle=document.querySelector('#menu-toggle')
const siteNav=document.querySelector('#site-nav')
function setMenu(open){
 mast.classList.toggle('menu-open',open)
 menuToggle.setAttribute('aria-expanded',String(open))
 menuToggle.setAttribute('aria-label',open?localize('收起导航','Close menu'):localize('展开导航','Open menu'))
}
menuToggle.addEventListener('click',event=>{
 const open=!mast.classList.contains('menu-open')
 setMenu(open)
 if(open && event.detail===0)siteNav.querySelector('a').focus({preventScroll:true})
})
document.addEventListener('click',event=>{
 if(!mast.contains(event.target) || event.target.closest('.mast a'))setMenu(false)
})
document.addEventListener('focusin',event=>{
 if(!mast.contains(event.target))setMenu(false)
})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && mast.classList.contains('menu-open')){
  setMenu(false)
  menuToggle.focus({preventScroll:true})
 }
})
matchMedia('(max-width:800px)').addEventListener('change',()=>setMenu(false))
window.addEventListener('pageshow',()=>setMenu(false))
