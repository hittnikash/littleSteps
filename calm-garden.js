
(() => {
  const $ = (id) => document.getElementById(id);
  const tabs = [...document.querySelectorAll("[data-calm-tab]")];
  const panels = {bubbles:$("calmBubbles"),breath:$("calmBreath"),patterns:$("calmPatterns")};
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.toggle("active", t===tab));
    Object.entries(panels).forEach(([key,panel]) => { if(panel) panel.hidden = key !== tab.dataset.calmTab; });
  }));

  let popped=0, quiet=false;
  const bubbles=[...document.querySelectorAll(".garden-bubble")];
  const count=$("bubbleCount"), bubbleMessage=$("bubbleMessage");
  const updateBubbleCount=()=>{ if(count) count.textContent=`${popped} ${popped===1?"bubble":"bubbles"} popped`; };
  bubbles.forEach((bubble,i)=>bubble.addEventListener("click",()=>{
    if(bubble.classList.contains("popped")) return;
    bubble.classList.add("popped"); popped++; updateBubbleCount();
    if(bubbleMessage) bubbleMessage.textContent=["A soft pop!","Lovely and gentle.","You found a floating bubble.","Nice exploring."][popped%4];
    if(popped===bubbles.length && bubbleMessage) bubbleMessage.textContent="You found every bubble. Would you like them to float back?";
  }));
  $("bubbleReset")?.addEventListener("click",()=>{popped=0;quiet=false;bubbles.forEach(b=>b.classList.remove("popped"));$("bubbleGarden")?.classList.remove("quiet");updateBubbleCount();if(bubbleMessage)bubbleMessage.textContent="The bubbles are floating again. Take your time.";});
  $("bubbleQuiet")?.addEventListener("click",()=>{quiet=!quiet;$("bubbleGarden")?.classList.toggle("quiet",quiet);bubbles.forEach(b=>b.style.animationPlayState=quiet?"paused":"running");if(bubbleMessage)bubbleMessage.textContent=quiet?"The garden is still and quiet.":"The bubbles are gently floating again.";});

  let breathTimer=null, phase=0;
  const prompts=[{name:"Breathe in",cls:"inhale",guide:"Let the circle gently grow."},{name:"Breathe out",cls:"exhale",guide:"Let the circle softly shrink."}];
  function stopBreath(){if(breathTimer)clearInterval(breathTimer);breathTimer=null;$("breathOrb")?.classList.remove("inhale","exhale");if($("breathPrompt"))$("breathPrompt").textContent="Ready?";if($("breathGuide"))$("breathGuide").textContent="Press start when you are ready.";}
  $("breathStart")?.addEventListener("click",()=>{
    stopBreath();phase=0;
    const step=()=>{const p=prompts[phase%2];$("breathOrb")?.classList.remove("inhale","exhale");$("breathOrb")?.classList.add(p.cls);if($("breathPrompt"))$("breathPrompt").textContent=p.name;if($("breathGuide"))$("breathGuide").textContent=p.guide;phase++;};
    step();breathTimer=setInterval(step,3500);
  });
  $("breathStop")?.addEventListener("click",stopBreath);

  const pattern=$("quietPattern"), patternMessage=$("patternMessage");let pieces=[];
  function drawPattern(){if(!pattern)return;pattern.innerHTML="";pieces.forEach((item,i)=>{const span=document.createElement("span");span.className="pattern-piece";span.textContent=item;span.setAttribute("aria-label",`Shape ${i+1}`);pattern.appendChild(span);});}
  document.querySelectorAll("[data-pattern]").forEach(btn=>btn.addEventListener("click",()=>{if(pieces.length>=24){if(patternMessage)patternMessage.textContent="Your pattern is full. You can undo a shape or clear it to start again.";return;}pieces.push(btn.dataset.pattern);drawPattern();if(patternMessage)patternMessage.textContent="You made a new part of your pattern."; }));
  $("patternClear")?.addEventListener("click",()=>{pieces=[];drawPattern();if(patternMessage)patternMessage.textContent="A fresh space for a new pattern.";});
  $("patternUndo")?.addEventListener("click",()=>{pieces.pop();drawPattern();if(patternMessage)patternMessage.textContent=pieces.length?"One shape taken away.":"Your pattern is empty. Choose a shape to begin.";});
})();
