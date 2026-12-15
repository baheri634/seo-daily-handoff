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
function card(t){
  const source = t.link ? '<a href="'+esc(t.link)+'" target="_blank" rel="noopener">'+esc(t.source)+' ↗</a>' : esc(t.source);
  return `<article class="card ${t.done?'done':''}">
    <div class="meta"><span class="tag">${esc(t.account)}</span>${t.priority?'<span class="focusText">★ Bobby’s focus</span>':''}</div>
    <h3>${esc(t.title)}</h3><p>${esc(t.detail)}</p>
    <div class="meta timing">${deadline(t)}${t.multiDay&&!t.done?'<span class="tag effort">Est. over 1 day</span>':''}</div>
    <div class="sub">${source}</div>
    <label class="check"><input type="checkbox" data-id="${esc(t.id)}" aria-label="Completed — ${esc(t.title)}" ${t.done?'checked':''} ${editable&&ready?'':'disabled'}>${!ready?'Status unavailable':t.done?'Done':editable?'Mark done':'Open'}</label>
  </article>`;
}
function render(){
  const query=$('search').value.trim().toLowerCase();
  const visible=entry().tasks.filter(t=>(account.value==='all'||t.account===account.value)&&(owner.value==='all'||owner.value===t.owner)&&[t.account,t.owner,t.title,t.detail].join(' ').toLowerCase().includes(query))
    .map(t=>({...t,done:progress[t.id]===true}));
  const owners=[...new Set([...roles.keys(),...visible.map(t=>t.owner)])].filter(name=>visible.some(t=>t.owner===name));
  $('count').textContent=(ready?visible.filter(t=>t.done).length:'–')+' / '+visible.length;
  $('people').innerHTML=owners.map((name,i)=>`<a href="#group-${i}">${esc(name)} <b>${visible.filter(t=>t.owner===name&&!t.done).length}</b></a>`).join('');
  tasks.innerHTML=owners.map((name,i)=>{
    const rows=visible.filter(t=>t.owner===name).sort((a,b)=>Number(a.done)-Number(b.done)||(a.due||day.value).localeCompare(b.due||day.value));
    const done=rows.filter(t=>t.done).length;
    return `<details class="person" id="group-${i}" data-name="${esc(name)}" ${collapsed.has(name)?'':'open'}>
      <summary><span class="avatar">${esc(name.split(' ').map(w=>w[0]).join('').slice(0,2))}</span>
      <span class="who">${esc(name)}<small>${esc(roles.get(name)||'Contributor')}</small></span>
      <span class="tally">${ready?done+' / '+rows.length+' done':rows.length+' tasks'}</span></summary>
      <div class="tasks">${rows.map(card).join('')}</div></details>`;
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
function changeDay(){
  progress={};ready=false;collapsed.clear();
  const e=entry();
  for(const filter of [account,owner]){
    filter.replaceChildren(new Option(filter===account?'All accounts':'Everyone','all'));
    [...new Set(e.tasks.map(t=>t[filter.id]))].sort().forEach(x=>filter.add(new Option(x,x)));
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
  render();
  if(focused)tasks.querySelector('[data-id="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});
}};
[...handoffs].sort((a,b)=>b.date.localeCompare(a.date)).forEach(e=>day.add(new Option(format(e.date,{day:'numeric',month:'long',year:'numeric'}),e.date)));
day.onchange=changeDay;
for(const control of [owner,account,$('search')])control.oninput=()=>{collapsed.clear();render()};
changeDay();
let last=today();
setInterval(()=>{if(last!==today()){last=today();render()}},30000);