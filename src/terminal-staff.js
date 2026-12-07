export async function renderStaffAccess(root, request) {
  root.innerHTML = `<h2>Terminal staff</h2>
    <form class="panel" id="terminal-invite">
      <label>Business <select name="business" required></select></label>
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
  business.replaceChildren(new Option('Choose a business', ''), ...tenants.map(t => new Option(t.name, t.id)));
  function updateLocations() {
    const selected = tenants.find(t => t.id === business.value);
    location.replaceChildren(...(selected?.locations || []).map(l => new Option(l.name, l.id)));
    button.disabled = !location.value;
    status.textContent = selected && !location.value ? 'Configure a location for this business first.' : '';
  }
  const devices = root.querySelector('#terminal-devices');
  async function loadDevices() {
    const id = business.value;
    devices.replaceChildren();
    if (!id) return;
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
  if (!tenants.length) status.textContent = 'No active terminal businesses are configured.';
  form.onsubmit = async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const name = business.selectedOptions[0].text;
    const address = email.value.trim();
    const endpoint = '/v1/admin/tenants/' + encodeURIComponent(business.value) + '/members';
    const payload = {email: address, role: role.value, locationIds: [location.value], active: true};
    for (const input of form.elements) input.disabled = true;
    status.textContent = 'Saving staff access…';
    try {
      await request(endpoint, payload);
      status.textContent = `Access saved for ${address} at ${name}. New users receive a sign-in invitation by email.`;
      email.value = '';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      for (const input of form.elements) input.disabled = false;
    }
  };
}
