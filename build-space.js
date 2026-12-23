
/* BUILD SPACE: simple SVG parts that children can add, paint, select, and drag. */
(function(){
  const $id=id=>document.getElementById(id);
  if(!$id('buildStage')) return;
  const STORE='littleStepsBuildSpace';
  let parts=[], selected=null, paint='#4f9bd8', paintName='Blue', history=[], saved=[], transformBackup=null;
  const shapes={
    body:'<rect class="part-shape" x="-48" y="-30" width="96" height="60" rx="16"/>',
    wheel:'<circle class="part-shape" cx="0" cy="0" r="24"/>',
    window:'<rect class="part-shape" x="-28" y="-18" width="56" height="36" rx="8"/>',
    arm:'<path class="part-shape" d="M-8 20 L-8 -18 L25 -42 L38 -28 L8 0 L8 20 Z"/>',
    leg:'<rect class="part-shape" x="-12" y="-8" width="24" height="55" rx="8"/>',
    eye:'<circle class="part-shape" cx="0" cy="0" r="15"/><circle cx="4" cy="-2" r="5" fill="#34434a" stroke="none"/>',
    antenna:'<path class="part-shape" d="M0 24 L0 -20 M0 -20 Q-25 -42 -30 -20 Q-20 -8 0 -20" fill="none" stroke-width="9" stroke-linecap="round"/>',
    wing:'<path class="part-shape" d="M-8 0 L48 -32 L34 28 Z"/>',
    scoop:'<path class="part-shape" d="M-42 -15 L42 -15 L28 24 L-28 24 Z"/>',
    exhaust:'<path class="part-shape" d="M-28 -15 Q-4 -30 12 -12 Q30 2 44 -14" fill="none" stroke-width="10" stroke-linecap="round"/>',
    horn:'<path class="part-shape" d="M-18 20 L0 -30 L18 20 Z"/>',
    star:'<path class="part-shape" d="M0 -28 L8 -9 L29 -8 L13 6 L18 27 L0 15 L-18 27 L-13 6 L-29 -8 L-8 -9 Z"/>',
    claw:'<path class="part-shape" d="M-24 -25 Q-34 5 -12 28 L0 12 L12 28 Q34 5 24 -25 L10 -10 L0 -28 L-10 -10 Z"/>',
    propeller:'<path class="part-shape" d="M0 0 Q-12 -42 0 -48 Q12 -42 0 0 Q42 -12 48 0 Q42 12 0 0 Q12 42 0 48 Q-12 42 0 0 Q-42 12 -48 0 Q-42 -12 0 0 Z"/>',
    bucket:'<path class="part-shape" d="M-30 -18 L30 -18 L22 28 L-22 28 Z"/>',
    bumper:'<rect class="part-shape" x="-52" y="-10" width="104" height="20" rx="8"/>',
    track:'<rect class="part-shape" x="-48" y="-20" width="96" height="40" rx="18"/>',
    shield:'<path class="part-shape" d="M0 -35 L30 -22 L25 12 Q16 34 0 42 Q-16 34 -25 12 L-30 -22 Z"/>',
    light:'<circle class="part-shape" cx="0" cy="0" r="18"/>',
    smile:'<path class="part-shape" d="M-28 -8 Q0 28 28 -8" fill="none" stroke-width="8" stroke-linecap="round"/>',
    roof:'<path class="part-shape" d="M-48 18 L-24 -28 L24 -28 L48 18 Z"/>',
    drill:'<path class="part-shape" d="M-38 -18 L18 -18 L42 0 L18 18 L-38 18 Z"/>',
    gear:'<path class="part-shape" d="M-8 -34 L8 -34 L13 -23 L24 -28 L34 -16 L27 -6 L36 0 L27 9 L34 20 L22 30 L12 24 L7 36 L-8 36 L-13 24 L-24 30 L-34 19 L-27 8 L-37 0 L-27 -9 L-34 -20 L-22 -30 L-12 -24 Z"/><circle cx="0" cy="0" r="10" fill="#fff" stroke="#42545a" stroke-width="3"/>',
    grille:'<path class="part-shape" d="M-38 -16 L38 -16 L30 16 L-30 16 Z"/><path d="M-20 -10 L-20 10 M0 -10 L0 10 M20 -10 L20 10" stroke="#42545a" stroke-width="4"/>',
    jet:'<path class="part-shape" d="M-42 0 L-8 -12 L10 -34 L22 -30 L18 -8 L42 0 L18 8 L22 30 L10 34 L-8 12 Z"/>',
    fin:'<path class="part-shape" d="M-30 22 L0 -34 L30 22 Z"/>',
    siren:'<path class="part-shape" d="M-25 20 L-18 -15 Q0 -35 18 -15 L25 20 Z"/>',
    spring:'<path class="part-shape" d="M0 -34 L-18 -22 L18 -10 L-18 2 L18 14 L0 34" fill="none" stroke-width="9" stroke-linejoin="round"/>',
    flag:'<path class="part-shape" d="M-3 35 L-3 -35 M0 -32 Q18 -42 35 -27 L0 -10 Z"/>',
    flower:'<path class="part-shape" d="M0 -30 Q12 -38 14 -18 Q34 -24 27 -5 Q45 8 24 15 Q25 35 5 25 Q-8 44 -16 22 Q-38 25 -28 4 Q-43 -12 -20 -17 Q-15 -38 0 -30 Z"/><circle cx="0" cy="0" r="8" fill="#f2c94c"/>',
    magnet:'<path class="part-shape" d="M-28 -25 L-28 8 Q-28 35 0 35 Q28 35 28 8 L28 -25 L8 -25 L8 8 Q8 15 0 15 Q-8 15 -8 8 L-8 -25 Z"/>',
    spike:'<path class="part-shape" d="M-28 25 L-14 -8 L0 25 L14 -8 L28 25 Z"/>'
  };
  const templates={
    robot:[['body',320,210,'#f2c94c'],['eye',298,195,'#fff'],['eye',342,195,'#fff'],['arm',245,205,'#4f9bd8'],['arm',395,205,'#e85d75'],['leg',294,270,'#59a879'],['leg',346,270,'#9b78c9'],['antenna',320,145,'#f28b42']],
    car:[['body',320,230,'#e85d75'],['window',320,205,'#8bd4ce'],['wheel',250,270,'#4b535b'],['wheel',390,270,'#4b535b'],['exhaust',420,210,'#f28b42']],
    monster:[['body',320,205,'#59a879'],['window',320,185,'#8bd4ce'],['wheel',235,275,'#4b535b'],['wheel',405,275,'#4b535b'],['wheel',235,275,'#f2c94c'],['wheel',405,275,'#f2c94c'],['horn',320,145,'#f28b42']],
    tractor:[['body',330,235,'#59a879'],['window',325,195,'#8bd4ce'],['wheel',250,275,'#4b535b'],['wheel',385,275,'#4b535b'],['exhaust',360,155,'#4b535b'],['scoop',445,245,'#f2c94c']],
    transformer:[['body',320,210,'#4f9bd8'],['eye',300,195,'#f2c94c'],['eye',340,195,'#f2c94c'],['arm',245,210,'#e85d75'],['arm',395,210,'#59a879'],['leg',295,270,'#f2c94c'],['leg',345,270,'#f28b42'],['wing',390,155,'#9b78c9']],
    spaceship:[['body',320,220,'#9b78c9'],['window',320,205,'#8bd4ce'],['jet',250,250,'#f28b42'],['jet',390,250,'#f28b42'],['wing',245,280,'#4f9bd8'],['wing',395,280,'#e85d75'],['star',320,135,'#f2c94c']],
    rescue:[['body',320,230,'#e85d75'],['window',320,205,'#8bd4ce'],['wheel',250,270,'#4b535b'],['wheel',390,270,'#4b535b'],['siren',320,165,'#f2c94c'],['star',420,220,'#fff']],
    digger:[['body',320,240,'#f2c94c'],['window',320,205,'#8bd4ce'],['track',320,285,'#4b535b'],['arm',400,190,'#f28b42'],['bucket',445,235,'#9b6846'],['light',270,195,'#fff']],
    racecar:[['body',320,230,'#59a879'],['roof',320,195,'#4f9bd8'],['window',320,195,'#8bd4ce'],['wheel',250,270,'#4b535b'],['wheel',390,270,'#4b535b'],['spoiler',320,160,'#e85d75'],['star',320,230,'#f2c94c']]
  };
  shapes.spoiler=shapes.fin;
  const clone=x=>JSON.parse(JSON.stringify(x));
  function snapshot(){history.push(clone(parts));if(history.length>40)history.shift();}
  function addPart(type,x=320,y=210,color=paint){
    snapshot();const id='part-'+Date.now()+'-'+Math.random().toString(16).slice(2,6);
    parts.push({id,type,x,y,color,rotation:0,scale:1});selected=id;render();
  }
  function svgEl(tag,attrs){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));return el;}
  function render(){
    const stage=$id('buildStage');
    stage.querySelectorAll('.build-part').forEach(n=>n.remove());
    parts.forEach(p=>{
      const g=svgEl('g',{class:'build-part'+(p.id===selected?' selected':''),transform:`translate(${p.x} ${p.y}) rotate(${p.rotation||0}) scale(${p.scale||1})`, 'data-id':p.id});
      const inner=document.createElementNS('http://www.w3.org/2000/svg','g');
      inner.innerHTML=shapes[p.type]||shapes.body;
      inner.querySelectorAll('.part-shape').forEach(shape=>{
        if(shape.tagName==='path' && shape.getAttribute('fill')==='none'){shape.setAttribute('stroke',p.color);shape.setAttribute('fill','none');}
        else {shape.setAttribute('fill',p.color);shape.setAttribute('stroke','#42545a');shape.setAttribute('stroke-width','3');}
        shape.setAttribute('stroke-linejoin','round');
      });
      const depth=inner.cloneNode(true);depth.setAttribute('class','build-part-depth');depth.setAttribute('transform','translate(0 7)');depth.querySelectorAll('.part-shape').forEach(shape=>{shape.style.filter='brightness(.62)';shape.style.stroke='#40545a';});
      g.append(depth,inner);stage.append(g);
    });
  }
  function loadTemplate(type){
    snapshot();parts=(templates[type]||templates.robot).map((v,i)=>({id:'template-'+i+'-'+Date.now(),type:v[0],x:v[1],y:v[2],color:v[3],rotation:0,scale:1}));selected=parts[0]?.id||null;render();
    transformBackup=null; $id('buildTransform').textContent='Transform into a robot';
    $id('buildStatus').textContent='Your '+type+' is ready to customize. Add, move, and paint parts!';
  }
  function point(evt){
    const pt=$id('buildStage').createSVGPoint();pt.x=evt.clientX;pt.y=evt.clientY;
    const p=pt.matrixTransform($id('buildStage').getScreenCTM().inverse());return {x:p.x,y:p.y};
  }
  let drag=null;
  function syncSelection(){ $id('buildStage').querySelectorAll('.build-part').forEach(n=>n.classList.toggle('selected',n.dataset.id===selected)); }
  function syncPart(p){ const node=$id('buildStage').querySelector(`[data-id="${p.id}"]`); if(node)node.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${p.rotation||0}) scale(${p.scale||1})`); }
  $id('buildStage').addEventListener('pointerdown',e=>{
    const g=e.target.closest('.build-part');if(!g)return;
    const p=parts.find(x=>x.id===g.dataset.id);if(!p)return;
    selected=p.id;const q=point(e);drag={id:p.id,dx:p.x-q.x,dy:p.y-q.y,moved:false};
    syncSelection();try{$id('buildStage').setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();
  });
  $id('buildStage').addEventListener('pointermove',e=>{
    if(!drag)return;const p=parts.find(x=>x.id===drag.id);if(!p)return;const q=point(e);
    const nx=Math.max(28,Math.min(612,q.x+drag.dx)),ny=Math.max(35,Math.min(385,q.y+drag.dy));
    if(Math.abs(nx-p.x)+Math.abs(ny-p.y)>.5){if(!drag.moved){snapshot();drag.moved=true;}p.x=nx;p.y=ny;syncPart(p);}
  });
  function endDrag(){if(drag?.moved)$id('buildStatus').textContent='Great move! Your piece is right where you want it.';drag=null;}
  $id('buildStage').addEventListener('pointerup',endDrag);$id('buildStage').addEventListener('pointercancel',endDrag);
  $id('buildStage').addEventListener('click',e=>{const g=e.target.closest('.build-part');if(g){selected=g.dataset.id;syncSelection();}});
  function selectedPart(){return parts.find(x=>x.id===selected);}
  function updateSelected(message){const p=selectedPart();if(!p){$id('buildStatus').textContent='Choose a piece first, then try that tool.';return;}syncPart(p);syncSelection();if(message)$id('buildStatus').textContent=message;}
  const tool=(id,fn)=>{const el=$id(id);if(el)el.addEventListener('click',fn);};
  tool('buildRotateLeft',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();p.rotation=(p.rotation||0)-15;updateSelected('Turned a little to the left.');});
  tool('buildRotateRight',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();p.rotation=(p.rotation||0)+15;updateSelected('Turned a little to the right.');});
  tool('buildBigger',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();p.scale=Math.min(2.2,(p.scale||1)+.12);updateSelected('Made it bigger!');});
  tool('buildSmaller',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();p.scale=Math.max(.45,(p.scale||1)-.12);updateSelected('Made it smaller.');});
  tool('buildDuplicate',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();const copy={...clone(p),id:'part-'+Date.now()+'-'+Math.random().toString(16).slice(2,6),x:Math.min(590,p.x+32),y:Math.min(365,p.y+28)};parts.push(copy);selected=copy.id;render();$id('buildStatus').textContent='A copy! Move it wherever you like.';});
  tool('buildFront',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();parts=parts.filter(x=>x.id!==p.id);parts.push(p);render();$id('buildStatus').textContent='Piece moved to the front.';});
  tool('buildBack',()=>{const p=selectedPart();if(!p)return updateSelected();snapshot();parts=parts.filter(x=>x.id!==p.id);parts.unshift(p);render();$id('buildStatus').textContent='Piece moved behind the others.';});
  $id('buildStage').addEventListener('keydown',e=>{const p=selectedPart();if(!p)return;const moves={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]};if(moves[e.key]){e.preventDefault();if(!e.repeat)snapshot();p.x=Math.max(28,Math.min(612,p.x+moves[e.key][0]));p.y=Math.max(35,Math.min(385,p.y+moves[e.key][1]));syncPart(p);}if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();snapshot();parts=parts.filter(x=>x.id!==selected);selected=null;render();}});
  $id('buildParts').addEventListener('click',e=>{const b=e.target.closest('[data-part]');if(b)addPart(b.dataset.part);});
  $id('buildPalette').addEventListener('click',e=>{
    const b=e.target.closest('[data-color]');if(!b)return;paint=b.dataset.color;paintName=b.dataset.name;
    $id('buildColorPreview').style.background=paint;$id('buildColorLabel').textContent=paintName+' selected';
    $id('buildPalette').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));
    const p=parts.find(x=>x.id===selected);if(p){snapshot();p.color=paint;render();$id('buildStatus').textContent=paintName+' paint added!';}
  });
  $id('buildType').addEventListener('change',e=>loadTemplate(e.target.value));
  $id('buildTransform').addEventListener('click',()=>{
    if(transformBackup){snapshot();parts=clone(transformBackup);transformBackup=null;$id('buildTransform').textContent='Transform into a robot';render();$id('buildStatus').textContent='Back to vehicle mode. You can transform again whenever you like!';return;}
    snapshot();transformBackup=clone(parts);
    const map={wheel:'leg',window:'eye',scoop:'arm',bucket:'arm',track:'leg',bumper:'arm',exhaust:'antenna',propeller:'wing',light:'eye'};
    parts=parts.map(p=>({...p,type:map[p.type]||p.type}));
    const extras=[['arm',245,210,'#e85d75'],['arm',395,210,'#59a879'],['leg',295,300,'#f2c94c'],['leg',345,300,'#9b78c9'],['eye',300,185,'#fff'],['eye',340,185,'#fff']];
    extras.forEach((v,i)=>parts.push({id:'transform-'+Date.now()+'-'+i,type:v[0],x:v[1],y:v[2],color:v[3],rotation:0,scale:1}));
    selected=null;$id('buildTransform').textContent='Change back to vehicle';render();$id('buildStatus').textContent='Whoa! Robot mode! Add tools, wings, shields, and paint to make it yours.';
  });
  $id('buildDelete').addEventListener('click',()=>{if(!selected)return;snapshot();parts=parts.filter(p=>p.id!==selected);selected=null;render();});
  $id('buildClear').addEventListener('click',()=>loadTemplate($id('buildType').value));
  $id('buildUndo').addEventListener('click',()=>{if(history.length){parts=history.pop();selected=parts[parts.length-1]?.id||null;render();$id('buildStatus').textContent='One step undone.';}});
  function getSaved(){try{saved=JSON.parse(localStorage.getItem(STORE)||'[]');}catch{saved=[];}renderSaved();}
  function renderSaved(){
    const host=$id('savedBuilds');host.innerHTML='';
    if(!saved.length){host.innerHTML='<p class="tiny-note">Your saved creations will appear here.</p>';return;}
    saved.forEach((item,i)=>{const row=document.createElement('div');row.className='saved-build-item';const name=document.createElement('strong');name.textContent=item.name;const actions=document.createElement('span');const load=document.createElement('button');load.textContent='Open';load.addEventListener('click',()=>{snapshot();parts=clone(item.parts).map(p=>({...p,rotation:p.rotation||0,scale:p.scale||1}));selected=null;$id('buildType').value=item.type;$id('buildName').value=item.name;render();$id('buildStatus').textContent='Creation opened. Keep building!';});const remove=document.createElement('button');remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+item.name+' from saved creations');remove.addEventListener('click',()=>{saved.splice(i,1);localStorage.setItem(STORE,JSON.stringify(saved));renderSaved();if(typeof window.refreshBuildGarage==='function')window.refreshBuildGarage();$id('buildStatus').textContent='Saved creation removed from this device.';});actions.append(load,remove);row.append(name,actions);host.append(row);});
  }
  $id('buildSave').addEventListener('click',()=>{
    const item={name:$id('buildName').value.trim()||'My '+$id('buildType').value,type:$id('buildType').value,parts:clone(parts),savedAt:new Date().toISOString(),id:'creation-'+Date.now()};
    saved.unshift(item);saved=saved.slice(0,30);localStorage.setItem(STORE,JSON.stringify(saved));renderSaved();
    if(typeof cloudSave==='function')cloudSave('build_space',saved);
    $id('buildStatus').textContent='Saved! You can open your creation again any time on this device.';
  });
  $id('buildDownload').addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify(saved,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='little-steps-creations.json';a.click();URL.revokeObjectURL(url);
  });
  window.refreshBuildSpace=()=>{getSaved();};getSaved();$id('buildPalette').querySelector('[data-color="#4f9bd8"]').classList.add('active');loadTemplate('robot');
})();
