/* LITTLE STEPS — app behavior
   Beginner tip: the lists below control the feelings, support ideas, and grounding prompts.
   You can change the words, descriptions, and image filenames without changing the layout. */

const emotions = [
  { id:"angry", label:"Angry", level:100, message:"Anger can feel very big. You are safe to ask for help.", color:"#f5d7d4" },
  { id:"frustrated", label:"Frustrated", level:84, message:"Something feels hard right now. Let's find one small thing that might help.", color:"#f7e1d3" },
  { id:"sad", label:"Sad", level:68, message:"It's okay to feel sad. You don't have to make the feeling go away.", color:"#dceafa" },
  { id:"worried", label:"Worried", level:52, message:"Worry can make our bodies feel wiggly or tight. Let's find a gentle next step.", color:"#e9e1f5" },
  { id:"happy", label:"Happy", level:30, message:"It's lovely to notice a happy feeling. What would you like to do next?", color:"#fff0c9" },
  { id:"calm", label:"Calm", level:8, message:"You seem to be feeling settled. You can enjoy this moment or choose an activity.", color:"#deeee2" }
];

// Extra feelings appear between the six main thermometer feelings.
const extraFeelings = [
  { id:"excited", label:"Excited", level:19, message:"Excitement can bring lots of energy. Would you like to move or share your joy?" },
  { id:"lonely", label:"Lonely", level:41, message:"Wanting connection is okay. You can ask someone you trust to be with you." },
  { id:"confused", label:"Confused", level:59, message:"Not knowing what is happening can feel tricky. Let's ask for help or take it one step at a time." },
  { id:"scared", label:"Scared", level:76, message:"You deserve to feel safe. Find a trusted grown-up who can stay with you." },
  { id:"overwhelmed", label:"Overwhelmed", level:92, message:"There may be too much happening. We can make things quieter and simpler." }
];

const supportIdeas = {
  angry: [
    ["bubbles.svg","Blow bubbles","Try slow, gentle bubbles."],
    ["hug.svg","Ask for a hug","Only if a hug feels good to you."],
    ["pillow.svg","Squeeze a pillow","Squeeze, then let go."],
    ["quiet.svg","Find a quiet spot","A quieter place may feel better."],
    ["wall.svg","Push the wall","Push with your hands, if safe."],
    ["grownup.svg","Get a grown-up","You don't have to do this alone."]
  ],
  frustrated: [
    ["help.svg","Ask for help","You can say or show: help, please."],
    ["break.svg","Take a little break","Pause and try again later."],
    ["bubbles.svg","Blow bubbles","Let the bubbles float away."],
    ["blocks.svg","Try one small step","We can do just one part."],
    ["pillow.svg","Squeeze a pillow","Give your hands something soft."],
    ["grownup.svg","Find a grown-up","Ask someone to help make it easier."]
  ],
  sad: [
    ["hug.svg","Ask for a hug","A hug, a hand, or company — you choose."],
    ["teddy.svg","Hold something cozy","A favorite soft toy or blanket."],
    ["music.svg","Listen to gentle music","Choose a sound you like."],
    ["grownup.svg","Be with a grown-up","You can sit together quietly."],
    ["draw.svg","Draw your feeling","Colors and pictures can help you share."],
    ["quiet.svg","Rest somewhere quiet","It's okay to take your time."]
  ],
  worried: [
    ["grownup.svg","Talk to a grown-up","They can help you understand what happens next."],
    ["breathing.svg","Try rainbow breathing","Trace slowly and breathe comfortably."],
    ["teddy.svg","Hold something familiar","A favorite object can feel reassuring."],
    ["schedule.svg","See what comes next","A picture plan can make things clearer."],
    ["quiet.svg","Find a quiet place","Take a pause from busy sounds."],
    ["help.svg","Ask a question","You can ask: what happens next?"]
  ],
  calm: [
    ["blocks.svg","Build something","Choose blocks, puzzles, or a favorite toy."],
    ["outside.svg","Look outside","Notice the sky, trees, or clouds."],
    ["book.svg","Read a story","Pick a favorite book."],
    ["draw.svg","Make some art","Draw, color, or paint."],
    ["music.svg","Listen to music","Choose a sound you enjoy."],
    ["schedule.svg","Choose what comes next","Look at your routine together."]
  ],
  happy: [
    ["dance.svg","Dance or wiggle","Move in a way that feels good."],
    ["outside.svg","Go explore","Notice something interesting nearby."],
    ["draw.svg","Create something","Draw, color, or build."],
    ["share.svg","Share your happy feeling","Tell someone or show them."],
    ["blocks.svg","Play a favorite game","Choose something you enjoy."],
    ["schedule.svg","Pick the next activity","You can help choose."]
  ],
  excited: [
    ["dance.svg","Do a happy wiggle","Move in a safe space."],
    ["bubbles.svg","Blow bubbles","Watch them float slowly."],
    ["blocks.svg","Build something","Give your hands a fun job."],
    ["breathing.svg","Take a slow breath","A little pause can help."],
    ["share.svg","Tell someone","Share what you're excited about."],
    ["outside.svg","Look around","Notice what you can see."]
  ],
  lonely: [
    ["grownup.svg","Find a trusted grown-up","Ask them to sit with you."],
    ["hug.svg","Ask for a hug","Only if you want one."],
    ["teddy.svg","Hold a soft friend","A toy or blanket can keep you company."],
    ["book.svg","Read together","Invite someone to share a story."],
    ["share.svg","Ask someone to play","You can show them what you like."],
    ["help.svg","Use your words or card","Try: play with me, please."]
  ],
  confused: [
    ["help.svg","Ask for help","It's okay not to know."],
    ["schedule.svg","Look at the next step","One thing at a time."],
    ["grownup.svg","Ask a grown-up","They can explain it another way."],
    ["break.svg","Pause for a moment","You can take your time."],
    ["book.svg","Look at a picture","Pictures can help explain."],
    ["breathing.svg","Take a gentle breath","No need to rush."]
  ],
  scared: [
    ["grownup.svg","Find a trusted grown-up","Stay near someone who helps you feel safe."],
    ["hug.svg","Ask for comfort","A hug or hand-hold if you want."],
    ["quiet.svg","Go somewhere familiar","Choose a safe, calm place with an adult."],
    ["teddy.svg","Hold something familiar","A favorite toy or blanket."],
    ["help.svg","Say: I need help","You can also point to this choice."],
    ["breathing.svg","Breathe gently together","Let a grown-up guide you."]
  ],
  overwhelmed: [
    ["quiet.svg","Make it quieter","Move with a grown-up to a calmer space."],
    ["headphones.svg","Try headphones","Only if they feel comfortable."],
    ["break.svg","Take a break","You don't need to finish right now."],
    ["pillow.svg","Hold a soft pillow","Choose what feels okay to your body."],
    ["grownup.svg","Find a grown-up","Ask them to help make things simpler."],
    ["breathing.svg","Try a gentle breath","Only if breathing practice feels okay."]
  ]
};

const senses = [
  { id:"see", title:"LOOK", subtitle:"Find something you can see.", image:"eye.svg", prompt:"Can you spot something blue, a shape, or something that moves?", examples:"Try: a window, a toy, a leaf, or a favorite color." },
  { id:"hear", title:"LISTEN", subtitle:"Notice a sound nearby.", image:"ear.svg", prompt:"What can you hear? Is it loud, quiet, near, or far?", examples:"Try: a clock, birds, a fan, or your own gentle footsteps." },
  { id:"smell", title:"SMELL", subtitle:"Notice a familiar smell.", image:"nose.svg", prompt:"Can you notice a smell from where you are?", examples:"Only notice safe, familiar smells from a comfortable distance. Never sniff unknown items." },
  { id:"taste", title:"TASTE", subtitle:"Notice a taste you already know.", image:"taste.svg", prompt:"Can you notice a taste in your mouth or take a sip of water if you want?", examples:"No need to eat anything new. Skip this one if it doesn't feel right." },
  { id:"feel", title:"FEEL", subtitle:"Notice something touching you.", image:"hand.svg", prompt:"Can you feel your feet, your clothes, or a soft object?", examples:"Choose a comfortable texture. Don't touch anything hot, sharp, or unfamiliar." }
];

