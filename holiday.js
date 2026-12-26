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
  // Repeat one branch at 60-degree intervals for each crystal.
  function seasonSnow(){
    const branches=[
      'M0 0V-11M-3 -8L0 -5L3 -8',
      'M0 -3V-11M-3 -9L0 -6L3 -9M-2.6 -1.5L0 -3L2.6 -1.5',
      'M0 0V-11M-2 -10L0 -8L2 -10M-3 -7L0 -4L3 -7'
    ];
    const crystals=branches.map(d=>[0,60,120,180,240,300].map(angle=>
      `<path transform="rotate(${angle})" d="${d}"/>`).join(''));
    // Position, crystal, diameter, starting phase. Smaller crystals drift more slowly.
    return [[12,0,13,34],[87,1,15,61],[32,2,19,54],[69,0,11,24],
            [21,1,10,73],[77,2,18,39],[5,0,10,63],[94,0,11,19],
            [39,1,14,47],[57,0,14,80]].map(([x,type,size,phase],i)=>
      `<svg class="crystal" viewBox="-12 -12 24 24" focusable="false"
        style="left:${x}%;--start:${(i*37+12)%100};--phase:${phase}%;width:${size}px;opacity:${size/34};--period:${30-size}s;--delay:-${(30-size)*phase/100}s">
        ${crystals[type]}</svg>`).join('');
  }
  const snowman=`<svg class="snowman" viewBox="0 0 72 84" aria-hidden="true" focusable="false"
      stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <radialGradient id="snow-light" cx=".32" cy=".25" r=".78">
        <stop offset=".28" stop-color="#fff"/><stop offset=".8" stop-color="#e8eff1"/>
        <stop offset="1" stop-color="#bfd8df"/>
      </radialGradient>
    </defs>
    <ellipse cx="36" cy="79" rx="27" ry="3" fill="currentColor" opacity=".16"/>
    <path d="M20 59 6 46m5 5-1-9m1 9-8-1M53 58l12-15m-4 5 8-2m-8 2v-9"
      fill="none" stroke="currentColor" stroke-width="2.4"/>
    <g fill="url(#snow-light)" stroke="#87aebc" stroke-width="1.5">
      <path d="M36 39C12 39 4 79 36 79S60 39 36 39Z"/>
      <circle cx="36" cy="30" r="15"/>
    </g>
    <g fill="#163749">
      <circle cx="29" cy="30" r="1.8"/><circle cx="40" cy="30" r="1.8"/>
      <circle cx="35" cy="56" r="2.1"/><circle cx="35" cy="65" r="2.1"/>
    </g>
    <path d="M35 32q3 3 0 4l-10-1Z" fill="#ed913f"/>
    <path d="M32 38q3 2 6-1" stroke="#375f70" stroke-width="1.6" fill="none"/>
    <g transform="rotate(-9 36 22)">
      <path d="M21 21C21 3 48 1 51 21" fill="#375f70"/>
      <path d="M29 17q0-5 4-8m5 0q4 3 4 8" fill="none" stroke="#a8d9e7" stroke-width="2" opacity=".48"/>
      <rect x="18" y="18" width="36" height="7" rx="3.5" fill="#163749" stroke="#87aebc" stroke-width="1.5"/>
      <circle cx="34" cy="6" r="5" fill="#a8d9e7"/>
    </g>
    <path d="M41 46q6 5 5 15l8-1q0-11-7-17Z" fill="#a23130"/>
    <path d="M22 44q14 5 27-1" stroke="#be3c31" stroke-width="8" fill="none"/>
    <path d="M23 42q9 3 17 2" stroke="#fff" opacity=".35" stroke-width="1.6" fill="none"/>
    <path d="M46 56l7-1" stroke="#e8eff1" stroke-width="2"/>
  </svg>`;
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
