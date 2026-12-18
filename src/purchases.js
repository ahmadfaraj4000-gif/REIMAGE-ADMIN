import {addFullScaleBrief} from './full-scale-brief.js';
import {pageNavigation} from './pagination.js';
import { date, money, marketing, listingStatus } from './customers.js';
export async function renderPurchases(db,page=0) {
  const area = document.getElementById('contentArea');
  area.innerHTML = '<section class="table-card"><div class="table-head"><h2>Online purchases</h2></div><div class="detail-body" aria-live="polite">Loading purchases…</div></section>';
  const body = area.querySelector('.detail-body');
  const size=10,offset=page*size;
  let orders=[];
  {
    const {data,error}=await db.from('store_orders').select('*,store_history(stage,note,changed_at)').order('created_at',{ascending:false}).order('id').range(offset,offset+size);
    if(!body.isConnected)return;
    if(error){body.textContent=error.message;return;}
    orders=data;
  }
  body.textContent = orders.length ? '' : 'Paid purchases will appear here.';
  for (const order of orders.slice(0,size)) {
    const form = document.createElement('form');
    form.className = 'info-box';
    form.innerHTML = '<h3></h3><p></p><p class="delivery"></p><ol class="purchase-progress"></ol><label>Project stage<select></select></label><label>Customer update<textarea maxlength="2000"></textarea></label><button class="btn btn-primary">Save progress</button><span role="status"></span>';
    form.querySelector('h3').textContent = order.title;
    form.querySelector('p').textContent = [order.buyer_name,order.email,order.business_name,order.subscription_status].filter(Boolean).join(' · ');
    const address = order.shipping?.address;
    if(address) form.querySelector('.delivery').textContent = Object.values(address).filter(Boolean).join(', ');
    const receipt = document.createElement('p');
    receipt.textContent = date(order.created_at)+' · '+money(order.amount_paid)+' paid';
    form.querySelector('.delivery').before(receipt);
    if(order.stages[0]==='System project tracker'){
      form.querySelectorAll('ol,label,button,[role=status]').forEach(el=>el.remove());
      const link=document.createElement('a');link.href='/?view=projects';link.textContent='Open system projects';form.append(link);body.append(form);continue;
    }
    if(marketing(order)){
      addFullScaleBrief(form,db,order);
      if(order.contract_ends_at) receipt.textContent+=' · Contract ends '+date(order.contract_ends_at);
      form.querySelectorAll('ol,label,button,[role=status]').forEach(el=>el.remove());
      body.append(form);
      continue;
    }
    const discover=order.offer.startsWith('discover');
    if(discover) receipt.textContent+=' · '+listingStatus(order.stage);
    const select = form.querySelector('select');
    order.stages.forEach((label,i) => {
      const li = document.createElement('li'); li.textContent = label;
      if (i+1 <= order.stage) li.className = 'done';
      if (i+1 === order.stage) li.setAttribute('aria-current','step');
      form.querySelector('ol').append(li);
      if(discover && (i===2 || (order.stage>=2 && i+1!==order.stage)))return;
      if((order.stage > 1 || i < 2) && !(order.offer.startsWith('discover') && i===3 && order.stage<4)) select.add(new Option(discover?listingStatus(i+1):label,String(i+1)));
    });
    if(discover && order.stage===3)select.add(new Option('Ad approved','3'));
    select.value = String(order.stage);
    const note = form.querySelector('textarea'); note.value = order.note;
    if(order.stage === 1) { select.value = '2'; form.querySelector('button').textContent = 'Approve purchase'; }
    form.onsubmit = async e => {
      e.preventDefault();
      form.querySelector('button').disabled = true;
      const {error} = await db.rpc('store_update_progress',{order_id:order.id,previous_update:order.updated_at,next_stage:Number(select.value),customer_note:note.value});
      if (error) { form.querySelector('[role=status]').textContent = error.message; form.querySelector('button').disabled = false; }
      else if(body.isConnected) await renderPurchases(db,page);
    };
    if(order.offer.startsWith('discover') && order.stage>=2 && order.stage<4){
      const details=document.createElement('p');
      details.textContent=[order.listing_url,order.business_location,order.listing_description].filter(Boolean).join(' · ');
      form.append(details);
      const listing=document.createElement('select');listing.setAttribute('aria-label','Listing to feature');
      listing.add(new Option('Create a listing from this purchase',''));
      const matches=await db.from('marketplace_business_categories').select('business_id,marketplace_businesses(name,status)').eq('category_id',order.category_id);
      for(const match of matches.data||[]) if(match.marketplace_businesses?.status==='published') listing.add(new Option(match.marketplace_businesses.name,match.business_id));
      const publish=document.createElement('button');publish.type='button';publish.className='btn btn-primary';publish.textContent='Publish on Discover';
      publish.onclick=async()=>{
        publish.disabled=true;
        const result=await db.rpc('store_prepare_listing',{order_key:order.id,business_key:listing.value||null});
        if(result.error){ form.querySelector('[role=status]').textContent=result.error.message;publish.disabled=false;return; }

        if(body.isConnected) await renderPurchases(db,page);
      };
      form.append(listing,publish);
    }
    const history=document.createElement('details');
    const summary=document.createElement('summary');summary.textContent='Progress history';history.append(summary);
    const events=[...(order.store_history||[])].sort((a,b)=>a.changed_at.localeCompare(b.changed_at));
    for(const event of events){
      const line=document.createElement('p');
      line.textContent=[order.stages[event.stage-1],new Date(event.changed_at).toLocaleString(),event.note].filter(Boolean).join(' · ');
      history.append(line);
    }
    if(discover){
      form.querySelector('ol').remove();
      if(order.stage>=2) form.querySelector('select').closest('label').hidden=true;
    } else form.append(history);
    body.append(form);
  }
  body.append(pageNavigation('Purchase pages',page,orders.length>size,n=>renderPurchases(db,n)));
}
