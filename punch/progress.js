// Preserve the original format so that existing players keep their best punch.
export const saveKey='neko-punch.v1';

export function readRecord(storage, current={best:0,enabled:true}) {
 try {
  const data=JSON.parse(storage.getItem(saveKey));
  const valid=Number.isInteger(data?.best)&&data.best>=0&&data.best<=1000;
  return {
   best:valid?Math.max(current.best,data.best):current.best,
   enabled:typeof data?.enabled==='boolean'?data.enabled:current.enabled
  }
 } catch {
  return current
 }
}

export function updateRecord(storage, current, change) {
 const latest=readRecord(storage,current);
 const next={
  best:Math.max(latest.best,change.score??0),
  enabled:change.enabled??latest.enabled
 };
 if(next.best!==latest.best||next.enabled!==latest.enabled) {
  try { storage.setItem(saveKey,JSON.stringify(next)) } catch {}
 }
 return {next,record:next.best>latest.best}
}
