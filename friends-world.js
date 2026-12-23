/* LITTLE STEPS — optional character-led mini discoveries. */
(()=>{
 const $=id=>document.getElementById(id); if(!$('friendsGame')) return;
 const missions={
  fern:{emoji:'🦕',title:"Fern's little flower",prompt:'Tap the water drops to help Fern’s flower grow.',start:'Fern is ready when you are.',items:[['💧','Water drop'],['💧','Water drop'],['💧','Water drop']],done:'A lovely flower is growing! Fern says thank you for helping.',finish:'🌼'},
  poppy:{emoji:'🦖',title:"Poppy's garden colors",prompt:'Choose any three colors to make a garden. There is no pattern to get right.',start:'Poppy has saved a sunny spot for your garden.',items:[['🌸','Pink flower'],['🌻','Yellow flower'],['🌷','Tulip'],['🪻','Purple flower'],['🌼','Daisy']],done:'What a beautiful garden. Poppy loves all the colors!',finish:'🌷'},
  pip:{emoji:'🦎',title:"Pip's footprint trail",prompt:'Tap the little footprints to see where Pip has wandered.',start:'Pip found some tiny footprints. Want to look?',items:[['🐾','Footprint'],['🐾','Footprint'],['🐾','Footprint'],['🐾','Footprint']],done:'You found Pip’s trail! Pip is delighted you explored together.',finish:'✨'}
 };
 let current='fern',count=0,chosen=[];
 function render(){const m=missions[current],host=$('friendMissionActions');count=0;chosen=[];$('friendCharacter').textContent=m.emoji;$('friendMissionTitle').textContent=m.title;$('friendMissionPrompt').textContent=m.prompt;$('friendMissionFeedback').textContent=m.start;host.innerHTML='';
  if(current==='poppy'){
   m.items.forEach(([emoji,label],i)=>{const b=document.createElement('button');b.type='button';b.className='friend-mission-item';b.textContent=emoji;b.setAttribute('aria-label',label);b.addEventListener('click',()=>{if(chosen.includes(i))return;chosen.push(i);b.classList.add('chosen');b.disabled=true;$('friendMissionFeedback').textContent=`${chosen.length} lovely garden ${chosen.length===1?'flower':'flowers'} chosen.`;if(chosen.length===3)complete();});host.append(b);});
  }else{
   m.items.forEach(([emoji,label],i)=>{const b=document.createElement('button');b.type='button';b.className='friend-mission-item';b.textContent=emoji;b.setAttribute('aria-label',label+' '+(i+1));b.addEventListener('click',()=>{if(b.disabled)return;b.disabled=true;b.classList.add('chosen');count++;$('friendMissionFeedback').textContent=current==='fern'?`The flower is growing. ${count} of 3 little water drops.`:`You found ${count} of 4 footprints.`;if(count===m.items.length)complete();});host.append(b);});
  }
 }
 function complete(){const m=missions[current];$('friendMissionFeedback').textContent=m.done;$('friendCharacter').textContent=m.finish;if(typeof window.speak==='function')window.speak(m.done);}
 document.querySelectorAll('[data-friend-mission]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.friendMission;document.querySelectorAll('[data-friend-mission]').forEach(x=>x.classList.toggle('active',x===b));render();}));
 $('resetFriendMission').addEventListener('click',render);
 document.querySelectorAll('[data-adventure]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.adventure==='friends')$('friendsGame').hidden=false;else $('friendsGame').hidden=true;}));
 render();
})();