const allEmotions = [...emotions, ...extraFeelings];
let currentEmotion = "calm";
let showAllIdeas = false;
let voiceEnabled = false;
let completedSenses = new Set();
let breathingActive = false;
let breathDirection = "in";
let breathTimer = null;
let painting = false;
let lastPoint = null;
let traceStarted = false;
let traceFinished = false;
let reachedFarSide = false;

const $ = (id) => document.getElementById(id);

function speak(text) {
  if (!voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.88;
  utterance.pitch = 1.04;
  window.speechSynthesis.speak(utterance);
}

function showScreen(name) {
  const target = $(name + "Screen");
  if (!target) return;
  document.querySelectorAll(".screen").forEach(s => { s.classList.remove("active", "screen-enter"); s.setAttribute("aria-hidden", "true"); });
  document.querySelectorAll(".nav-tab").forEach(t => t.classList.toggle("active", t.dataset.screen === name));
  target.classList.add("active");
  target.setAttribute("aria-hidden", "false");
  // Re-trigger a soft entrance on each visit; reduced-motion settings disable it in CSS.
  void target.offsetWidth;
  target.classList.add("screen-enter");
  const heading = target.querySelector("h1, h2");
  const journeyName = $("journeyName");
  if (journeyName) journeyName.textContent = name === "home" ? "Your Little World" : (heading?.textContent?.trim() || "Your Little World");
  const journeyHome = document.querySelector(".journey-home");
  if (journeyHome) journeyHome.hidden = name === "home";
  if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
  if (name === "breathing") resizeCanvas();
  window.scrollTo({ top: 0, behavior: document.body.classList.contains("ls-reduce-motion") ? "auto" : "smooth" });
}

function createEmotionStops() {
  const container = $("emotionStops");
  // The six core feelings stay visible. Extra feelings appear between them.
  const display = [...emotions, ...extraFeelings].sort((a,b) => b.level - a.level);
  display.forEach((emotion) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emotion-stop";
    button.dataset.emotion = emotion.id;
    button.style.top = `${100 - emotion.level * 0.84 - 7}%`;
    button.setAttribute("aria-label", `I feel ${emotion.label}`);
    button.innerHTML = `<img src="images/${emotion.id}.svg" alt=""><span>${emotion.label}</span>`;
    button.addEventListener("click", () => selectEmotion(emotion.id));
    container.appendChild(button);
  });
}

function selectEmotion(id) {
  const emotion = allEmotions.find(item => item.id === id);
  if (!emotion) return;
  currentEmotion = id;
  $("thermoMarker").style.top = `${100 - emotion.level * 0.84 - 7}%`;
  document.querySelectorAll(".emotion-stop").forEach(btn => btn.classList.toggle("selected", btn.dataset.emotion === id));
  $("supportFace").src = `images/${id}.svg`;
  $("supportFace").alt = `${emotion.label} feeling`;
  $("supportTitle").textContent = `You might be feeling ${emotion.label.toLowerCase()}`;
  $("supportMessage").textContent = emotion.message || "Let's see what could feel good right now.";
  showAllIdeas = false;
  renderSupportOptions();
  $("supportFeedback").textContent = "You are in charge. It's okay to take your time.";
  showScreen("support");
  speak(`${emotion.label}. ${emotion.message || "What would help?"}`);
}

function renderSupportOptions() {
  const options = supportIdeas[currentEmotion] || supportIdeas.calm;
  const visible = showAllIdeas ? options : options.slice(0, 6);
  $("supportOptions").innerHTML = "";
  visible.forEach(([image, title, description]) => {
    const button = document.createElement("button");
    button.className = "support-option";
    button.type = "button";
    button.innerHTML = `<img src="images/${image}" alt=""><strong>${title}</strong><span>${description}</span>`;
    button.addEventListener("click", () => {
      $("supportFeedback").textContent = `${title}. You can try it, or choose something else.`;
      speak(`${title}. ${description}`);
    });
    $("supportOptions").appendChild(button);
  });
}

function initThermometerDrag() {
  const thermo = $("thermometer");
  let dragging = false;
  const chooseAt = (clientY) => {
    const rect = thermo.getBoundingClientRect();
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    const level = Math.max(0, Math.min(100, (1 - y / rect.height) * 100));
    const nearest = allEmotions.reduce((best, item) =>
      Math.abs(item.level - level) < Math.abs(best.level - level) ? item : best
    , allEmotions[0]);
    currentEmotion = nearest.id;
    $("thermoMarker").style.top = `${100 - nearest.level * 0.84 - 7}%`;
    document.querySelectorAll(".emotion-stop").forEach(btn => btn.classList.toggle("selected", btn.dataset.emotion === nearest.id));
  };
  thermo.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".emotion-stop")) return;
    dragging = true;
    thermo.setPointerCapture(event.pointerId);
    chooseAt(event.clientY);
  });
  thermo.addEventListener("pointermove", (event) => { if (dragging) chooseAt(event.clientY); });
  thermo.addEventListener("pointerup", () => { if (dragging) { dragging = false; selectEmotion(currentEmotion); } });
  thermo.addEventListener("pointercancel", () => { dragging = false; });
}

function renderSenses() {
  $("senseGrid").innerHTML = "";
  senses.forEach(sense => {
    const card = document.createElement("article");
    card.className = "sense-card" + (completedSenses.has(sense.id) ? " done" : "");
    card.innerHTML = `<img src="images/${sense.image}" alt=""><h2>${sense.title}</h2><p>${sense.subtitle}</p><button type="button">${completedSenses.has(sense.id) ? "Noticed ✓" : "Let's look"}</button>`;
    card.querySelector("button").addEventListener("click", () => {
      const isDone = completedSenses.has(sense.id);
      if (isDone) completedSenses.delete(sense.id); else completedSenses.add(sense.id);
      renderSenses();
      $("groundingEncouragement").textContent = isDone ? "You can notice it again later." : `${sense.prompt} ${sense.examples}`;
      speak(sense.prompt);
      updateGroundingProgress();
    });
    $("senseGrid").appendChild(card);
  });
  updateGroundingProgress();
}

function updateGroundingProgress() {
  const count = completedSenses.size;
  $("groundingCount").textContent = `${count} of 5 noticed`;
  $("groundingProgress").style.width = `${count * 20}%`;
  if (count === 5) $("groundingEncouragement").textContent = "You noticed all five senses. Wonderful noticing!";
}

function setupBreathingCanvas() {
  const canvas = $("paintCanvas");
  const ctx = canvas.getContext("2d");
  const stage = $("rainbowStage");
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };
  window.resizeCanvas = resize;
  resize();

  const pointFromEvent = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const paint = (from, to) => {
    const rect = canvas.getBoundingClientRect();
    const colors = ["#e89c9c", "#edbd91", "#e9d58f", "#a9cbb0", "#9fc7e5", "#c2b4df"];
    const xRatio = Math.max(0, Math.min(1, to.x / rect.width));
    const color = colors[Math.min(colors.length - 1, Math.floor(xRatio * colors.length))];
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(12, rect.width * .023);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  };
  const updatePrompt = (point, previousPoint) => {
    const rect = canvas.getBoundingClientRect();
    const progress = point.x / rect.width;
    const movingRight = !previousPoint || point.x >= previousPoint.x;
    if (movingRight && !reachedFarSide) {
      $("breathPrompt").textContent = "Breathe in gently";
      $("breathSubprompt").textContent = "Trace up and over the rainbow.";
      $("breathOrb").classList.add("inhale");
      breathDirection = "in";
    } else {
      $("breathPrompt").textContent = "Breathe out slowly";
      $("breathSubprompt").textContent = "Trace back along the return path.";
      $("breathOrb").classList.remove("inhale");
      breathDirection = "out";
    }
    if (progress > .86) {
      reachedFarSide = true;
      $("breathPrompt").textContent = "Now breathe out slowly";
      $("breathSubprompt").textContent = "Follow the path back to the beginning.";
      $("breathOrb").classList.remove("inhale");
      breathDirection = "out";
    }
    if (reachedFarSide && progress < .16 && previousPoint && point.x < previousPoint.x) {
      traceFinished = true;
      $("breathPrompt").textContent = "You did it. Take a little pause.";
      $("breathSubprompt").textContent = "You can trace again or finish here.";
      $("breathingComplete").hidden = false;
      speak("You made a rainbow. Thank you for taking a little pause.");
    }
  };
  canvas.addEventListener("pointerdown", (event) => {
    painting = true;
    canvas.setPointerCapture(event.pointerId);
    lastPoint = pointFromEvent(event);
    reachedFarSide = false;
    updatePrompt(lastPoint, null);
    $("breathingComplete").hidden = true;
    $("breathPrompt").textContent = "Breathe in gently";
    $("breathSubprompt").textContent = "Follow the rainbow up and over.";
    $("breathOrb").classList.add("inhale");
    speak("Breathe in gently as you trace up.");
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!painting || !lastPoint) return;
    const next = pointFromEvent(event);
    paint(lastPoint, next);
    updatePrompt(next, lastPoint);
    lastPoint = next;
  });
  const stopPaint = () => { painting = false; lastPoint = null; };
  canvas.addEventListener("pointerup", stopPaint);
  canvas.addEventListener("pointercancel", stopPaint);
  $("resetBreathing").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    traceStarted = false; traceFinished = false; reachedFarSide = false;
    $("breathingComplete").hidden = true;
    $("breathPrompt").textContent = "Touch the rainbow to begin";
    $("breathSubprompt").textContent = "Trace the colorful path at your own pace.";
    $("breathOrb").classList.remove("inhale");
  });
  $("startBreathing").addEventListener("click", () => {
    $("breathPrompt").textContent = "Breathe in gently";
    $("breathSubprompt").textContent = "Touch the left side and trace up and over.";
    speak("When you are ready, touch the rainbow. Breathe in gently as you trace up.");
  });
}

