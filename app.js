const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const roles = new Map([
  ['Akanksha Gupta','H4 / E1'],['Sanchi Jain','H4 / E1'],['Mansi','H4 / E1'],['Mansi Jain','H4 / E1'],
  ['Sherebanu Abedanwala','E2'],['Kratika Jharbade','E2'],
  ['Dhruvi Champaneria','Dev team'],['Dhruvi','Dev team'],['Vinay','Dev team'],['Vinay Jain','Dev team'],['Mit','Dev team'],['Mit Damani','Dev team'],
  ['SEO team','Shared work'],['Abhishek Sharma','H3 · Execution lead'],['Bobby Mathew','H2'],['Yash Wadhwani','H1']
]);
const taskOwners = t => t.owners || [t.owner];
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
  ['mookuthi.png', /^mookuthi\b/],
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
  const extra=(t.links||[]).map(l=>'<a class="artifact" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+' ↗</a>').join(' · ');
  return `<article class="card ${t.done?'done':''}">
    <div class="meta">${accountLabel(t.account)}${hub?'<strong>'+esc(taskOwners(t).join(' & '))+'</strong>':t.priority?'<span class="focusText">★ Top priority</span>':''}</div>
    <h3>${esc(t.title)}</h3>${t.detail?'<p>'+esc(t.detail)+'</p>':''}${t.steps?.length?'<ul class="steps">'+t.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':''}
    <div class="meta timing">${deadline(t)}${t.multiDay&&!t.done?'<span class="tag effort">Est. over 1 day</span>':''}</div>
    <div class="sub">${artifact||source}${extra?(artifact||source?' · ':'')+extra:''}</div>
    <label class="check"><input type="checkbox" data-id="${esc(t.id)}" aria-label="Completed — ${esc(t.title)}" ${t.done?'checked':''} ${editable&&ready?'':'disabled'}>${!ready?'Status unavailable':t.done?'Done':editable?'Mark done':'Open'}</label>
  </article>`;
}
function render(){
  refreshQueues();
  const previous=entry().previousTasks||[];
  $('previous').hidden=!previous.length;
  $('previousRows').innerHTML=previous.map(t=>`<div class="queueRow"><input type="checkbox" data-id="${esc(t.id)}" aria-label="Status verified — ${esc(t.title)}" ${progress[t.id]?'checked':''} ${editable&&ready&&Object.hasOwn(progress,t.id)?'':'disabled'}><span><strong>${esc(t.title)}</strong><p>${esc(t.owner)} · ${esc(t.account)} · ${t.due?'Prior due '+format(t.due):'No prior due date'}</p>${t.link?'<a href="'+esc(t.link)+'" target="_blank" rel="noopener noreferrer">'+esc(t.source)+' ↗</a>':''}</span></div>`).join('');
  const focus=entry().tasks.filter(t=>t.priority).map(t=>({...t,done:progress[t.id]===true}));
  $('pcount').textContent=ready&&focus.length?focus.filter(t=>t.done).length+' of '+focus.length+' done':'';
  $('hub').innerHTML=focus.map(t=>card(t,true)).join('')||'<p>No priorities selected for this day.</p>';
  const query=$('search').value.trim().toLowerCase();
  $('resetFilters').hidden=account.value==='all'&&owner.value==='all'&&!$('search').value;
  const visible=entry().tasks.filter(t=>(account.value==='all'||t.account===account.value)&&(owner.value==='all'||taskOwners(t).includes(owner.value))&&[t.account,...taskOwners(t),t.title,t.detail,...(t.steps||[])].join(' ').toLowerCase().includes(query))
    .map(t=>({...t,done:progress[t.id]===true}));
  const owners=[...new Set([...roles.keys(),...visible.flatMap(taskOwners)])].filter(name=>(owner.value==='all'||owner.value===name)&&visible.some(t=>taskOwners(t).includes(name)));
  $('count').textContent=(ready?visible.filter(t=>t.done).length:'–')+' / '+visible.length+' done';
  $('people').innerHTML=owners.map((name,i)=>`<a href="#group-${i}">${esc(name)} <b>${visible.filter(t=>taskOwners(t).includes(name)&&!t.done).length}</b></a>`).join('');
  tasks.innerHTML=owners.map((name,i)=>{
    const rows=visible.filter(t=>taskOwners(t).includes(name)).sort((a,b)=>Number(a.done)-Number(b.done)||(a.due||day.value).localeCompare(b.due||day.value));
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
const dialog=$('queueDialog');
const queues=[
  {key:'followUps',button:$('emailQueue'),badge:$('mailCount')},
  {key:'submissions',button:$('redditQueue'),badge:$('redditCount')}
];
function queueRow(t){
  const text=t.subject?
    `<div class="meta"><strong>${esc(t.owner)}</strong><time class="tag soon" datetime="${esc(t.date)}"></time></div>
    <h3>${esc(t.subject)}</h3><p>${esc(t.summary)}</p>
    ${t.tagged?'<span class="tag">Awaiting reply from '+esc(t.tagged)+'</span>':''}`:
    `<strong>${esc(t.tag)}</strong><p>${esc(t.ref)}</p>`;
  return `<label class="queueRow"><input type="checkbox" data-id="${esc(t.id)}"><span>${text}</span></label>`;
}
function byOwner(rows){
  return [...new Set(rows.map(t=>t.owner))].map(name=>
    '<h3 class="queueOwner">'+esc(name)+'</h3>'+rows.filter(t=>t.owner===name).map(queueRow).join('')
  ).join('');
}
function refreshQueues(){
  for(const {key,button,badge} of queues){
    const rows=entry()[key];
    const open=rows?.filter(t=>!t.check&&!progress[t.id]).length;
    badge.textContent=rows&&ready?open:'\u2013';
    badge.classList.toggle('quiet',!open||!ready);
    button.setAttribute('aria-label',button.title+(rows&&ready?', '+open+' open':''));
    if(!dialog.open||dialog.dataset.key!==key)continue;
    $('queueStatus').textContent=rows&&ready?open+' open \u00b7 '+rows.filter(t=>!t.check&&progress[t.id]).length+' done':'';
    $('queueFoot').textContent=(entry().reviewed?'Checked '+entry().reviewed+' \u00b7 ':'')+$('sync').textContent.split(' | ')[0];
    if($('verifyCount'))$('verifyCount').textContent=rows.filter(t=>t.check&&!progress[t.id]).length;
  }
  if(!dialog.open)return;
  for(const box of dialog.querySelectorAll('input')){
    box.checked=!!progress[box.dataset.id];
    box.disabled=!editable||!Object.hasOwn(progress,box.dataset.id);
    box.closest('label').classList.toggle('resolved',box.checked);
  }
  for(const time of dialog.querySelectorAll('time')){
    const age=(Date.parse(today())-Date.parse(time.dateTime))/86400000;
    time.textContent=(age===0?'Sent today':age===1?'Sent 1 day ago':age>1?'Sent '+age+' days ago':'Sent')+' \u00b7 '+format(time.dateTime);
  }
}
for(const {button,key} of queues)button.onclick=()=>{
  const rows=entry()[key], body=$('queueBody');
  dialog.dataset.key=key;
  $('queueTitle').textContent=button.title;
  if(!rows)body.textContent='No review available for this day.';
  else if(key==='followUps'){
    const checks=rows.filter(t=>t.check);
    body.innerHTML=(rows.filter(t=>!t.check).map(queueRow).join('')||'No overdue replies.')+
      (checks.length?'<details><summary>Previously listed · verify status (<span id="verifyCount"></span>)</summary><p>Verify these older threads before acting. They are excluded from the badge.</p>'+checks.map(queueRow).join('')+'</details>':'');
  }
  else{
    const checks=rows.filter(t=>t.check);
    body.innerHTML=(byOwner(rows.filter(t=>!t.check))||'No current submissions pending.')+
      (checks.length?'<details><summary>Check status (<span id="verifyCount"></span>)</summary><p>Verify these older items before acting. They are excluded from the badge.</p>'+byOwner(checks)+'</details>':'');
  }
  dialog.showModal();
  body.scrollTop=0;
  refreshQueues();
};
$('closeQueue').onclick=()=>dialog.close();
dialog.onclick=e=>{
  const b=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();
};
function changeDay(){
  if(dialog.open)dialog.close();
  progress={};ready=false;collapsed.clear();$('search').value='';
  const e=entry();
  for(const filter of [account,owner]){
    filter.replaceChildren(new Option(filter===account?'All accounts':'Everyone','all'));
    for(const value of [...new Set(e.tasks.flatMap(t=>filter===owner?taskOwners(t):[t.account]))].sort()){
      const label=filter===account&&value==='All accounts'?'Cross-account work':value;
      filter.add(new Option(label,value));
    }
  }
  $('date').textContent=format(e.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  $('captured').textContent='Notes captured '+e.captured;
  const items=e.meetings||[];
  const recordings=items.filter(m=>m.type==='recording'||/fathom\.video|granola\.ai/i.test(m.url));
  const references=items.filter(m=>!recordings.includes(m));
  const meetingLinks=rows=>rows.map(m=>`<div class="meeting"><a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.name)} ↗</a><p>${esc(m.note||'')}</p></div>`).join('');
  $('meetings').innerHTML='<section class="recordings"><h3>Client call recordings</h3>'+ (recordings.length?meetingLinks(recordings):'<p>No recordings available for this day.</p>')+'</section>'+(references.length?'<section><h3>Other resources</h3>'+meetingLinks(references)+'</section>':'');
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
    $('team').getBoundingClientRect().top<innerHeight/3?'#team':'#priorities';
  for(const link of links){
    if(link.hash===section)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);
currentSection();
