const $=s=>document.querySelector(s),day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
const M=['Loose Ends','Life Admin','Operations'],P=['Home',...M,'Alerts'];
let page='Home',q='',id=0;
const mk=(t,m,d,s)=>({id:++id,t,m,d:day(d),s,done:false});
let items=[mk('Client to pay invoice',0,-1,'Waiting on'),mk('Send proposal to Ada',0,0,'I owe'),mk('Supplier to deliver goods',0,3,'Waiting on'),mk('Pay electricity bill',1,2,'Bill'),mk('Renew driver’s licence',1,12,'Renewal'),mk('Website redesign: share mockups',2,0,'Project task'),mk('Prepare monthly report',2,6,'Task')];
const K=[['I owe','Waiting on'],['Bill','Appointment','Renewal','Errand'],['Task','Project task']];
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const row=i=>`<div class="row ${i.done?'done':i.d<day(0)?'late':''}"><input type="checkbox" aria-label="Done" ${i.done?'checked':''} onchange="tog(${i.id})"><p>${esc(i.t)}<small>${i.s} · ${i.done?'Completed':i.d<day(0)?'Overdue, '+i.d:i.d==day(0)?'Today':'Due '+i.d}</small></p>${i.s=='Waiting on'&&!i.done?`<button onclick="nudge(${i.id})">Follow up</button>`:''}<button class="x" aria-label="Delete" onclick="del(${i.id})">✕</button></div>`;
const list=(a,h)=>`<h2>${h}</h2>`+(a.sort((x,y)=>x.d.localeCompare(y.d)).map(row).join('')||'<div class="row">Nothing here yet.</div>');
function draw(){
const o=items.filter(i=>!i.done);let h=`<h1>${page=='Home'?'Everything important, in hand.':page}</h1>`;
const m=M.indexOf(page);
if(page=='Home'||m>=0)h+=`<form onsubmit="add(event)"><input id="t" required placeholder="${m<0?'e.g. I’m waiting for the invoice tomorrow':'Add to '+page}" aria-label="Quick add">${m<0?'':`<select id="k">${K[m].map(k=>`<option>${k}</option>`).join('')}</select>`}<input type="date" id="d" style="flex:0;min-width:140px" aria-label="Due date"><button class="go">Add</button></form>`;
if(page=='Home')h+=`<div class="stats"><div><b>${o.filter(i=>i.d<=day(0)).length}</b>Need attention</div><div><b>${o.filter(i=>i.s=='Waiting on').length}</b>Waiting on</div><div><b>${o.filter(i=>i.m==2).length}</b>Work items</div></div><input style="width:100%;margin-top:12px" placeholder="Search everything" value="${esc(q)}" oninput="q=this.value;res()"><div id="r"></div>`;
else if(m==0)h+=list(items.filter(i=>i.s=='I owe'),'I owe others')+list(items.filter(i=>i.s=='Waiting on'),'Others owe me');
else if(m>0)h+=list(items.filter(i=>i.m==m),'Your records');
else if(page=='Alerts')h+=list(o.filter(i=>i.d<=day(3)),'Overdue and due soon');
else h+=`<h2>Account</h2><div class="row">Demo user · Entrepreneur</div><div class="row">In-app reminders are on</div>`;
$('#m').innerHTML=h;$('#me').className=page=='Profile'?'on':'';$('#n').innerHTML=P.map(p=>`<button class="${p==page?'on':''}" onclick="page='${p}';draw()">${p}</button>`).join('');if(page=='Home')res()}
function res(){const f=items.filter(i=>i.t.toLowerCase().includes(q.toLowerCase()));$('#r').innerHTML=q?list(f,'Results'):list(f.filter(i=>!i.done&&i.d<=day(0)),'Today’s focus')+list(f.filter(i=>!i.done&&i.d>day(0)),'Upcoming')}
function add(e){e.preventDefault();const t=$('#t').value.trim();if(!t)return;let m=M.indexOf(page),s=m<0?'':$('#k').value;
if(m<0){if(/waiting/i.test(t)){m=0;s='Waiting on'}else if(/bill|renew|appointment|rent/i.test(t)){m=1;s=/renew/i.test(t)?'Renewal':/appoint/i.test(t)?'Appointment':'Bill'}else if(/remind|call|send|promise/i.test(t)){m=0;s='I owe'}else{m=2;s='Task'}}
const i=mk(t,m,/tomorrow/i.test(t)?1:0,s);if($('#d').value)i.d=$('#d').value;items.push(i);draw()}
function tog(n){const i=items.find(i=>i.id==n);i.done=!i.done;draw()}
function del(n){if(event.target.dataset.sure){items=items.filter(i=>i.id!=n);draw()}else{event.target.dataset.sure=1;event.target.textContent='Delete?'}}
function nudge(n){const i=items.find(i=>i.id==n),r=event.target.closest('.row');r.querySelector('small').textContent='Draft: “Hi, just following up on: '+i.t+'. Any update?”'}
draw();
setTimeout(()=>{const e=$('#splash');e.style.opacity=0;setTimeout(()=>e.remove(),600)},2500);