function init() {
  createEmotionStops();
  initThermometerDrag();
  renderSenses();
  setupBreathingCanvas();

  document.querySelectorAll(".nav-tab").forEach(tab => tab.addEventListener("click", () => showScreen(tab.dataset.screen)));
  $("homeButton").addEventListener("click", (event) => { event.preventDefault(); showScreen("home"); });
  document.querySelectorAll("[data-go-screen]").forEach(button => button.addEventListener("click", () => showScreen(button.dataset.goScreen)));
  showScreen("home");
  $("backToFeelings").addEventListener("click", () => showScreen("feelings"));
  $("notSureButton").addEventListener("click", () => selectEmotion("confused"));
  $("tryAnotherButton").addEventListener("click", () => {
    showAllIdeas = !showAllIdeas;
    renderSupportOptions();
    $("tryAnotherButton").textContent = showAllIdeas ? "Show fewer ideas" : "Show me other ideas";
  });
  $("helpPleaseButton").addEventListener("click", () => {
    $("supportFeedback").textContent = "Find a trusted grown-up and show them this screen. You deserve help.";
    speak("Let's find a trusted grown-up.");
  });
  $("soundToggle").addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    $("soundToggle").setAttribute("aria-pressed", String(voiceEnabled));
    $("soundLabel").textContent = voiceEnabled ? "Voice on" : "Voice off";
    $("soundToggle").querySelector("span:first-child").textContent = voiceEnabled ? "🔊" : "🔈";
    if (!voiceEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
  });
  $("resetGrounding").addEventListener("click", () => {
    completedSenses.clear();
    $("groundingEncouragement").textContent = "You don't have to find everything. Just noticing is enough.";
    renderSenses();
  });
  $("startBreathing").addEventListener("click", () => {
    if (!traceStarted && !traceFinished) $("breathPrompt").textContent = "Touch the left side of the rainbow";
  });
}

document.addEventListener("DOMContentLoaded", init);


// ---------------------------------------------------------------------------
// CARD LIBRARY, PARENT ROUTINE BUILDER, AND EDITABLE SENSORY TRACKER
// Edit this card list to add, rename, or reorganize picture cards.
const cardLibrary = [
  {id:"draw", title:"Draw or color", group:"activities", image:"draw.svg", detail:"Make marks, colors, or pictures."},
  {id:"blocks", title:"Build with blocks", group:"activities", image:"blocks.svg", detail:"Stack, sort, or build."},
  {id:"dance", title:"Move and dance", group:"activities", image:"dance.svg", detail:"Choose a movement you enjoy."},
  {id:"outside", title:"Go outside", group:"activities", image:"outside.svg", detail:"Explore a comfortable outdoor space."},
  {id:"book", title:"Read a book", group:"activities", image:"share.svg", detail:"Look at a favorite book together."},
  {id:"music", title:"Listen to music", group:"activities", image:"music.svg", detail:"Choose a familiar sound or song."},
  {id:"bubbles", title:"Blow bubbles", group:"calming", image:"bubbles.svg", detail:"Watch bubbles float, if this feels good."},
  {id:"breathing", title:"Rainbow breathing", group:"calming", image:"breathing.svg", detail:"Trace the rainbow at your own pace."},
  {id:"quiet", title:"Quiet space", group:"calming", image:"quiet.svg", detail:"Take a pause in a comfortable place."},
  {id:"headphones", title:"Headphones", group:"calming", image:"headphones.svg", detail:"Use only if they feel comfortable."},
  {id:"pillow", title:"Soft pillow", group:"calming", image:"pillow.svg", detail:"Rest with a soft pillow if you like."},
  {id:"teddy", title:"Favorite soft toy", group:"calming", image:"teddy.svg", detail:"Hold a familiar comfort item."},
  {id:"morning", title:"Wake up", group:"routine", image:"schedule.svg", detail:"Start the day gently."},
  {id:"dress", title:"Get dressed", group:"routine", image:"schedule.svg", detail:"Choose comfortable clothes."},
  {id:"breakfast", title:"Breakfast", group:"routine", image:"taste.svg", detail:"Have breakfast and a drink."},
  {id:"teeth", title:"Brush teeth", group:"routine", image:"schedule.svg", detail:"Use the steps that work for your child."},
  {id:"school", title:"School or learning", group:"routine", image:"blocks.svg", detail:"Get ready for the next activity."},
  {id:"bedtime", title:"Bedtime", group:"routine", image:"quiet.svg", detail:"Move toward a restful evening."},
  {id:"help", title:"I need help", group:"communication", image:"help.svg", detail:"Please help me."},
  {id:"break", title:"I need a break", group:"communication", image:"break.svg", detail:"I need to pause."},
  {id:"stop", title:"Please stop", group:"communication", image:"hand.svg", detail:"I want this to stop."},
  {id:"quiet-request", title:"Too loud", group:"communication", image:"ear.svg", detail:"The sound is too much."},
  {id:"hurt", title:"Something hurts", group:"communication", image:"grownup.svg", detail:"I need help with my body."},
  {id:"drink", title:"I need a drink", group:"communication", image:"taste.svg", detail:"I am thirsty."},
  {id:"toilet", title:"Toilet", group:"communication", image:"schedule.svg", detail:"I need the bathroom."},
  {id:"more-time", title:"More time", group:"communication", image:"schedule.svg", detail:"Please give me more time."},
  {id:"hug", title:"Can I have a hug?", group:"communication", image:"hug.svg", detail:"Only if I want a hug."},
  {id:"finished", title:"I'm finished", group:"communication", image:"share.svg", detail:"I have finished this activity."},
  {id:"well-done", title:"I tried", group:"rewards", image:"happy.svg", detail:"Celebrate effort, not perfection."},
  {id:"choice", title:"Choose a favorite", group:"rewards", image:"blocks.svg", detail:"Pick a favorite activity."},
  {id:"story", title:"Story time", group:"rewards", image:"share.svg", detail:"Share a favorite story."}
];
const cardGroups = ["activities","calming","routine","communication","rewards"];
const cardGroupNames = {activities:"Activities",calming:"Calming",routine:"Routine",communication:"I need...",rewards:"Celebrations"};
let activeKidCategory = "activities";
let activeParentCategory = "activities";
let routineItems = [];
let trackerColumns = ["Date","Sensory strategy","Duration","Task / routine","Behaviors","Effects"];
let trackerRows = [];
const STORAGE = {routine:"littleStepsRoutineV2", tracker:"littleStepsTrackerV2"};

