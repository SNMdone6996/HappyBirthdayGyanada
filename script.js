const CONFIG = {
  herName: "Gyanada",
  yourName: "SM",
  heroSubtitle: "Scroll down — this one unfolds slowly.",

  reasons: [
  "I don’t know how to explain it, but your presence feels like peace.", 
  "You have this rare way of becoming someone’s favorite thought.",
  "Your smile makes everything feel a little less heavy, so keep sending pics.",
  "Even your little things stay in my mind longer than they should.",
  "You are beautiful, but more than that, you are unforgettable.",
  "I made this because a simple message did not feel enough for you.",
  "Maybe I am bad at saying things perfectly, but I mean every word.",
   "So at least today, birthday girl… thoda sa maan jaao na."
  ],

  giftMessages: [
    " This is just the beginning.",
    " I have been looking forward to today for a while.",
    " The real gift is that I am really glad you exist."
  ],

  finalWish: "Whatever you wished for — I hope it finds you. And if it does not, I am around, so we can figure it out together.",

  finaleMessage: "I made this because a normal birthday message did not feel enough for you. So here is a tiny sky, a tiny gift, a tiny cake, and a whole lot of thought hidden inside it. I hope today makes you feel as special as you make everything around you feel."
};

document.getElementById("heroName").textContent = CONFIG.herName;
document.getElementById("heroSub").textContent = CONFIG.heroSubtitle;
document.getElementById("finaleName").textContent = CONFIG.herName;
document.getElementById("finaleMsg").textContent = CONFIG.finaleMessage;
document.getElementById("signature").textContent = "— " + CONFIG.yourName;

function tinyVibe(ms = 25){
  if(navigator.vibrate){
    navigator.vibrate(ms);
  }
}

function goToSection(id, delay = 1800){
  setTimeout(() => {
    const section = document.getElementById(id);
    if(section){
      section.scrollIntoView({ behavior:"smooth" });
    }
  }, delay);
}

function typeInto(el, text, speed = 24){
  el.textContent = "";
  el.classList.add("show");

  let i = 0;

  const timer = setInterval(() => {
    el.textContent = text.slice(0, i);
    i++;

    if(i > text.length){
      clearInterval(timer);
    }
  }, speed);
}

/* sparkle trail */
let lastSpark = 0;

function makeSpark(x, y){
  const now = performance.now();

  if(now - lastSpark < 45){
    return;
  }

  lastSpark = now;

  const spark = document.createElement("div");
  spark.className = "trail-spark";
  spark.style.left = x + "px";
  spark.style.top = y + "px";

  document.body.appendChild(spark);

  setTimeout(() => {
    spark.remove();
  }, 800);
}

window.addEventListener("pointermove", event => {
  makeSpark(event.clientX, event.clientY);
});

/* confetti */
function burstConfetti(x, y, count = 26){
  const colors = ["#f5b942", "#ffd97a", "#e8607a", "#f6f1e7", "#b9b3ff"];

  for(let i = 0; i < count; i++){
    const confetto = document.createElement("div");
    confetto.className = "confetto";
    confetto.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetto.style.left = x + "px";
    confetto.style.top = y + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 170;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 60;
    const rotate = Math.random() * 720 - 360;

    confetto.animate([
      {
        transform:"translate(0,0) rotate(0deg)",
        opacity:1
      },
      {
        transform:`translate(${dx * 0.5}px, ${dy * 0.4}px) rotate(${rotate / 2}deg)`,
        opacity:1,
        offset:.5
      },
      {
        transform:`translate(${dx}px, ${dy + 230}px) rotate(${rotate}deg)`,
        opacity:0
      }
    ], {
      duration:1400 + Math.random() * 700,
      easing:"cubic-bezier(.2,.6,.3,1)"
    });

    document.body.appendChild(confetto);

    setTimeout(() => {
      confetto.remove();
    }, 2200);
  }
}

window.addEventListener("pointerdown", event => {
  burstConfetti(event.clientX, event.clientY, 7);
});

