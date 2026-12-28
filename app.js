const $ = selector => document.querySelector(selector)
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>'
const deck = topics.flatMap(([name,symbol,hue,lines],index) =>
  lines.trim().split('\n').map(line => ({
    name,symbol,hue,topic:index+1,depth:Number(line[0]),pair:line.slice(2).split('|')
  })))
const depths = ['Any depth','Light','Reflective','Deep']
const categories = ['All topics',...topics.map(t=>t[0])]
const modal = $('dialog'), section = $('section'), title = $('h1')
const read = key => {
  try {return JSON.parse(localStorage.getItem(key)) || []} catch {return []}
}
let saved = read('saved'), recent = read('recent'), bag = read('bag')
let topic=0, depth=0, current, side=0, back=[], timer
function toast(message){
  $('#toast').textContent=message
  clearTimeout(timer)
  timer=setTimeout(()=>$('#toast').textContent='',1900)
}
function persist(){
  try {
    for(const [key,list] of Object.entries({saved,recent,bag}))
      localStorage.setItem(key,JSON.stringify(list))
  } catch {toast('Storage unavailable. Changes are temporary.')}
}
function fit(){
  let size=Math.min(48,$('.stack').offsetWidth*.103)
  title.style.fontSize=size+'px'
  while(title.offsetHeight+60>$('.center').clientHeight && size>19)
    title.style.fontSize=--size+'px'
}
function render(){
  const card=deck[current]
  $('#topic').innerHTML=icon('layers')+categories[topic]+icon('chevron-down')
  $('#depth').innerHTML=icon('signal')+depths[depth]+icon('chevron-down')
  $('#category').innerHTML=icon(card.symbol)+card.name
  $('.scenery').style.setProperty('--hue',card.hue+'deg')
  title.textContent=card.pair[side]
  $('#deeper').innerHTML=side?icon('arrow-left')+'Original question':'Go deeper'+icon('arrow-up-right')
  $('#previous').disabled=!back.length
  $('#save').setAttribute('aria-pressed',saved.includes(current))
  $('#save').setAttribute('aria-label',saved.includes(current)?'Remove from saved':'Save question')
  fit()
}
function show(id,push=true){
  if(push && current!==undefined && current!==id) back.push({current,side,topic,depth})
  current=id
  side=0
  recent=[id,...recent.filter(i=>i!==id)]
  bag=bag.filter(i=>i!==id)
  persist()
  render()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('article').animate([{transform:'translateY(7px) rotate(-1deg)',opacity:.45},{}],{duration:285,easing:'ease-out'})
}
function next(){
  const matches=deck.map((_,i)=>i).filter(i=>
    (!topic||deck[i].topic===topic)&&(!depth||deck[i].depth===depth))
  let choices=bag.filter(i=>matches.includes(i)&&i!==recent[0])
  if(!choices.length){
    bag=[...new Set([...bag,...matches])]
    choices=matches.filter(i=>i!==recent[0])
  }
  show(choices[Math.floor(Math.random()*choices.length)])
}
function openPanel(label){
  $('h2').textContent=label
  section.replaceChildren()
  exitWatcher?.destroy()
  modal.showModal()
  modal.scrollTop=0
}
function option(html,action,selected=false){
  const button=document.createElement('button')
  button.innerHTML=html+(selected?icon('check'):'')
  button.classList.toggle('selected',selected)
  button.onclick=()=>{modal.close();action()}
  section.append(button)
}
function filter(byTopic){
  openPanel(byTopic?'Choose a topic':'Choose a depth')
  const active=byTopic?topic:depth
  const labels=byTopic?categories:depths
  labels.forEach((label,i)=>{
    const symbol=byTopic?(i?topics[i-1][1]:'layers'):['signal','smile','cloud','moon'][i]
    option(icon(symbol)+label,()=>{
      if(active===i)return
      const state={current,side,topic,depth}
      if(byTopic)topic=i
      else depth=i
      next()
      back[back.length-1]=state
    },i===active)
  })
}
function collection(isSaved){
  openPanel(isSaved?'Saved':'History')
  const ids=isSaved?saved:recent
  if(!ids.length)section.innerHTML='<p>Tap the bookmark on any card to save it here.</p>'
  ids.forEach(i=>option('<span><small>'+deck[i].name+' · '+depths[deck[i].depth]+'</small>'+deck[i].pair[0]+'</span>',()=>{
    show(i)
    if(topic!==deck[i].topic)topic=0
    if(depth!==deck[i].depth)depth=0
    render()
  }))
}
$('#save').onclick=()=>{
  const removing=saved.includes(current)
  saved=removing?saved.filter(i=>i!==current):[current,...saved]
  toast(removing?'Removed from saved':'Question saved')
  persist()
  render()
}
$('#share').onclick=async()=>{
  const text=title.textContent
  try{
    if(navigator.share){await navigator.share({text});return}
  } catch(error){if(error.name==='AbortError')return}
  try{
    await navigator.clipboard.writeText(text)
    toast('Question copied')
  }catch{
    openPanel('Copy question')
    const p=document.createElement('p')
    p.textContent=text
    section.append(p)
    window.getSelection().selectAllChildren(p)
  }
}
$('#previous').onclick=()=>{
  const state=back.pop()
  if(!state)return
  topic=state.topic
  depth=state.depth
  show(state.current,false)
  side=state.side
  render()
}
$('#deeper').onclick=()=>{side=1-side;render()}
$('#historyBtn').onclick=()=>collection(false)
$('#savedBtn').onclick=()=>collection(true)
$('#topic').onclick=()=>filter(true)
$('#depth').onclick=()=>filter(false)
$('#next').onclick=next
$('#closeBtn').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){
  const r=modal.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
}}
for(const [id,name] of Object.entries({closeBtn:'x',historyBtn:'history',save:'bookmark',previous:'arrow-left',share:'share'}))
  $('#'+id).innerHTML=icon(name)