function makeCardElement(card, parentMode=false) {
  const article = document.createElement("article");
  article.className = "picture-card" + (parentMode ? " draggable-card" : "");
  if (parentMode) {
    article.draggable = true;
    article.dataset.cardId = card.id;
    article.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", card.id);
      e.dataTransfer.effectAllowed = "copy";
    });
  }
  const img = document.createElement("img");
  img.src = `images/${card.image}`;
  img.alt = "";
  const title = document.createElement("strong");
  title.textContent = card.title;
  const detail = document.createElement("span");
  detail.textContent = card.detail;
  article.append(img,title,detail);
  if (parentMode) {
    const add = document.createElement("button");
    add.type = "button"; add.className = "soft-button small-button"; add.textContent = "Add to routine";
    add.addEventListener("click", () => addRoutineCard(card.id));
    article.append(add);
  } else {
    article.tabIndex = 0;
    article.setAttribute("role","button");
    article.setAttribute("aria-label",`${card.title}. ${card.detail}`);
    const choose = () => {
      const msg = card.group === "communication"
        ? `You chose: ${card.title}. A grown-up can help you with this.`
        : `You chose: ${card.title}. You can try it, change your mind, or choose another card.`;
      $("cardMessage").textContent = msg;
      speak(card.title);
    };
    article.addEventListener("click",choose);
    article.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}});
  }
  return article;
}

function renderKidCards() {
  const host=$("kidCardLibrary"); if(!host) return;
  host.innerHTML="";
  cardLibrary.filter(c=>c.group===activeKidCategory).forEach(c=>host.append(makeCardElement(c)));
  document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("active",b.dataset.category===activeKidCategory));
}
function renderParentCards() {
  const host=$("parentCardLibrary"); if(!host) return;
  host.innerHTML="";
  cardLibrary.filter(c=>c.group===activeParentCategory).forEach(c=>host.append(makeCardElement(c,true)));
  document.querySelectorAll("[data-parent-category]").forEach(b=>b.classList.toggle("active",b.dataset.parentCategory===activeParentCategory));
}
function addRoutineCard(id) {
  const card=[...cardLibrary,...(typeof customCards!=='undefined'?customCards:[])].find(c=>c.id===id); if(!card) return;
  routineItems.push({id:card.id, instance:Date.now()+Math.random()});
  renderRoutine();
}
function renderRoutine() {
  const host=$("routineDropzone"); if(!host) return;
  host.innerHTML="";
  if(!routineItems.length) {
    const empty=document.createElement("li"); empty.className="routine-empty"; empty.textContent="Your routine cards will appear here. Add a card or drag one from the library."; host.append(empty); return;
  }
  routineItems.forEach((item,index)=>{
    const card=[...cardLibrary,...(typeof customCards!=='undefined'?customCards:[])].find(c=>c.id===item.id); if(!card) return;
    const li=document.createElement("li"); li.className="routine-item"; li.draggable=true; li.dataset.index=index;
    li.addEventListener("dragstart",e=>{e.dataTransfer.setData("text/routine-index",String(index));e.dataTransfer.effectAllowed="move";});
    const num=document.createElement("span"); num.className="routine-number"; num.textContent=String(index+1);
    const img=card.image?document.createElement("img"):document.createElement("span"); if(card.image){img.src=`images/${card.image}`;img.alt="";}else{img.textContent=card.emoji||'🖼️';img.className='big-emoji';}
    const label=document.createElement("span"); label.className="routine-label"; label.textContent=card.title;
    const up=document.createElement("button"); up.type="button";up.className="outline-button small-button";up.textContent="↑";up.setAttribute("aria-label",`Move ${card.title} up`);up.disabled=index===0;
    up.addEventListener("click",()=>moveRoutine(index,index-1));
    const down=document.createElement("button");down.type="button";down.className="outline-button small-button";down.textContent="↓";down.setAttribute("aria-label",`Move ${card.title} down`);down.disabled=index===routineItems.length-1;
    down.addEventListener("click",()=>moveRoutine(index,index+1));
    const remove=document.createElement("button");remove.type="button";remove.className="outline-button small-button";remove.textContent="×";remove.setAttribute("aria-label",`Remove ${card.title}`);remove.addEventListener("click",()=>{routineItems.splice(index,1);renderRoutine();if(window.saveRoutine)window.saveRoutine();});
    li.append(num,img,label,up,down,remove);host.append(li);
  });
}
function moveRoutine(from,to) {
  if(to<0||to>=routineItems.length) return;
  const [item]=routineItems.splice(from,1);routineItems.splice(to,0,item);renderRoutine();
}
function setupRoutineBuilder() {
  try { routineItems=JSON.parse(localStorage.getItem(STORAGE.routine)||"[]"); } catch { routineItems=[]; }
  renderParentCards();renderRoutine();
  $("routineDropzone").addEventListener("dragover",e=>{e.preventDefault();e.dataTransfer.dropEffect="move";});
  $("routineDropzone").addEventListener("drop",e=>{
    e.preventDefault();
    const cardId=e.dataTransfer.getData("text/plain");
    const from=e.dataTransfer.getData("text/routine-index");
    if(cardId) addRoutineCard(cardId);
    else if(from!=="") { const source=Number(from); const target=e.target.closest(".routine-item"); const to=target?Number(target.dataset.index):routineItems.length-1; moveRoutine(source,to); }
  });
  $("clearRoutine").addEventListener("click",()=>{routineItems=[];renderRoutine();});
  $("saveRoutine").addEventListener("click",()=>{
    localStorage.setItem(STORAGE.routine,JSON.stringify(routineItems));
    $("routineStatus").textContent="Routine saved on this device.";
  });
}

function loadTracker() {
  try {
    const saved=JSON.parse(localStorage.getItem(STORAGE.tracker)||"null");
    if(saved && Array.isArray(saved.columns) && Array.isArray(saved.rows)) {trackerColumns=saved.columns;trackerRows=saved.rows;}
  } catch {}
}
function saveTracker() {
  localStorage.setItem(STORAGE.tracker,JSON.stringify({columns:trackerColumns,rows:trackerRows}));
  $("trackerStatus").textContent="Saved on this device. Download a CSV to keep a separate copy.";
}
function renderTracker() {
  const head=$("trackerHead"), body=$("trackerBody"); if(!head||!body)return;
  head.innerHTML="";body.innerHTML="";
  const tr=document.createElement("tr");
  trackerColumns.forEach((col,i)=>{
    const th=document.createElement("th"); th.contentEditable="true";th.spellcheck=true;th.textContent=col;th.setAttribute("aria-label",`Edit column heading ${col}`);
    th.addEventListener("input",()=>{trackerColumns[i]=th.textContent;saveTracker();});
    tr.append(th);
  });
  const actionHead=document.createElement("th");actionHead.textContent="";tr.append(actionHead);head.append(tr);
  trackerRows.forEach((row,rowIndex)=>{
    const rowEl=document.createElement("tr");
    trackerColumns.forEach((col,colIndex)=>{
      const td=document.createElement("td");td.contentEditable="true";td.spellcheck=true;td.textContent=row[colIndex]||"";
      td.setAttribute("aria-label",`${col}, entry ${rowIndex+1}`);
      td.addEventListener("input",()=>{row[colIndex]=td.textContent;saveTracker();});
      rowEl.append(td);
    });
    const action=document.createElement("td");action.className="tracker-action";
    const del=document.createElement("button");del.type="button";del.className="outline-button small-button";del.textContent="Remove";del.addEventListener("click",()=>{trackerRows.splice(rowIndex,1);renderTracker();saveTracker();});
    action.append(del);rowEl.append(action);body.append(rowEl);
  });
}
function setupTracker() {
  loadTracker();renderTracker();
  $("addTrackerRow").addEventListener("click",()=>{
    const row=trackerColumns.map(()=> "");
    const dateIndex=trackerColumns.findIndex(c=>c.toLowerCase()==="date");
    if(dateIndex>=0) row[dateIndex]=new Date().toLocaleDateString("en-US");
    trackerRows.push(row);renderTracker();saveTracker();
  });
  $("addTrackerColumn").addEventListener("click",()=>{
    const name=`New column ${trackerColumns.length-5}`;
    trackerColumns.push(name);trackerRows.forEach(r=>r.push(""));renderTracker();saveTracker();
    const last=$("trackerHead").querySelector("th:last-child");
    if(last) last.focus();
  });
  $("clearTracker").addEventListener("click",()=>{
    if(!confirm("Clear all tracker entries on this device?"))return;
    trackerRows=[];renderTracker();saveTracker();
  });
  $("downloadTracker").addEventListener("click",()=>{
    const matrix=[trackerColumns,...trackerRows].map(row=>row.map(value=>`"${String(value??"").replace(/"/g,'""')}"`).join(","));
    const blob=new Blob(["\uFEFF"+matrix.join("\r\n")],{type:"text/csv;charset=utf-8;"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="little-steps-sensory-tracker.csv";document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
    $("trackerStatus").textContent="CSV download prepared. Store it somewhere private and secure.";
  });
}

function setParentMode(enabled) {
  document.body.classList.toggle("parent-mode",enabled);
  $("modeToggle").setAttribute("aria-pressed",String(enabled));
  $("modeToggle").textContent=enabled?"Switch to kid mode":"Parent mode";
  document.querySelectorAll(".nav-tab").forEach(tab=>{
    const mode=tab.dataset.mode||"kid";
    tab.hidden=enabled ? mode!=="parent" : mode!=="kid";
  });
  showScreen(enabled?"grownups":"home");
}
function setupCardAndParentFeatures() {
  document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{activeKidCategory=b.dataset.category;renderKidCards();}));
  document.querySelectorAll("[data-parent-category]").forEach(b=>b.addEventListener("click",()=>{activeParentCategory=b.dataset.parentCategory;renderParentCards();}));
  $("modeToggle").addEventListener("click",()=>setParentMode(!$("modeToggle").getAttribute("aria-pressed")||$("modeToggle").getAttribute("aria-pressed")==="false"));
  renderKidCards();setupRoutineBuilder();setupTracker();setParentMode(false);
}
document.addEventListener("DOMContentLoaded", setupCardAndParentFeatures);

