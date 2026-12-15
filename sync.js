import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getFirestore, doc, setDoc, collection, onSnapshot, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { config } from './config.js';

const app=initializeApp(config);
const db=getFirestore(app);
const auth=getAuth(app);
const login=document.getElementById('login'), message=document.getElementById('sync'), day=document.getElementById('day');
const provider=new GoogleAuthProvider();
provider.setCustomParameters({hd:'baheri.media',prompt:'select_account'});
let unsubscribe, values={}, connected=false, allowed=false, pending=false, enabled=false;
const personal=document.getElementById('personal');
let localMode=false;
function localKey(t,index){
  return day.value==='2026-12-16' ? 'seo-handoff:'+day.value+':'+index : 'seo-handoff:'+day.value+':id:'+t.id;
}
personal.onclick=()=>{localMode=!localMode;update()};
function update(){
  personal.hidden=enabled;
  personal.textContent=localMode?'View team progress':'My device checklist';
  if(localMode){
    const rows=handoffs.find(e=>e.date===day.value).tasks;
    const local=Object.fromEntries(rows.map((t,i)=>[t.id,localStorage.getItem(localKey(t,i))==='true']));
    message.textContent='Personal checklist ? These ticks stay on this device and are never shared.';
    window.board.set(local,true);
    return;
  }
  login.hidden=!enabled;
  login.textContent=auth.currentUser?'Sign out':'Sign in with Google';
  message.textContent=!connected?'Shared progress unavailable. Reconnecting…':
    pending?'Saving changes…':!enabled?'View only · Google sign-in is being set up.':
    allowed?'Live · Changes are shared with everyone viewing this handoff.':
    auth.currentUser?'View only · Sign out and choose a Baheri work account.':
    'Live · Sign in with your @baheri.media Google account to update tasks.';
  window.board.set(values,allowed&&connected&&!pending,connected);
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
onAuthStateChanged(auth,user=>{
  allowed=Boolean(user?.emailVerified && /@baheri\.media$/i.test(user.email) && user.providerData.some(p=>p.providerId==='google.com'));
  update();
});
login.onclick=async()=>{
  try{
    if(auth.currentUser)await signOut(auth);
    else await signInWithPopup(auth,provider);
  }catch(e){
    message.textContent=e.code==='auth/popup-closed-by-user'?'Sign-in cancelled. You can still view progress.':'Google sign-in failed. Allow pop-ups and try your Baheri account again.';
  }
};
document.getElementById('tasks').addEventListener('change',async e=>{
  const box=e.target;
  if(localMode){
    const rows=handoffs.find(e=>e.date===day.value).tasks;
    const index=rows.findIndex(t=>t.id===box.dataset.id);
    localStorage.setItem(localKey(rows[index],index),String(box.checked));
    update();
    return;
  }
  if(!box.dataset.id||!allowed||!connected||pending)return;
  const date=day.value;
  try{
    await setDoc(doc(db,'days',date,'status',box.dataset.id),{done:box.checked,updatedAt:serverTimestamp()});
  }catch{
    if(day.value===date){update();message.textContent='Change not saved. Check your work account and try again.'}
  }
});
enabled=config.googleEnabled;
update();