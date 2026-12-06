import {pageNavigation} from './pagination.js';
import {element,field,money} from './project-tracker.js';

const modes={dollars:'Dollar amount off',percent:'Percentage off',final:'Set final price'};
const columns='code,offer,setup_cents,discount_kind,discount_units,expires_on';

function codeTitle(row,catalog){
  if(row.discount_kind==='dollars')return money(row.discount_units)+' off any system';
  if(row.discount_kind==='percent')return (row.discount_units/100)+'% off any system';
  if(row.discount_kind==='final')return money(row.discount_units)+' setup for any system';
  return catalog[row.offer].title+' · '+money(row.setup_cents);
}

export async function renderSystemDiscounts(db){
  const panel=element('section',null,'system-tracker discount-manager');
  panel.append(element('h1','Systems discount codes'),element('p','Each new code applies to any Systems setup.'));
  document.getElementById('contentArea').replaceChildren(panel);
  const form=element('form'),choices=element('fieldset');
  form.onsubmit=e=>e.preventDefault();
  choices.className='discount-types';choices.append(element('legend','Discount type'));
  for(const [value,title] of Object.entries(modes)){
    const label=element('label'),radio=element('input');
    radio.type='radio';radio.name='discountType';radio.value=value;radio.checked=value==='dollars';
    label.append(radio,element('span',title));choices.append(label);
  }
  form.append(choices);
  const fields=element('div',null,'discount-fields');form.append(fields);
  const price=field(fields,'Amount off ($)');
  price.required=true;price.type='text';price.inputMode='numeric';price.value='0.00';price.autocomplete='off';
  const expiry=field(fields,'Valid through (Eastern time)');
  expiry.type='date';expiry.required=true;
  expiry.min=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const preview=element('div',null,'discount-preview'),generate=element('button','Generate discount code'),status=element('p');
  status.setAttribute('role','status');generate.type='submit';generate.disabled=true;
  form.append(preview,generate,status);panel.append(form);
  const list=element('section');panel.append(list);
  const {data,error}=await db.functions.invoke('storefront/catalog',{method:'GET'});
  if(!panel.isConnected)return;
  if(error || !data?.offers){status.textContent='Unable to load Systems pricing. Refresh to retry.';return;}
  const catalog=data.offers;
  const systems=['foundation','business-hub','operations'].map(sku=>catalog[sku]);
  const kind=()=>form.elements.discountType.value;
  const units=()=>Math.round(Number(price.value)*100);
  function update(){
    const value=units(),mode=kind();
    price.setCustomValidity('');
    preview.replaceChildren();
    if(!price.value || !Number.isSafeInteger(value) || value<=0){
      price.setCustomValidity('Enter a discount greater than zero.');return;
    }
    const rows=[];
    for(const system of systems){
      const savings=mode==='percent'?Math.round(system.once*value/10000):value;
      const total=mode==='final'?value:system.once-savings;
      if(total<167 || total>=system.once){
        price.setCustomValidity('Choose an amount that leaves a discounted setup price of at least $1.67 on every system.');return;
      }
      const deposit=Math.round(total*.4),mid=Math.round(total*.3),balance=total-deposit;
      const row=element('div');
      row.append(element('strong',system.title+' · '+money(total)),element('small','Deposit '+money(deposit)+' · Balance '+money(balance)+' or '+money(mid)+' and '+money(balance-mid)));
      rows.push(row);
    }
    if(price.validity.valid)preview.append(element('h3','Setup before tax'),...rows);
  }
  choices.onchange=()=>{
    const percent=kind()==='percent';
    price.labels[0].firstChild.textContent=percent?'Percentage off (%)':kind()==='final'?'Final setup price ($)':'Amount off ($)';
    price.type=percent?'number':'text';price.inputMode=percent?'decimal':'numeric';
    price.min='0.01';price.max='100';price.step='0.01';price.value=percent?'':'0.00';update();
  };
  price.oninput=()=>{
    if(kind()!=='percent'){
      const digits=price.value.replace(/\D/g,'').replace(/^0+/,'') || '0';
      const padded=digits.padStart(3,'0');
      price.value=padded.slice(0,-2)+'.'+padded.slice(-2);
      price.setSelectionRange(price.value.length,price.value.length);
    }
    update();
  };
  price.onpaste=e=>{
    if(kind()==='percent')return;
    const pasted=e.clipboardData.getData('text').trim().replace(/^\$/,'').replaceAll(',','');
    if(!/^\d+\.\d{1,2}$/.test(pasted))return;
    e.preventDefault();price.value=Number(pasted).toFixed(2);price.oninput();
  };
  price.onfocus=()=>{if(kind()!=='percent' && price.value==='0.00')price.select();};
  price.onclick=()=>{
    if(kind()!=='percent' && price.selectionStart===price.selectionEnd)
      price.setSelectionRange(price.value.length,price.value.length);
  };
  update();
  function showCode(row){
    const block=element('div',null,'project-event'),code=element('code',row.code),copy=element('button','Copy code');
    copy.type='button';copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(row.code);status.textContent='Code copied.';}
      catch{status.textContent='Select the displayed code to copy it.';}
    };
    block.append(element('strong',codeTitle(row,catalog)),element('p','Valid through '+row.expires_on+' (Eastern time)'),code,copy);
    return block;
  }
  let listVersion=0;
  async function showCodes(page){
    const version=++listVersion,size=10;
    const saved=await db.from('system_discount_codes').select(columns).order('created_at',{ascending:false}).order('code').range(page*size,(page+1)*size);
    if(version!==listVersion || !list.isConnected)return;
    if(saved.error){status.textContent='Unable to load previously generated codes.';return;}
    list.replaceChildren(element('h2','Generated codes'),...saved.data.slice(0,size).map(showCode),pageNavigation('Discount code pages',page,saved.data.length>size,showCodes));
  }
  await showCodes(0);
  generate.disabled=false;
  form.onsubmit=async e=>{
    e.preventDefault();update();if(generate.disabled || !form.reportValidity())return;
    generate.disabled=true;status.textContent='Generating code…';
    try{
      const {data:row,error}=await db.from('system_discount_codes').insert({
        discount_kind:kind(),discount_units:units(),expires_on:expiry.value
      }).select(columns).single();
      if(error)throw error;
      await showCodes(0);status.textContent='Code generated. It is ready to use at checkout.';
    }catch{status.textContent='Unable to generate a code. Check the discount and expiration date.';}
    finally{generate.disabled=false;}
  };
}