// ---------------------------------------------------------------------------
// LITTLE STEPS EXPANSION: playful activities, communication, First–Then, and
// optional private Supabase sync. All child activities can be skipped.
const LS_EXTRA = {
  customCards: 'littleStepsCustomCardsV1', firstThen: 'littleStepsFirstThenV1',
  settings: 'littleStepsSettingsV1'
};
let customCards = [];
try { customCards = JSON.parse(localStorage.getItem(LS_EXTRA.customCards) || '[]'); if(!Array.isArray(customCards)) customCards=[]; } catch { customCards=[]; }
let firstThenPick = {first:null, then:null};
try { firstThenPick = JSON.parse(localStorage.getItem(LS_EXTRA.firstThen) || '{"first":null,"then":null}'); } catch { firstThenPick = {first:null,then:null}; }
let firstThenNextSlot = 'first';
let micStream = null, micContext = null, micFrame = null, micGame = null, micLastTrigger = 0;
let activeBreathGame = 'candle';
let findRound = [], findTargets = [], findIndex = 0, findTargetItem = null;
let findParentSettings = {scene:'construction',level:'easy',targets:[]};
try { findParentSettings = {...findParentSettings,...JSON.parse(localStorage.getItem('littleStepsFindSettingsV1')||'{}')}; } catch {}
let selectedColor = '#e9a0a0';
let puzzleNext = 1;
let mazePosition = 0;

