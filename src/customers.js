import {addFullScaleBrief} from './full-scale-brief.js';
import {pageNavigation} from './pagination.js';
export const money = cents => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
export const date = value => new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeZone:'America/New_York'}).format(new Date(value));
export const marketing = o => ['growth-foundation','full-scale'].includes(o.offer);
export const listingStatus = stage => stage>=4 ? 'Live on Discover' : stage>=2 ? 'Ad approved' : 'Ad received';

function append(parent,tag,text){
  const node=document.createElement(tag);
  node.textContent=text;
  parent.append(node);
  return node;
}

export async function renderCustomers(db){
  const area=document.getElementById('contentArea');
  area.innerHTML='<section class="table-card"><div class="table-head"><h2>Customers</h2></div><div class="detail-body"><label>Find a customer<input type="search" placeholder="Name, email, or business"></label><p role="status">Loading purchase history…</p><div class="customer-list"></div></div></section>';
  const status=area.querySelector('[role=status]');
  const list=area.querySelector('.customer-list');
  const search=area.querySelector('input');
  const customers=new Map();
  for(let offset=0; ;offset+=500){
    const {data,error}=await db.rpc('store_customer_purchases').order('created_at',{ascending:false}).order('id').range(offset,offset+499);
    if(!list.isConnected)return;
    if(error){status.textContent='Unable to load customer history. Use Refresh to try again.';return;}
    for(const order of data){
      const key=order.email.trim().toLowerCase();
      if(!customers.has(key))customers.set(key,[]);
      customers.get(key).push(order);
    }
    if(data.length<500)break;
  }
  let page=0;
  function show(){
    list.replaceChildren();
    const term=search.value.trim().toLowerCase();
    const matches=[...customers].filter(([email,orders])=>orders.some(o=>[email,o.buyer_name,o.business_name].join(' ').toLowerCase().includes(term)));
    for(const [email,orders] of matches.slice(page*10,(page+1)*10)){
      const first=orders[0];
      const detail=document.createElement('details');
      detail.className='info-box';
      append(detail,'summary',first.buyer_name+' · '+orders.length+(orders.length===1?' purchase':' purchases'));
      const link=append(detail,'a',email);
      link.href='mailto:'+encodeURIComponent(email);
      for(const o of orders){
        const row=append(detail,'div','');
        row.className='customer-order';
        append(row,'strong',o.title);
        append(row,'p',[date(o.created_at),money(o.amount_paid)+' paid',marketing(o)?'Purchased':o.offer.startsWith('discover')?listingStatus(o.stage):o.stages[o.stage-1]].join(' · '));
        const contact=[o.business_name,o.contact_phone,Object.values(o.shipping?.address||{}).filter(Boolean).join(', ')].filter(Boolean);
        if(contact.length)append(row,'p',contact.join(' · '));
        if(o.contract_ends_at)append(row,'p','Contract ends '+date(o.contract_ends_at));
        addFullScaleBrief(row,db,o);
      }
      list.append(detail);
    }
    status.textContent=list.childElementCount?'':term?'No matching customers.':'Customers appear here after a paid online purchase.';
    list.append(pageNavigation('Customer pages',page,matches.length>(page+1)*10,n=>{page=n;show();}));
  }
  search.oninput=()=>{page=0;show();};
  show();
}
