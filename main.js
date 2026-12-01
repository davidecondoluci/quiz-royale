import "./style.css";
import gsap from "gsap";
import Alpine from "alpinejs";

window.Alpine = Alpine;

const TOTAL_QUESTIONS = 30;
const PLAYER_MAX_HP = 10;
// Quanto resta visibile il riscontro verde/rosso prima della domanda successiva
const REVEAL_MS = 700;

Alpine.store("game", {
  topics: [
    { label: "🎥 Cinema", slug: "cinema" },
    { label: "🔢 Matematica", slug: "matematica" },
    { label: "🧜‍♂️ Mitologia", slug: "mitologia" },
    { label: "🎨 Design", slug: "design" },
    { label: "🏎️ Automobili", slug: "automobili" },
    { label: "🚀 Astronomia", slug: "astronomia" },
    { label: "🖼️ Arte", slug: "arte" },
    { label: "📚 Letteratura", slug: "letteratura" },
    { label: "💼 Economia", slug: "economia" },
    { label: "📺 Serie TV", slug: "serie-tv" },
    { label: "🍃 Natura", slug: "natura" },
    { label: "🦸‍♂️ Fumetti", slug: "fumetti" },
    { label: "🌐 Web", slug: "web" },
    { label: "🏛️ Storia", slug: "storia" },
    { label: "🔬 Fisica", slug: "fisica" },
    { label: "⚽ Sport", slug: "sport" },
    { label: "💻 Tecnologia", slug: "tecnologia" },
    { label: "🍕 Gastronomia", slug: "gastronomia" },
    { label: "⚖️ Diritto", slug: "diritto" },
    { label: "🐈 Animali", slug: "animali" },
    { label: "🎵 Musica", slug: "musica" },
    { label: "🌍 Geografia", slug: "geografia" },
    { label: "👕 Moda", slug: "moda" },
    { label: "🧪 Scienze", slug: "scienze" },
  ],
});

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/* ---------- Helpers ---------- */

// Esegue un'animazione GSAP solo se il target esiste nella pagina
// (evita i warning "GSAP target not found" sulle pagine che non lo contengono)
function animateIfExists(selector, fn) {
  const el = document.querySelectorAll(selector);
  if (el.length) fn(el);
}

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function flashDamage(target) {
  gsap.fromTo(
    target,
    { opacity: 1 },
    {
      opacity: 0,
      duration: 0.1,
      repeat: 5,
      yoyo: true,
      ease: "none",
      overwrite: "auto",
      onComplete: () => gsap.set(target, { opacity: 1 }),
    },
  );
}

function createSound(src, preload = "auto") {
  const audio = new Audio();
  audio.preload = preload;
  audio.src = src;
  return audio;
}

function playSound(audio, volume, restart = true) {
  if (restart) audio.currentTime = 0;
  audio.volume = volume;
  // play() restituisce una Promise che viene rifiutata se il browser blocca
  // l'autoplay: la gestiamo per non sporcare la console
  const p = audio.play();
  if (p && p.catch) p.catch(() => {});
}

/* ---------- Transizioni di pagina ---------- */

function changePage(url) {
  gsap.to("body", {
    opacity: 0,
    duration: reduceMotion ? 0 : 0.4,
    ease: "power2.inOut",
    onComplete: () => {
      window.location.href = url;
    },
  });
}

// Delegazione: funziona anche per i link creati da Alpine (x-for)
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[href]");
  if (
    !link ||
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    link.target === "_blank" ||
    link.origin !== window.location.origin
  ) {
    return;
  }
  e.preventDefault();
  changePage(link.getAttribute("href"));
});

// Tornando indietro (bfcache) la pagina veniva ripristinata con opacity 0
window.addEventListener("pageshow", (e) => {
  if (e.persisted) gsap.set("body", { opacity: 1 });
});

/* ---------- Animazioni ---------- */

