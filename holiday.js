// Seasonal header flourish, gated by India time. Not needed for normal operation.
// Season: 25 Dec 2026 00:00 to 30 Dec 23:59 IST (snow and a snowman, no message).
// Away: 31 Dec 2026 00:00 to 3 Jan 2027 23:59 IST. New Year: 4 Jan 2027 only. Otherwise off.
(function(root){
  const SEASON_FROM='2026-12-25', AWAY_FROM='2026-12-31', AWAY_TO='2027-01-03', NEW_YEAR='2027-01-04';
  const istDate=now=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(now);
  function stateFor(now){
    const d=istDate(now);
    return d>=AWAY_FROM&&d<=AWAY_TO?'away':d===NEW_YEAR?'newyear':d>=SEASON_FROM&&d<AWAY_FROM?'season':'off';
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={stateFor};
  if(typeof document==='undefined')return;
  const preview=new URLSearchParams(location.search).get('holidayPreview');
  const forced=['season','away','newyear','off'].includes(preview)?preview:null;
  const host=document.getElementById('festive');
  if(!host)return;
  const flake='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.8l3 2.4 3-2.4M9 20.2l3-2.4 3 2.4"/></svg>';
  const rnd=i=>{const x=Math.sin(i*97.13)*10000;return x-Math.floor(x)};
  function bulbs(){
    let out='';
    const colors=['#ffd166','#ef476f','#06d6a0','#8ecae6'];
    for(let i=0;i<24;i++)out+='<i style="left:'+(2+i*4.2)+'%;--c:'+colors[i%4]+';--d:'+((i%6)*.35).toFixed(2)+'s"></i>';
    return '<div class="lights">'+out+'</div>';
  }
  function snow(){
    let out='';
    for(let i=0;i<14;i++)out+='<span class="flake" style="left:'+Math.round(rnd(i+1)*100)+'%;--s:'+(10+Math.round(rnd(i+9)*10))+'px;--t:'+(7+Math.round(rnd(i+3)*6))+'s;--dl:-'+Math.round(rnd(i+5)*9)+'s">'+flake+'</span>';
    return out;
  }
  function seasonSnow(){
    let out='';
    for(let i=0;i<18;i++)out+='<span class="flake" style="left:'+Math.round(rnd(i+21)*100)+'%;--y:'+Math.round(rnd(i+41)*80)+'%;--s:'+(8+Math.round(rnd(i+29)*8))+'px;--t:'+(8+Math.round(rnd(i+33)*7))+'s;--dl:-'+Math.round(rnd(i+37)*12)+'s">'+flake+'</span>';
    return out;
  }
  const snowman='<svg class="snowman" viewBox="0 0 64 84" aria-hidden="true" focusable="false">'+
    '<path d="M14 54 4 40M50 54l10-14" stroke="#7a5a3c" stroke-width="2.6" stroke-linecap="round" fill="none"/>'+
    '<path d="M4 40 1 36M4 40l-4 1M60 40l3-4M60 40l4 1" stroke="#7a5a3c" stroke-width="1.8" stroke-linecap="round" fill="none"/>'+
    '<circle cx="32" cy="66" r="17" fill="#fff" stroke="#8fb0bf" stroke-width="1.6"/>'+
    '<circle cx="32" cy="45" r="13" fill="#fff" stroke="#8fb0bf" stroke-width="1.6"/>'+
    '<path d="M20 70a14 14 0 0 0 24 0" fill="none" stroke="#dbe8ee" stroke-width="3" stroke-linecap="round"/>'+
    '<circle cx="32" cy="22" r="10.5" fill="#fff" stroke="#8fb0bf" stroke-width="1.6"/>'+
    '<path d="M21.6 17.5C22 8 42 8 42.4 17.5Z" fill="#2f7f93"/><rect x="20.5" y="15.5" width="23" height="4" rx="2" fill="#e8f3f6" stroke="#2f7f93" stroke-width="1"/><circle cx="32" cy="8.2" r="3" fill="#e8f3f6" stroke="#2f7f93" stroke-width="1"/>'+
    '<circle cx="28" cy="22" r="1.5" fill="#26343a"/><circle cx="36" cy="22" r="1.5" fill="#26343a"/>'+
    '<path d="M32 24.2 41 26.4 32 28Z" fill="#f28c28"/>'+
    '<path d="M29 29q3 2 6 0" fill="none" stroke="#26343a" stroke-width="1.2" stroke-linecap="round"/>'+
        '<path d="M21.5 31.5q10.5 5 21 0l1.2 4.3q-11.7 5-23.4 0Z" fill="#d94f5c"/><path d="M38 35.6l2.6 11 4.8-1.2-2.2-9.4Z" fill="#c13f4c"/>'+
    '<circle cx="32" cy="49" r="1.5" fill="#26343a"/><circle cx="32" cy="56" r="1.5" fill="#26343a"/><circle cx="32" cy="64" r="1.5" fill="#26343a"/>'+
    '</svg>';
  function confetti(){
    let out='';
    const colors=['#ffd166','#ef476f','#06d6a0','#8ecae6','#ffffff'];
    for(let i=0;i<28;i++)out+='<span class="bit" style="left:'+Math.round(rnd(i+2)*100)+'%;--c:'+colors[i%5]+';--t:'+(4+Math.round(rnd(i+4)*4))+'s;--dl:-'+Math.round(rnd(i+6)*6)+'s;--r:'+Math.round(rnd(i+8)*360)+'deg"></span>';
    return out;
  }
  let shown=null;
  function paint(state){
    if(state===shown)return;
    shown=state;
    // Season is an overlay and adds no height, so only away/newyear need the taller-header scroll offsets.
    document.documentElement.classList.toggle('festive-on',state==='away'||state==='newyear');
    host.className='festive '+state;
    host.hidden=state==='off';
    if(state==='off'){host.replaceChildren();return}
    if(state==='season'){
      host.innerHTML='<div class="deco" aria-hidden="true">'+seasonSnow()+snowman+'</div>';
      return;
    }
    const msg=state==='away'?
      ['Team’s away for the holidays','Back Monday 4 January. Shared status keeps working in the meantime.']:
      ['Happy New Year 2027','Wishing everyone a bright year ahead.'];
    host.innerHTML='<div class="deco" aria-hidden="true">'+(state==='away'?bulbs()+snow():confetti())+'</div>'+
      '<p class="festiveMsg"><strong>'+msg[0]+'</strong><span>'+msg[1]+'</span></p>';
  }
  let timer;
  function refresh(){
    paint(forced||stateFor(new Date()));
    clearTimeout(timer);
    if(forced)return;
    const midnight=Date.parse(istDate(new Date())+'T00:00:00+05:30')+86400000;
    timer=setTimeout(refresh,Math.max(1000,Math.min(midnight-Date.now()+1000,2147483000)));
  }
  refresh();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})(this);
