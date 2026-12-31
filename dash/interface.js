import {surface,rect,blit,ink,glint,bordered} from './art.js'
import {kana,makeLogo,titleSub} from './type.js'
export const $=id=>document.getElementById(id)
export function put(target,img){
 const c=typeof target==='string'?$(target):target;
 if(c.width!==img.width)c.width=img.width;if(c.height!==img.height)c.height=img.height;
 const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(img,0,0);
}
export const inside=(id,img)=>put($(id).querySelector('canvas'),img)
function startButton(){
 const g=surface(114,31);
 function box(x,y,w,h,c){
  rect(g,x+4,y,w-8,h,c);rect(g,x+2,y+2,w-4,h-4,c);rect(g,x,y+4,w,h-8,c)
 }
 box(0,0,114,31,ink);box(2,2,110,27,'#ae3542');box(2,2,110,24,'#f7771b');
 box(2,2,110,21,'#ffbf20');box(3,2,108,18,'#ffdf37');box(4,2,106,11,'#ffeb56');
 rect(g,6,2,102,2,'#fffdb9');rect(g,4,4,3,1,'#fffdb9');rect(g,3,5,2,4,'#fffdb9');
 rect(g,6,23,102,1,'#ff9d26');rect(g,4,20,2,2,'#ffae21');rect(g,108,5,1,2,'#fffdb9');
 const glyph=kana('スタート',ink,3,true);blit(g,glyph,38,7);
 for(let x=0;x<10;x++){let k=Math.round(x*.63);rect(g,x+20,7+k,1,13-2*k,ink)}
 rect(g,30,13,1,1,ink);
 return g.canvas
}
function helpBadge(){
 const g=surface(18,18);for(let [j,c] of [[0,ink],[1,'#fffbec'],[3,'#362560']]){
  const a=18-2*j;rect(g,j+3,j,a-6,a,c);rect(g,j+1,j+1,a-2,a-2,c);rect(g,j,j+3,a,a-6,c)
 }
 const white='#fffbed';rect(g,7,4,5,2,white);rect(g,6,5,2,2,white);rect(g,10,5,2,4,white);
 rect(g,8,8,3,2,white);rect(g,8,10,2,1,white);rect(g,8,12,2,2,white);return g.canvas
}
export function setupTitle(){
 put('logo',makeLogo());put('sub',titleSub());inside('play',startButton());inside('help',helpBadge());
 const art=surface(9,11);glint(art,4,5,5,'#ffca26','#fffacc');
 rect(art,3,4,3,3,'#fffdb4');const spark=bordered(art.canvas,1,ink,1);
 for(let s of document.querySelectorAll('.spark'))put(s,spark)
}
