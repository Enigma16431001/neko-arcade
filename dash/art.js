// The same tiny sprite sheets drive the title, the run and the cat selector.
export const ink='#211538', pale='#fff8e9';
export const skins=[
 {name:'ミケ',at:0,fur:'#fff9eb',shade:'#ffceb3',patch:'#ff963b',mark:'#e35423',ear:'#ff8876',scarf:'#ff294c',fold:'#a21347',bright:'#ff865e'},
 {name:'ソラ',at:30,fur:'#e2f9ff',shade:'#8ac3eb',patch:'#5378c4',mark:'#405495',ear:'#ff8fb3',scarf:'#12d7d9',fold:'#007eac',bright:'#85ffef'},
 {name:'トラ',at:100,fur:'#ffc15b',shade:'#ff8e3a',patch:'#b45535',mark:'#813f38',ear:'#ffe29f',scarf:'#3cc25a',fold:'#0b7557',bright:'#bbfa5c'},
 {name:'サクラ',at:240,fur:'#fff2ef',shade:'#ffbad2',patch:'#ff6ca3',mark:'#e44986',ear:'#ffa478',scarf:'#9d4bf1',fold:'#7132b0',bright:'#e393ff'},
 {name:'クロ',at:500,fur:'#4d426b',shade:'#322e53',patch:'#786297',mark:'#66518e',ear:'#ff809b',scarf:'#ffb60d',fold:'#de5718',bright:'#fff78e',dark:true},
 {name:'ルナ',at:1000,fur:'#fffde0',shade:'#e6bdff',patch:'#b391ff',mark:'#7b47cb',ear:'#ff8ec9',scarf:'#ef247f',fold:'#b32274',bright:'#ff95cc',magic:true}
];
export function surface(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');g.imageSmoothingEnabled=false;return g;
}
export function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
export function line(g,x,y,u,v,col,s=1){
 const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);
 for(let i=0;i<=n;i++)rect(g,x+(u-x)*i/n,y+(v-y)*i/n,s,s,col)
}
export function disc(g,x,y,r,col){
 for(let i=-r;i<=r;i++){const w=Math.round(Math.sqrt(r*r-i*i));rect(g,x-w,y+i,2*w+1,1,col)}
}
export function paint(g,x,y,rows,p){
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
  const col=p[rows[j][i]]; if(col)rect(g,x+i,y+j,1,1,col)
 }
}
export function glint(g,x,y,r,col,core='#fffbe2'){
 rect(g,x-r+1,y,2*r-1,1,col);rect(g,x,y-r,1,r*2+1,col);
 if(r>=3){rect(g,x-1,y-1,3,3,col);rect(g,x-1,y,3,1,core);rect(g,x,y-1,1,3,core)}
 else rect(g,x,y,1,1,core)
}
export function blit(g,img,x,y,sz=1){
 g.drawImage(img,Math.round(x),Math.round(y),Math.round(img.width*sz),Math.round(img.height*sz))
}
export function bordered(img,sw=1,col=ink,sy=0){
 const m=surface(img.width+2*sw,img.height+2*sw+sy);
 for(let j=-sw;j<=sw+sy;j++)for(let i=-sw;i<=sw;i++){
  if(Math.abs(i)+Math.max(Math.abs(j-sy/2)-sy/2,0)<=sw*1.5)m.drawImage(img,i+sw,j+sw)
 }
 m.globalCompositeOperation='source-in';rect(m,0,0,m.canvas.width,m.canvas.height,col);
 m.globalCompositeOperation='source-over';m.drawImage(img,sw,sw);return m.canvas;
}
const face=[
'..##...........##..',
'.#pp#.........#ww#.',
'.#pwp##....###www#.',
'.#pewpp####ppwwew#.',
'.#peepwwwwpppweew#.',
'.#pwwwpwwwppppwww#.',
'.#ppwwwwwwwpppwww#.',
'#wppwwwwwwwwpppwww#',
'#wwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwww#',
'.#swwwwwwwwwwwwww#.',
'..#sswwwwwwwwwss#..',
'...##ssssssssss#...',
'.....##########....'];
const cache=new Map();
function memo(key,make){if(!cache.has(key))cache.set(key,make());return cache.get(key)}
export function catFace(index,blink=false,look=1){
 return memo('head'+[index,blink,look],()=>{
 const s=skins[index],g=surface(19,17),eye=s.dark?'#fff395':ink;
 paint(g,0,0,face,{'#':ink,w:s.fur,s:s.shade,p:s.patch,e:s.ear});
 const x=9+look;for(let i of [-4,4]){
  const k=x+i;if(blink){rect(g,k-1,10,3,1,eye)}
  else {rect(g,k-1,8,2,3,eye);rect(g,k-1,8,1,1,s.dark?'#fff':'#776084')}
  rect(g,k-1+Math.sign(i)-(look===2&&i>0?1:0),11,3,1,s.dark?'#f4839f':'#ff9581')
 }
 rect(g,x,11,1,1,eye);rect(g,x-2,12,2,1,eye);rect(g,x+1,12,2,1,eye);
 if(s.magic)glint(g,9,6,2,'#ffb322');
 return g.canvas
 })
}
export function catSprite(index,pose,frame,blink=false){
 return memo('cat'+[index,pose,frame,blink],()=>{
 const g=surface(44,26),s=skins[index],run=pose==='run',jump=pose==='up',fall=pose==='down',idle=pose==='idle';
 const f=frame%6,b=idle?(f===1||f===2?1:0):run?[0,-1,0,1,0,-1][f]:0;
 const pix=(x,y,w,h,col)=>rect(g,x,y+b,w,h,col);
 // Raised, striped tail. The tip moves independently of the feet.
 const wag=idle?[0,1,2,2,1,0][f]:run?[0,-1,-1,0,1,1][f]:jump?2:-2;
 for(let k of [1,0]){
  for(let i=0;i<12;i++){
   let y=16-3*Math.sin(Math.PI*i/23)+(i>7?wag:0);
   const x=16-i+Math.max(0,i-8)*(idle?.33:0);
   if(idle&&i>7)y-=i-7;
   pix(x-k,y-k,3+k*2,3+k*2,k?ink:i>8?s.fur:i>6?s.mark:s.patch)
  }
 }
 const back=run?[-4,-3,0,3,2,-2][f]:idle?0:jump?-4:2;
 const front=run?[4,2,-1,-3,0,3][f]:idle?0:jump?4:3;
 function foot(x,dx,y,col){
  const end=x+dx;
  for(let k of [1,0]){
   for(let i=0;i<=4;i++)rect(g,x+dx*i/4-k,18+(y-18)*i/4-k,4+k*2,3+k*2,k?ink:col)
   rect(g,end-k,y-k,5+2*k,3+2*k,k?ink:col)
  }
 }
 const ly=run?[19,21,22,22,21,19][f]:idle?22:jump?19:22;
 foot(18,-back,run?41-ly:ly,s.shade);foot(25,-front,run?41-ly:ly,s.shade);
 pix(12,13,18,8,ink);pix(14,12,14,10,ink);pix(15,11,11,12,ink);pix(11,15,5,5,ink);
 pix(13,14,16,6,s.fur);pix(15,13,11,8,s.fur);pix(12,15,4,4,s.shade);
 pix(15,20,12,2,s.shade);pix(13,14,5,3,s.patch);pix(15,13,5,2,s.patch);
 foot(14,back,jump?20:ly,s.fur);foot(27,front,jump?16:ly,s.fur);
 pix(14,17,6,4,s.fur);pix(24,17,6,4,s.fur);
 if(idle){pix(13,16,17,5,s.fur);pix(16,21,12,1,s.shade);pix(13,15,5,3,s.patch);pix(14,18,2,1,s.patch);pix(19,22,8,1,ink);rect(g,19,23,7,1,ink);rect(g,19,24,7,1,ink);rect(g,13,23,1,2,ink)}
 // Two fluttering ends of the scarf.
 for(let j of [0,1]){
  const len=j?19:14;
  for(let k of [1,0])for(let i=0;i<len;i++){
   let y=13-i*(j?(idle?.48:.30):(idle?.26:.03))+1.12*Math.sin(i*.46+f*1.047)+(fall?-i*.18:jump?i*.18:0);
   pix(21-i-k,y-k,1+k*2,(i===len-1?2:3)+k*2,k?ink:j?s.scarf:s.fold);
   if(!k&&j)pix(21-i,y,1,1,s.bright)
  }
 }
 pix(19,13,17,6,ink);pix(20,14,15,4,s.fold);pix(21,15,14,3,s.scarf);
 pix(20,14,3,3,s.bright);pix(20,15,2,2,s.scarf);
 blit(g,catFace(index,blink,2),19+(idle?0:1),b);
 return g.canvas
 })
}
export function coinSprite(f=0){
 const j=f%8;return memo('coin'+j,()=>{
 const g=surface(15,16),w=[6,6,5,3,1,3,5,6][j],x=7;
 for(let i=-7;i<=7;i++){
  const h=Math.abs(i),r=Math.round(w*[1,1,1,1,.87,.75,.55,.32][h]);
  rect(g,x-r-1,7+i,2*r+3,2,'#853031');
  rect(g,x-r,7+i,2*r+1,1,i<=-4?'#fff696':i>=4?'#ff8b11':'#ffc51d');
  if(w>2&&h<6){
   rect(g,x-r+1,7+i,2*r-1,1,i<0?'#ffe969':'#ffaf10');
   if(h<5){rect(g,x-r+2,7+i,Math.max(1,r*2-3),1,'#e16a0b');
    if(h<4)rect(g,x-r+3,8+i,Math.max(1,r*2-5),1,'#ffb20d')}
  }
 }
 if(w>3){rect(g,6,4,2,7,'#fff79a');rect(g,8,5,1,6,'#ffda30');rect(g,3,2,3,1,'#fff');rect(g,2,3,1,2,'#fff')}
 else rect(g,7,2,1,10,'#fff481');
 return g.canvas
 })
}
const designs={
 trophy:['...yyyyyyyyyy...','...ywwwwwwyyb...','yyywylllllyybyyy','ywbywlllllyybyly','blbywlllloyybylb','blbyylllloyybylb','.blyylllloyyylb.','..bblylloyylbb..','....byyyoyyb....','.....byyyyb.....','......byyb......','......byyb......','....yyyyyyyb....','...bwwwwyyylb...','...bbbbbbbbbb...'],
 sound:['...............','.......w....w..','......ww.....w.','.....www..w...w','....wwww...w..w','.wwwwwww...w..w','.wwwwwww....w.w','.wwwwwww....w.w','.wwwwwww....w.w','.wwwwwww...w..w','....wwww...w..w','.....www..w..w.','......ww....w..','.......w.......','...............'],
 mute:['...............','.......w.......','......ww.......','.....www.......','....wwww.......','.wwwwwww..w...w','.wwwwwww...w.w.','.wwwwwww....w..','.wwwwwww...w.w.','.wwwwwww..w...w','....wwww.......','.....www.......','......ww.......','.......w.......','...............'],
 pause:Array.from({length:12},()=>'.wwww...wwww.'),
 help:['...wwwwww...','..wwwwwwww..','.www....www.','.ww......ww.','........www.','.......www..','.....wwww...','.....ww.....','.....ww.....','............','.....ww.....','.....ww.....'],
 lock:['...wwwww...','..ww...ww..','.ww.....ww.','.ww.....ww.','.ww.....ww.','wwwwwwwwwww','wwwwwwwwwww','wwww...wwww','wwwww.wwwww','wwwww.wwwww','wwwwwwwwwww','wwwwwwwwwww'],
 close:['ww.......ww','www.....www','.www...www.','..www.www..','...wwwww...','....www....','...wwwww...','..www.www..','.www...www.','www.....www','ww.......ww'],
 check:['..........ww','.........www','........www.','.......www..','ww....www...','www..www....','.wwwwww.....','..wwww......','...ww.......'],
 star:['......y......','.....ywy.....','.....ywy.....','....ywwwy....','yyyywwwwlyyyy','oywwwwwlllyyo','.oywwwllllyo.','..oylllllyo..','..oyyllllyo..','..oyllollwo..','.oyyyo.oyyyo.','.oyo.....oyo.']
}
export function icon(id){
 return memo(id,()=>{
 const d=designs[id],g=surface(d[0].length,d.length);
 paint(g,0,0,d,{y:'#ffca21',w:'#fffdeb',b:'#ae472d',l:'#ffac10',o:'#e46b0f'});
 return id==='trophy'||id==='star'?bordered(g.canvas,1,ink,1):g.canvas
 })
}
