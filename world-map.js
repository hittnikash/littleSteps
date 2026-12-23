/* Little Steps — Section 15: connected world life and friendly reactions */
(function(){
  const discoveries={
    cloud:'That cloud looks soft and floaty. We can watch it drift by.',
    bird:'A little bird says hello. It is okay to simply listen.',
    flower:'A sunny flower is opening its petals. Hello, little flower!',
    pond:'The pond is still and quiet. We can take a peaceful moment here.'
  };
  const friends={
    fern:{name:'Fern',icon:'🦊',lines:['I love seeing what grows when we explore together.','There is no hurry. We can look at one little thing.','You found your way here. I am glad to see you.']},
    poppy:{name:'Poppy',icon:'🐰',lines:['I wonder what colors we will notice today!','Your ideas can be big, small, bright, or quiet.','We can make our own kind of beautiful.']},
    pip:{name:'Pip',icon:'🐸',lines:['One little step is a lovely adventure.','We can try a different path whenever we like.','I will be right here if you want to explore again.']}
  };
  const destinationMessages={
    buildSpace:'Fern says: I wonder what you will invent in the workshop!',
    adventurePark:'Pip says: I spotted a new trail. Shall we explore at your pace?',
    calmGarden:'Poppy says: This looks like a lovely place to pause.',
    feelings:'Fern says: Your words, pictures, and gestures all matter.',
    home:'All your friends are happy you are home.'
  };
  function safeRead(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(_){return {};}}
  function safeWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch(_){/* The experience remains usable without storage. */}}
  function init(){
    const grid=document.getElementById('worldDiscoveryGrid');
    const output=document.getElementById('worldDiscoveryMessage');
    if(grid){
      const seen=safeRead('littleStepsWorldDiscoveriesV1');
      grid.querySelectorAll('[data-discovery]').forEach(button=>{
        const key=button.dataset.discovery;
        if(seen[key])button.classList.add('noticed');
        button.addEventListener('click',()=>{
          if(output)output.textContent=discoveries[key]||'A little surprise to enjoy.';
          seen[key]=true;button.classList.add('noticed');safeWrite('littleStepsWorldDiscoveriesV1',seen);
        });
      });
    }
    const friendOutput=document.getElementById('worldFriendMessage');
    const visitOutput=document.getElementById('worldVisitNote');
    const visits=safeRead('littleStepsWorldVisitsV1');
    let friendTurns=safeRead('littleStepsFriendTurnsV1');
    document.querySelectorAll('[data-world-friend]').forEach(button=>{
      button.addEventListener('click',()=>{
        const key=button.dataset.worldFriend,friend=friends[key];if(!friend)return;
        const index=Number(friendTurns[key]||0)%friend.lines.length;
        if(friendOutput)friendOutput.textContent=friend.icon+' '+friend.name+' says: '+friend.lines[index];
        friendTurns[key]=index+1;safeWrite('littleStepsFriendTurnsV1',friendTurns);
        document.querySelectorAll('[data-world-friend]').forEach(b=>b.classList.toggle('active',b===button));
      });
    });
    document.addEventListener('click',event=>{
      const target=event.target.closest('[data-go-screen]');if(!target)return;
      const screen=target.dataset.goScreen;if(!destinationMessages[screen])return;
      visits[screen]=Number(visits[screen]||0)+1;safeWrite('littleStepsWorldVisitsV1',visits);
      const total=Object.values(visits).reduce((sum,n)=>sum+Number(n||0),0);
      if(friendOutput)friendOutput.textContent=destinationMessages[screen];
      if(visitOutput)visitOutput.textContent='You have explored '+total+' little '+(total===1?'visit':'visits')+' across your world. There is no goal to reach—just places to enjoy.';
    });
    if(visitOutput){const total=Object.values(visits).reduce((sum,n)=>sum+Number(n||0),0);if(total)visitOutput.textContent='You have explored '+total+' little '+(total===1?'visit':'visits')+' across your world. There is no goal to reach—just places to enjoy.';}
  }
  document.addEventListener('DOMContentLoaded',init);
})();
