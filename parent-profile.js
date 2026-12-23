// Parent Mode: child profile and practical preference notes.
(() => {
  const KEY = 'littleStepsChildProfileV1';
  const $ = id => document.getElementById(id);
  function readProfile() {
    return {
      name: $('profileName').value.trim(),
      communication: $('profileCommunication').value,
      choices: $('profileChoices').value.trim(),
      avoid: $('profileAvoid').value.trim(),
      notes: $('profileNotes').value.trim(),
      supports: [...document.querySelectorAll('#profileSupports input:checked')].map(x => x.value),
      updatedAt: new Date().toISOString()
    };
  }
  function loadProfile() {
    let data;
    try { data = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { data = null; }
    if (!data || typeof data !== 'object') return;
    $('profileName').value = data.name || '';
    $('profileCommunication').value = data.communication || '';
    $('profileChoices').value = data.choices || '';
    $('profileAvoid').value = data.avoid || '';
    $('profileNotes').value = data.notes || '';
    const chosen = new Set(Array.isArray(data.supports) ? data.supports : []);
    document.querySelectorAll('#profileSupports input').forEach(x => { x.checked = chosen.has(x.value); });
    $('profileStatus').textContent = 'Your saved profile is ready to update.';
  }
  function saveProfile() {
    try {
      localStorage.setItem(KEY, JSON.stringify(readProfile()));
      $('profileStatus').textContent = 'Profile saved on this device. You can update it whenever preferences change.';
    } catch {
      $('profileStatus').textContent = 'This browser could not save the profile. Check available storage and try again.';
    }
  }
  function exportProfile() {
    const data = JSON.stringify(readProfile(), null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = 'little-steps-child-profile.json';
    document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    $('profileStatus').textContent = 'A profile copy was prepared. Keep the exported file somewhere private.';
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (!$('parentProfileScreen')) return;
    loadProfile();
    $('saveChildProfile').addEventListener('click', saveProfile);
    $('exportChildProfile').addEventListener('click', exportProfile);
  });
})();
