(function(root){
 const DEFAULT_URL='https://www.discerninghearts.com/catholic-podcasts/15-prayers-of-st-bridget-of-sweden-from-pieta-prayers-mp3-audio-download-and-text/';
 const ZONES=['America/Chicago','device','America/New_York','America/Denver','America/Los_Angeles'];
 function dateKey(now=new Date(),zone='America/Chicago'){
  const fmt=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'2-digit',day:'2-digit',...(zone==='device'?{}:{timeZone:zone})});
  const p=Object.fromEntries(fmt.formatToParts(now).map(x=>[x.type,x.value]));
  return p.year+'-'+p.month+'-'+p.day;
 }
 function shift(day,step){let d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+step);return d.toISOString().slice(0,10)}
 function validDate(day){if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;try{return shift(day,0)===day}catch{return false}}
 function secureUrl(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}}
 function stats(prayed,today){const days=Object.keys(prayed||{}).filter(x=>validDate(x)&&x<=today&&prayed[x]===true).sort();const set=new Set(days);let current=0,best=0,run=0,prev;
  // Yesterday's streak remains active until today's calendar day has ended.
  let cursor=set.has(today)?today:shift(today,-1);while(set.has(cursor)){current++;cursor=shift(cursor,-1)}
  for(const d of days){run=prev&&shift(prev,1)===d?run+1:1;best=Math.max(best,run);prev=d}
  return {current,best,total:days.length}
 }
 function defaults(){return {url:DEFAULT_URL,zone:'America/Chicago',prayed:{}}}
 function sanitize(raw){const d=defaults();if(!raw||typeof raw!=='object')return d;d.url=secureUrl(raw.url)||d.url;d.zone=ZONES.includes(raw.zone)?raw.zone:d.zone;for(const [k,v] of Object.entries(raw.prayed||{}))if(v===true&&validDate(k))d.prayed[k]=true;return d}
 const api={DEFAULT_URL,ZONES,dateKey,shift,validDate,secureUrl,stats,defaults,sanitize};if(typeof module==='object'&&module.exports)module.exports=api;else root.PrayerLogic=api;
})(globalThis);
