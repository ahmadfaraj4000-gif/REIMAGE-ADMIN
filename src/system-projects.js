import {confirmProjectAction} from './project-confirm.js';
import {pageNavigation} from './pagination.js';
import {element,field,money,tracker,updateProject,billing,isMidpoint,reviewLabel,currentReview} from './project-tracker.js';

// Close open project menus when focus or a pointer moves outside the control.
function dismissProjectMenus(event){
 for(const menu of document.querySelectorAll('details.project-management[open]')){
   if(!menu.contains(event.target))menu.open=false;
 }
}
document.addEventListener('pointerdown',dismissProjectMenus);
document.addEventListener('focusin',dismissProjectMenus);

function showPracticeEmails(project,trigger){
 const dialog=element('dialog',null,'project-confirm practice-email-log');
 const heading=element('h2','Practice email history');heading.id='practice-email-heading';
 dialog.setAttribute('aria-labelledby',heading.id);
 dialog.append(heading,element('p',project.title+' · Simulated messages'));
 const events=project.system_updates.filter(event=>event.channel!=='portal')
   .sort((a,b)=>b.created_at.localeCompare(a.created_at));
 const labels={demo_payment:'Demo sent · Second payment requested',review:'Demo sent for review',payment:'Approval · Payment requested'};
 if(!events.length)dialog.append(element('p','This project has no simulated emails yet.'));
 for(const event of events){
   const row=element('section',null,'project-event');
   row.append(element('h3',labels[event.mail_kind]||'Project update'),element('small',new Date(event.created_at).toLocaleString()),element('p',event.body));
   if(event.repo_url)row.append(element('p',event.repo_url));
   dialog.append(row);
 }
 const close=element('button','Close','btn btn-light');close.onclick=()=>dialog.close();
 dialog.append(close);dialog.addEventListener('close',()=>{dialog.remove();trigger.focus();},{once:true});
 document.body.append(dialog);dialog.showModal();
}

