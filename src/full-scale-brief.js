function add(parent, tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  parent.append(node);
  return node;
}

export function addFullScaleBrief(parent, db, order) {
  if (!['growth-foundation', 'full-scale'].includes(order.offer)) return;
  const brief = add(parent, 'details');
  brief.className = 'full-scale-brief';
  add(brief, 'summary', 'Business, filming & marketing details');
  const body = add(brief, 'div');
  body.setAttribute('aria-live', 'polite');
  let loaded = false;
  brief.ontoggle = async () => {
    if (!brief.open || loaded) return;
    loaded = true;
    body.textContent = 'Loading details…';
    const { data, error } = await db.rpc('full_scale_brief', { order_key: order.id });
    if (error?.code === 'PGRST202') {
      body.textContent = 'Intake storage is not available yet.';
      loaded = false;
      return;
    }
    if (error) {
      body.textContent = 'Unable to load details. Close and reopen to retry.';
      loaded = false;
      return;
    }
    if (!data) {
      body.textContent = 'No intake was recorded for this purchase.';
      return;
    }
    body.replaceChildren();
    function section(title, fields) {
      const panel = add(body, 'details');
      add(panel, 'summary', title);
      const list = add(panel, 'dl');
      for (const [label, value] of Object.entries(fields)) {
        if (!value) continue;
        const row = add(list, 'div');
        add(row, 'dt', label);
        const text = Array.isArray(value) ? value.join(' · ') : value;
        const cell = add(row, 'dd');
        if (label.includes('phone')) add(cell, 'a', text).href = 'tel:' + text.replace(/[^+0-9]/g, '');
        else if (label === 'Email') add(cell, 'a', text).href = 'mailto:' + encodeURIComponent(text);
        else cell.textContent = text;
      }
      return panel;
    }
    section('Business information', {
      'Business name': data.business,
      'Primary contact': data.name,
      'Primary phone': data.phone,
      Email: data.email,
      Industry: data.industry,
      Website: data.website,
      'Social media': data.social,
    });
    section('Filming details', {
      Location: data.location,
      'Suite or unit': data.suite,
      'Preferred days': data.days,
      'Preferred time': data.time,
      'On-site contact': data.sameContact ? data.name + ' (primary)' : data.siteName,
      'On-site phone': data.sameContact ? data.phone : data.sitePhone,
      'On camera': data.talent,
    }).open = true;
    section('Marketing preferences', {
      Goals: data.goals,
      'Ideal customer': data.audience,
      'Target areas': data.areas,
      'Promote first': data.promote,
      'What sets them apart': data.difference,
      'Promotions and events': data.events,
      'Additional information': data.notes,
    });
    if (data.authorizedAt)
      add(
        body,
        'p',
        'Six months of weekly payments authorized · ' + new Date(data.authorizedAt).toLocaleString(),
      );
  };
}