function initAnimations() {
  gsap.from("body", { opacity: 0, duration: 0.5, ease: "power2.inOut" });

  if (reduceMotion) return;

  const logo = document.querySelector("#logo");
  if (logo) {
    const sword = logo.querySelector("#sword");
    const l = logo.querySelector("#l");

    gsap
      .timeline({ defaults: { duration: 0.5, ease: "power4.inOut" } })
      .set(sword, { opacity: 0 })
      .from(logo.querySelectorAll("path:not(#sword)"), {
        opacity: 0,
        y: "-200%",
        stagger: 0.1,
      })
      .to(logo.querySelectorAll("g#left path"), {
        x: -40,
        stagger: -0.05,
        repeat: 1,
        duration: 0.2,
        yoyo: true,
      })
      .to(
        logo.querySelectorAll("g#right path"),
        { x: 40, duration: 0.2, yoyo: true },
        "<",
      )
      .fromTo(
        sword,
        { opacity: 0, y: "200%" },
        { ease: "back.out(1.4)", opacity: 1, y: 0 },
        "<",
      )
      .to(l, { ease: "back.out(1.4)", opacity: 0, y: "-200%" }, "<+0.1")
      .to(logo.querySelectorAll("g#right path"), { x: 0, duration: 0.6 }, "-=0.4");
  }

  animateIfExists("#startButton", (el) =>
    gsap.to(el, {
      scale: 1.05,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    }),
  );

  animateIfExists("#boss-img", (el) =>
    gsap.to(el, {
      y: "5%",
      repeat: -1,
      duration: 1,
      ease: "sine.inOut",
      yoyo: true,
    }),
  );

  animateIfExists("#player-img", (el) =>
    gsap.to(el, {
      x: "5%",
      delay: 0.5,
      repeat: -1,
      duration: 1,
      ease: "sine.inOut",
      yoyo: true,
    }),
  );
}

/* ---------- Gioco ---------- */