export async function renderSystemProjects(db,page=0,archived=false){
 const panel=element('section');panel.append(element('h1','System projects'));
 document.getElementById('contentArea').replaceChildren(panel);
 panel.dataset.archive=String(archived);panel.dataset.projectPage=String(page);
 const tabs=element('nav',null,'maintenance-filters');tabs.setAttribute('aria-label','Project views');panel.append(tabs);
 for(const [label,value] of [['Active projects',false],['Archive',true]]){
   const tab=element('button',label,'btn btn-light');tab.setAttribute('aria-pressed',String(archived===value));
   tab.onclick=()=>{if(value!==archived)renderSystemProjects(db,0,value);};tabs.append(tab);
 }
 const pageSize=archived?5:3,offset=page*pageSize;
 let query=db.from('system_projects').select(archived?'id,title,archived_at,store_orders(business_name,buyer_name)':'*,store_orders(business_name,buyer_name,email,contact_phone),system_updates(*),system_demo_notes(*)',{count:'exact'}).is('project_deleted_at',null);
 query=archived?query.not('archived_at','is',null).order('archived_at',{ascending:false}):query.is('archived_at',null).order('demo',{ascending:true});
 const {data:rows,error,count}=await query.order('id').range(offset,offset+pageSize-1);
 if(!panel.isConnected)return;
 if(error){panel.append(element('p','Projects could not be loaded. Refresh to retry.'));return;}
 if(!rows.length && page)return renderSystemProjects(db,Math.max(0,Math.ceil(count/pageSize)-1),archived);
 if(!rows.length)panel.append(element('p',archived?'No archived projects.':'No active projects.'));
 for(const p of rows){
   const name=p.store_orders?.business_name||p.title;
   const management=element('details',null,'project-management');
   const trigger=element('summary','Actions');
   trigger.setAttribute('aria-label','Project actions for '+name);
   const actions=element('div',null,'project-management-options');
   management.append(trigger,actions);
   management.onkeydown=e=>{
     if(e.key==='Escape' && management.open){management.open=false;trigger.focus();}
   };
   const outcome=element('p');outcome.setAttribute('role','status');
   for(const op of [archived?'restore':'archive','delete']){
     const caption={restore:'Restore project',archive:'Archive project',delete:'Permanently delete'}[op];
     const control=element('button',caption,'btn btn-light');control.type='button';control.dataset.operation=op;
     control.onclick=async()=>{
       if(op==='delete' && !await confirmProjectAction('Permanently delete project?',name+' · '+p.title+'. This removes the project tracker, updates, demo notes and maintenance requests. Purchase records, signed documents and Stripe billing are retained. This cannot be undone.','Permanently delete',true))return;
       for(const el of actions.children)el.disabled=true;
       const {error}=await db.rpc('system_manage_project',{project:p.id,operation:op,expected_archive:p.archived_at||null});
       if(error){outcome.textContent='Could not update this project. Refresh and try again.';for(const el of actions.children)el.disabled=false;return;}
       if(panel.isConnected)await renderSystemProjects(db,page,archived);
     };actions.append(control);
   }
   if(archived){
     const record=element('article',null,'maintenance-admin-ticket');const header=element('div',null,'project-card-head');header.append(element('h2',name),management);record.append(header,element('p',[p.store_orders?.buyer_name,p.title].filter(Boolean).join(' · ')),element('small','Archived '+new Date(p.archived_at).toLocaleDateString()),outcome);panel.append(record);continue;
   }
   const {card,next,status,button,history}=tracker(p,p.system_updates);
   const refresh=()=>renderSystemProjects(db,page);
   async function advance(action,options){await updateProject(db,p,action,options);await refresh();}
   const heading=card.querySelector('h2');
   const header=element('div',null,'project-card-head');
   const identity=element('header',null,'project-identity');
   const titleRow=heading.parentElement;
   titleRow.replaceWith(header);header.append(identity,management);identity.append(titleRow);
   header.after(outcome);
   if(p.demo){
     identity.append(element('p','Practice mode · Payments and email are simulated.'));
   }else{
     const order=p.store_orders;
     heading.textContent=order.business_name || p.title;
     if(order.buyer_name)identity.append(element('p',order.buyer_name,'project-customer'));
     const contact=element('div',null,'project-contact');
     if(order.email){const email=element('a',order.email);email.href='mailto:'+encodeURIComponent(order.email);contact.append(email);}
     if(order.contact_phone)contact.append(element('span',order.contact_phone));
     if(order.business_name)contact.append(element('span',p.title));
     identity.append(contact);
   }
   if(p.follow_up_due)next.append(element('strong','Personal follow-up due · Contact the customer about this outstanding step.'));
   function primaryStep(label,run){
     button(next,label,run).classList.add('project-primary-action');
   }
   if(p.step===1)primaryStep('Start onboarding',()=>advance('start'));
   if(p.step===2)primaryStep('Start build',()=>advance('build'));
   const firstInstallment=p.step===3 && p.approved_reviews===0 && isMidpoint(p) && p.demo_delivery_payment;
   const sendDemo=async(link,note='')=>{
     if(firstInstallment && !await confirmProjectAction('Confirm project update',p.demo?'This practice step simulates a demo email and a second-payment request.':name+' will receive an email with the demo link and a request for the second 30% payment ('+money(Math.round(p.setup_cents*.3))+' before tax). '+(p.charge_authorized?'The customer authorized collection from their saved card.':'The email includes a link to pay in the client portal.'),p.demo?'Simulate update':'Send demo and payment request'))return;
     const {error}=await db.rpc('system_send_demo',{project:p.id,expected:p.step,phase:currentReview(p),link,note,request_id:crypto.randomUUID()});
     if(error)throw error;await refresh();
   };
   if(p.step===3){
     const preview=field(next,reviewLabel(p)+' link · Website or GitHub repository');preview.type='url';preview.placeholder='https://…';preview.value=p.demo?'https://reimagebs.com':'';
     if(firstInstallment)next.append(element('p','Sending this first demo makes the second installment of '+money(Math.round(p.setup_cents*.3))+' before tax due.'));
     primaryStep(firstInstallment?'Send demo and request 30%':reviewLabel(p)==='Final approval'?'Send website for final approval':'Send '+reviewLabel(p).toLowerCase()+' to customer',()=>sendDemo(preview.value.trim()));
   }
   if(p.step===4 && p.demo){
     primaryStep('Simulate customer approval',async()=>{
       const final=p.approved_reviews+1===p.review_path.length;
       if(p.setup_plan!=='full' && (final || (isMidpoint(p) && p.approved_reviews===0)) &&
          !await confirmProjectAction('Confirm project update','This practice approval previews the '+(final?'final':'second')+' payment email. No email or charge will be sent.','Simulate approval'))return;
       await advance('approve');
     });
     button(next,'Simulate revision request',()=>advance('revise',{message:'Please update the homepage headline.'}));
   }
   if(p.step===5 && (p.charge_authorized || p.demo)){
     primaryStep(isMidpoint(p)?'Charge saved card · Second payment':'Charge saved card · Final payment',async()=>{
       const quote=p.demo?{total:p.setup_plan==='40-30-30'?Math.round(p.balance_cents/2):p.balance_cents}:await billing(db,p,'quote');
       if(quote.paid)return refresh();
       if(!await confirmProjectAction(p.demo?'Simulate card payment?':'Charge saved card?',name+' · '+(isMidpoint(p)?'Second payment':'Final payment')+'. '+(p.demo?'This simulates a payment of '+money(quote.total)+'.':'This charges '+money(quote.total)+' to the authorized deposit card.'),p.demo?'Simulate payment':'Charge '+money(quote.total)))return;
       if(p.demo)return advance(isMidpoint(p)?'practice_midpoint':'practice_pay');
       const result=await billing(db,p,'charge',quote.total);
       if(result.paid)return refresh();status.textContent=result.message || 'Awaiting payment confirmation.';
     });
   }else if(p.step===5)next.append(element('p','The customer chose to pay the balance themselves.'));
   if(p.step===5 && !p.demo)button(next,'Check payment status',async()=>{const r=await billing(db,p,'sync');if(r.paid)await refresh();else status.textContent='Awaiting installment payment.';});
   if(p.step===6){
     const live=field(next,'Live website address');live.type='url';live.placeholder='https://your-business.com';
     primaryStep('Confirm domain connected and launch',async()=>{
       if(p.demo)return advance('practice_launch');
       if(!live.value.trim() || !live.checkValidity() || !live.value.startsWith('https://'))throw new Error('Enter the live HTTPS website address.');
       if(await confirmProjectAction('Confirm website launch?',live.value.trim()+' will be recorded as the live website for '+name+'.','Confirm launch')){await billing(db,p,'launch',undefined,live.value.trim());await refresh();}
     });
   }
   const stepButtons=Array.from(next.querySelectorAll(':scope > button'));
   if(stepButtons.length){
     const controls=element('div',null,'project-step-controls');
     controls.append(...stepButtons);next.append(controls);
   }
   const compose=element('details');compose.append(element('summary','Send a project update'));
   const message=field(compose,'Message','textarea');message.maxLength=2000;
   const link=field(compose,'GitHub repository (optional)');link.type='url';link.placeholder='https://github.com/owner/repository';
   const channel=field(compose,'Send to','select');
   [['portal','Customer portal'],['email','Branded email'],['both','Portal and branded email']].forEach(([v,t])=>channel.add(new Option(t,v)));
   button(compose,'Send update',async()=>{
     if(!message.value.trim())throw new Error('Enter a message.');
     if(firstInstallment && channel.value!=='portal' && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(link.value.trim())){
       return sendDemo(link.value.trim(),message.value.trim());
     }
     await advance('message',{message:message.value.trim(),link:link.value.trim(),delivery:channel.value});
   });
   history.before(compose);
   const notes=element('details');notes.append(element('summary','Customer demo notes · '+(p.system_demo_notes||[]).length));
   for(const n of [...p.system_demo_notes||[]].sort((a,b)=>b.created_at.localeCompare(a.created_at))){
     const review=p.system_updates.find(u=>u.id===n.demo_id);
     const row=element('section',null,'demo-note');row.append(element('strong',review?.body.split(' ready for customer review')[0]||'Demo review'),element('small',new Date(n.created_at).toLocaleString()),element('p',n.body));notes.append(row);
   }
   if(!p.system_demo_notes?.length)notes.append(element('p','No demo notes yet.'));
   history.before(notes);
   for(const section of [compose,notes,history]){
     section.classList.add('project-section');
     const body=element('div',null,'project-section-body');
     body.append(...Array.from(section.children).slice(1));section.append(body);
   }
   if(p.demo){
     const emails=element('button','Practice email history');emails.type='button';
     emails.onclick=()=>{management.open=false;showPracticeEmails(p,trigger);};actions.prepend(emails);
     button(actions,'Reset practice project',async()=>{
       management.open=false;trigger.focus();
       if(await confirmProjectAction('Reset practice project?',p.title+' will return to onboarding and its practice updates will be cleared.','Reset project',true))await advance('reset');
     });
   }
   if(p.demo)actions.insertBefore(actions.lastChild,actions.querySelector('[data-operation=delete]'));
   panel.append(card);
 }
 panel.append(pageNavigation('Project pages',page,offset+rows.length<count,async destination=>{
   await renderSystemProjects(db,destination,archived);
   document.querySelector('#contentArea h1')?.scrollIntoView();
 }));
}
