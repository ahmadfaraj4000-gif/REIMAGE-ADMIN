import {element,field,money} from './project-tracker.js';

export async function renderSystemDiscounts(db){
  const panel=element('section',null,'system-tracker');
  panel.append(element('h1','Systems discount codes'));
  document.getElementById('contentArea').replaceChildren(panel);
  const form=element('form'),offer=field(form,'System','select');
  form.onsubmit=e=>e.preventDefault();
  const mode=field(form,'Discount type','select');
  mode.add(new Option('Dollar amount off','dollars'));
  mode.add(new Option('Percentage off','percent'));
  mode.add(new Option('Set final setup price','final'));
  const price=field(form,'Amount off ($)');
  price.type='number';price.required=true;price.min='1.67';price.step='0.01';
  const expiry=field(form,'Valid through (Eastern time)');
  expiry.type='date';expiry.required=true;
  expiry.min=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const preview=element('p'),generate=element('button','Generate discount code'),status=element('p');
  status.setAttribute('role','status');generate.type='submit';generate.disabled=true;
  form.append(preview,generate,status);panel.append(form);
  const list=element('section');panel.append(list);
  const {data,error}=await db.functions.invoke('storefront/catalog',{method:'GET'});
  if(!panel.isConnected)return;
  if(error || !data?.offers){status.textContent='Unable to load Systems pricing. Refresh to retry.';return;}
  const catalog=data.offers;
  for(const sku of ['foundation','business-hub','operations']){
    offer.add(new Option(catalog[sku].title+' · '+money(catalog[sku].once),sku));
  }
  function discountedCents(){
    const list=catalog[offer.value].once;
    const units=Math.round(price.valueAsNumber*100);
    if(mode.value==='final')return units;
    const savings=mode.value==='percent'?Math.round(list*units/10000):units;
    return list-savings;
  }
  function update(){
    const regular=catalog[offer.value].once,minimum=167;
    const percentage=mode.value==='percent',finalPrice=mode.value==='final';
    price.labels[0].firstChild.textContent=percentage?'Percentage off (%)':finalPrice?'Final setup price before tax ($)':'Amount off ($)';
    price.min=finalPrice?'1.67':'0.01';
    price.max=percentage?'100':((regular-(finalPrice?1:minimum))/100).toFixed(2);
    const total=discountedCents();
    price.setCustomValidity('');
    if(price.value && (total<minimum || total>=regular)){
      price.setCustomValidity('Choose a discount that reduces the setup price and leaves at least $1.67 for the installments.');
    }
    preview.textContent='';
    if(price.validity.valid){
      const deposit=Math.round(total*.4),midpoint=Math.round(total*.3),balance=total-deposit;
      preview.textContent='Discount '+money(regular-total)+' · Setup before tax '+money(total)+' · Deposit '+money(deposit)+' · Balance '+money(balance)+' or '+money(midpoint)+' and '+money(balance-midpoint)+'. Applicable tax is added to each payment.';
    }
  }
  mode.onchange=()=>{price.value='';update();};
  offer.onchange=price.oninput=update;update();
  function showCode(row){
    const block=element('div',null,'project-event');
    const code=element('code',row.code),copy=element('button','Copy code');
    copy.type='button';copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(row.code);status.textContent='Code copied.';}
      catch{status.textContent='Select the displayed code to copy it.';}
    };
    block.append(element('strong',catalog[row.offer].title+' · '+money(row.setup_cents)),
      element('p','Valid through '+row.expires_on+' (Eastern time)'),code,copy);
    return block;
  }
  list.append(element('h2','Generated codes'));
  const saved=await db.from('system_discount_codes').select('code,offer,setup_cents,expires_on').order('created_at',{ascending:false}).limit(100);
  if(saved.error)status.textContent='Unable to load previously generated codes.';
  else for(const row of saved.data)list.append(showCode(row));
  generate.disabled=false;
  form.onsubmit=async e=>{
    e.preventDefault();update();if(generate.disabled || !form.reportValidity())return;
    generate.disabled=true;status.textContent='Generating code…';
    try{
      const {data:row,error}=await db.from('system_discount_codes').insert({
        offer:offer.value,setup_cents:discountedCents(),expires_on:expiry.value
      }).select('code,offer,setup_cents,expires_on').single();
      if(error)throw error;
      list.firstChild.after(showCode(row));status.textContent='Code generated. It is ready to use at checkout.';
    }catch{status.textContent='Unable to generate a code. Check the setup price and expiration date.';}
    finally{generate.disabled=false;}
  };
}