Alpine.data("quiz", () => ({
  state: "loading",
  bossHp: TOTAL_QUESTIONS,
  playerHp: PLAYER_MAX_HP,
  currentQuestionIndex: 0,
  playerImage: null,
  allQuestions: [],
  questions: [],
  locked: false,
  musicStarted: false,
  // Risposta scelta dall'utente, mostrata colorata finché non si passa oltre
  picked: null,

  get bossDamage() {
    return TOTAL_QUESTIONS - this.bossHp;
  },
  get playerDamage() {
    return PLAYER_MAX_HP - this.playerHp;
  },
  get questionCounter() {
    return Math.min(this.currentQuestionIndex + 1, TOTAL_QUESTIONS);
  },
  get currentQuestion() {
    return this.questions[this.currentQuestionIndex] || null;
  },

  init() {
    const topic = new URLSearchParams(window.location.search).get("topic");
    const valid = Alpine.store("game").topics.some((t) => t.slug === topic);
    if (!valid) {
      window.location.replace("topics.html");
      return;
    }

    // La musica (2,6 MB) non deve competere con il caricamento della pagina:
    // si scarica solo quando serve
    this.themeMusic = createSound("/music/theme.mp3", "none");
    this.themeMusic.loop = true;
    this.bossDamageSound = createSound("/music/boss_damage.mp3");
    this.playerDamageSound = createSound("/music/player_damage.mp3");
    this.winSound = createSound("/music/win.mp3");
    this.loseSound = createSound("/music/lose.mp3");

    fetch(`./data/${topic}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        this.allQuestions = data.questions || [];
        this.playerImage = data.playerImage || "/img/player.webp";
        this.setupRound();
        this.state = "game";
      })
      .catch((err) => {
        console.error(err);
        window.location.replace("topics.html");
      });

    // Il browser consente l'audio solo dopo un'interazione dell'utente
    const startMusic = () => {
      this.musicStarted = true;
      this.playThemeMusic(true);
    };
    document.addEventListener("pointerdown", startMusic, { once: true });
    document.addEventListener("keydown", startMusic, { once: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.themeMusic.pause();
      } else {
        this.playThemeMusic(false);
      }
    });
  },

  // Domande e risposte in ordine casuale a ogni partita
  setupRound() {
    this.questions = shuffle(this.allQuestions)
      .slice(0, TOTAL_QUESTIONS)
      .map((q) => ({ ...q, risposte: shuffle(q.risposte) }));
  },

  playThemeMusic(restart = true) {
    if (this.state === "game" && this.musicStarted) {
      playSound(this.themeMusic, 0.1, restart);
    }
  },

  stopThemeMusic() {
    this.themeMusic.pause();
  },

  // Classi del bottone durante il riscontro (verde = corretta, rosso = scelta errata)
  answerClass(answer) {
    if (this.picked === null) {
      return "bg-midgray text-black border-darkgray hover:bg-darkgray hover:text-white";
    }
    if (answer === this.currentQuestion.risposta_corretta) {
      return "bg-green text-black border-darkgreen";
    }
    if (answer === this.picked) {
      return "bg-red text-white border-darkred";
    }
    return "bg-midgray text-black border-darkgray opacity-50";
  },

  answerQuestion(answer) {
    // Il blocco evita che un doppio tap risponda anche alla domanda successiva
    if (this.locked || this.state !== "game" || !this.currentQuestion) return;
    this.locked = true;
    this.picked = answer;

    if (answer === this.currentQuestion.risposta_corretta) {
      this.bossHp -= 1;
      flashDamage("#boss-img");
      playSound(this.bossDamageSound, 0.2);
    } else {
      this.playerHp -= 1;
      flashDamage("#player-img");
      playSound(this.playerDamageSound, 0.2);
    }

    // Su mobile il bottone premuto resta "focused": togliamo il focus
    document.activeElement?.blur?.();

    setTimeout(() => this.nextQuestion(), reduceMotion ? 350 : REVEAL_MS);
  },

  nextQuestion() {
    this.picked = null;
    this.locked = false;
    if (this.state !== "game") return;

    this.currentQuestionIndex++;

    // La sconfitta ha la precedenza: perdere l'ultimo HP all'ultima domanda
    // non deve risultare in una vittoria
    if (this.playerHp <= 0) {
      this.endGame("lose");
    } else if (this.currentQuestionIndex >= this.questions.length) {
      // Con 10 HP si possono sbagliare al massimo 9 domande: chi arriva in fondo
      // ha sempre almeno 21 risposte corrette, quindi vince
      this.endGame("win");
    }
  },

  get endTitle() {
    if (this.state === "win") {
      return this.bossHp === 0 ? "Perfetto!" : "Hai vinto!";
    }
    return "Hai perso!";
  },

  get endMessage() {
    if (this.state === "win") {
      return this.bossHp === 0
        ? "Hai sconfitto il boss senza sbagliare un colpo!"
        : "Complimenti, hai messo il boss in fuga!";
    }
    return "Non scoraggiarti, puoi riprovare o cambiare argomento";
  },

  endGame(result) {
    this.state = result;
    this.stopThemeMusic();
    playSound(result === "win" ? this.winSound : this.loseSound, 0.2);
  },

  restartGame() {
    this.bossHp = TOTAL_QUESTIONS;
    this.playerHp = PLAYER_MAX_HP;
    this.currentQuestionIndex = 0;
    this.picked = null;
    this.locked = false;
    this.setupRound();
    this.state = "game";
    this.playThemeMusic(true);
  },

  changeTopic() {
    this.stopThemeMusic();
    changePage("topics.html");
  },

  exitGame() {
    this.stopThemeMusic();
    changePage("index.html");
  },
}));

/* ---------- Avvio ---------- */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}

function start() {
  initAnimations();
  Alpine.start();
}
