'use strict';
(()=>{
const L=PrayerLogic, KEY='prayer-app-data-v1', $=id=>document.getElementById(id);
let data=L.defaults(), storageOK=true;
try{data=L.sanitize(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{storageOK=false}
function save(next){try{localStorage.setItem(KEY,JSON.stringify(next));data=next;storageOK=true;return true}catch{storageOK=false;return false}}
const today=()=>L.dateKey(new Date(),data.zone);
const human=d=>new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
function renderHome(){let d=today(),done=!!data.prayed[d],s=L.stats(data.prayed,d);
 $('dateLabel').textContent=human(d);$('greeting').textContent=done?'Prayer completed':'Welcome';
 $('message').textContent=done?"You have completed today's prayer. Would you like to do an additional devotion?":"If you have 20 minutes to devote to prayer, connect now by pressing this link.";
 $('pray').textContent=done?'Additional devotion ↗':"Begin today's prayer ↗";$('pray').href=data.url;
 for(let k of ['current','best','total'])$(k).textContent=s[k];
 $('status').textContent=!storageOK?'Prayer history could not be saved. Check browser storage settings.':done?'Today is recorded as completed.':'Opening the devotion records today as completed.';
}
function renderHistory(){let d=today();$('historyDate').max=d;if(!L.validDate($('historyDate').value)||$('historyDate').value>d)$('historyDate').value=d;
 let chosen=$('historyDate').value;$('historyValue').textContent=data.prayed[chosen]?'Prayer completed':'No prayer recorded';
 $('yes').setAttribute('aria-pressed',String(!!data.prayed[chosen]));$('no').setAttribute('aria-pressed',String(!data.prayed[chosen]));
 $('recent').replaceChildren();for(let i=0;i<7;i++){let day=L.shift(d,-i),li=document.createElement('li'),span=document.createElement('span'),b=document.createElement('button');span.textContent=i===0?'Today':human(day);b.textContent=data.prayed[day]?'✓ Prayed':'Not recorded';b.className='secondary';b.addEventListener('click',()=>{$('historyDate').value=day;renderHistory()});li.append(span,b);$('recent').append(li)}
}
function screen(){let page=location.hash.substring(1);if(!['home','settings','history'].includes(page))page='home';for(const p of ['home','settings','history'])$(p).hidden=page!==p;
 if(page==='settings'){$('url').value=data.url;$('zone').value=data.zone;$('settingsStatus').textContent=''}
 if(page==='history')renderHistory();renderHome();window.scrollTo(0,0);
}
$('pray').addEventListener('click',e=>{let next={...data,prayed:{...data.prayed,[today()]:true}};if(!save(next)){e.preventDefault();renderHome();return}renderHome()});
$('settingsNav').onclick=()=>location.hash='settings';$('historyNav').onclick=()=>location.hash='history';document.querySelectorAll('.back').forEach(b=>b.onclick=()=>location.hash='home');
$('settingsForm').addEventListener('submit',e=>{e.preventDefault();const url=L.secureUrl($('url').value.trim());if(!url){$('settingsStatus').textContent='Please enter a complete secure HTTPS website address.';return}if(save({...data,url,zone:$('zone').value})){renderHome();$('settingsStatus').textContent='Settings saved.'}else $('settingsStatus').textContent='Unable to save settings.'});
$('historyDate').onchange=()=>{$('historyStatus').textContent='';renderHistory()};
function correct(yes){const day=$('historyDate').value;if(!L.validDate(day)||day>today())return;const prayed={...data.prayed};if(yes)prayed[day]=true;else delete prayed[day];if(save({...data,prayed})){$('historyStatus').textContent='Prayer date updated.';renderHistory();renderHome()}else $('historyStatus').textContent='Unable to save the change.'}
$('yes').onclick=()=>correct(true);$('no').onclick=()=>correct(false);
window.addEventListener('hashchange',screen);window.addEventListener('pageshow',renderHome);document.addEventListener('visibilitychange',()=>{if(!document.hidden){renderHome();if(!$('history').hidden)renderHistory()}});
window.addEventListener('storage',e=>{if(e.key===KEY){try{data=L.sanitize(JSON.parse(e.newValue));renderHome();if(!$('history').hidden)renderHistory()}catch{}}});
setInterval(()=>{renderHome();if(!$('history').hidden)renderHistory()},60000);
if('serviceWorker'in navigator && (location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(console.warn);
screen();
})();
