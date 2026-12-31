// A full left-to-right pass takes less than one second.
// Position and judgement use one clock, independent of screen refresh rate.
export const PASS=920, PERFECT=8;
export const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
export function needle(ms){
 const p=((ms%(2*PASS))+2*PASS)%(2*PASS)/PASS;
 const phase=p%1;
 return {x:p<1?phase:1-phase,delta:Math.round((phase-.5)*PASS)}
}
export function judge(ms){
 const {x,delta}=needle(ms);
 const score=Math.round(1000*(1-clamp((Math.abs(delta)-PERFECT)/(PASS/2-PERFECT))));
 const grade=score===1000?'PERFECT!':score>=900?'GREAT!':score>=700?'NICE!':score>=400?'GOOD!':'OOPS!';
 return {x,delta,score,grade}
}
export function timingLabel(hit){
 if(!hit)return '針が真ん中に来たらタップ！';
 if(hit.delta===0)return '0.000 秒　ど真ん中！';
 if(hit.score===1000)return '満点！　ズレ '+(Math.abs(hit.delta)/1000).toFixed(3)+' 秒';
 return (Math.abs(hit.delta)/1000).toFixed(3)+' 秒 '+(hit.delta<0?'早い！':'遅い！')
}
