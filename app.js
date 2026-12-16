const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const roles = new Map([
  ['Akanksha Gupta','H4 / E1'],['Sanchi Jain','H4 / E1'],['Mansi','H4 / E1'],
  ['Sherebanu Abedanwala','E2'],['Kratika Jharbade','E2'],
  ['SEO team','Shared work'],['Abhishek Sharma','H3 · Execution lead'],['Bobby Mathew','H2'],['Yash Wadhwani','H1']
]);
const day = $('day'), owner = $('owner'), account = $('account'), tasks = $('tasks');
const format = (date, options={day:'numeric',month:'short'}) => new Date(date+'T12:00:00Z').toLocaleDateString('en-IN',{...options,timeZone:'Asia/Kolkata'});
const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
const entry = () => handoffs.find(e=>e.date===day.value);
const collapsed = new Set();
let progress = {}, editable = false, ready = false;
function deadline(t){
  if (!t.due) return '<span class="tag">Planned '+format(day.value)+'</span>';
  const n = (Date.parse(t.due)-Date.parse(today()))/86400000;
  const label = t.done ? 'Due' : n<0 ? 'Overdue' : n===0 ? 'Due today' : n===1 ? 'Due tomorrow' : n===2 ? 'Due in 2 days' : 'Due';
  return '<span class="tag '+(t.done?'':n<=0?'urgent':n<=2?'soon':'')+'">'+label+' · '+format(t.due)+'</span>';
}
const clientMarks = [
  ['keemti.png', /^(keemti|kmt)\b/],
  ['nilkamal.svg', /^(nilkamal|bubbleguard)\b/],
  ['camso.svg', /^camso\b/],
  ['ecotorie.png', /^ecotorie\b/],
  ['park-avenue.png', /^park ?avenue\b/],
  ['neochem.jpg', /^neochem\b/],
  ['meera.png', /^(meera|meeras|mps)\b/],
  ['rfc.png', /^(rfc|rebels fc)\b/],
  ['green-park.png', /^green ?park\b/],
  ['mpu.png', /^(mpu|madhyanchal)\b/],
  ['360.png', /^360 ?(intelligence|intel)\b|^360$/]
];
function accountLabel(account){
  const key=account.trim().toLowerCase().replace(/[^a-z0-9]+/g,' ');
  const file=clientMarks.find(([,pattern])=>pattern.test(key))?.[0];
  if(!file)return '<span class="account">'+esc(account)+'</span>';
  return '<span class="client" title="'+esc(account)+'"><img src="logos/'+file+'" alt="'+esc(account)+'"></span>';
}
function card(t,hub=false){
  const artifact=t.artifact?'<a class="artifact" href="'+esc(t.artifact)+'" target="_blank" rel="noopener noreferrer">Open Claude preview ↗</a>':'';

  const source = t.link ? '<a href="'+esc(t.link)+'" target="_blank" rel="noopener">'+esc(t.source)+' ↗</a>' : esc(t.source);
  return `<article class="card ${t.done?'done':''}">
    <div class="meta">${accountLabel(t.account)}${hub?'<strong>'+esc(t.owner)+'</strong>':t.priority?'<span class="focusText">★ Top priority</span>':''}</div>
    <h3>${esc(t.title)}</h3><p>${esc(t.detail)}</p>
    <div class="meta timing">${deadline(t)}${t.multiDay&&!t.done?'<span class="tag effort">Est. over 1 day</span>':''}</div>
    <div class="sub">${artifact||source}</div>
    <label class="check"><input type="checkbox" data-id="${esc(t.id)}" aria-label="Completed — ${esc(t.title)}" ${t.done?'checked':''} ${editable&&ready?'':'disabled'}>${!ready?'Status unavailable':t.done?'Done':editable?'Mark done':'Open'}</label>
  </article>`;
}
function render(){
  const focus=entry().tasks.filter(t=>t.priority).map(t=>({...t,done:progress[t.id]===true}));
  $('pcount').textContent=ready&&focus.length?focus.filter(t=>t.done).length+' of '+focus.length+' done':'';
  $('hub').innerHTML=focus.map(t=>card(t,true)).join('')||'<p>No priorities selected for this day.</p>';
  const query=$('search').value.trim().toLowerCase();
  $('resetFilters').hidden=account.value==='all'&&owner.value==='all'&&!$('search').value;
  const visible=entry().tasks.filter(t=>(account.value==='all'||t.account===account.value)&&(owner.value==='all'||owner.value===t.owner)&&[t.account,t.owner,t.title,t.detail].join(' ').toLowerCase().includes(query))
    .map(t=>({...t,done:progress[t.id]===true}));
  const owners=[...new Set([...roles.keys(),...visible.map(t=>t.owner)])].filter(name=>visible.some(t=>t.owner===name));
  $('count').textContent=(ready?visible.filter(t=>t.done).length:'–')+' / '+visible.length+' done';
  $('people').innerHTML=owners.map((name,i)=>`<a href="#group-${i}">${esc(name)} <b>${visible.filter(t=>t.owner===name&&!t.done).length}</b></a>`).join('');
  tasks.innerHTML=owners.map((name,i)=>{
    const rows=visible.filter(t=>t.owner===name).sort((a,b)=>Number(a.done)-Number(b.done)||(a.due||day.value).localeCompare(b.due||day.value));
    const done=rows.filter(t=>t.done).length;
    return `<details class="person" id="group-${i}" data-name="${esc(name)}" ${collapsed.has(name)?'':'open'}>
      <summary><span class="avatar">${esc(name.split(' ').map(w=>w[0]).join('').slice(0,2))}</span>
      <span class="who">${esc(name)}<small>${esc(roles.get(name)||'Contributor')}</small></span>
      <span class="tally">${ready?done+' / '+rows.length+' done':rows.length+' tasks'}</span></summary>
      <div class="tasks">${rows.map(t=>card(t)).join('')}</div></details>`;
  }).join('')||'<p>No tasks match these filters.</p>';
  $('toggle').hidden=!owners.length;
  updateToggle();
}
function updateToggle(){
  $('toggle').textContent=tasks.querySelector('details[open]')?'Collapse all':'Expand all';
}
tasks.addEventListener('toggle', e=>{
  const group=e.target;
  if(!group.isConnected)return;
  if(group.open)collapsed.delete(group.dataset.name);else collapsed.add(group.dataset.name);
  updateToggle();
},true);
$('toggle').onclick=()=>{
  const expand=!tasks.querySelector('details[open]');
  tasks.querySelectorAll('details').forEach(d=>d.open=expand);
};
$('people').onclick=e=>{
  const link=e.target.closest('a');
  if(link)document.querySelector(link.hash).open=true;
};
function renderQueues(e){
  const {followUps,submissions}=e;
  $('reviewed').textContent=e.reviewed?'Checked '+e.reviewed:'';
  const list=(items,make,limit=3)=>items.slice(0,limit).map(make).join('')+
    (items.length>limit?'<details class="more"><summary>Show '+(items.length-limit)+' more</summary>'+items.slice(limit).map(make).join('')+'</details>':'');
  $('mailCount').textContent=followUps?.length??'';
  $('mailItems').innerHTML=!followUps?'<p>Email review unavailable for this day.</p>':
    !followUps.length?'<p>No overdue replies found.</p>':
    '<p>Waiting more than one working day</p>'+list(followUps,t=>
    `<article><div class="meta"><strong>${esc(t.owner)}</strong><time>${format(t.date)}</time></div>
    <h3>${esc(t.subject)}</h3><p>${esc(t.summary)}</p>
    ${t.tagged?'<span class="tag soon">Awaiting reply from '+esc(t.tagged)+'</span>':''}</article>`);
  const current=(submissions||[]).filter(t=>!t.check);
  const review=(submissions||[]).filter(t=>t.check);
  const total=rows=>rows.reduce((sum,t)=>sum+t.count,0);
  const group=rows=>[...new Set(rows.map(t=>t.owner))].map(owner=>{
    const own=rows.filter(t=>t.owner===owner);
    return `<article><div class="meta"><strong>${esc(owner)}</strong><b>${total(own)}</b></div>
    <div class="meta">${own.map(t=>'<span class="tag">'+esc(t.tag)+' &times; '+t.count+'</span>').join('')}</div></article>`;
  }).join('');
  $('redditCount').textContent=submissions?total(current):'';
  $('redditItems').innerHTML=!submissions?'<p>Tracker review unavailable for this day.</p>':
    (current.length?'<p>Pending Reddit comments and posts</p>'+group(current):'<p>No current submissions pending.</p>')+
    (review.length?'<details class="more"><summary>Check status ('+total(review)+')</summary><p>Older assignments and review requests to verify before acting.</p>'+group(review)+'</details>':'');
}
function changeDay(){
  renderQueues(entry());
  progress={};ready=false;collapsed.clear();$('search').value='';
  const e=entry();
  for(const filter of [account,owner]){
    filter.replaceChildren(new Option(filter===account?'All accounts':'Everyone','all'));
    for(const value of [...new Set(e.tasks.map(t=>t[filter.id]))].sort()){
      const label=filter===account&&value==='All accounts'?'Cross-account work':value;
      filter.add(new Option(label,value));
    }
  }
  $('date').textContent=format(e.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  $('captured').textContent='Notes captured '+e.captured;
  $('meetings').innerHTML=e.meetings.map(m=>`<div class="meeting"><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.name)} ↗</a><p>${esc(m.note)}</p></div>`).join('');
  render();
  window.dispatchEvent(new Event('handoff-day'));
}
window.board={set(data,canEdit,available=true){
  progress=data;editable=canEdit;ready=available;
  const focused=document.activeElement?.dataset.id;
  const container=document.activeElement?.closest('#hub')||tasks;
  render();
  if(focused)container.querySelector('[data-id="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});
}};
[...handoffs].sort((a,b)=>b.date.localeCompare(a.date)).forEach(e=>day.add(new Option(format(e.date,{day:'numeric',month:'long',year:'numeric'}),e.date)));
day.onchange=changeDay;
function applyFilters(){
  collapsed.clear();
  render();
}
account.onchange=owner.onchange=$('search').oninput=applyFilters;
$('resetFilters').onclick=()=>{
  account.value=owner.value='all';
  $('search').value='';
  applyFilters();
  account.focus({preventScroll:true});
};
changeDay();
let last=today();
let rollover;
function refreshDates(){
  const date=today();
  if(last!==date){last=date;render()}
  clearTimeout(rollover);
  const midnight=Date.parse(date+'T00:00:00+05:30')+86400000;
  rollover=setTimeout(refreshDates,Math.max(1,midnight-Date.now()));
}
refreshDates();
window.addEventListener('pageshow',refreshDates);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDates()});
function setTheme(theme){
  document.documentElement.dataset.theme=theme;
  $('theme').textContent=theme==='dark'?'☀':'☾';
  $('theme').title=theme==='dark'?'Use light theme':'Use dark theme';
}
setTheme(localStorage.getItem('seo-theme')||'light');
$('theme').onclick=()=>{
  const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('seo-theme',theme);
  setTheme(theme);
};
document.querySelector('a[href="#sources"]').onclick=()=>{$('sources').open=true};

const links=[...document.querySelectorAll('.top nav a')];
function currentSection(){
  const nearEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-8;
  const section=nearEnd||$('sources').getBoundingClientRect().top<innerHeight/2?'#sources':
    $('team').getBoundingClientRect().top<innerHeight/3?'#team':$('queues').getBoundingClientRect().top<innerHeight/3?'#queues':'#priorities';
  for(const link of links){
    if(link.hash===section)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);
currentSection();
