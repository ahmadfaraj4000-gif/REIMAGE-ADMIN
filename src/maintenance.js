import {element} from './project-tracker.js';
import {pageNavigation} from './pagination.js';

const statuses=['Open','In progress','Resolved'];
export async function renderMaintenance(db,filter='Open',page=0){
 const panel=element('section',null,'maintenance-admin');
 document.getElementById('contentArea').replaceChildren(panel);
 panel.append(element('h1','Maintenance requests'));
 const filters=element('nav',null,'maintenance-filters');filters.setAttribute('aria-label','Filter maintenance requests');
 for(const value of [...statuses,'All']){
   const b=element('button',value,'btn btn-light');b.type='button';b.setAttribute('aria-pressed',String(value===filter));b.onclick=()=>renderMaintenance(db,value);filters.append(b);
 }
 const list=element('div',null,'maintenance-results'),notice=element('p');notice.setAttribute('role','status');panel.append(filters,notice,list);
 const size=10;
 let query=db.from('system_maintenance_requests').select('id,category,description,status,created_at,system_projects!inner(title,store_orders!inner(business_name,buyer_name,email))');
 if(filter!=='All')query=query.eq('status',filter);
 const {data,error}=await query.order('created_at',{ascending:false}).order('id').range(page*size,(page+1)*size);
 if(!panel.isConnected)return;
 if(error){notice.textContent='Maintenance requests could not be loaded. Refresh to retry.';return;}
 if(!data.length){if(page)return renderMaintenance(db,filter,page-1);notice.textContent='No requests in this view.';}
 for(const r of data.slice(0,size)){
   const p=r.system_projects,o=p.store_orders,card=element('article',null,'maintenance-admin-ticket');
   const header=element('header'),name=element('div');name.append(element('h2',o.business_name||p.title),element('p',[o.buyer_name,o.email,p.title].filter(Boolean).join(' · ')));
   header.append(name,element('span',r.status,'project-plan'));card.append(header,element('h3',r.category),element('p',r.description,'maintenance-description'),element('small',new Date(r.created_at).toLocaleString()));
   const actions=element('div',null,'maintenance-actions');card.append(actions);
   const options=r.status==='Open'?[['Mark resolved','Resolved'],['Start work','In progress']]:r.status==='In progress'?[['Mark resolved','Resolved']]:[['Reopen request','Open']];
   for(const [label,value] of options){
     const b=element('button',label,value==='Resolved'?'btn btn-primary':'btn btn-light');b.type='button';
     b.onclick=async()=>{
       for(const el of actions.children)el.disabled=true;
       const {error}=await db.rpc('system_maintenance_status',{request_id:r.id,previous:r.status,next_status:value});
       if(error){notice.textContent='This request could not be updated. Refresh to check its current status.';for(const el of actions.children)el.disabled=false;return;}
       await renderMaintenance(db,filter,page);
     };actions.append(b);
   }
   list.append(card);
 }
 panel.append(pageNavigation('Maintenance request pages',page,data.length>size,n=>renderMaintenance(db,filter,n)));
}
