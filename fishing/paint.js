export const ink='#10294b',light='#fff8e8',tau=2*Math.PI;
export const round=(g)=>{g.lineCap='round';g.lineJoin='round'};
export function path(g,d,color,border=null,lw=1){
 const p=new Path2D(d);
 if(color){g.fillStyle=color;g.fill(p)}
 if(border&&lw){g.strokeStyle=border;g.lineWidth=lw;g.stroke(p)}
}
export function line(g,d,color,w){path(g,d,null,color,w)}
export function box(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
export function oval(g,x,y,rx,ry,c,stroke=null,lw=1,angle=0){
 g.beginPath();g.ellipse(x,y,rx,ry,angle,0,tau);
 if(c){g.fillStyle=c;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}
}
export function rect(g,x,y,w,h,r,c,stroke=null,lw=1){
 g.beginPath();g.roundRect(x,y,w,h,r);
 if(c){g.fillStyle=c;g.fill()}
 if(stroke){g.lineWidth=lw;g.strokeStyle=stroke;g.stroke()}
}
export function grad(g,x1,y1,x2,y2,...colors){
 const m=g.createLinearGradient(x1,y1,x2,y2);
 colors.forEach((c,i)=>m.addColorStop(i/(colors.length-1),c));return m
}
export function glow(g,x,y,r,col,edge){
 const m=g.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,col);m.addColorStop(1,edge||col.slice(0,7)+'00');
 box(g,x-r,y-r,r*2,r*2,m)
}
export function star(g,x,y,r,color='#ffda38',edge=ink,sw=2,ang=0,n=5,ratio=.51){
 let d='';for(let i=0;i<2*n;i++){
  const a=ang+i*Math.PI/n,r0=i%2?r*ratio:r;d+=(i?'L':'M')+(x+r0*Math.sin(a))+' '+(y-r0*Math.cos(a))
 }
 path(g,d+'Z',color,edge,sw)
}
export function rng(seed){
 return (l=0,h=1)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return l+seed/4294967296*(h-l)}
}
export function spark(g,x,y,r,color='#fff9ce'){
 g.save();g.translate(x,y);g.scale(r,r);
 path(g,'M0 -1 Q.07 -.08 .85 0 Q.07 .08 0 1 Q-.07 .08 -.85 0 Q-.07 -.08 0 -1',color);g.restore()
}
export function paw(g,x,y,s,col,angle=0){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
 path(g,'M-12 9 C-13 5 -9 3 -7 0 C-4 -6 4 -6 7 0 C9 3 13 5 12 9 C10 15 5 12 0 12 C-5 12 -10 15 -12 9Z',col);
 for(let z of [-1,1]){
  oval(g,z*5,-10,3.65,5.2,col,null,0,z*.16);
  oval(g,z*13,-4,3.1,4.6,col,null,0,z*.54)
 }
 g.restore()
}
export function label(g,text,x,y,size,fill,stroke=null,sw=3,family='sans-serif'){
 g.font='1000 '+size+'px '+family;g.textAlign='center';g.textBaseline='middle';
 if(stroke){g.lineWidth=sw;g.strokeStyle=stroke;g.strokeText(text,x,y)}
 g.fillStyle=fill;g.fillText(text,x,y)
}
