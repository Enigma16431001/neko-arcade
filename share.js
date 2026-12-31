const share=document.getElementById('share')
const note=document.getElementById('note')
const field=document.getElementById('url')
const url=new URL('./',location.href).href
let timer
share.hidden=false
share.addEventListener('click',async()=>{
 clearTimeout(timer)
 note.textContent=''
 field.hidden=true
 if(navigator.share){
  try {
   await navigator.share({title:document.title,text:'ネコのミニゲーム、どれで遊ぶ？',url})
   return
  }catch(error){
   if(error.name==='AbortError')return
  }
 }
 try{
  await navigator.clipboard.writeText(url)
  note.textContent='リンクをコピーしました'
  timer=setTimeout(()=>{note.textContent=''},2400)
 }catch{
  field.value=url
  field.hidden=false
  field.focus()
  field.select()
 }
})
