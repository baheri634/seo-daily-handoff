import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getFirestore, doc, setDoc, collection, onSnapshot, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import { config } from './config.js?v=public1';

const app=initializeApp(config);
const db=getFirestore(app);
const handover=document.getElementById('handover');
const message=document.getElementById('sync'), day=document.getElementById('day');
let unsubscribe, values={}, connected=false, pending=false;
const personal=document.getElementById('personal');
let localMode=false;
// Preserve the first release's device-only ticks by their original order, even after edits.
const originalIds='solitaire jfm blog-check revenue sizing calendar valentine cannibalisation size-chart chatbot figma weekly-report queries cluster-pages b2b-launch'.split(' ');
function currentRows(){
  const e=handoffs.find(e=>e.date===day.value);
  return [...e.tasks,...(e.previousTasks||[]),...(e.followUps||[]),...(e.submissions||[])];
}
function localKey(t){
  const legacyIndex=day.value==='2026-12-16'?originalIds.indexOf(t.id):-1;
  return 'seo-handoff:'+day.value+':'+(legacyIndex>=0?legacyIndex:'id:'+t.id);
}
personal.onclick=()=>{localMode=!localMode;update()};
function update(){
  personal.hidden=false;
  handover.disabled=localMode||!connected||pending;
  handover.checked=values.handover===true;
  handover.parentElement.style.display=localMode?'none':'';
  personal.textContent=localMode?'View team progress':'My device checklist';
  if(localMode){
    const rows=currentRows();
    const local=Object.fromEntries(rows.map(t=>[t.id,localStorage.getItem(localKey(t))==='true']));
    message.textContent='Personal checklist | These ticks stay on this device and are never shared.';
    window.board.set(local,true);
    return;
  }
  message.textContent=!connected?'Shared progress unavailable. Reconnecting...':
    pending?'Saving changes...':'Live | Anyone with the link can update progress. Completing the handover leaves individual tasks unchanged.';
  window.board.set(values,connected&&!pending,connected);
}
function subscribe(){
  unsubscribe?.();
  connected=false;pending=false;values={};update();
  const date=day.value;
  unsubscribe=onSnapshot(collection(db,'days',date,'status'),{includeMetadataChanges:true},snapshot=>{
    if(day.value!==date)return;
    values=Object.fromEntries(snapshot.docs.map(d=>[d.id,d.data().done]));
    connected=!snapshot.metadata.fromCache;
    pending=snapshot.metadata.hasPendingWrites;
    update();
  },()=>{connected=false;update();message.textContent='Shared progress unavailable. Reload to retry.'});
}
window.addEventListener('handoff-day',subscribe);
subscribe();
document.addEventListener('change',async e=>{
  const box=e.target;
  if(!box.matches('input[type="checkbox"][data-id]'))return;
  if(localMode){
    const rows=currentRows();
    const index=rows.findIndex(t=>t.id===box.dataset.id);
    if(index<0)return;
    localStorage.setItem(localKey(rows[index]),String(box.checked));
    update();
    return;
  }
  if(!connected||pending){update();return;}
  const date=day.value;
  try{
    await setDoc(doc(db,'days',date,'status',box.dataset.id),{done:box.checked,updatedAt:serverTimestamp()});
  }catch{
    if(day.value===date){update();message.textContent='Change not saved. Refresh and try again.';document.getElementById('queueStatus').textContent=message.textContent}
  }
});

update();
