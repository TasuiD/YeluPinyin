const $ = s=>document.querySelector(s)
const supportDialog=$('#support-dialog')
function openSupport(){
 if(supportDialog.open)return
 supportDialog.querySelector('details').open=true
 supportDialog.showModal()
 supportDialog.scrollTop=0
}
$('#support-open').onclick=openSupport
function syncSupportLink(){
 if(location.hash==='#support')openSupport()
 else if(supportDialog.open)supportDialog.close()
}
window.addEventListener('hashchange',syncSupportLink)
supportDialog.addEventListener('close',()=>{
 if(location.hash==='#support'){
  history.replaceState(history.state,'',location.href.split('#')[0])
  syncLocaleLink()
 }
})
syncSupportLink()
supportDialog.addEventListener('click',event=>{
 if(event.target!==supportDialog)return
 const {left,right,top,bottom}=supportDialog.getBoundingClientRect()
 if(event.clientX<left||event.clientX>right||event.clientY<top||event.clientY>bottom)supportDialog.close()
})
const view=$('#view')
// Web-only variation sequences (一 + VS177–242) keep commands in the Han run.
// Decode aliases before copying text or syncing with the raw editor.
const alphabet='.abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/-·'
const alias=/一([\u{E01A0}-\u{E01E1}])/gu
const decode=s=>s.replace(alias,(_,vs)=>alphabet[vs.codePointAt(0)-0xe01a0])
const encode=s=>s.replace(/(?<=[\p{Script=Han}])(?:\.(?:[A-Za-z]+[0-4]|r|·|-))*(?:\/)?/gu,m=>Array.from(m,c=>'一'+String.fromCodePoint(0xe01a0+alphabet.indexOf(c))).join(''))
document.querySelectorAll('.download-styles .bird').forEach((bird,index)=>{
 const tip=document.createElement('span')
 tip.id='bird-tip-'+index
 tip.setAttribute('role','tooltip')
 tip.textContent=localize('其实我是夜师傅哒','Surprise! I’m a night heron in disguise.')
 bird.tabIndex=0
 bird.setAttribute('aria-describedby',tip.id)
 bird.append(tip)
 bird.addEventListener('click',()=>{bird.focus({preventScroll:true});bird.classList.remove('dismissed')})
 bird.addEventListener('keydown',event=>{
  if(event.key==='Escape')bird.classList.add('dismissed')
 })
 for(const event of ['pointerenter','focus'])bird.addEventListener(event,()=>bird.classList.remove('dismissed'))
})
const sourceInput=$('#source')
function resize(el){
 if(el!==view)return
 el.style.height=el===view?'0px':'auto'
 el.style.height=(el.scrollHeight+1)+'px'
}
function change(el,text,start,end=start){
 const position=n=>encode(decode(el.value.slice(0,n))).length
 const a=start??position(el.selectionStart),b=end??position(el.selectionEnd)
 const val=encode(text)
 if(el.value!==val){
  el.value=val
  el.setSelectionRange(Math.min(a,val.length),Math.min(b,val.length))
 }
 if(el.raw && el.raw.value!==text){el.raw.value=text;resize(el.raw)}
 if(el===view && sourceInput.value!==text){sourceInput.value=text}
 resize(el)
}
function atomicDelete(el,e){
 if(e.isComposing || !['deleteContentBackward','deleteContentForward'].includes(e.inputType))return
 let a=el.selectionStart,b=el.selectionEnd
 const back=e.inputType==='deleteContentBackward'
 for(const m of el.value.matchAll(/一\u{E01A0}(?:一[\u{E01A1}-\u{E01E1}])+/gu)){
  const i=m.index,j=i+m[0].length
  if(a===b && ((back && a>i && a<=j)||(!back && a>=i && a<j))){
   a=i;b=j
  }else if(a<b && a<j && b>i){
   a=Math.min(a,i);b=Math.max(b,j)
  }else if((a===b&&!back&&a===i-1) || (a<b && b===i && a<=i-1)){
   b=j
  }else continue
  el.setSelectionRange(a,b)
 }
}
function editor(el,text){
 el.spellcheck=false; el.autocapitalize='off';el.autocomplete='off'
 el.placeholder=el===view?localize('在这里输入汉字','Type Chinese here'):localize('输入汉字','Type Chinese')
 change(el,text,0)
 el.addEventListener('beforeinput',e=>atomicDelete(el,e))
 el.addEventListener('input',e=>{if(!e.isComposing)change(el,decode(el.value));else resize(el)})
 el.addEventListener('compositionend',()=>change(el,decode(el.value)))
 el.addEventListener('copy',e=>{
  e.clipboardData.setData('text/plain',decode(el.value.slice(el.selectionStart,el.selectionEnd)))
  e.preventDefault()
 })
 el.addEventListener('cut',e=>{
  e.clipboardData.setData('text/plain',decode(el.value.slice(el.selectionStart,el.selectionEnd)))
  e.preventDefault();el.setRangeText('');change(el,decode(el.value))
 })
}
// Pass the trial to the other language in this tab without putting text in a URL.
const trialKey='yelu-language-switch'
let previousTrial
try{
 const saved=sessionStorage.getItem(trialKey)
 sessionStorage.removeItem(trialKey)
 if(saved)previousTrial=JSON.parse(saved)
}catch{}
const initialText='孤帆远影碧空尽，\n唯/见/长江/天际/流/。'
editor(view,previousTrial?.text??initialText)
function readSource(){change(view,sourceInput.value)}
sourceInput.addEventListener('input',e=>{if(!e.isComposing)readSource()})
sourceInput.addEventListener('compositionend',readSource)
const slider=$('#size')
let chosenSize=previousTrial?.size
// Leave room for both full lines of the poem, including the final punctuation.
function initialSize(){
 const style=getComputedStyle(view)
 const room=view.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
 return Math.min(32,Math.floor(room/10))
}
function fit(){
 const size=Number(slider.value)
 $('#size-value').value=size+' px'
 $('#smaller').disabled=size===16
 $('#larger').disabled=size===88
 $('#stage').style.setProperty('--fs',size+'px')
 resize(view)
}
slider.value=chosenSize??initialSize()
function setSize(){chosenSize=slider.value;fit()}
slider.oninput=setSize
$('#smaller').onclick=()=>{slider.stepDown(4);setSize()}
$('#larger').onclick=()=>{slider.stepUp(4);setSize()}
fit()
function createPair(parent,title,text){
 const pair=document.createElement('div')
 pair.className='example'
 pair.innerHTML='<textarea lang="zh-CN" rows="1" class="ink"></textarea><textarea lang="zh-CN" class="raw" spellcheck="false" autocapitalize="off" autocomplete="off" rows="1"></textarea>'
 const el=pair.querySelector('.ink')
 el.setAttribute('aria-label',title+localize('，显示效果',', preview'))
 const raw=el.raw=pair.querySelector('.raw')
 raw.placeholder=localize('输入汉字和拼音音节','Type characters and commands')
 raw.setAttribute('aria-label',title+localize('，实际输入',', source text'))
 parent.append(pair)
 editor(el,text)
 const syncRaw=()=>change(el,raw.value,0)
 raw.addEventListener('input',e=>{if(!e.isComposing)syncRaw()})
 raw.addEventListener('compositionend',syncRaw)
}
function feature(parent,[title,desc,text],level='h3'){
 const block=document.createElement('article')
 block.innerHTML='<div class="caption"><'+level+'></'+level+'><p></p></div>'
 block.querySelector(level).textContent=title
 block.querySelector('p').textContent=desc
 parent.append(block)
 createPair(block,title,text)
 return block
}
const casesRoot=$('#cases')
const autoSection=feature(casesRoot,automatic)
autoSection.className='automatic'
autoSection.querySelector('.caption').append($('#reading-notes').content.cloneNode(true))
const guide=document.createElement('section')
guide.className='manual'
guide.setAttribute('aria-labelledby','manual-title')
guide.innerHTML='<div class="manual-intro"><h3 id="manual-title"></h3><p></p></div>'
guide.querySelector('h3').textContent=manual[0]
guide.querySelector('p').textContent=manual[1]
casesRoot.append(guide)
lessons.forEach(([title,desc,text])=>{
 const part=document.createElement('div')
 part.className='lesson'
 const heading=document.createElement('h4')
 heading.textContent=title
 const p=document.createElement('p')
 p.textContent=desc
 part.append(heading,p)
 guide.append(part)
 createPair(part,title,text)
})
feature(guide,capital,'h4')
feature(guide,erhua,'h4')
const joined=document.createElement('section')
joined.className='joined'
joined.setAttribute('aria-labelledby','joined-title')
casesRoot.append(joined)
const wordsBlock=feature(joined,words)
const wrapNote=document.createElement('small')
wrapNote.className='reading-notes'
wrapNote.textContent=localize('若换行拆开词语，请在词尾斜杠后手动换行。','If a word splits across lines, insert a line break after the preceding slash.')
wordsBlock.querySelector('.caption').append(wrapNote)
joined.querySelector('h3').id='joined-title'
feature(joined,punctuation,'h4')
// Keep the fixed editing space, allowing wrapped examples to fit on narrow screens.
const exampleFields=[...casesRoot.querySelectorAll('textarea')]
function fitExamples(){
 const narrow=window.matchMedia('(max-width: 1100px)').matches
 for(const field of exampleFields){
  field.style.removeProperty('min-height')
  if(narrow)field.style.overflowY='hidden'
 }
 if(!narrow)return
 const heights=exampleFields.map(field=>field.scrollHeight>field.clientHeight
  ? Math.min(field.scrollHeight,field.classList.contains('ink')?320:160) : 0)
 exampleFields.forEach((field,i)=>{
  if(heights[i])field.style.minHeight=heights[i]+'px'
  field.style.removeProperty('overflow-y')
 })
}
function reflow(){
 if(!chosenSize){slider.value=initialSize();fit()}
 else resize(view)
 fitExamples()
}
fitExamples()
window.addEventListener('resize',reflow)