/* chapter 1 constellation */
const heartPoints = [
  {x:50, y:88},
  {x:28, y:70},
  {x:12, y:48},
  {x:28, y:20},
  {x:50, y:34},
  {x:72, y:20},
  {x:88, y:48},
  {x:72, y:70}
];

const sky = document.getElementById("sky");

const reasonCard = document.createElement("div");
reasonCard.className = "reason-card";
document.body.appendChild(reasonCard);

const litStars = new Set();

heartPoints.forEach((point, index) => {
  const star = document.createElement("button");
  star.className = "special-star";
  star.style.left = point.x + "%";
  star.style.top = point.y + "%";
  star.setAttribute("aria-label", "star " + (index + 1));

  star.addEventListener("click", () => {
    tinyVibe(22);

    const rect = star.getBoundingClientRect();

    reasonCard.textContent = CONFIG.reasons[index] || "...";
    reasonCard.style.left = Math.min(window.innerWidth - 295, Math.max(12, rect.left - 120)) + "px";
    reasonCard.style.top = Math.max(12, rect.top - 86) + "px";
    reasonCard.classList.add("show");

    clearTimeout(star.hideTimer);

    star.hideTimer = setTimeout(() => {
      reasonCard.classList.remove("show");
    }, 2500);

    if(!litStars.has(index)){
      litStars.add(index);
      star.classList.add("lit");

      document.getElementById("starCounter").textContent = `${litStars.size} of 8 stars lit`;

      if(litStars.size === heartPoints.length){
        const heartPath = `
            M 50 88
            C 20 68, 8 48, 18 30
            C 27 14, 43 16, 50 34
            C 57 16, 73 14, 82 30
            C 92 48, 80 68, 50 88
            Z
        `;

document.getElementById("heartLine").setAttribute("d", heartPath);

        requestAnimationFrame(() => {
          document.getElementById("heartLine").classList.add("reveal");
        });

        document.getElementById("constellationDone").classList.add("show");

        setTimeout(() => {
          burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 70);
        }, 900);

        goToSection("chapter-gift", 3600);
      }
    }
  });

  sky.appendChild(star);
});

/* extra tiny stars inside constellation section */
for(let i = 0; i < 70; i++){
  const tinyStar = document.createElement("div");

  tinyStar.style.position = "absolute";
  tinyStar.style.left = Math.random() * 100 + "%";
  tinyStar.style.top = Math.random() * 100 + "%";
  tinyStar.style.width = Math.random() * 2.4 + 1 + "px";
  tinyStar.style.height = tinyStar.style.width;
  tinyStar.style.borderRadius = "50%";
  tinyStar.style.background = "rgba(255,247,214,.75)";
  tinyStar.style.boxShadow = "0 0 10px rgba(255,217,122,.55)";
  tinyStar.style.animation = `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`;
  tinyStar.style.animationDelay = Math.random() * 3 + "s";
  tinyStar.style.zIndex = "1";

  sky.appendChild(tinyStar);
}

/* chapter 2 gift */
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");
const giftHint = document.getElementById("giftHint");
const layerDots = document.querySelectorAll("#layerDots span");

let giftLayer = 0;
let giftBusy = false;

giftBox.addEventListener("click", () => {
  if(giftBusy || giftLayer >= CONFIG.giftMessages.length){
    return;
  }

  giftBusy = true;
  tinyVibe(30);

  giftBox.classList.add("open");

  const rect = giftBox.getBoundingClientRect();

  setTimeout(() => {
    burstConfetti(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      giftLayer === CONFIG.giftMessages.length - 1 ? 50 : 28
    );
  }, 330);

  setTimeout(() => {
    typeInto(giftMessage, CONFIG.giftMessages[giftLayer], 26);
    layerDots[giftLayer].classList.add("done");
    giftLayer++;

    if(giftLayer < CONFIG.giftMessages.length){
      giftHint.textContent = "Another box inside. Tap it again.";

      setTimeout(() => {
        giftBox.classList.remove("open");
        giftBox.classList.add("shrink");
        giftMessage.classList.remove("show");
        giftBusy = false;
      }, 2100);
    } else {
      giftHint.textContent = "That's all of them.";
      giftBusy = false;
      goToSection("chapter-cake", 3400);
    }
  }, 650);
});

