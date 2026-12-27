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
  // Each unit is one sprite pixel. Keep the CSS width a multiple of 14.
  const snowman=`<svg class="snowman" viewBox="0 0 14 17" aria-hidden="true" focusable="false"
      shape-rendering="crispEdges">
    <path fill="#806048" d="M0 8h1v1h2v1h1v1H2v-1H0zM10 10h2V9h1V8h1v2h-1v1h-3z"/>
    <path fill="#91aabc" d="M4 4h6v1h1v3h-1v1h1v1h1v2h1v4h-2v1H3v-1H1v-4h1v-2h1V9h1V8H3V5h1z"/>
    <path fill="#c8dfef" d="M4 5h6v3H9v1H5V8H4zM4 10h6v1h1v1h1v3h-2v1H4v-1H2v-3h1v-1h1z"/>
    <path fill="#fff" d="M5 5h5v3H6V7H5zM5 10h5v1h1v1h1v3H6v-1H4v-3h1z"/>
    <path class="hat" fill="#191e25" d="M4 0h6v3h2v1H2V3h2z"/>
    <path fill="#191e25" d="M6 5h1v1H6zM9 5h1v1H9zM7 11h1v1H7zM7 13h1v1H7z"/>
    <path fill="#536170" d="M4 0h1v2H4zM4 2h6v1H4z"/>
    <path fill="#ed802b" d="M8 6h3v1H8z"/>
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