// Prefer a natural-sounding English voice supplied by the device/browser.
function speak(text) {
  if (!voiceEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(String(text));
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter(v => /^en(-|_)/i.test(v.lang));
  const preferred = english.find(v => /natural|premium|samantha|ava|jenny|aria|google us english/i.test(v.name)) || english.find(v => /female/i.test(v.name)) || english[0];
  if (preferred) utterance.voice = preferred;
  utterance.rate = 0.91; utterance.pitch = 1.08; utterance.volume = Math.max(0.1, Math.min(1, (window.LittleStepsComfort?.voiceVolume ?? 70) / 100));
  window.speechSynthesis.speak(utterance);
}

const originalShowScreen = showScreen;
showScreen = function(name) {
  if (micStream && name !== 'breathingFun') stopMic();
  originalShowScreen(name);
  if (name === 'findIt') { if(findParentSettings){$('findScene').value=findParentSettings.scene||'construction';$('findLevel').value=findParentSettings.level||'easy';} startFindRound(); }
  if (name === 'firstThen') renderFirstThenChoices('kid');
  if (name === 'cardMaker') renderCustomCards();
  if (name === 'parentFirstThen') renderFirstThenChoices('parent');
};

function addExpansionNavShortcuts() {
  const bar = document.createElement('div'); bar.className = 'quick-access'; bar.id = 'quickAccess';
  bar.innerHTML = '<button data-quick="pause">⏸ Stop / Pause</button><button data-quick="needs">💬 I Need</button><button data-quick="feelings">♡ Feelings</button>';
  document.querySelector('main').prepend(bar);
  bar.addEventListener('click', e => { const b=e.target.closest('[data-quick]'); if(b) showScreen(b.dataset.quick); });
}

function selectBreathGame(kind) {
  activeBreathGame = kind; $('breathPicker').hidden = true; $('breathGamePanel').hidden = false;
  const config = {
    candle:['Blow out the pretend candles','🕯️　🕯️　🕯️','The little flames are glowing.'],
    bubbles:['Make bubbles with your wand','🪄','Ready to make some bubbles?'],
    dragon:['Help the friendly dragon breathe','🐉','The dragon is ready for a gentle puff.']
  }[kind];
  $('breathGameTitle').textContent=config[0]; $('breathCharacter').textContent=config[1]; $('breathEffect').textContent=config[2];
  $('micStatus').textContent='Microphone is off. It only listens while you start this game.';
  speak(config[2]);
}
function playBreathEffect() {
  const character=$('breathCharacter'), effect=$('breathEffect');
  if(activeBreathGame==='candle') { character.innerHTML='<span class="candle">🕯️</span><span class="candle">🕯️</span><span class="candle">🕯️</span>'; effect.textContent='Flicker, flicker…'; character.classList.remove('flames-out');character.classList.add('flames-flicker');setTimeout(()=>{character.classList.remove('flames-flicker');character.classList.add('flames-out');effect.textContent='The pretend candles are out!';},650); }
  if(activeBreathGame==='bubbles') { effect.textContent='Bubbles are floating! Tap them to pop.'; character.innerHTML='<span class="bubble-pop">🫧</span><span class="bubble-pop">🫧</span><span class="bubble-pop">🫧</span><span class="bubble-pop">🫧</span>'; character.classList.remove('flames-out'); character.querySelectorAll('.bubble-pop').forEach(b=>b.addEventListener('click',()=>b.remove())); }
  if(activeBreathGame==='dragon') { character.textContent='🐉　✨　🔥'; effect.textContent='A tiny pretend dragon puff!'; character.classList.remove('flames-out'); }
  speak(activeBreathGame==='bubbles'?'Look at the bubbles! Tap to pop them.':'Lovely gentle puff. You can stop now.');
}
async function startMic() {
  if(!navigator.mediaDevices?.getUserMedia) { $('micStatus').textContent='Microphone access is not available here. You can tap to play instead.'; return; }
  try {
    micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    const AC=window.AudioContext||window.webkitAudioContext; micContext=new AC(); const source=micContext.createMediaStreamSource(micStream); const analyser=micContext.createAnalyser(); analyser.fftSize=512; source.connect(analyser);
    const data=new Uint8Array(analyser.fftSize); micGame=activeBreathGame; $('micStatus').textContent='Listening now. Make a gentle sound toward the device, or tap to play. No audio is recorded or saved.';
    const tick=()=>{ if(!micStream)return; analyser.getByteTimeDomainData(data); let sum=0; for(let i=0;i<data.length;i++){const v=(data[i]-128)/128;sum+=v*v;} const rms=Math.sqrt(sum/data.length); const now=Date.now(); if(rms>.10 && now-micLastTrigger>1300){micLastTrigger=now;playBreathEffect();} micFrame=requestAnimationFrame(tick); }; tick();
  } catch(err) { $('micStatus').textContent='Microphone permission was not given or is unavailable. Tap to play instead.'; stopMic(false); }
}
function stopMic(update=true) { if(micFrame) cancelAnimationFrame(micFrame); micFrame=null; if(micStream) micStream.getTracks().forEach(t=>t.stop()); micStream=null; if(micContext){micContext.close().catch(()=>{});micContext=null;} if(update && $('micStatus')) $('micStatus').textContent='Microphone is off. Nothing was recorded or saved.'; }

const wheelActivities=['Draw or color 🎨','Build with blocks 🧱','Dance or wiggle 💃','Read a story 📚','Find something blue 🔵','Stretch like an animal 🐾','Play with bubbles 🫧','Try a little puzzle 🧩'];
function spinWheel(){ const result=wheelActivities[Math.floor(Math.random()*wheelActivities.length)]; $('wheelResult').textContent='🎡'; $('activityWheel').classList.remove('spinning'); void $('activityWheel').offsetWidth; $('activityWheel').classList.add('spinning'); setTimeout(()=>{ $('wheelResult').textContent=result; $('wheelMessage').textContent=`Your activity: ${result}. You can try it or spin again.`; speak(`How about ${result}`); },950); }
function countToFive(){const track=$('countTrack'), theme=$('countTheme').value; track.innerHTML=''; let n=0; const step=()=>{n++;const item=document.createElement('span');item.textContent=theme;item.className='count-character';track.append(item);const label=document.createElement('b');label.textContent=String(n);track.append(label);speak(String(n));if(n<5)setTimeout(step,850);else speak('You counted to five. Well done!');}; step();}
function rocketLaunch(){let n=3;const stage=$('rocketStage');$('rocketMessage').textContent='Get ready…';const tick=()=>{if(n>0){$('rocketMessage').textContent=String(n);speak(String(n));stage.textContent='🚀';n--;setTimeout(tick,850);}else{stage.textContent='🚀　✨　☁️';stage.classList.add('rocket-fly');$('rocketMessage').textContent='Blast off!';speak('Blast off!');setTimeout(()=>stage.classList.remove('rocket-fly'),1500);}};tick();}

const findScenes={
 construction:[['🚜','excavator'],['⛑️','hard hat'],['🚧','traffic cone'],['🚚','dump truck'],['🪏','shovel'],['🦺','safety vest'],['🛞','tire'],['🪣','bucket'],['🔧','wrench'],['🪨','rock'],['🏗️','crane'],['🧱','brick'],['🛻','work truck'],['🪵','wood'],['⚙️','gear'],['🦺','vest']],
 park:[['🦋','butterfly'],['🔴','red ball'],['🪁','kite'],['🐕','dog'],['🍦','ice cream'],['🌼','flower'],['🛝','slide'],['🌳','tree'],['🧺','picnic basket'],['🛴','scooter'],['🐦','bird'],['☀️','sun'],['🧢','hat'],['🫧','bubble'],['🛝','playground'],['🍎','apple']],
 school:[['🎒','backpack'],['🖍️','crayons'],['🧸','teddy bear'],['📚','book'],['🍱','lunchbox'],['🧱','blocks'],['✏️','pencil'],['📏','ruler'],['🖌️','paintbrush'],['🧩','puzzle'],['🪑','chair'],['🚌','school bus'],['📝','paper'],['🔔','bell'],['⭐','star'],['✂️','scissors']]
};
// Public bridge for optional feature modules while keeping app state encapsulated.
window.LittleStepsState={get scenes(){return findScenes;},get parentFindSettings(){return findParentSettings;},get targets(){return findTargets;},set targets(v){findTargets=v;},get round(){return findRound;},set round(v){findRound=v;},get index(){return findIndex;},set index(v){findIndex=v;}};
function startFindRound(){const scene=$('findScene')?.value||'construction', level=$('findLevel')?.value||'easy';const all=findScenes[scene];const sceneCount=level==='easy'?8:level==='medium'?12:16;const targetCount=level==='easy'?3:level==='medium'?5:7;const selected=(findParentSettings.scene===scene&&Array.isArray(findParentSettings.targets)&&findParentSettings.targets.length)?all.filter(item=>findParentSettings.targets.includes(item[1])):[];findTargets=(selected.length?selected:[...all].sort(()=>Math.random()-.5)).slice(0,targetCount);const distractors=[...all].filter(item=>!findTargets.includes(item)).sort(()=>Math.random()-.5);findRound=[...findTargets,...distractors].slice(0,sceneCount).sort(()=>Math.random()-.5);findIndex=0;renderFindRound();}
function renderFindRound(){if(!$('hiddenScene'))return;const scene=$('findScene').value;const items=findRound.length?findRound:findScenes[scene].slice(0,8);findTargetItem=findTargets[findIndex];if(!findTargetItem){$('findPrompt').textContent='You found everything!';$('findTarget').textContent='🌟';$('findProgress').textContent=`${findIndex} found`;return;}$('findTarget').textContent=findTargetItem[0];$('findPrompt').textContent=`Find the ${findTargetItem[1]}`;$('findProgress').textContent=`${findIndex} of ${findTargets.length} found`;const host=$('hiddenScene');host.innerHTML='';items.forEach((item,i)=>{const b=document.createElement('button');b.className='hidden-object';b.textContent=item[0];b.setAttribute('aria-label',item[1]);b.addEventListener('click',()=>{if(item===findTargetItem){b.classList.add('found');$('findFeedback').textContent=`You found the ${item[1]}! Great looking.`;speak('You found it!');findIndex++;if(findIndex>=findTargets.length){$('findPrompt').textContent='You found everything!';$('findTarget').textContent='🌟';$('findProgress').textContent=`${findIndex} found`;speak('You found everything. Wonderful looking!');}else setTimeout(renderFindRound,700);}else{$('findFeedback').textContent='Good looking! Keep searching. You can ask for a hint.';}});host.append(b);});}
function findHint(){const buttons=[...$('hiddenScene').children];const idx=findRound.indexOf(findTargetItem);if(buttons[idx]){buttons[idx].classList.add('hinted');setTimeout(()=>buttons[idx]?.classList.remove('hinted'),1200);} $('findFeedback').textContent=`Hint: look for ${findTargetItem[0]}.`;}

const needCards=[['🆘','I need help'],['⏸️','I need a break'],['🤫','I need quiet'],['💧','I need a drink'],['🍎','I am hungry'],['🚽','I need the toilet'],['🕰️','I need more time'],['🛑','Please stop'],['🤕','Something hurts'],['🤗','I want a hug'],['👂','Too loud'],['🙋','I need a grown-up']];
const amCards=[['😊','I am happy'],['😟','I am worried'],['😢','I am sad'],['😠','I am angry'],['😴','I am tired'],['😵‍💫','I feel overwhelmed'],['🤔','I am confused'],['😌','I am calm'],['🤩','I am excited'],['😨','I am scared'],['🥰','I feel loved'],['😐','I am not sure']];
function renderVoiceCards(kind='needs'){const host=$('voiceCardGrid');if(!host)return;host.innerHTML='';(kind==='needs'?needCards:amCards).forEach(([emoji,label])=>{const b=document.createElement('button');b.className='picture-card';b.innerHTML=`<span class="big-emoji">${emoji}</span><strong>${label}</strong>`;b.addEventListener('click',()=>{$('voiceCardFeedback').textContent=`You shared: ${label}. A grown-up can listen and help.`;speak(label);});host.append(b);});}

function renderFirstThenChoices(mode){const host=$(mode==='kid'?'firstThenChoices':'parentFirstThenChoices');if(!host)return;host.innerHTML='';const list=[...cardLibrary,...customCards];list.forEach(card=>{const b=document.createElement('button');b.className='picture-card';b.draggable=true;b.innerHTML=`${card.emoji?`<span class="big-emoji">${escapeHtml(card.emoji)}</span>`:(card.image?`<img src="images/${escapeHtml(card.image)}" alt="">`:'<span class="big-emoji">🖼️</span>')}<strong>${escapeHtml(card.title)}</strong><small>${escapeHtml(card.detail||'')}</small>`;b.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',card.id));b.addEventListener('click',()=>{const slot=firstThenNextSlot;firstThenPick[slot]=card;firstThenNextSlot=slot==='first'?'then':'first';localStorage.setItem(LS_EXTRA.firstThen,JSON.stringify(firstThenPick));cloudSave('first_then',firstThenPick);renderFirstThenSlots(mode);});host.append(b);});renderFirstThenSlots(mode);}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderFirstThenSlots(mode){['first','then'].forEach(k=>{const el=$(mode==='kid'?(k==='first'?'kidFirstSlot':'kidThenSlot'):(k==='first'?'parentFirstSlot':'parentThenSlot'));if(el){const c=firstThenPick[k];el.innerHTML=c?`${c.emoji?`<span>${escapeHtml(c.emoji)}</span>`:(c.image?`<img src="images/${escapeHtml(c.image)}" alt="">`:'<span>🖼️</span>')}<strong>${escapeHtml(c.title)}</strong>`:'Choose a picture';}});}
function resetFirstThen(){firstThenPick={first:null,then:null};firstThenNextSlot='first';localStorage.setItem(LS_EXTRA.firstThen,JSON.stringify(firstThenPick));cloudSave('first_then',firstThenPick);renderFirstThenSlots('kid');renderFirstThenSlots('parent');}
function setupFirstThenDrop(){[['kidFirstSlot','first'],['kidThenSlot','then'],['parentFirstSlot','first'],['parentThenSlot','then']].forEach(([id,slot])=>{const el=$(id);if(!el)return;el.addEventListener('dragover',e=>e.preventDefault());el.addEventListener('drop',e=>{e.preventDefault();const id=e.dataTransfer.getData('text/plain');const card=[...cardLibrary,...customCards].find(c=>c.id===id);if(card){firstThenPick[slot]=card;firstThenNextSlot=slot==='first'?'then':'first';localStorage.setItem(LS_EXTRA.firstThen,JSON.stringify(firstThenPick));cloudSave('first_then',firstThenPick);renderFirstThenSlots(slot.startsWith('parent')?'parent':'kid');}});});}

function updateCustomPreview(){const emoji=$('newCardEmoji').value||'🖼️',name=$('newCardName').value||'Your new card',detail=$('newCardDetail').value||'A picture to help share';$('customCardPreview').innerHTML=`<span>${escapeHtml(emoji)}</span><strong>${escapeHtml(name)}</strong><small>${escapeHtml(detail)}</small>`;}
function renderCustomCards(){const host=$('customCardList');if(!host)return;host.innerHTML='';customCards.forEach((c,i)=>{const row=document.createElement('div');row.className='custom-card-row';row.textContent=`${c.emoji} ${c.title}`;const del=document.createElement('button');del.className='outline-button small-button';del.textContent='Remove';del.addEventListener('click',()=>{customCards.splice(i,1);localStorage.setItem(LS_EXTRA.customCards,JSON.stringify(customCards));cloudSave('custom_cards',customCards);renderCustomCards();renderKidCards();renderParentCards();});row.append(del);host.append(row);});}
function createCustomCard(){const title=$('newCardName').value.trim();if(!title){$('makerStatus').textContent='Add a name for your card first.';return;}const card={id:'custom-'+Date.now(),title,detail:$('newCardDetail').value.trim(),emoji:$('newCardEmoji').value.trim()||'🖼️',group:$('newCardGroup').value};customCards.push(card);localStorage.setItem(LS_EXTRA.customCards,JSON.stringify(customCards));$('makerStatus').textContent='Your card is saved in this browser and ready to use.';renderCustomCards();speak('Your new picture card is ready.');}

function setupPlayTools(){
  $('puzzleGrid').innerHTML='';for(let i=1;i<=4;i++){const b=document.createElement('button');b.textContent=['🌷','🌼','🌻','🌸'][i-1];b.dataset.number=i;b.addEventListener('click',()=>{if(Number(b.dataset.number)===puzzleNext){b.classList.add('solved');puzzleNext++;$('puzzleMessage').textContent=puzzleNext===5?'Puzzle complete! Lovely work.':`Find number ${puzzleNext}.`;speak(puzzleNext===5?'Puzzle complete!':'Number '+(puzzleNext-1));}});$('puzzleGrid').append(b);}
  $('colorPalette').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(b)selectedColor=b.dataset.color;});document.querySelectorAll('.color-part').forEach(part=>part.addEventListener('click',()=>part.style.fill=selectedColor));
  document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-play]').forEach(x=>x.classList.toggle('active',x===b));['puzzle','color','maze'].forEach(k=>$(k+'Panel').hidden=k!==b.dataset.play);}));
  $('resetPuzzle').addEventListener('click',()=>{puzzleNext=1;$('puzzleGrid').querySelectorAll('button').forEach(b=>b.classList.remove('solved'));$('puzzleMessage').textContent='Find number 1.';});
  document.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>{const d=b.dataset.move;const next=mazePosition+(d==='right'?1:d==='left'?-1:d==='down'?3:-3);if(next>=0&&next<9){mazePosition=next;$('mazeBoard').textContent='⬜　⬜　⬜　⬜　⬜　⬜　⬜　⬜　⬜'.split('　')[0];$('mazeBoard').innerHTML=`<span class="maze-star" style="left:${(mazePosition%3)*33+4}%;top:${Math.floor(mazePosition/3)*33+4}%">⭐</span><span class="maze-home">🏡</span>`;if(mazePosition===8){$('mazeMessage').textContent='You found home!';speak('You found home!');}}}));
}