/* chapter 3 cake */
const candlesWrap = document.getElementById("candles");
const CANDLE_COUNT = 6;

for(let i = 0; i < CANDLE_COUNT; i++){
  const candle = document.createElement("div");
  candle.className = "candle";
  candle.innerHTML = '<div class="stick"></div><div class="flame"></div>';
  candlesWrap.appendChild(candle);
}

const blowBtn = document.getElementById("blowBtn");
const progressFill = document.getElementById("progressFill");
const cake = document.getElementById("cake");
const wishCard = document.getElementById("wishCard");

let progress = 0;
let holding = false;
let blowInterval = null;
let candlesOut = 0;
let finished = false;

function getCandles(){
  return Array.from(document.querySelectorAll(".candle"));
}

function extinguishOne(){
  const remaining = getCandles().filter(candle => !candle.classList.contains("out"));

  if(remaining.length === 0){
    return;
  }

  const target = remaining[Math.floor(Math.random() * remaining.length)];
  target.classList.add("out");

  const rect = target.getBoundingClientRect();

  const puff = document.createElement("div");
  puff.className = "smoke-puff";
  puff.style.left = rect.left + "px";
  puff.style.top = rect.top + "px";

  document.body.appendChild(puff);

  puff.animate([
    {
      transform:"translateY(0) scale(1)",
      opacity:.7
    },
    {
      transform:"translateY(-42px) scale(2.5)",
      opacity:0
    }
  ], {
    duration:900,
    easing:"ease-out"
  });

  setTimeout(() => {
    puff.remove();
  }, 950);
}

function startBlow(){
  if(finished || holding){
    return;
  }

  holding = true;
  tinyVibe(20);

  blowInterval = setInterval(() => {
    progress = Math.min(100, progress + 4);
    progressFill.style.width = progress + "%";

    const shouldBeOut = Math.floor((progress / 100) * CANDLE_COUNT);

    while(candlesOut < shouldBeOut){
      extinguishOne();
      candlesOut++;
    }

    if(progress >= 100){
      clearInterval(blowInterval);
      finished = true;
      finishCake();
    }
  }, 90);
}

function stopBlow(){
  holding = false;
  clearInterval(blowInterval);
}

blowBtn.addEventListener("mousedown", startBlow);

blowBtn.addEventListener("touchstart", event => {
  event.preventDefault();
  startBlow();
}, { passive:false });

["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(eventName => {
  blowBtn.addEventListener(eventName, stopBlow);
});

function finishCake(){
  cake.classList.add("reveal-open");

  const rect = cake.getBoundingClientRect();

  setTimeout(() => {
    burstConfetti(rect.left + rect.width / 2, rect.top, 60);
  }, 300);

  setTimeout(() => {
    typeInto(wishCard, CONFIG.finalWish, 24);
  }, 500);

  blowBtn.textContent = "Wish made ✨";
  blowBtn.classList.add("done");
  blowBtn.disabled = true;

  tinyVibe(80);
  goToSection("finale", 5600);
}

/* replay */
document.getElementById("replayBtn").addEventListener("click", () => {
  window.location.reload();
});
/* realistic cat voice player */
const playVoiceBtn = document.getElementById("playVoiceBtn");
const birthdayVoice = document.getElementById("birthdayVoice");
const voiceCaption = document.getElementById("voiceCaption");

if(playVoiceBtn && birthdayVoice){
  playVoiceBtn.addEventListener("click", () => {
    birthdayVoice.currentTime = 0;
    birthdayVoice.play();

    playVoiceBtn.classList.add("playing");
    playVoiceBtn.textContent = "Playing the wish 🐱";
    voiceCaption.textContent = "🐱 Happy birthday message is playing...";

    burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 45);
  });

  birthdayVoice.addEventListener("ended", () => {
    playVoiceBtn.classList.remove("playing");
    playVoiceBtn.textContent = "Play birthday wish again 🐱";
    voiceCaption.textContent = "That was the birthday wish.";
  });
}
