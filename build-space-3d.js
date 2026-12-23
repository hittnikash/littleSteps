/* Little Steps Build Space: optional layered depth presentation. */
(function(){
  const stage=document.getElementById('buildStage');
  const button=document.getElementById('build3DView');
  const wrap=document.getElementById('buildStageWrap');
  const hint=document.getElementById('buildViewHint');
  if(!stage||!button||!wrap)return;
  let enabled=false;
  button.addEventListener('click',()=>{
    enabled=!enabled;
    wrap.classList.toggle('depth-view',enabled);
    button.setAttribute('aria-pressed',String(enabled));
    button.textContent=enabled?'☀ Return to flat view':'✨ Show depth view';
    hint.textContent=enabled?'Layered workshop view — pieces have soft depth':'Flat workshop view';
    stage.setAttribute('aria-label',enabled?'Layered 3D-style workshop canvas. Select and drag pieces.':'Flat workshop canvas. Select and drag pieces.');
  });
})();
