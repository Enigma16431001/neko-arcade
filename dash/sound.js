// Short arcade effects only, started from a user gesture.
export class Effects{
 constructor(enabled){this.enabled=enabled}
 unlock(){
  if(!this.enabled)return;
  try{
   if(!this.ctx){
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    this.ctx=new AC();
   }
   if(this.ctx.state==='suspended'||this.ctx.state==='interrupted')this.ctx.resume().catch(()=>{})
  }catch{}
 }
 sweep(a,b,len,vol=.04,delay=0,type='square'){
  const c=this.ctx;if(!this.enabled||!c||c.state==='closed')return;
  const at=c.currentTime+delay,source=c.createOscillator(),gain=c.createGain();
  source.type=type;source.frequency.setValueAtTime(a,at);
  source.frequency.exponentialRampToValueAtTime(b,at+len);
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(vol,at+.006);
  gain.gain.exponentialRampToValueAtTime(.0001,at+len);
  source.connect(gain);gain.connect(c.destination);source.start(at);source.stop(at+len+.005);
  source.onended=()=>{gain.disconnect();source.disconnect()}
 }
 play(id){
  switch(id){
   case 'start':this.sweep(242,992,.21,.045);this.sweep(630,1200,.15,.024,.06);break;
   case 'click':this.sweep(540,850,.08,.023);break;
   case 'jump':this.sweep(206,678,.185,.033);break;
   case 'double':this.sweep(395,1315,.19,.033);break;
   case 'coin':this.sweep(1200,1730,.10,.041,0,'sine');this.sweep(2412,2160,.115,.012,.008,'sine');break;
   case 'fever':this.sweep(170,1500,.46,.05,0,'triangle');this.sweep(500,2500,.32,.02,.06,'sine');break;
   case 'fall':this.sweep(485,41,.43,.055,0,'triangle');this.sweep(200,49,.47,.028,.035);break
  }
 }
}