// Supabase uses only the public browser key. Database access is isolated by RLS.
let supabaseClient=null, currentFamilyUser=null;
function initSupabase(){const cfg=window.LITTLE_STEPS_SUPABASE;if(!cfg?.url||!cfg?.anonKey||cfg.url.includes('YOUR-PROJECT')||cfg.anonKey.includes('YOUR-ANON')){$('accountStatus').textContent='Supabase is not configured yet. Follow SUPABASE_SETUP.md to add your project URL and public anon key.';return;}if(!window.supabase?.createClient){$('accountStatus').textContent='Supabase library did not load. Check your internet connection.';return;}supabaseClient=window.supabase.createClient(cfg.url,cfg.anonKey);supabaseClient.auth.getSession().then(({data})=>{currentFamilyUser=data.session?.user||null;updateAccountStatus();if(currentFamilyUser)cloudRestore();});supabaseClient.auth.onAuthStateChange((_event,session)=>{currentFamilyUser=session?.user||null;updateAccountStatus();if(currentFamilyUser)cloudRestore();});}
function updateAccountStatus(){if($('accountStatus'))$('accountStatus').textContent=currentFamilyUser?`Signed in as ${currentFamilyUser.email}. Your cloud records are protected by your account.`:'Not signed in. Your data stays in this browser until you sign in and sync.';}
const cloudSaveTimers={};
function cloudSave(key,payload){if(!supabaseClient||!currentFamilyUser)return;const userId=currentFamilyUser.id;clearTimeout(cloudSaveTimers[key]);cloudSaveTimers[key]=setTimeout(async()=>{if(!currentFamilyUser||currentFamilyUser.id!==userId)return;const {error}=await supabaseClient.from('family_data').upsert({user_id:userId,data_key:key,payload,updated_at:new Date().toISOString()},{onConflict:'user_id,data_key'});if(error)console.warn('Cloud save failed:',error.message);},450);}
async function cloudRestore(){if(!supabaseClient||!currentFamilyUser)return;const {data,error}=await supabaseClient.from('family_data').select('data_key,payload').eq('user_id',currentFamilyUser.id);if(error){$('accountStatus').textContent='Signed in, but cloud data could not be loaded. Check the Supabase table and RLS setup.';return;}const restored=new Set((data||[]).map(row=>row.data_key));for(const row of data||[]){if(row.data_key==='routine'&&Array.isArray(row.payload)){routineItems=row.payload;renderRoutine();localStorage.setItem(STORAGE.routine,JSON.stringify(routineItems));}if(row.data_key==='tracker'&&row.payload?.columns&&row.payload?.rows){trackerColumns=row.payload.columns;trackerRows=row.payload.rows;renderTracker();localStorage.setItem(STORAGE.tracker,JSON.stringify(row.payload));}if(row.data_key==='custom_cards'&&Array.isArray(row.payload)){customCards=row.payload;localStorage.setItem(LS_EXTRA.customCards,JSON.stringify(customCards));renderCustomCards();}if(row.data_key==='first_then'&&row.payload?.first!==undefined){firstThenPick=row.payload;localStorage.setItem(LS_EXTRA.firstThen,JSON.stringify(firstThenPick));renderFirstThenSlots('kid');renderFirstThenSlots('parent');}if(row.data_key==='build_space'&&Array.isArray(row.payload)){localStorage.setItem('littleStepsBuildSpace',JSON.stringify(row.payload));if(window.refreshBuildSpace)window.refreshBuildSpace();}if(row.data_key==='find_settings'&&row.payload?.scene){findParentSettings=row.payload;localStorage.setItem('littleStepsFindSettingsV1',JSON.stringify(findParentSettings));if($('parentFindScene')){$('parentFindScene').value=findParentSettings.scene;$('parentFindLevel').value=findParentSettings.level;renderParentFindTargets();}}}if(!restored.has('routine'))cloudSave('routine',routineItems);if(!restored.has('tracker'))cloudSave('tracker',{columns:trackerColumns,rows:trackerRows});if(!restored.has('custom_cards'))cloudSave('custom_cards',customCards);if(!restored.has('first_then'))cloudSave('first_then',firstThenPick);if(!restored.has('find_settings'))cloudSave('find_settings',findParentSettings);if(!restored.has('build_space'))cloudSave('build_space',JSON.parse(localStorage.getItem('littleStepsBuildSpace')||'[]'));renderKidCards();renderParentCards();}
function setupAccount(){initSupabase();$('accountSignUp').addEventListener('click',async()=>{if(!supabaseClient)return;const {error}=await supabaseClient.auth.signUp({email:$('accountEmail').value.trim(),password:$('accountPassword').value});$('accountStatus').textContent=error?error.message:'Account created. Check your email if confirmation is enabled.';});$('accountSignIn').addEventListener('click',async()=>{if(!supabaseClient)return;const {error}=await supabaseClient.auth.signInWithPassword({email:$('accountEmail').value.trim(),password:$('accountPassword').value});$('accountStatus').textContent=error?error.message:'Signed in. Loading your private family data…';});$('accountSignOut').addEventListener('click',async()=>{if(supabaseClient)await supabaseClient.auth.signOut();});}

