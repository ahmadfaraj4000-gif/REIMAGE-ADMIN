async function clientDirectory(db, table, columns, key) {
  const rows = [];
  for (let offset = 0; ; offset += 500) {
    let query = db.from(table).select(columns).order(key);
    if (table !== 'crm_clients') query = query.not('customer_id', 'is', null);
    const {data, error} = await query.range(offset, offset + 499);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 500) return rows;
  }
}

export async function renderStaffAccess(root, request, db) {
  root.innerHTML = `<h2>Terminal staff</h2>
    <form class="panel" id="terminal-invite">
      <label>Business <select name="business" required></select></label>
      <p id="directory-status" role="status"></p>
      <label id="new-business-field" hidden>Business name <input class="input" name="businessName" minlength="2" maxlength="100" placeholder="e.g. Lunchbox"></label>
      <label>Staff email <input class="input" type="email" name="email" required></label>
      <label>Role <select name="role"><option value="cashier">Cashier</option><option value="manager">Manager</option><option value="owner">Owner</option></select></label>
      <label>Location <select name="location" required></select></label>
      <button class="btn btn-primary" disabled>Invite staff</button>
      <p role="status" aria-live="polite"></p>
    </form><section aria-label="Registered terminals" id="terminal-devices"></section>`;
  const form = root.querySelector('form');
  const {business, location, email, role} = form.elements;
  const button = form.querySelector('button');
  const status = form.querySelector('[role=status]');
  const tenants = (await request('/v1/admin/tenants')).filter(t => t.active);
  const newBusiness = '+new';
  const nameField = form.querySelector('#new-business-field');
  const nameInput = form.elements.businessName;
  const terminalGroup = document.createElement('optgroup');
  terminalGroup.label = 'Existing Terminal businesses';
  terminalGroup.append(...tenants.map(t => new Option(t.name, t.id)));
  const clientGroup = document.createElement('optgroup');
  clientGroup.label = 'Existing portal clients';
  const clients = new Map();
  business.replaceChildren(new Option('Choose a business', ''), clientGroup, terminalGroup, new Option('Add a new business…', newBusiness));
  const directoryStatus = form.querySelector('#directory-status');
  directoryStatus.textContent = 'Loading portal clients…';
  const results = await Promise.allSettled([
    clientDirectory(db, 'crm_clients', 'business_name,email', 'crm_id'),
    clientDirectory(db, 'store_orders', 'business_name,buyer_name,email', 'id'),
    clientDirectory(db, 'start_requests', 'business_name,first_name,last_name,email', 'id')
  ]);
  const contacts = new Map();
  for (const result of results) {
    if (result.status !== 'fulfilled') continue;
    for (const row of result.value) {
      const address = (row.email || '').trim();
      const name = (row.business_name || row.buyer_name || [row.first_name,row.last_name].filter(Boolean).join(' ') || address).trim();
      if (name) contacts.set(JSON.stringify([name.toLowerCase(),address.toLowerCase()]), {name,address});
    }
  }
  for (const contact of [...contacts.values()].sort((a,b) => a.name.localeCompare(b.name))) {
    const key = '+client-' + clients.size;
    clients.set(key, contact);
    clientGroup.append(new Option([contact.name,contact.address].filter(Boolean).join(' · '), key));
  }
  directoryStatus.textContent = results.some(r => r.status === 'rejected') ? 'Some client records could not be loaded. Refresh to try again.' : '';
  function updateLocations() {
    const creating = business.value === newBusiness || clients.has(business.value);
    nameField.hidden = !creating;
    nameInput.required = creating;
    const selected = tenants.find(t => t.id === business.value);
    location.replaceChildren(...(selected?.locations || []).map(l => new Option(l.name, l.id)));
    if (creating) location.add(new Option('Main location', 'main'));
    button.disabled = !location.value;
    status.textContent = selected && !location.value ? 'Configure a location for this business first.' : '';
  }
  const devices = root.querySelector('#terminal-devices');
  async function loadDevices() {
    const id = business.value;
    devices.replaceChildren();
    if (!id || id === newBusiness || clients.has(id)) return;
    const endpoint = '/v1/admin/tenants/' + encodeURIComponent(id) + '/devices';
    try {
      const rows = await request(endpoint);
      if (id !== business.value || !devices.isConnected) return;
      const title = document.createElement('h3');
      title.textContent = 'Registered iPads and terminals';
      devices.replaceChildren(title);
      if (!rows.length) devices.append('No terminals registered yet.');
      for (const device of rows) {
        const row = document.createElement('p');
        row.append(device.name + ' · ' + device.locationId + ' · ' + device.id + ' ');
        if (device.active) row.append('Approved');
        else {
          const approve = document.createElement('button');
          approve.type = 'button';
          approve.className = 'btn btn-light';
          approve.textContent = 'Approve device';
          approve.onclick = async () => {
            approve.disabled = true;
            try {
              await request(endpoint, {id: device.id, active: true});
              if (id === business.value) await loadDevices();
            } catch (error) {
              if (id === business.value) status.textContent = error.message;
              approve.disabled = false;
            }
          };
          row.append(approve);
        }
        devices.append(row);
      }
    } catch (error) {
      if (id === business.value) devices.textContent = error.message;
    }
  }
  business.onchange = () => {
    const contact = clients.get(business.value);
    nameInput.value = contact?.name || '';
    email.value = contact?.address || '';
    updateLocations();
    void loadDevices();
  };
  updateLocations();
  if (!tenants.length && !clients.size) { business.value = newBusiness; updateLocations(); }
  form.onsubmit = async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const creating = business.value === newBusiness || clients.has(business.value);
    const name = creating ? nameInput.value.trim() : business.selectedOptions[0].text;
    if (creating && name.length < 2) {
      status.textContent = 'Enter a business name of at least two characters.';
      nameInput.focus();
      return;
    }
    if (creating && tenants.some(t => t.name.trim().toLowerCase() === name.toLowerCase())) {
      status.textContent = 'This business already exists. Select it from the Business list.';
      return;
    }
    const address = email.value.trim();
    const payload = {email: address, role: role.value, locationIds: [location.value], active: true};
    for (const input of form.elements) input.disabled = true;
    status.textContent = 'Saving staff access…';
    let created = false;
    try {
      if (creating) {
        const id = crypto.randomUUID();
        // Reserve an unreachable origin until the merchant's website is configured.
        const origin = 'https://' + id + '.invalid';
        const saved = await request('/v1/admin/tenants', {
          id, name, active: true, posUrl: origin, allowedOrigins: [origin],
          locations: [{id: 'main', name: 'Main location', stripeLocationId: '', readerSerials: []}],
          adapter: {kind: 'https'}
        });
        tenants.push(saved);
        terminalGroup.append(new Option(saved.name, saved.id));
        business.value = saved.id;
        updateLocations();
        button.disabled = true;
        nameInput.value = '';
        created = true;
      }
      await request('/v1/admin/tenants/' + encodeURIComponent(business.value) + '/members', payload);
      status.textContent = `Access saved for ${address} at ${name}. New users receive a sign-in invitation by email.`;
      email.value = '';
    } catch (error) {
      status.textContent = (created ? 'Business created. Retry Invite staff for this business. ' : '') + error.message;
    } finally {
      for (const input of form.elements) input.disabled = false;
    }
  };
}
