// Run before publishing a new handoff. Existing completion states are preserved.
const fs = require('node:fs');

const entries = require('node:vm').runInNewContext(fs.readFileSync(__dirname+'/data.js','utf8')+';handoffs');
const project='baheri-seo-handoff-634';
const root='projects/'+project+'/databases/(default)/documents';
async function seed(){
  const selected=entries.filter(e=>!process.argv[2]||e.date===process.argv[2]);
  if(!selected.length)throw Error('Unknown handoff day');
  const token=require('node:child_process').execSync('gcloud auth application-default print-access-token',{encoding:'utf8'}).trim();
  const headers={Authorization:'Bearer '+token,'Content-Type':'application/json','x-goog-user-project':project};
  for(const entry of selected){
    const ids=['handover',...[...entry.tasks,...(entry.previousTasks||[]),...(entry.followUps||[]),...(entry.submissions||[])].map(t=>t.id)];
    if(!/^\d{4}-\d\d-\d\d$/.test(entry.date)||ids.some(id=>!id||!/^[a-z0-9-]{1,80}$/.test(id))||new Set(ids).size!==ids.length)throw Error('Invalid day or task IDs');
    const prefix=root+'/days/'+entry.date+'/status/';
    const writes=ids.map(id=>({update:{name:prefix+id,fields:{done:{booleanValue:false}}},currentDocument:{exists:false}}));
    const response=await fetch('https://firestore.googleapis.com/v1/'+root+':batchWrite',{method:'POST',headers,body:JSON.stringify({writes})});
    const result=await response.json();
    if(!response.ok||result.status?.length!==ids.length||result.status.some(s=>s.code&&s.code!==6))throw Error('Status setup failed '+response.status+' '+JSON.stringify(result.status||result.error?.message));
    console.log(entry.date,ids.length,'statuses available');
  }
}
seed().catch(e=>{console.error(e.message);process.exitCode=1});
