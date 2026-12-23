/* LITTLE STEPS — Adventure Park Expansion: bridge building and nature discovery. */
(()=>{
 const $=id=>document.getElementById(id);
 if(!$('bridgeGame')||!$('safariGame')) return;
 const panels={treasure:'treasureGame',stepping:'steppingGame',dino:'dinoGame',firefly:'fireflyGame',friends:'friendsGame',bridge:'bridgeGame',safari:'safariGame'};
 document.querySelectorAll('[data-adventure]').forEach(tab=>tab.addEventListener('click',()=>{
   Object.entries(panels).forEach(([key,id])=>{const panel=$(id);if(panel)panel.hidden=key!==tab.dataset.adventure;});
   document.querySelectorAll('[data-adventure]').forEach(x=>x.classList.toggle('active',x===tab));
 }));
 // A build-your-own crossing. Every piece is a valid creative choice.
 let bridgePieces=[];
 const bridgeBuild=$('bridgeBuild');
 function renderBridge(){
   $('bridgeTraveller').classList.remove('crossing');
   bridgeBuild.innerHTML='';
   bridgePieces.forEach((piece,index)=>{const part=document.createElement('span');part.className='bridge-piece';part.textContent=piece;part.setAttribute('aria-label',`Bridge piece ${index+1}`);bridgeBuild.append(part);});
   $('bridgeProgress').textContent=`${bridgePieces.length} ${bridgePieces.length===1?'piece':'pieces'}`;
   $('bridgeTraveller').style.transform=`translateX(${Math.min(bridgePieces.length*17,85)}%)`;
 }
 $('bridgeChoices').addEventListener('click',e=>{const b=e.target.closest('[data-bridge-piece]');if(!b)return;bridgePieces.push(b.dataset.bridgePiece);renderBridge();$('bridgeFeedback').textContent='Your bridge is taking shape. You can mix and match any pieces.';});
 $('undoBridge').addEventListener('click',()=>{bridgePieces.pop();renderBridge();$('bridgeFeedback').textContent=bridgePieces.length?'You changed your design.':'A fresh start—choose a piece when you are ready.';});
 $('resetBridge').addEventListener('click',()=>{bridgePieces=[];renderBridge();$('bridgeFeedback').textContent='The river is ready for a brand-new bridge.';});
 $('crossBridge').addEventListener('click',()=>{if(!bridgePieces.length){$('bridgeFeedback').textContent='Choose a piece first. Even one piece is a lovely beginning.';return;}$('bridgeTraveller').classList.add('crossing');$('bridgeFeedback').textContent='Your woodland friend is exploring your bridge. What a thoughtful design!';if(typeof window.speak==='function')window.speak('What a lovely bridge. Your woodland friend is crossing!');});
 // Three gentle habitats with optional spoken discovery prompts.
 const habitats={
  woodland:[['🦊','Fox','A fox can make a quiet rustling sound.'],['🦉','Owl','An owl may hoot softly at night.'],['🦔','Hedgehog','A hedgehog snuffles as it explores.'],['🐿️','Squirrel','A squirrel chatters and scampers.'],['🦌','Deer','A deer walks softly through the trees.'],['🐦','Robin','A robin sings a little bird song.']],
  pond:[['🐸','Frog','A frog may say ribbit.'],['🦆','Duck','A duck can quack gently.'],['🐢','Turtle','A turtle moves slowly and quietly.'],['🐟','Fish','A fish glides silently through the water.'],['🦢','Swan','A swan may give a soft call.'],['🪿','Goose','A goose may honk to say hello.']],
  night:[['🦇','Bat','A bat uses tiny squeaks to find its way.'],['🦗','Cricket','A cricket makes a chirping sound.'],['🦉','Owl','An owl may hoot in the quiet night.'],['✨','Firefly','A firefly makes light, not sound.'],['🐈‍⬛','Night cat','A cat may give a gentle meow.'],['🌙','Moon moth','A moth flutters quietly near the light.']]
 };
 function showHabitat(name){
   const host=$('safariAnimals');host.innerHTML='';
   habitats[name].forEach(([emoji,animal,description])=>{const b=document.createElement('button');b.type='button';b.className='safari-animal';b.innerHTML=`<span aria-hidden="true">${emoji}</span><strong>${animal}</strong>`;b.addEventListener('click',()=>{$('safariFeedback').textContent=description;if(typeof window.speak==='function')window.speak(`${animal}. ${description}`);});host.append(b);});
   $('safariFeedback').textContent=`Welcome to the ${name==='night'?'night garden':name}. Choose an animal to discover it.`;
 }
 document.querySelectorAll('[data-habitat]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-habitat]').forEach(x=>x.classList.toggle('active',x===b));showHabitat(b.dataset.habitat);}));
 renderBridge();showHabitat('woodland');
})();