function renderParentFindTargets(){const scene=$('parentFindScene').value;const host=$('parentFindTargets');host.innerHTML='';const chosen=findParentSettings.scene===scene?findParentSettings.targets||[]:[];findScenes[scene].forEach(([emoji,label])=>{const wrap=document.createElement('label');const input=document.createElement('input');input.type='checkbox';input.value=label;input.checked=!chosen.length||chosen.includes(label);wrap.append(input,document.createTextNode(`${emoji} ${label}`));host.append(wrap);});}
function saveParentFindSettings(){const scene=$('parentFindScene').value;const targets=[...$('parentFindTargets').querySelectorAll('input:checked')].map(x=>x.value);findParentSettings={scene,level:$('parentFindLevel').value,targets:targets.length===findScenes[scene].length?[]:targets};localStorage.setItem('littleStepsFindSettingsV1',JSON.stringify(findParentSettings));cloudSave('find_settings',findParentSettings);$('findSettingsStatus').textContent='Find It! settings saved. They will be used when the child opens the game.';}

function setupExpansion(){
  addExpansionNavShortcuts();
  document.querySelectorAll('[data-breath]').forEach(b=>b.addEventListener('click',()=>selectBreathGame(b.dataset.breath)));
  $('shuffleBreath').addEventListener('click',()=>selectBreathGame(['candle','bubbles','dragon'][Math.floor(Math.random()*3)]));$('breathBack').addEventListener('click',()=>{$('breathGamePanel').hidden=true;$('breathPicker').hidden=false;stopMic();});$('startMicGame').addEventListener('click',startMic);$('tapBreathGame').addEventListener('click',playBreathEffect);$('stopMicGame').addEventListener('click',()=>stopMic());$('micHelp').addEventListener('click',()=>alert('Microphone access is optional. The app checks sound level only while a game is active; it does not record or save audio. Use tap controls if you prefer. Place your device nearby—do not blow directly into it. Microphone detection can mistake other sounds for a blow.'));
  $('spinWheel').addEventListener('click',spinWheel);$('countStart').addEventListener('click',countToFive);$('countReset').addEventListener('click',()=>$('countTrack').innerHTML='<span>Ready?</span>');$('rocketLaunch').addEventListener('click',rocketLaunch);
  ['findScene','findLevel'].forEach(id=>$(id).addEventListener('change',startFindRound));$('findHint').addEventListener('click',findHint);$('findNext').addEventListener('click',startFindRound);$('findVoice').addEventListener('click',()=>speak($('findPrompt').textContent));
  renderVoiceCards();document.querySelectorAll('[data-voicecards]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-voicecards]').forEach(x=>x.classList.toggle('active',x===b));renderVoiceCards(b.dataset.voicecards);}));
  document.querySelectorAll('[data-play]').forEach(()=>{});setupPlayTools();setupFirstThenDrop();
  $('clearFirstThen').addEventListener('click',resetFirstThen);$('saveFirstThen').addEventListener('click',()=>{localStorage.setItem(LS_EXTRA.firstThen,JSON.stringify(firstThenPick));cloudSave('first_then',firstThenPick);$('firstThenStatus').textContent='Your First–Then board is saved.';});
  $('showChoices').addEventListener('click',()=>{const vals=[$('choiceOne').value.trim(),$('choiceTwo').value.trim()];$('twoChoiceGrid').innerHTML='';vals.forEach(v=>{const b=document.createElement('button');b.textContent=v||'A choice';b.addEventListener('click',()=>{$('choiceFeedback').textContent=`You chose: ${v}.`;speak(`You chose ${v}`);});$('twoChoiceGrid').append(b);});});
  $('pauseBreathe').addEventListener('click',()=>{showScreen('breathing');speak('Let us take a quiet moment.');});$('pauseHelp').addEventListener('click',()=>{speak('Please find a trusted grown-up.');$('pauseTitle').textContent='A grown-up can help';});$('pauseBack').addEventListener('click',()=>showScreen('feelings'));
  ['newCardName','newCardDetail','newCardEmoji'].forEach(id=>$(id).addEventListener('input',updateCustomPreview));$('createPictureCard').addEventListener('click',createCustomCard);$('createPictureCard').addEventListener('click',()=>setTimeout(()=>cloudSave('custom_cards',customCards),0));$('downloadCustomCards').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(customCards,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='little-steps-custom-cards.json';a.click();URL.revokeObjectURL(a.href);});
  document.querySelectorAll('.color-part').forEach(part=>part.style.fill='#fff');
  $('parentFindScene').value=findParentSettings.scene||'construction';$('parentFindLevel').value=findParentSettings.level||'easy';renderParentFindTargets();$('parentFindScene').addEventListener('change',renderParentFindTargets);$('saveFindSettings').addEventListener('click',saveParentFindSettings);
  setupAccount();
  window.saveRoutine=function(){localStorage.setItem(STORAGE.routine,JSON.stringify(routineItems));cloudSave('routine',routineItems);if($('routineStatus'))$('routineStatus').textContent=currentFamilyUser?'Routine saved to this device and your private family account.':'Routine saved on this device. Sign in to sync it privately.';};
  $('saveRoutine').addEventListener('click',()=>window.saveRoutine());
  const originalAddRoutineCard=addRoutineCard;addRoutineCard=function(id){originalAddRoutineCard(id);window.saveRoutine();};
  const originalMoveRoutine=moveRoutine;moveRoutine=function(from,to){originalMoveRoutine(from,to);window.saveRoutine();};
  $('clearRoutine').addEventListener('click',()=>window.saveRoutine());
  const oldSaveTracker=saveTracker;saveTracker=function(){oldSaveTracker();cloudSave('tracker',{columns:trackerColumns,rows:trackerRows});};
  const oldSetParentMode=setParentMode;setParentMode=function(enabled){oldSetParentMode(enabled);$('quickAccess').hidden=enabled;};
  // Wrap custom-card writes so the signed-in family gets a private copy too.
  const oldCreate=createCustomCard;createCustomCard=function(){oldCreate();cloudSave('custom_cards',customCards);};
  // Show extra cards in both existing card libraries and the routine builder.
  const oldKid=renderKidCards;renderKidCards=function(){oldKid();const host=$('kidCardLibrary');customCards.filter(c=>c.group===activeKidCategory).forEach(c=>{const b=document.createElement('button');b.className='picture-card';b.innerHTML=`<span class="big-emoji">${escapeHtml(c.emoji)}</span><strong>${escapeHtml(c.title)}</strong><small>${escapeHtml(c.detail)}</small>`;b.addEventListener('click',()=>{$('cardMessage').textContent=`You chose: ${c.title}`;speak(c.title);});host.append(b);});};
  const oldParent=renderParentCards;renderParentCards=function(){oldParent();const host=$('parentCardLibrary');customCards.filter(c=>c.group===activeParentCategory).forEach(c=>{const b=document.createElement('article');b.className='picture-card';b.draggable=true;b.dataset.cardId=c.id;b.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',c.id);e.dataTransfer.effectAllowed='copy';});b.innerHTML=`<span class="big-emoji">${escapeHtml(c.emoji)}</span><strong>${escapeHtml(c.title)}</strong>`;const add=document.createElement('button');add.className='soft-button small-button';add.textContent='Add to routine';add.addEventListener('click',()=>{routineItems.push({id:c.id,instance:Date.now()});renderRoutine();window.saveRoutine();});b.append(add);host.append(b);});};
  updateCustomPreview();renderCustomCards();renderFirstThenChoices('kid');renderKidCards();renderParentCards();
}
document.addEventListener('DOMContentLoaded', setupExpansion);
