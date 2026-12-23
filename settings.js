(() => {
  const KEY = 'littleStepsComfortSettingsV1';
  const defaults = { reduceMotion: false, largeText: false, contrast: false, voiceVolume: 70 };
  let settings = { ...defaults };
  try { settings = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const $ = id => document.getElementById(id);
  function apply() {
    document.body.classList.toggle('ls-reduce-motion', !!settings.reduceMotion);
    document.body.classList.toggle('ls-large-text', !!settings.largeText);
    document.body.classList.toggle('ls-high-contrast', !!settings.contrast);
    if ($('settingReduceMotion')) $('settingReduceMotion').checked = !!settings.reduceMotion;
    if ($('settingLargeText')) $('settingLargeText').checked = !!settings.largeText;
    if ($('settingContrast')) $('settingContrast').checked = !!settings.contrast;
    if ($('settingVoiceVolume')) $('settingVoiceVolume').value = settings.voiceVolume;
    if ($('settingVoiceValue')) $('settingVoiceValue').textContent = `${settings.voiceVolume}%`;
    window.LittleStepsComfort = { ...settings };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch {}
    apply();
    if ($('settingsStatus')) $('settingsStatus').textContent = 'Your choices are saved on this device.';
  }
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    [['settingReduceMotion','reduceMotion'],['settingLargeText','largeText'],['settingContrast','contrast']].forEach(([id,key]) => {
      $(id)?.addEventListener('change', e => { settings[key] = e.target.checked; save(); });
    });
    $('settingVoiceVolume')?.addEventListener('input', e => { settings.voiceVolume = Number(e.target.value); apply(); });
    $('settingVoiceVolume')?.addEventListener('change', save);
    $('settingsReset')?.addEventListener('click', () => { settings = { ...defaults }; save(); });
  });
})();
