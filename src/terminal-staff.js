export async function renderStaffAccess(root, request) {
  root.innerHTML = `<h2>Terminal staff</h2>
    <form class="panel" id="terminal-invite">
      <label>Business <select name="business" required></select></label>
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
  business.replaceChildren(new Option('Choose a business', ''), new Option('Add a new business…', newBusiness), ...tenants.map(t => new Option(t.name, t.id)));
  function updateLocations() {
    const creating = business.value === newBusiness;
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
    if (!id || id === newBusiness) return;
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
  business.onchange = () => { updateLocations(); void loadDevices(); };
  updateLocations();
  if (!tenants.length) { business.value = newBusiness; updateLocations(); }
  form.onsubmit = async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const creating = business.value === newBusiness;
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
        business.add(new Option(saved.name, saved.id));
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