// The headline data is independent of the editable fonts.
const assetBase=new URL(localize('./','../'),document.baseURI)
function startCarousel(){
 if(typeof headlines==='undefined'){
  const image=new Image()
  image.alt=''
  image.src=new URL('samples/Song.svg',assetBase)
  $('.specimen').append(image)
  return ()=>{}
 }
 // Each group holds the contours for a Hanzi and its attached reading.
 const head=$('.specimen')
 const picks=[...document.querySelectorAll('[data-show]')]
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
 const ns='http://www.w3.org/2000/svg'
 function vector(tag,attrs){
  const node=document.createElementNS(ns,tag)
  for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value)
  return node
 }
 const stage=vector('svg',{viewBox:'0 0 10800 3520',class:'land','aria-hidden':true})
 const slides=picks.map(button=>{
  const slide=vector('g',{'data-slide':button.dataset.show})
  stage.append(slide)
  return slide
 })
 function buildSlide(i){
  const slide=slides[i]
  if(slide.childElementCount)return
  const button=picks[i]
  const key=button.dataset.show
  for(const [x,y,paths] of headlines[key]){
   const pair=vector('g',{transform:'translate(0 '+y+') scale(1 -1)'})
   for(const [dx,dy,d] of paths)pair.append(vector('path',{transform:'translate('+dx+' '+dy+')',d}))
   slide.append(pair)
  }
 }
 buildSlide(0)
 const cursor=vector('rect',{width:37,height:1480,rx:10,class:'caret'})
 stage.append(cursor)
 head.replaceChild(stage,head.querySelector('noscript'))
 let index=0,clock,visible=true,userSelected=false,hovered=false
 const headlineLength=slides[0].children.length
 // Show the first title immediately. Subsequent slides keep the typing effect.
 let count=headlineLength
 function paintSlide(){
  const key=picks[index].dataset.show
  const letters=headlines[key]
  const complete=count===letters.length
  choices.style.setProperty('--selection',index)
  slides.forEach((group,i)=>group.classList.toggle('current',i===index))
  picks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  Array.from(slides[index].children).forEach((pair,i)=>pair.style.visibility=i<count?'visible':'hidden')
  const [x,y]=count?letters[count-1]:[0,1480]
  cursor.setAttribute('x',x)
  cursor.setAttribute('y',y-1380)
  cursor.classList.toggle('blink',complete && visible && !reduceMotion.matches)
  cursor.style.visibility=reduceMotion.matches?'hidden':'visible'
 }
 // The first slide is complete before any other outlines are needed.
 let loading=false
 function loadOthers(){
  if(loading || headlines.Hei)return
  loading=true
  const script=document.createElement('script')
  script.src=new URL('headlines.js?v=209',assetBase)
  script.onload=()=>{
   loading=false
   if(index!==0)schedule()
  }
  script.onerror=()=>{
   loading=false
   // Keep the first specimen usable if the network is down.
   index=0
   count=headlineLength
   paintSlide()
  }
  document.head.append(script)
 }
 function schedule(){
  clearTimeout(clock)
  if(!headlines[picks[index].dataset.show]){
   loadOthers()
   return
  }
  buildSlide(index)
  if(reduceMotion.matches)count=headlineLength
  paintSlide()
  if(document.hidden || !visible || reduceMotion.matches)return
  if(count<headlineLength){
   clock=setTimeout(()=>{count++;schedule()},count===5?310:145)
  }else if(!hovered){
   // Give a manually selected face more reading time before the next slide.
   clock=setTimeout(()=>{
    userSelected=false
    index=(index+1)%slides.length
    count=0
    schedule()
   },userSelected?8500:3400)
  }
 }
 function show(key){
  const next=picks.findIndex(b=>b.dataset.show===key)
  const same=userSelected && next===index
  index=next
  userSelected=true
  if(!same)count=0
  schedule()
 }
 const choices=$('.type-choices')
 picks.forEach(button=>{
  button.addEventListener('pointerenter',event=>{
   if(event.pointerType!=='mouse')return
   hovered=true
   show(button.dataset.show)
  })
  button.onclick=()=>show(button.dataset.show)
 })
 choices.addEventListener('pointerleave',()=>{
  if(!hovered)return
  hovered=false
  userSelected=false
  schedule()
 })
 choices.addEventListener('keydown',event=>{
  if(!['ArrowRight','ArrowLeft'].includes(event.key))return
  event.preventDefault()
  const b=picks[(picks.indexOf(event.target)+(event.key==='ArrowRight'?1:-1)+picks.length)%picks.length]
  b.focus()
  show(b.dataset.show)
 })
 reduceMotion.addEventListener('change',schedule)
 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  schedule()
 }).observe(head)
 schedule()
 return show
}
let queuedHeadline
let showHeadline=key=>{queuedHeadline=key}
document.addEventListener('DOMContentLoaded',()=>{
 showHeadline=startCarousel()
 if(queuedHeadline)showHeadline(queuedHeadline)
})
const faceButtons=[...document.querySelectorAll('.fonts [data-face]')]
const activeFace=()=>$('.fonts .active').dataset.face
const fullFamily=key=>key==='WenKai'?'Trial':'Yelu'+key
let editing=previousTrial?.text!=null && previousTrial.text!==initialText
let requestedFace,selection=0
async function loadFamily(family,text){
 const fonts=await document.fonts.load('32px '+family,text)
 if(!fonts.length)throw Error('Font unavailable')
}
async function loadFace(key){
 if(!editing){
  try{
   if(key==='WenKai'){
    // The poem and the examples use separate subsets so the poem can paint first.
    await Promise.all([loadFamily('PreviewWenKai','孤'),loadFamily('PreviewCases','音')])
    return ''
   }
   const preview='Preview'+key
   await loadFamily(preview,'孤')
   return preview
  }catch{
   // A missing sample file should not prevent using the original web font.
  }
 }
 const family=fullFamily(key)
 await loadFamily(family,'银行')
 return family
}
async function selectFace(key){
 requestedFace=key
 const request=++selection
 const button=faceButtons.find(b=>b.dataset.face===key)
 const label=button.querySelector('span').textContent
 const status=$('#font-status')
 status.textContent=''
 $('#error').hidden=true
 const pending=setTimeout(()=>{if(request===selection)status.textContent=localize('正在载入','Loading ')+label+'…'},300)
 try{
  const family=await loadFace(key)
  if(request!==selection)return
  document.documentElement.style.setProperty('--trial-face',family)
  faceButtons.forEach(b=>{
   b.classList.toggle('active',b===button)
   b.setAttribute('aria-pressed',String(b===button))
  })
  $('#paper').setAttribute('aria-label',label+localize('试排',' preview'))
  reflow()
 }catch{
  if(request===selection){
   requestedFace=activeFace()
   $('#error').hidden=false
  }
 }finally{
  clearTimeout(pending)
  if(request===selection)status.textContent=''
 }
}
// Keep each edited run in ONE full font, including contextual readings and VS commands.
function enableEditing(event){
 if(editing || !event.target.matches('#view,#source,#cases textarea'))return
 editing=true
 selectFace(requestedFace)
}
document.addEventListener('focusin',enableEditing)
document.addEventListener('input',enableEditing,true)
// Only the trial controls select an editing font.
faceButtons.forEach(button=>button.onclick=()=>{
 showHeadline(button.dataset.face)
 selectFace(button.dataset.face)
})
selectFace(faceButtons.find(b=>b.dataset.face===previousTrial?.face)?.dataset.face??'WenKai')
localeLink.addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return
 const face=activeFace()
 try{
  sessionStorage.setItem(trialKey,JSON.stringify({text:sourceInput.value,face,size:chosenSize}))
 }catch{}
})
