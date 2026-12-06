import {pageNavigation} from './pagination.js';
import {element,field,money,tracker,updateProject,billing,isMidpoint,reviewLabel} from './project-tracker.js';

export async function renderSystemProjects(db,page=0){
 const panel=element('section');panel.append(element('h1','System projects'));
 document.getElementById('contentArea').replaceChildren(panel);
 const pageSize=3;
 const rows=[];
 {
   const offset=page*pageSize;
   const {data,error}=await db.from('system_projects').select('*,store_orders(business_name,buyer_name,email,contact_phone),system_updates(*)')
     .order('demo',{ascending:true}).order('id').range(offset,offset+pageSize);
   if(!panel.isConnected)return;
   if(error){panel.append(element('p','Project tracker unavailable. Refresh to retry.'));return;}
   rows.push(...data);
 }
 for(const p of rows.slice(0,pageSize)){
   const {card,next,status,button,history}=tracker(p,p.system_updates);
   const refresh=()=>renderSystemProjects(db,page);
   async function advance(action,options){await updateProject(db,p,action,options);await refresh();}
   const heading=card.querySelector('h2');
   if(p.demo){
     heading.after(element('p','Practice mode · Payments and email are simulated.'));
   }else{
     const order=p.store_orders;
     heading.textContent=order.business_name || p.title;
     const identity=element('header',null,'project-identity');
     heading.replaceWith(identity);identity.append(heading);
     if(order.buyer_name)identity.append(element('p',order.buyer_name,'project-customer'));
     const contact=element('div',null,'project-contact');
     if(order.email){const email=element('a',order.email);email.href='mailto:'+encodeURIComponent(order.email);contact.append(email);}
     if(order.contact_phone)contact.append(element('span',order.contact_phone));
     if(order.business_name)contact.append(element('span',p.title));
     identity.append(contact);
   }
   if(p.follow_up_due)next.append(element('strong','Personal follow-up due · Contact the customer about this outstanding step.'));
   if(p.step===1)button(next,'Start onboarding',()=>advance('start'));
   if(p.step===2)button(next,'Start build',()=>advance('build'));
   if(p.step===3){
     const preview=field(next,reviewLabel(p)+' URL');preview.type='url';preview.placeholder='https://…';preview.value=(p.approved_reviews===0?p.preview_url:'') || (p.demo?'https://reimagebs.com':'');
     button(next,reviewLabel(p)==='Final approval'?'Send website for final approval':'Send '+reviewLabel(p).toLowerCase()+' to customer',()=>advance('review',{link:preview.value.trim()}));
   }
   if(p.step===4 && p.demo){
     button(next,'Simulate customer approval',()=>advance('approve'));
     button(next,'Simulate revision request',()=>advance('revise',{message:'Please update the homepage headline.'}));
   }
   if(p.step===5 && (p.charge_authorized || p.demo)){
     button(next,isMidpoint(p)?'Charge saved card · Second payment':'Charge saved card · Final payment',async()=>{
       const quote=p.demo?{total:p.setup_plan==='40-30-30'?Math.round(p.balance_cents/2):p.balance_cents}:await billing(db,p,'quote');
       if(quote.paid)return refresh();
       if(!confirm('Charge '+money(quote.total)+' to '+(p.demo?'the practice card (simulation only)?':'the customer’s authorized deposit card for this installment?')))return;
       if(p.demo)return advance(isMidpoint(p)?'practice_midpoint':'practice_pay');
       const result=await billing(db,p,'charge',quote.total);
       if(result.paid)return refresh();status.textContent=result.message || 'Awaiting payment confirmation.';
     });
   }else if(p.step===5)next.append(element('p','The customer chose to pay the balance themselves.'));
   if(p.step===5 && !p.demo)button(next,'Check payment status',async()=>{const r=await billing(db,p,'sync');if(r.paid)await refresh();else status.textContent='Awaiting installment payment.';});
   if(p.step===6){
     const live=field(next,'Live website address');live.type='url';live.placeholder='https://your-business.com';
     button(next,'Confirm domain connected and launch',async()=>{
       if(p.demo)return advance('practice_launch');
       if(!live.value.trim() || !live.checkValidity() || !live.value.startsWith('https://'))throw new Error('Enter the live HTTPS website address.');
       if(confirm('Confirm the website is live on the customer’s domain?')){await billing(db,p,'launch',undefined,live.value.trim());await refresh();}
     });
   }
   const compose=element('details');compose.append(element('summary','Send a project update'));
   const message=field(compose,'Message','textarea');message.maxLength=2000;
   const link=field(compose,'GitHub repository (optional)');link.type='url';link.placeholder='https://github.com/owner/repository';
   const channel=field(compose,'Send to','select');
   [['portal','Customer portal'],['email','Branded email'],['both','Portal and branded email']].forEach(([v,t])=>channel.add(new Option(t,v)));
   button(compose,'Send update',async()=>{
     if(!message.value.trim())throw new Error('Enter a message.');
     await advance('message',{message:message.value.trim(),link:link.value.trim(),delivery:channel.value});
   });
   history.before(compose);
   if(p.demo){
     for(const event of p.system_updates.filter(e=>e.channel!=='portal')){
       const preview=element('details');preview.append(element('summary','Preview practice email'));
       const logo=element('img');logo.src='https://reimagebs.com/assets/reimage-email-logo.png';logo.alt='RE IMAGE';logo.width=96;
       preview.append(logo,element('h3',p.title),element('p',event.body));if(event.repo_url)preview.append(element('p',event.repo_url));
       card.append(preview);
     }
     button(card,'Reset practice project',()=>confirm('Reset this practice project and clear its practice updates?') && advance('reset'));
   }
   panel.append(card);
 }
 panel.append(pageNavigation('Project pages',page,rows.length>pageSize,async destination=>{
   await renderSystemProjects(db,destination);
   document.querySelector('#contentArea h1')?.scrollIntoView();
 }));
}
