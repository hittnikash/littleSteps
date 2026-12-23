/* LITTLE STEPS — Adventure Park: low-pressure discovery games. */
(()=>{
 const $=id=>document.getElementById(id); if(!$('adventureParkScreen')) return;
 const scenes={
  meadow:[['🌼','flower'],['🦋','butterfly'],['🐞','ladybug'],['🍄','mushroom'],['🐝','bee'],['🌷','tulip'],['🐌','snail'],['🍃','leaf'],['🐿️','squirrel'],['🪺','nest'],['🪻','blue flower'],['🐛','caterpillar'],['🌻','sunflower'],['🪨','smooth stone'],['🪶','feather'],['🍓','berry']],
  pond:[['🦆','duck'],['🐸','frog'],['🐟','fish'],['🪷','lily pad'],['🐢','turtle'],['🦢','swan'],['🐌','snail'],['🌾','reeds'],['🦋','butterfly'],['🪨','stone'],['🐝','bee'],['🌸','blossom'],['🪿','goose'],['🪵','log'],['🪺','nest'],['🍀','clover']]
 };
 let targets=[],found=new Set(),roundItems=[],path=[];
 const shuffle=a=>[...a].sort(()=>Math.random()-.5);
 function speak(t){if(typeof window.speak==='function')window.speak(t);}
 function newMeadow(){const pool=scenes.meadow;targets=shuffle(pool).slice(0,4);found=new Set();roundItems=shuffle([...pool]).slice(0,16);renderMeadow();$('treasureFeedback').textContent='Look around the meadow. You can find them in any order.';}
 function renderMeadow(){const list=$('treasureList'),board=$('meadowBoard');list.innerHTML='';targets.forEach(([emoji,name])=>{const b=document.createElement('div');b.className='treasure-chip'+(found.has(name)?' found':'');b.innerHTML=`<span>${found.has(name)?'✓':emoji}</span><strong>${name}</strong>`;list.append(b);});$('treasureProgress').textContent=`${found.size} of ${targets.length} found`;board.innerHTML='';roundItems.forEach(([emoji,name],i)=>{const b=document.createElement('button');b.type='button';b.className='meadow-object';b.textContent=emoji;b.setAttribute('aria-label',name);b.style.setProperty('--tilt',`${(i%5-2)*4}deg`);b.addEventListener('click',()=>{if(found.has(name))return;if(targets.some(t=>t[1]===name)){found.add(name);b.classList.add('discovered');b.disabled=true;$('treasureFeedback').textContent=`You found the ${name}! Lovely noticing.`;renderMeadow();if(found.size===targets.length){$('treasureFeedback').textContent='You found every treasure! What a wonderful explorer.';speak('You found every treasure. Wonderful exploring!');}}else{$('treasureFeedback').textContent='Good looking! That one is not on your list. Keep exploring.';}});board.append(b);});}
 $('newMeadowRound').addEventListener('click',newMeadow);
 $('adventureHint').addEventListener('click',()=>{const next=targets.find(t=>!found.has(t[1]));$('treasureFeedback').textContent=next?`A little hint: look for something like ${next[0]}.`:'You found them all. You can start a new meadow!';});
 function makePath(){path=[];renderPath();$('pathFeedback').textContent='Choose a stone to help the frog hop across.';}
 function renderPath(){const host=$('stonePath');host.innerHTML='';path.forEach((v,i)=>{const s=document.createElement('span');s.className='placed-stone';s.textContent=v;host.append(s);});$('pathProgress').textContent=`${path.length} stones`;const frog=$('creekFrog');frog.style.left=`${Math.min(8+path.length*17,84)}%`;frog.textContent=path.length>=5?'🐸✨':'🐸';if(path.length>=5)$('pathFeedback').textContent='The frog made it across! You created a lovely path.';}
 const stones=['🪨','🟤','🟢','🔵','🟡'];
 stones.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='stone-choice';b.textContent=v;b.setAttribute('aria-label','Add a stepping stone');b.addEventListener('click',()=>{if(path.length>=5){$('pathFeedback').textContent='The frog is safely across. Start a new path to play again.';return;}path.push(v);renderPath();if(path.length<5)$('pathFeedback').textContent='Nice choice! Add another stone.';});$('stoneChoices').append(b);});
 $('newPath').addEventListener('click',makePath);$('undoStone').addEventListener('click',()=>{path.pop();renderPath();$('pathFeedback').textContent=path.length?'You can change your path any time.':'No stones yet. Choose one to begin.';});
 const dinoWords={fern:'Fern is a gentle long-neck dinosaur. Fern loves tall leafy trees.',poppy:'Poppy is a friendly triceratops. Poppy likes helping flowers grow.',pip:'Pip is a tiny explorer. Pip notices the smallest things.'};
 document.querySelectorAll('[data-dino]').forEach(b=>b.addEventListener('click',()=>{$('dinoFeedback').textContent=dinoWords[b.dataset.dino];speak(dinoWords[b.dataset.dino]);}));
 document.querySelectorAll('[data-adventure]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-adventure]').forEach(x=>x.classList.toggle('active',x===b));$('treasureGame').hidden=b.dataset.adventure!=='treasure';$('steppingGame').hidden=b.dataset.adventure!=='stepping';$('dinoGame').hidden=b.dataset.adventure!=='dino';$('fireflyGame').hidden=b.dataset.adventure!=='firefly';}));

 // Firefly Trail: gentle, untimed discovery with a pause control.
 const fireflyHost=$('fireflyMeadow'); let firefliesFound=0, firefliesPaused=false;
 function renderFireflies(){
   fireflyHost.innerHTML='';
   const spots=[[12,22],[35,16],[67,25],[84,42],[20,66],[48,76],[73,69],[42,43]];
   shuffle(spots).slice(0,6).forEach(([x,y],i)=>{
     const b=document.createElement('button'); b.type='button'; b.className='firefly';
     b.style.left=x+'%'; b.style.top=y+'%'; b.style.animationDelay=(i*.23)+'s';
     b.setAttribute('aria-label','Find a firefly'); b.innerHTML='<span aria-hidden="true">✦</span>';
     b.addEventListener('click',()=>{if(b.disabled)return;b.disabled=true;b.classList.add('caught');b.innerHTML='<span aria-hidden="true">✨</span>';firefliesFound++;$('fireflyProgress').textContent=`${firefliesFound} fireflies found`;$('fireflyFeedback').textContent='You found a little light! Lovely exploring.';if(fireflyHost.querySelectorAll('.firefly:not(:disabled)').length===0){$('fireflyFeedback').textContent='The whole garden is glowing. You can look for more whenever you like.';speak('The garden is glowing. Lovely exploring!');}});
     fireflyHost.append(b);
   });
 }
 $('newFireflyRound').addEventListener('click',()=>{firefliesFound=0;$('fireflyProgress').textContent='0 fireflies found';$('fireflyFeedback').textContent='A new little group of fireflies is here.';renderFireflies();});
 $('pauseFireflies').addEventListener('click',()=>{firefliesPaused=!firefliesPaused;fireflyHost.classList.toggle('paused',firefliesPaused);$('pauseFireflies').setAttribute('aria-pressed',String(firefliesPaused));$('pauseFireflies').textContent=firefliesPaused?'Resume twinkling':'Pause twinkling';$('fireflyFeedback').textContent=firefliesPaused?'The fireflies are resting.':'The fireflies are glowing again.';});
 renderFireflies();

 newMeadow();makePath();
})();
