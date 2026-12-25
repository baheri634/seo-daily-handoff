// Seasonal header flourish, gated by India time. Not needed for normal operation.
// Away: 31 Dec 2026 00:00 to 3 Jan 2027 23:59 IST. New Year: 4 Jan 2027 only. Otherwise off.
(function(root){
  const AWAY_FROM='2026-12-31', AWAY_TO='2027-01-03', NEW_YEAR='2027-01-04';
  const istDate=now=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(now);
  function stateFor(now){
    const d=istDate(now);
    return d>=AWAY_FROM&&d<=AWAY_TO?'away':d===NEW_YEAR?'newyear':'off';
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={stateFor};
  if(typeof document==='undefined')return;
  const preview=new URLSearchParams(location.search).get('holidayPreview');
  const forced=['away','newyear','off'].includes(preview)?preview:null;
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
    document.documentElement.classList.toggle('festive-on',state!=='off');
    host.className='festive '+state;
    host.hidden=state==='off';
    if(state==='off'){host.replaceChildren();return}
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
