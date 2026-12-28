const themeButton=document.querySelector('#theme')
const systemDark=matchMedia('(prefers-color-scheme: dark)')
function renderTheme(){
 const mode=document.documentElement.dataset.theme
 const dark=mode==='dark'||(mode!=='light'&&systemDark.matches)
 document.documentElement.classList.toggle('dark',dark)
 themeButton.title=dark?'切换至日间模式':'切换至夜间模式'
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
