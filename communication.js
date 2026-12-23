/* Little Steps — child-friendly communication board */
(() => {
  const groups = {
    communicationFeelings: [
      ['😊','Happy'],['😢','Sad'],['😠','Angry'],['😟','Worried'],['😴','Tired'],['😵‍💫','Overwhelmed'],['😐','Not sure'],['💗','I feel okay']
    ],
    communicationNeeds: [
      ['🆘','Help me'],['⏸️','I need a break'],['🤫','Quiet please'],['🥤','I need a drink'],['🍎','I am hungry'],['🚻','Toilet please'],['🩹','Something hurts'],['🧸','Comfort please']
    ],
    communicationRequests: [
      ['✋','Please stop'],['🐢','More time'],['🔁','Show me again'],['🙅','No thank you'],['👍','Yes please'],['🤗','Can I have a hug?'],['🚶','Come with me'],['🏡','I want to go home']
    ]
  };
  let message = [];
  const $ = id => document.getElementById(id);
  function renderMessage() {
    const host = $('communicationMessage');
    if (!host) return;
    host.textContent = message.length ? message.map(item => `${item[0]} ${item[1]}`).join('  ·  ') : 'Your message will appear here.';
    $('communicationUndo').disabled = !message.length;
    $('communicationClear').disabled = !message.length;
    $('communicationSpeak').disabled = !message.length;
  }
  function addTile(hostId, item) {
    const host = $(hostId); if (!host) return;
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'communication-tile';
    button.innerHTML = `<span aria-hidden="true"></span><strong></strong>`;
    button.querySelector('span').textContent = item[0];
    button.querySelector('strong').textContent = item[1];
    button.setAttribute('aria-label', `Add ${item[1]} to my message`);
    button.addEventListener('click', () => {
      if (message.length < 6) message.push(item);
      renderMessage();
      $('communicationHint').textContent = `${item[1]} added. You can add another picture or say your message.`;
    });
    host.append(button);
  }
  function init() {
    if (!$('communicationScreen')) return;
    Object.entries(groups).forEach(([id, items]) => items.forEach(item => addTile(id, item)));
    $('communicationUndo').addEventListener('click', () => { message.pop(); renderMessage(); });
    $('communicationClear').addEventListener('click', () => { message = []; renderMessage(); $('communicationHint').textContent = 'Your message is cleared. You can start again whenever you like.'; });
    $('communicationSpeak').addEventListener('click', () => {
      if (!message.length) return;
      const words = message.map(item => item[1]).join('. ');
      if (typeof window.speak === 'function') window.speak(words);
      else if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(words); utterance.rate = 0.88; utterance.pitch = 1.06; window.speechSynthesis.speak(utterance); }
      $('communicationHint').textContent = 'Here is your message. A grown-up can listen and help.';
    });
    renderMessage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
