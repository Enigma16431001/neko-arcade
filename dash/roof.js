import {rect,line,disc,blit,surface,ink,paint} from './art.js'
import {seed} from './city.js'
const shades=['#140f2e','#211741','#332157','#59397c','#875097','#ec758f','#ffbb87','#fff7b3']
function block(g,x,y,w,h,i){rect(g,x,y,w,h,shades[i])}
function fence(g,x,y,w,r){
 const h=14;block(g,x,y-h,w,1,1);block(g,x,y-h+1,w,1,5);block(g,x,y-3,w,1,2);
 for(let u=x;u<x+w;u+=3)block(g,u,y-h+2,1,h-2,2);
 for(let u=x;u<=x+w;u+=15){block(g,u,y-h-1,2,h+1,1);block(g,u,y-h-1,2,1,6)}
 block(g,x+w-1,y-h-1,2,h+1,1);
}
function unit(g,x,y,dir=1){
 block(g,x+2,y-3,3,3,0);block(g,x+14,y-3,3,3,0);
 block(g,x,y-14,19,12,0);block(g,x+1,y-13,17,10,3);block(g,x+1,y-13,17,1,6);
 block(g,x+2,y-12,15,1,4);block(g,x+12,y-12,5,9,2);
 for(let i=0;i<3;i++)block(g,x+13,y-10+i*2,4,1,3);
 disc(g,x+6,y-8,4,shades[1]);disc(g,x+6,y-8,3,shades[2]);block(g,x+5,y-9,2,2,1);
 for(let i=0;i<4;i++)block(g,x+3,y-11+i*2,7,1,1);
}
function plants(g,x,y,w,r){
 for(let j=0;j<Math.round(w/2);j++){
  let h=r(3,9),u=Math.round(r(x,x+w));
  block(g,u,y-h,1,h,1);block(g,u-1,y-h+2,3,4,2);
  block(g,u,y-h,2,2,r()<.33?5:4);block(g,u+1,y-h,1,1,6)
 }
 block(g,x-1,y-4,w+3,4,1);block(g,x-2,y-5,w+5,2,2);block(g,x-2,y-5,w+5,1,4)
}
function windowTile(g,x,y,w,h,r){
 const col=r(),lamp=col<.21?['#ffc37a','#ff9353','#f86e5a']:col<.44?['#ff98aa','#ed719b','#ab457e']:col<.56?['#8b80fd','#815bc0','#593c93']:['#563971','#432568','#34225b'];
 block(g,x-2,y-2,w+4,h+5,0);block(g,x-2,y+h+2,w+4,1,3);
 for(let i=0;i<3;i++)rect(g,x,y+h*i/3,w,Math.ceil(h/3),lamp[i]);
 block(g,x,y,w,1,2);
 if(r()<.5){block(g,x,y+4,w,1,1);block(g,x+Math.floor(w*.6),y,1,h,1)}
 else block(g,x+Math.floor(w*.5),y,2,h,1);
 if(r()<.4){block(g,x+2,y+h-4,2,4,1);block(g,x+1,y+h-6,4,3,1)}
}
function sign(g,x,y,large){
 const w=large?30:23;block(g,x-3,y-2,w+6,w+6,0);block(g,x-2,y-1,w+4,w+4,3);
 block(g,x-1,y,w+2,w+2,0);rect(g,x,y+1,w,w,'#fe6297');rect(g,x+1,y+2,w-2,w-2,'#5b1d57');
 rect(g,x+2,y+3,w-4,w-4,'#3b174b');
 const a=x+w*.5,b=y+w*.5+1;
 for(let i of [-1,1]){
  for(let [k,j] of [[.11,-.23],[.26,-.07]]){
   disc(g,Math.round(a+i*k*w),Math.round(b+j*w),2,'#fd317d');
   rect(g,a+i*k*w-1,b+j*w-1,3,3,'#ffb5cf')
  }
 }
 for(let j=0;j<7;j++)rect(g,a-3-Math.min(j,3),b+j-1,6+Math.min(j,3)*2,1,j<6?'#ffb4d0':'#ff498a');
 rect(g,a-2,b+4,4,2,'#3b174b');
}
const tiles=new Map();
function facade(w,h,key,decor){
 const id=[w,h,key,decor].join();if(tiles.has(id))return tiles.get(id);
 const r=seed(12438+key*483),g=surface(w,h+20),y=20;
 // A raised parapet with lit edges separates the walkable surface from the skyline.
 const base=key%3===0?1:2;
 block(g,0,y+7,w,h,0);block(g,2,y+10,w-4,h,base);block(g,3,y+10,w-6,5,1);
 for(let j=17;j<h;j+=5){
  for(let i=(j%2)*6;i<w-5;i+=12){
   if(r()<.37)block(g,i+2,y+j,10,1,base===2?1:2)
  }
 }
 const rows=Math.floor(w/25),space=Math.floor((w-12)/rows);
 for(let row=0;row<Math.ceil(h/35);row++){
  let v=y+22+row*34;block(g,2,v-4,w-4,1,3);
  for(let i=0;i<rows;i++)windowTile(g,8+i*space,v+1,space-6,17,r)
  block(g,1,v+24,w-2,3,0);block(g,1,v+24,w-2,1,3);
  if(key%2===0){
   block(g,1,v+13,w-2,1,0);for(let i=2;i<w-2;i+=4)block(g,i,v+13,1,12,0)
  }
 }
 // Downpipes and wall-mounted lamps
 for(let x of [2,w-6]){
  block(g,x,y+10,4,h-10,0);block(g,x,y+10,2,h-10,3);
  for(let i=16;i<h;i+=18){block(g,x-1,y+i,5,2,0);block(g,x,y+i,3,1,4)}
 }
 if((decor===1&&w>106)||(!decor&&key%4===2)){
  const xx=decor===1?Math.floor(w*.26):8;
  sign(g,xx,y+21,w>122)
 }
 if(decor===2||key%4===1){block(g,11,y+14,5,h,0);block(g,12,y+14,1,h,3)}
 block(g,0,y,w,11,0);block(g,1,y+1,w-2,8,3);block(g,0,y,w,1,1);
 block(g,1,y+1,w-2,2,7);block(g,1,y+3,w-2,2,5);block(g,1,y+5,w-2,1,4);
 block(g,1,y+6,w-2,2,1);block(g,1,y+9,w-2,1,0);block(g,1,y+10,w-2,1,2);
 for(let x=2;x<w-3;x+=Math.floor(r(10,18))){
  block(g,x,y+1,1,4,4);block(g,x+1,y+4,1,1,6);block(g,x+3,y+3,5,1,6);block(g,x+2,y+7,4,1,2)
 }
 if(decor===1){
  fence(g,0,y,Math.round(w*.36),r);unit(g,3,y);if(w>97)plants(g,24,y,12,r)
 }else if(decor===2){
  fence(g,Math.round(w*.4),y,Math.round(w*.6),r);unit(g,w-22,y);
  if(w>84)plants(g,w-42,y,15,r)
 }else{
  if(r()<.63)fence(g,4,y,Math.round((w-12)*r(.2,.93)),r);
  if(r()<.36)unit(g,Math.round(r(8,w-31)),y);
  if(r()<.34)plants(g,w-27,y,17,r)
 }
 const img=g.canvas;
 if(tiles.size>55)tiles.delete(tiles.keys().next().value);
 tiles.set(id,img);return img
}
export function roof(g,x,y,w,h,key,decor=0){
 const top=Math.round(y),left=Math.round(x);
 const img=facade(Math.round(w),Math.ceil(h/40)*40,Math.abs(key%20),decor);
 blit(g,img,left,top-20)
}
export function cone(g,x,y){
 paint(g,Math.round(x)-10,Math.round(y)-19,[
 '........####........',
 '.......#yoor#.......',
 '.......#yoor#.......',
 '......##yoorr#......',
 '......#yooorr#......',
 '......#wwwwss#......',
 '.....#wwwwwsss#.....',
 '.....#yooooorr#.....',
 '.....#yooooorr#.....',
 '....#yoooooorrr#....',
 '....#yoooooorrr#....',
 '....#wwwwwwwsss#....',
 '...#wwwwwwwwwsss#...',
 '...#yooooooooorr#...',
 '..#yyooooooooorrr#..',
 '..#yoooooooooorrr#..',
 '.##################.',
 '#yooooooooooooorrrr#',
 '####################',
 ],{'#':ink,y:'#ffb739',o:'#ff5126',r:'#ce2441',w:'#fffad9',s:'#ffbfaf'})
}