$('#savedBtn').innerHTML=icon('bookmark')+'Saved'
$('#next').innerHTML=icon('shuffle')+'Next question'
let start
$('article').onpointerdown=e=>start=e.clientX
$('article').onpointerup=e=>{
  if(start-e.clientX>65)next()
  else if(e.clientX-start>65)$('#previous').click()
}
window.onresize=fit
if(recent.length)next()
else {bag=deck.map((_,i)=>i);show(0)}
document.fonts.ready.then(fit)

const installButton = $('#install')
const standalone = matchMedia('(display-mode: standalone)')
let installEvent
if (location.hostname !== 'appassets.androidplatform.net') {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => toast('Offline access unavailable'))
  }
  if (/Android/i.test(navigator.userAgent) && !standalone.matches) {
    installButton.hidden = false
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault()
      installEvent = event
    })
    window.addEventListener('appinstalled', () => {
      installButton.hidden = true
      installEvent = null
      toast('Within installed')
    })
    installButton.onclick = async () => {
      if (installEvent) {
        const event = installEvent
        installEvent = null
        try {
          await event.prompt()
          await event.userChoice
          return
        } catch { /* Offer the browser menu when a prompt has expired. */ }
      }
      openPanel('Install Within')
      section.innerHTML = '<p>Open this page in Chrome on Android. Tap the three-dot menu, then <b>Add to Home screen</b> and <b>Install</b>.</p><p>If you see <b>Open in app</b>, Within is already installed.</p>'
    }
  }
}

// Android Back and Escape both generate a close request. Let the dialog
// handle it while open, and never consume the browser's own Back history.
let exitWatcher
function watchAppExit() {
  if (!standalone.matches || !/Android/i.test(navigator.userAgent) ||
      !window.CloseWatcher || modal.open || window.history.length !== 1) return
  exitWatcher = new CloseWatcher()
  exitWatcher.onclose = () => {
    if (!modal.open && standalone.matches && window.history.length === 1) {
      window.close()
    }
  }
}
modal.addEventListener('close', watchAppExit)
watchAppExit()
