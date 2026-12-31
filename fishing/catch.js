// Lengths are stored in millimetres. The creatures and their sizes belong to this game.
export const fish=[
 ['カクレクマノミ',1,53,158,'clown','#ff9d17','#f33e12','#ffd38d'],
 ['ナンヨウハギ',1,108,345,'blue','#29befb','#2353df','#a7fcff'],
 ['チョウチョウウオ',1,88,236,'lemon','#ffef48','#ff990e','#fff9db'],
 ['マアジ',1,146,436,'silver','#52d7d3','#25779b','#ffffff'],
 ['サクラダイ',1,110,299,'pink','#ff8da1','#e73d72','#ffddc2'],
 ['ミドリフグ',1,83,192,'puff','#b8e343','#579e2d','#fffbad'],
 ['カサゴ',1,134,390,'rock','#ff8a52','#ba3436','#ffda81'],
 ['コウイカ',2,119,407,'squid','#ffd9c2','#f17487','#fffbee'],
 ['マダコ',2,230,960,'octo','#ff7458','#d62752','#ffa28d'],
 ['トビウオ',2,206,482,'wing','#4acffe','#2365c3','#efffff'],
 ['ハリセンボン',2,152,511,'spike','#ffc44e','#eb8520','#fff4b5'],
 ['イロブダイ',2,122,671,'parrot','#43edc8','#038884','#ffcf77'],
 ['ミノカサゴ',2,153,421,'lion','#ff7e42','#e12234','#ffc585'],
 ['マダイ',2,285,1065,'tai','#ff7466','#dc2140','#ffded2'],
 ['クロマグロ',3,680,3116,'tuna','#36a9de','#154178','#dcecfb'],
 ['マンボウ',3,560,2878,'sun','#89cbf1','#5377ac','#edf2f4'],
 ['チョウチンアンコウ',3,279,984,'lamp','#a162dc','#462578','#fb8ed1'],
 ['バショウカジキ',3,810,3544,'sail','#44cbff','#2053b7','#e5fffa'],
 ['ホホジロザメ',3,1415,5720,'shark','#8dbbd8','#4167a1','#ffffff'],
 ['ジンベエザメ',4,3925,14537,'whaleshark','#578fd8','#233974','#dffaff'],
 ['シャチ',4,1923,8844,'orca','#39496e','#15142d','#fffff6'],
 ['黄金のタイ',4,450,1460,'gold','#ffe85b','#f67506','#fff9ad'],
 ['虹のトビウオ',5,680,2060,'rainbow','#ff69b0','#8550e9','#fff8f2'],
 ['星空クジラ',5,7300,25800,'cosmos','#554fe0','#140c50','#92ddfc']
].map(([name,rank,min,max,id,base,shade,belly],index)=>({name,rank,min,max,id,base,shade,belly,index}));
export const measure=mm=>(mm/10).toFixed(1);
export const found=book=>fish.filter(f=>book[f.id]).length;
export const largest=book=>Math.max(0,...fish.map(f=>book[f.id]?.best||0));
export const total=book=>fish.reduce((n,f)=>n+(book[f.id]?.count||0),0);
export function checkBook(value){
 const out={};
 for(const f of fish){
  const row=value?.[f.id];
  if(row&&Number.isSafeInteger(row.count)&&row.count>0&&Number.isInteger(row.best)&&row.best>=f.min&&row.best<=f.max)out[f.id]={count:row.count,best:row.best}
 }
 return out
}
export function cast(book,last='',random=Math.random){
 let f=fish[0];
 if(total(book)>0){
  const n=random();
  const rank=n<.43?1:n<.75?2:n<.91?3:n<.98?4:5;
  const group=fish.filter(s=>s.rank===rank&&s.id!==last);
  const unseen=group.filter(s=>!book[s.id]);
  const pool=unseen.length&&random()<.46?unseen:group;
  f=pool[Math.floor(random()*pool.length)]
 }
 const size=f.min+Math.floor(random()*(f.max-f.min+1));
 const prior=book[f.id],isNew=!prior,isBig=size>largest(book),record=!!prior&&size>prior.best;
 book[f.id]={best:Math.max(size,prior?.best||0),count:1+(prior?.count||0)};
 return {f,size,isNew,isBig,record,all:isNew&&found(book)===fish.length}
}
