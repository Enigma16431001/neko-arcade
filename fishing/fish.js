import {path,line,oval,grad,ink,star,spark,glow,round,rng} from './paint.js';
const navy='#102a4c',ivory='#fffbea';
const has=(key,...keys)=>keys.includes(key);
function face(g,x,y,s,smile=false,blink=false){
 g.save();g.translate(x,y);g.scale(s,s);
 oval(g,1,18,12,6,'#ff7778');
 if(!blink){
  oval(g,0,0,14,15,ivory,ink,3.7);
  oval(g,-2,1,10,12,'#0d2042');
  oval(g,-5,-4,4,4,'white');oval(g,2,5,1.9,1.9,'#96e3ff')
 }else line(g,'M-11 3Q0 -11 11 3',navy,5);
 if(smile)path(g,'M-38 16Q-29 19 -18 13Q-20 29 -29 28Q-35 27 -38 16Z','#fb6466',ink,3.5);
 else line(g,'M-39 15Q-28 25 -19 14',navy,4.3);
 g.restore()
}
function twin(g,x,y,t){
 g.save();g.translate(x,y);
 for(let j of [-1,1]){
  oval(g,j*21,10,9,10,navy);oval(g,j*21-3,7,3,3,'#fff');
  oval(g,j*32,22,9,4.4,'#ff8084')
 }
 path(g,'M-10 18Q0 23 10 18Q5 36 -3 30Q-8 28 -10 18Z','#e72b46',ink,3.5);
 g.restore()
}
function tentacles(g,f,t){
 g.save();g.rotate(-.04);const squid=f.id==='squid';
 const col=grad(g,-36,-65,20,31,f.base,f.shade);
 for(let i=0;i<6;i++){
  const j=i-2.5,px=17*j,ex=29*j+5*Math.sin(t*4+i),ey=53+13*Math.cos(i*1.3+t*4);
  const d='M'+px+' 13 Q'+(px+3)+' 69 '+ex+' '+ey;
  line(g,d,navy,squid?18:26);line(g,d,f.shade,squid?11:18);
  oval(g,ex,ey,3,3,ivory)
 }
 const d=squid?'M-55 23Q-50 5 -55 -9Q-90 -7 -74 -34L-12 -82Q0 -92 12 -82L74 -34Q90 -5 55 -9L53 23Q0 53 -55 23Z':'M-62 15C-92 -102 86 -100 64 13Q57 47 0 47Q-53 47 -62 15Z';
 path(g,d,col,ink,5);
 if(squid)path(g,'M-45 -13Q-57 0 -47 22Q0 45 49 21L47 -15Q0 -1 -45 -13Z',ivory);
 else for(let i=0;i<3;i++)oval(g,i*14+4,-41+i*3,4-i*.45,4-i*.45,'#ffad85');
 oval(g,-24,squid?-39:-45,15,6,'#ffffffb2',null,0,-.54);twin(g,0,-6,t);g.restore()
}
function fin(g,d,c,lineCol=ink,width=4.6){path(g,d,c,lineCol,width)}
export function illustration(g,f,t=0,show=true){
 round(g);g.save();
 const {id,base,shade,belly}=f;
 if(has(id,'octo','squid')){tentacles(g,f,t);g.restore();return}
 const whale=has(id,'orca','cosmos','whaleshark'),hunter=has(id,'shark','sail','tuna'),thin=has(id,'silver','wing','rainbow')||hunter||whale;
 const fat=has(id,'puff','spike','sun','lamp');
 const gold=id==='gold',wing=has(id,'wing','rainbow'),spiny=has(id,'rock','lion');
 const light=has(id,'blue','parrot','tuna','sail')?'#ffd729':gold?'#ffab17':base;
 const finCol=grad(g,-26,-42,25,46,light,shade);
 const bodyCol=id==='rainbow'?grad(g,-68,-42,70,33,'#ff747f','#ffaf22','#fff167','#5ce6aa','#56bcff','#bf6aff'):grad(g,0,-55,5,53,base,base,shade);
 const tilt=show?.112:0;
 g.rotate(tilt);
 if(id==='sail'){g.scale(.84,.84);g.translate(22,0)}
 if(id==='sun'||id==='lamp')g.scale(.9,.9);
 if(fat)g.translate(5,0);
 const tail= fat?57:63;
 g.save();g.translate(tail,0);g.rotate(.09*Math.sin(t*4.3));
 let td='M-7 -10Q32 -54 47 -45Q59 -40 56 -5Q58 35 50 41Q36 52 -8 11Z';
 if(thin)td='M-12 -8Q36 -18 61 -52Q66 -31 45 -4Q55 15 58 41Q16 9 -8 11Z';
 if(fat)td='M-7 -16Q35 -41 41 -26Q49 0 42 28Q31 40 -7 13Z';
 if(id==='sun')td='M-19 -30Q31 -42 24 -20Q36 -11 27 0Q41 7 25 23Q30 44 -25 35Z';
 fin(g,td,has(id,'tuna','blue','lemon','sail')?'#ffd52a':finCol);
 if(!thin&&id!=='sun'){
  g.save();g.clip(new Path2D(td));
  if(id==='clown')line(g,'M37 -49Q51 -1 39 49',navy,10);
  for(let i of [-1,0,1])line(g,'M9 '+(i*8)+'l22 '+(i*8),'#64223c52',3);
  g.restore()
 }
 g.restore();
 let top='M-44 -36Q-38 -86 14 -69Q51 -60 60 -19Z';
 if(thin)top='M-21 -26Q0 -58 32 -65Q19 -45 37 -24Z';
 if(id==='blue'||id==='lemon')top='M-63 -34Q-8 -95 45 -43L68 -16L19 -16Z';
 if(id==='sail')top='M-51 -22Q-56 -92 29 -84L68 -17Z';
 if(id==='sun')top='M-33 -37L9 -94Q25 -111 28 -80L41 -27Z';
 if(id==='lamp')top='M-40 -27Q26 -76 50 -57L38 -11Z';
 if(spiny)top='M-62 -22L-52 -71L-35 -53L-27 -81L-11 -55L2 -81L14 -54L33 -70L35 -39L55 -50L54 -12Z';
 if(!has(id,'puff','spike','cosmos'))fin(g,top,finCol);
 if(has(id,'clown','pink','gold','tai')){
  line(g,'M-31 -54Q-13 -76 17 -62','#ffe076',4);
  for(let x=0;x<4;x++)line(g,'M'+(-22+x*14)+' -55l8 22','#91373d59',3)
 }
 if(id==='sun')fin(g,'M-15 46L14 102Q34 93 38 37Z',shade);
 else if(!fat)fin(g,'M-9 23Q18 70 43 57Q35 45 51 18Z',finCol);
 if(id==='spike'){
  for(let i=0;i<14;i++){
   const a=i*Math.PI/7;
   if(Math.cos(a)<-.81||Math.cos(a)>.92)continue;
   g.save();g.scale(1.23,1);g.rotate(a);
   fin(g,'M48 -14L79 1L47 14Z','#ffcb56',ink,3.5);g.restore()
  }
 }
 const body=fat?'M-90 -4C-90 -81 35 -91 61 -21Q73 3 61 27C39 79 -52 78 -82 36Q-93 20 -90 -4Z':thin?
 'M-113 3Q-87 -49 -16 -44Q20 -44 81 -10L81 9Q21 43 -22 42Q-82 46 -110 17Q-116 12 -113 3Z':
 'M-103 -2C-97 -50 -25 -73 18 -51Q44 -40 73 -12L73 12Q26 56 -14 58C-65 58 -111 36 -103 -2Z';
 fin(g,body,bodyCol,ink,5.3);
 g.save();g.clip(new Path2D(body));
 const rand=rng(908+f.index);
 if(id==='clown'){
  for(let x of [-33,29,65]){
   const d='M'+(x-13)+' -64q28 38 7 77t7 54',lw=x===65?10:21;
   line(g,d,ink,lw+7);line(g,d,'#fffcde',lw)
  }
 }else if(id==='blue'){
  path(g,'M-80 -37Q-23 -42 -7 -6Q8 29 64 20L85 6Q22 -1 3 -29L-30 -69Z',navy);
  oval(g,16,-14,15,8,'#1990f7',null,0,.41);
 }else if(id==='lemon'){
  line(g,'M-55 -52L-70 45',navy,37);line(g,'M39 -56Q81 0 35 53',ink,24);
  oval(g,9,-22,15,15,ink,ivory,3)
 }else if(id==='orca'){
  oval(g,-7,-22,25,11,ivory,null,0,-.2);
  path(g,'M-62 37Q2 -15 55 12L77 40L-61 48Z',ivory)
 }else if(spiny||id==='parrot'){
  for(let x=-36;x<=55;x+=id==='lion'?19:30){
   line(g,'M'+x+' -55l25 94',id==='lion'?'#ffefca':id==='rock'?'#99213386':'#175dcc9e',id==='lion'?8:13)
  }
  if(id==='parrot')line(g,'M-97 -23Q-55 -59 -24 -21Q6 19 58 -7','#8bffe6',7)
 }else if(has(id,'puff','spike','whaleshark','cosmos','pink','sail','tai')){
  for(let j=0;j<54;j++){
   const x=rand(-84,72),y=rand(-61,19);
   if(x<-35&&y>-23)continue;
   const s=rand(1.1,id==='puff'?6:3.8);
   if(id==='cosmos'&&j%5===0)star(g,x,y,s*2,'#fff269',null,0);
   else oval(g,x,y,s,s,has(id,'puff','spike')?'#453831af':'#fff9e2ce')
  }
 }else if(id==='gold'){
  for(let j=0;j<4;j++)for(let k=0;k<7;k++){const x=-37+k*16+j%2*7;line(g,'M'+x+' '+(-35+j*16)+'q17 9 0 15','#fff892',2.8)}
 }else if(has(id,'silver','tuna','wing')){
  line(g,'M-100 -20Q-29 -4 78 -16',id==='tuna'?'#0e366d':'#fff9b6',6);
  for(let i=0;i<5;i++)line(g,'M'+(-34+i*17)+' -45l6 17','#1234515e',4)
 }
 path(g,'M-124 26Q-60 40 -17 27Q39 16 91 10L78 81L-126 85Z',belly);
 if(whale||id==='shark')path(g,'M-119 13Q-68 34 -33 20Q32 11 69 14L15 61L-119 61Z',belly);
 if(id==='shark')for(let x of [-31,-24,-17])line(g,'M'+x+' -8q5 7 0 15',navy,2);
 if(id==='sun'){
  line(g,'M13 -63Q-20 0 10 61','#416797',5);
  for(let i=0;i<26;i++)oval(g,rand(-22,64),rand(-43,35),3.1,3.1,'#ffffff60')
 }
 oval(g,-32,thin?-33:fat?-53:-44,22,5.5,'#ffffff98',null,0,-.17);
 oval(g,-58,thin?-26:fat?-45:-36,4,3.2,'#ffffff99');
 g.restore();line(g,body,ink,5.3);
 if(wing){
  g.save();g.translate(-24,5);g.rotate(.1*Math.sin(t*5));
  fin(g,'M0 0Q69 -112 112 -89L102 -62L110 -62L85 -39L98 -39Q54 6 0 0Z',grad(g,0,-80,0,0,id==='rainbow'?'#fff486':'#67faff','#b8f8ff','#328bf0'));
  for(let i=0;i<3;i++)line(g,'M17 -10L'+(88-3*i)+' '+(-76+i*19),'#2669be',2.6);
  g.restore()
 }else{
  g.save();g.translate(fat?-7:-22,10);g.rotate(.09*Math.cos(t*5));
  const fd=whale?'M-3 0Q40 10 43 52Q15 49 -4 23Z':'M-2 0Q22 -15 43 -3Q53 14 33 28Q17 33 -2 10';
  fin(g,fd,id==='blue'?'#ffde43':finCol,ink,4);
  if(!whale)line(g,'M14 6l17 0M15 13l12 5','#7e34575c',2.5);
  g.restore()
 }
 if(id==='lamp'){
  line(g,'M-8 -60Q-11 -127 -95 -70',ink,8);line(g,'M-8 -60Q-11 -127 -95 -70','#9257e2',3.7);
  glow(g,-96,-64,38,'#ffff59');oval(g,-95,-64,13,13,'#fff899',ink,3);spark(g,-98,-68,6)
 }
 if(id==='sail')fin(g,'M-102 1L-175 -17L-108 14','#208ccb',ink,3.4);
 if(gold||id==='cosmos'){
  g.save();g.translate(-16,gold?-62:-43);g.rotate(-.12);
  fin(g,'M-21 -2L-27 -31L-10 -20L1 -40L13 -20L30 -33L23 -2Z','#ffe044',ink,4);
  oval(g,1,-15,5,6,'#ff674d',ink,2);g.restore()
 }
 const ex=fat?-50:thin?-75:-68;
 face(g,ex,fat?-1:-4,id==='lamp'?1.07:thin?.84:.91,has(id,'puff','clown','lamp','gold','sun','cosmos'),show&&t%5.5>5.35);
 if(id==='shark')path(g,'M-103 13l5 6l3 -5L-91 18L-89 12Z',ivory,ink,1.5);
 g.restore()
}
