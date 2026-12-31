import {path,line,oval,ink,round,grad,spark,star} from './paint.js'
const letters=[
 'M4 24C28 13 62 9 60 33C59 53 42 57 24 59',
 'M10 7Q6 25 12 36L18 26M44 5C52 45 36 55 20 62',
 'M26 3L36 6M7 18L53 17Q39 40 4 48M32 36L31 62M42 35L60 46',
 'M6 12H54V56M6 52H54',
 'M12 8L9 38M7 57L7 58'
];
export function logo(c){
 const g=c.getContext('2d');round(g);g.scale(3,3);g.translate(10,10);
 const xs=[0,66,118,185,255],ys=[1,-1,-1,0,2];
 const draw=(color,width,offset=0)=>{
  for(let i=0;i<5;i++){
   g.save();g.translate(xs[i],ys[i]+offset);g.scale(.90,.89);g.rotate((i-2)*.02);
   const fill=color||(i<2?grad(g,0,8,0,59,'#ffffff','#fffdf4','#8febff'):grad(g,0,5,0,54,'#ffff7e','#ffdd33','#ff971b'));
   line(g,letters[i],fill,width);g.restore()
  }
 };
 draw('#ffffff',27,2);draw(ink,24,5);draw(ink,24);
 draw('#0784af',15,3.8);draw(null,15);
 star(g,58,-.7,7,'#ffe641',ink,2,.25);
 oval(g,284,40,5,9,'#45edff',ink,2.4,.7);oval(g,291,54,4,6,'#59fcff',ink,1.8,1.12);
 spark(g,170,-2,6,'#fff');
}
export function stars(c,rank){
 const g=c.getContext('2d');round(g);g.clearRect(0,0,c.width,c.height);
 const x=207,y=31;
 for(let i=0;i<rank;i++){
  let k=x+(i-(rank-1)*.5)*61;
  star(g,k,y+3,28,'#e3820f',ink,6);star(g,k,y-1,27,'#ffdb31',ink,4);
  path(g,'M'+(k-19)+' '+(y-6)+'l13 -2l6 -11l6 11l12 2l-36 2Z','#fffaac')
 }
 for(let j of [-1,1]){
  g.save();g.translate(x+j*(rank*30+19),y);g.scale(j,1);
  line(g,'M0 0H24M0 -10L14 -15M0 10L14 15','#ffe669',4);g.restore()
 }
}
