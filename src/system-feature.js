// An online order follows Stripe's paid term. Custom agreements use their signed end date.
export async function renderSystemFeature(container, db, businessId) {
  if (!container || !businessId) return;
  const [orders, feature] = await Promise.all([
    db.from('store_orders').select('id,title,email,created_at').in('offer',['foundation','business-hub','operations']).order('created_at',{ascending:false}),
    db.from('store_system_features').select('order_id,contract_end').eq('business_id', businessId).maybeSingle()
  ]);
  if (orders.error || feature.error) {
    container.textContent = 'Unable to load the system contract placement.';
    return;
  }
  container.innerHTML = '<form class="marketplace-mini-form"><label>System contract<select></select></label><label hidden>Last day of contract<input class="input" type="date"></label><button class="btn btn-primary">Save placement</button><p role="status"></p></form>';
  const form = container.querySelector('form');
  const select = form.querySelector('select');
  const date = form.querySelector('input');
  select.add(new Option('No system placement',''));
  select.add(new Option('Enterprise or offline contract','manual'));
  for (const o of orders.data) select.add(new Option(o.title+' · '+o.email+' · '+o.created_at.slice(0,10),o.id));
  select.value = feature.data?.order_id || (feature.data?.contract_end ? 'manual' : '');
  date.value = feature.data?.contract_end || '';
  function toggleDate(){
    date.parentElement.hidden = select.value !== 'manual';
    date.required = select.value === 'manual';
  }
  select.onchange = toggleDate;
  toggleDate();
  form.onsubmit = async event => {
    event.preventDefault();
    const button=form.querySelector('button');
    button.disabled=true;
    try {
      const table=db.from('store_system_features');
      const result=select.value ? await table.upsert({business_id:businessId,order_id:select.value==='manual'?null:select.value,contract_end:select.value==='manual'?date.value:null}) : await table.delete().eq('business_id',businessId);
      form.querySelector('[role=status]').textContent=result.error ? result.error.message : 'Placement saved.';
    } finally {button.disabled=false;}
  };
}
