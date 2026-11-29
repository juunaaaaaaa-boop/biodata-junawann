import Lenis from "https://cdn.jsdelivr.net/npm/lenis@1.3.11/+esm";
import { animate } from "https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm";

/* =========================================
   JUUNA® PERSONAL ARCHIVE
   MAIN APPLICATION
========================================= */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* =========================================
   CONTENT DATABASE
========================================= */

const chapters = [
  {
    title: "THE PERSON BEHIND THE NAME",
    accent: "JUUNA.",
    category: "IDENTITY",
    description:
      "Panca Arjuna Putra. Sebuah nama dengan banyak sisi. Di satu sisi ada kehidupan sebagai pelajar, di sisi lain ada dunia kreatif yang terus berkembang. JUUNA bukan sekadar nama internet, tetapi identitas yang dipakai untuk menampung berbagai ide dan eksperimen.",
    visual: "JUUNA",
    caption: "IDENTITY / PERSONAL",
    game: "tap",
    prompt: "Seberapa cepat refleks lu? Tekan target sebanyak mungkin dalam 10 detik."
  },
  {
    title: "A STUDENT WITH DIFFERENT PERSPECTIVES",
    accent: "SCHOOL.",
    category: "EDUCATION",
    description:
      "Sekarang berada di kelas X Busana 3, SMK Negeri 2 Kota Cirebon. Dunia sekolah bukan hanya soal pelajaran. Ada kerja kelompok, kegiatan kelas, pengalaman organisasi, dan banyak cerita yang membentuk cara melihat sesuatu.",
    visual: "X / 03",
    caption: "SCHOOL LIFE",
    game: "quiz",
    prompt: "Seberapa jauh lu mengenal perjalanan pendidikan sendiri?"
  },
  {
    title: "CREATING SOMETHING FROM NOTHING",
    accent: "DESIGN.",
    category: "CREATIVITY",
    description:
      "Menggambar, menyusun komposisi, memilih warna, dan mengatur detail. Ketertarikan pada desain berkembang dari rasa penasaran menjadi salah satu cara mengekspresikan ide. Bukan hanya membuat sesuatu terlihat bagus, tetapi membuatnya punya karakter.",
    visual: "FORM",
    caption: "VISUAL EXPERIMENT",
    game: "slider",
    prompt: "Atur intensitas eksperimen visual imajiner lu."
  },
  {
    title: "THE WORLD OF MOTION GRAPHICS",
    accent: "ALIGHT.",
    category: "VIDEO EDITING",
    description:
      "Alight Motion menjadi salah satu ruang eksperimen utama. Mulai dari typography, shake, transisi, efek visual, sampai color correction. Proses editing bukan sekadar menambahkan efek sebanyak mungkin, melainkan mencari timing dan karakter visual yang tepat.",
    visual: "MOTION",
    caption: "FRAME BY FRAME",
    game: "scramble",
    prompt: "Susun huruf acak menjadi istilah yang berhubungan dengan editing."
  },
  {
    title: "THE DIGITAL PLAYGROUND",
    accent: "CODING.",
    category: "DEVELOPMENT",
    description:
      "HTML, CSS, dan JavaScript membuka ruang baru. Dari website biodata, halaman kelas, cerita interaktif, hingga eksperimen database. Coding menjadi cara untuk mengubah ide yang tadinya hanya ada di kepala menjadi sesuatu yang benar-benar bisa digunakan.",
    visual: "</>",
    caption: "BUILD SOMETHING",
    game: "memory",
    prompt: "Temukan pasangan simbol digital yang sama."
  },
  {
    title: "AN IDEA CALLED JUUMAO",
    accent: "JUUMAO.",
    category: "PERSONAL PROJECT",
    description:
      "JUUMAO adalah identitas kreatif untuk berbagai proyek digital. Ada website, eksperimen visual, ide aplikasi, dan konsep motion editor Android. Nama ini menjadi tempat berbagai eksperimen dikumpulkan dan dikembangkan.",
    visual: "J+",
    caption: "INDEPENDENT PROJECT",
    game: "sequence",
    prompt: "Ingat urutan simbol, kemudian ulangi dengan benar."
  },
  {
    title: "THE ANDROID EXPERIMENTS",
    accent: "ANDROID.",
    category: "TECHNOLOGY",
    description:
      "Ketertarikan pada teknologi juga muncul dari kebiasaan mengeksplorasi Android. Antarmuka, animasi sistem, personalisasi, performa, dan pengalaman pengguna menjadi hal yang menarik untuk dipelajari.",
    visual: "01:14",
    caption: "SYSTEM EXPLORATION",
    game: "color",
    prompt: "Pilih warna yang paling cocok dengan identitas visual JUUNA."
  },
  {
    title: "THE SOUND OF MY WORLD",
    accent: "MUSIC.",
    category: "MUSIC",
    description:
      "Musik menjadi bagian dari referensi kreatif. Rock, metal, hip-hop, emo rap, hingga musik elektronik dan breakbeat. Ada ketertarikan pada musik yang punya karakter kuat, atmosfer, dan emosi yang terasa.",
    visual: "SOUND",
    caption: "AUDIO FREQUENCY",
    game: "choice",
    prompt: "Pilih suasana musik yang paling cocok untuk sebuah proyek."
  },
  {
    title: "BEHIND THE SOUND",
    accent: "PRODUCTION.",
    category: "MUSIC PRODUCTION",
    description:
      "Ketertarikan pada BandLab dan FL Studio Mobile membawa musik ke sisi lain: produksi. Piano, beat, remix, sound selection, dan eksperimen audio menjadi ruang belajar yang berbeda dari visual editing.",
    visual: "♫",
    caption: "MAKE SOME NOISE",
    game: "counter",
    prompt: "Buat pola beat sederhana menggunakan empat pad."
  },
  {
    title: "AN ANIMATED ESCAPE",
    accent: "ANIME.",
    category: "ENTERTAINMENT",
    description:
      "Anime menjadi salah satu sumber hiburan sekaligus referensi visual. Naruto Shippuden dan The Apothecary Diaries termasuk cerita yang pernah diikuti. Ketertarikan juga mengarah pada fantasi, dunia sihir, karakter kuat, dan perkembangan cerita.",
    visual: "STORY",
    caption: "ANIMATION CULTURE",
    game: "typing",
    prompt: "Ketik kata yang muncul dengan tepat."
  },
  {
    title: "THE ART OF PARTICIPATION",
    accent: "EXPERIENCE.",
    category: "ACTIVITIES",
    description:
      "Pengalaman tidak hanya datang dari layar. Pernah terlibat dalam kepanitiaan Mega Collab dan kegiatan bersama orang lain. Dari sini ada pengalaman tentang koordinasi, kerja sama, dan menyelesaikan sesuatu sebagai bagian dari tim.",
    visual: "TEAM",
    caption: "COLLABORATION",
    game: "math",
    prompt: "Selesaikan tantangan hitungan sederhana."
  },
  {
    title: "SMALL WINS, REAL MEMORIES",
    accent: "ACHIEVEMENTS.",
    category: "MILESTONES",
    description:
      "Pernah meraih juara dua lomba menggambar dan juara tiga battle JJ. Pencapaian tersebut menjadi bagian dari perjalanan, bukan garis akhir. Masih ada banyak hal yang bisa dipelajari dan dikembangkan.",
    visual: "02 / 03",
    caption: "MILESTONES",
    game: "reaction",
    prompt: "Tunggu layar berubah menjadi oranye, lalu tekan tombol."
  },
  {
    title: "A MIND FULL OF IDEAS",
    accent: "THINKING.",
    category: "PERSONALITY",
    description:
      "Suka mengeksplorasi banyak hal. Kadang satu ide berkembang menjadi website, lalu muncul ide aplikasi, kemudian berpindah ke desain atau musik. Rasa penasaran menjadi salah satu alasan mengapa proyek-proyek baru terus bermunculan.",
    visual: "IDEA",
    caption: "THOUGHT PROCESS",
    game: "pattern",
    prompt: "Temukan angka berikutnya dalam pola."
  },
  {
    title: "THE WORK IN PROGRESS",
    accent: "BUILDING.",
    category: "FUTURE PROJECTS",
    description:
      "Masih ada banyak konsep yang ingin diwujudkan. Mengembangkan kemampuan desain, membuat aplikasi yang lebih matang, memperdalam coding, dan mempelajari produksi kreatif. Tidak semuanya harus selesai hari ini.",
    visual: "WIP...",
    caption: "UNDER CONSTRUCTION",
    game: "vote",
    prompt: "Pilih proyek yang ingin dikembangkan berikutnya."
  },
  {
    title: "THINGS I HAVEN'T FIGURED OUT",
    accent: "UNKNOWN.",
    category: "REFLECTION",
    description:
      "Tidak semua hal sudah punya jawaban. Ada kemampuan yang masih perlu dilatih, proyek yang belum selesai, dan ide yang mungkin berubah. Bagian dari perjalanan adalah berani mencoba meskipun belum mengetahui hasil akhirnya.",
    visual: "?",
    caption: "ROOM FOR GROWTH",
    game: "random",
    prompt: "Ambil satu tantangan kreatif secara acak."
  },
  {
    title: "TO BE CONTINUED",
    accent: "NEXT.",
    category: "THE FUTURE",
    description:
      "Ini hanyalah dokumentasi dari sebagian perjalanan. JUUNA masih berkembang. Dunia kreatif selalu punya sesuatu yang baru untuk dipelajari, dan cerita ini akan terus bertambah seiring waktu.",
    visual: "∞",
    caption: "THE NEXT CHAPTER",
    game: "final",
    prompt: "Tuliskan satu hal yang ingin lu wujudkan."
  }
];

/* =========================================
   GENERATE CHAPTERS
========================================= */

const chapterContainer = $("#chapters");
const menuLinks = $("#menuLinks");

chapters.forEach((chapter, index) => {
  const number = String(index + 2).padStart(2, "0");
  const id = `chapter-${number}`;
  const reverse = index % 2 ? "reverse" : "";

  const section = document.createElement("section");
  section.className = "chapter";
  section.id = id;

  section.innerHTML = `
    <div class="chapter-header">
      <span>CHAPTER ${number} / ${chapter.category}</span>
      <span>JUUNA ARCHIVE — 2026</span>
    </div>

    <div class="chapter-layout ${reverse}">
      <div class="chapter-copy">
        <p class="eyebrow">${chapter.category}</p>

        <h2 class="chapter-title">
          ${chapter.title}<br>
          <em>${chapter.accent}</em>
        </h2>

        <p class="chapter-description">${chapter.description}</p>
      </div>

      <div class="chapter-visual glass-card">
        <span class="visual-number">FIG. ${number}</span>
        <div class="visual-word">${chapter.visual}</div>
        <span class="visual-caption">${chapter.caption}</span>
      </div>
    </div>

    <div class="game-area" data-game="${chapter.game}">
      <div class="game-heading">
        <span>INTERACTIVE ${number}</span>
        <span>${chapter.game.toUpperCase()} CHALLENGE</span>
      </div>
      <div class="game-content"></div>
    </div>
  `;

  chapterContainer.appendChild(section);

  const link = document.createElement("a");
  link.href = `#${id}`;
  link.textContent = `${number} — ${chapter.category}`;

  menuLinks.appendChild(link);
});

/* =========================================
   LENIS SMOOTH SCROLL
========================================= */

const lenis = new Lenis({
  duration: 1.15,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.15,
  autoRaf: true
});

/* =========================================
   NAVIGATION
========================================= */

const menuToggle = $("#menuToggle");
const menuOverlay = $("#menuOverlay");

function closeMenu() {
  menuOverlay.classList.remove("open");
  menuToggle.classList.remove("active");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuOverlay.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
});

$$('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = $(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();

    closeMenu();

    lenis.scrollTo(target, {
      offset: -65,
      duration: 1.2
    });
  });
});

/* =========================================
   LOADER
========================================= */

function startLoader() {
  const loader = $("#loader");
  const bar = $("#loaderBar");
  const percent = $("#loaderPercent");

  const duration = prefersReducedMotion ? 50 : 850;
  const start = performance.now();

  function update(now) {
    const progress = Math.min(
      ((now - start) / duration) * 100,
      100
    );

    const value = Math.floor(progress);

    bar.style.width = `${value}%`;
    percent.textContent = String(value).padStart(2, "0");

    if (progress < 100) {
      requestAnimationFrame(update);
      return;
    }

    loader.style.transition = "opacity .65s ease";
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.remove();
      startAnimations();
    }, 680);
  }

  requestAnimationFrame(update);
}

/* =========================================
   SPLIT WORDS
   Preserves italic tags and line breaks.
========================================= */

function splitWords(element) {
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT
  );

  const nodes = [];

  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach(node => {
    const text = node.textContent;
    const fragment = document.createDocumentFragment();

    const pieces = text.split(/(\s+)/);

    pieces.forEach(piece => {
      if (!piece) return;

      if (/^\s+$/.test(piece)) {
        fragment.appendChild(
          document.createTextNode(piece)
        );
      } else {
        const mask = document.createElement("span");
        const inner = document.createElement("span");

        mask.className = "word-mask";
        inner.className = "word-inner";
        inner.textContent = piece;

        mask.appendChild(inner);
        fragment.appendChild(mask);
      }
    });

    node.parentNode.replaceChild(fragment, node);
  });

  return $$(".word-inner", element);
}

/* =========================================
   GSAP WORD REVEAL
========================================= */

function setupWordAnimations() {
  const headings = $$(
    ".chapter-title, .word-heading, .final-section h2"
  );

  headings.forEach(title => {
    const words = splitWords(title);

    if (prefersReducedMotion) return;

    gsap.fromTo(
      words,
      {
        yPercent: 115,
        rotate: 2,
        opacity: 0
      },
      {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        stagger: 0.075,
        duration: 0.85,
        ease: "power4.out",
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          once: true
        }
      }
    );
  });
}

/* =========================================
   MOTION CARD REVEAL
========================================= */

function setupMotion() {
  const cards = $$(".glass-card, .chapter-visual");

  cards.forEach(card => {
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;

      if (prefersReducedMotion) {
        card.style.opacity = "1";
        return;
      }

      animate(
        card,
        {
          opacity: [0, 1],
          y: [32, 0],
          scale: [.97, 1]
        },
        {
          duration: .8,
          easing: [0.22, 1, 0.36, 1]
        }
      );
    };

    card.style.opacity = "0";

    if (!("IntersectionObserver" in window)) {
      reveal();
    } else {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            reveal();
            observer.unobserve(card);
          }
        });
      }, {
        threshold: .12
      });

      observer.observe(card);
    }

    if (window.matchMedia("(hover:hover)").matches) {
      card.addEventListener("mouseenter", () => {
        if (revealed && !prefersReducedMotion) {
          animate(card, { y: -6 }, { duration: .25 });
        }
      });

      card.addEventListener("mouseleave", () => {
        if (revealed && !prefersReducedMotion) {
          animate(card, { y: 0 }, { duration: .35 });
        }
      });
    }
  });
}

/* =========================================
   SCROLL PROGRESS
========================================= */

lenis.on("scroll", ({ scroll, limit }) => {
  const percentage = limit > 0
    ? (scroll / limit) * 100
    : 0;

  $("#progressBar").style.width = `${percentage}%`;
});

/* =========================================
   START ANIMATIONS
========================================= */

function startAnimations() {
  setupWordAnimations();
  setupMotion();

  if (!prefersReducedMotion) {
    gsap.from(".hero-title > span", {
      y: 100,
      opacity: 0,
      stagger: .15,
      duration: 1.1,
      ease: "power4.out"
    });

    gsap.from(".hero-top, .hero-bottom", {
      opacity: 0,
      y: 20,
      duration: .8,
      stagger: .15,
      delay: .4
    });
  }

  ScrollTrigger.refresh();
}

/* =========================================
   GAME UTILITIES
========================================= */

function makeButton(label, callback) {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "game-btn";
  button.textContent = label;

  button.addEventListener("click", callback);

  return button;
}

function setupGame(root, index) {
  const type = root.dataset.game;
  const content = $(".game-content", root);

  const chapter = chapters.find(item => item.game === type);

  const prompt = document.createElement("p");
  prompt.className = "game-prompt";
  prompt.textContent = index === 0
    ? "Pilih sisi yang paling menggambarkan diri lu."
    : chapter.prompt;

  const actions = document.createElement("div");
  actions.className = "game-actions";

  const result = document.createElement("div");
  result.className = "game-result";
  result.setAttribute("aria-live", "polite");

  content.append(prompt, actions, result);

  const say = message => {
    result.textContent = message;
  };

  const addButton = (label, callback) => {
    actions.appendChild(makeButton(label, callback));
  };

  const addInput = placeholder => {
    const input = document.createElement("input");
    input.className = "game-input";
    input.placeholder = placeholder;
    input.autocomplete = "off";

    content.insertBefore(input, actions);
    return input;
  };

  /* =====================================
     01 — REFLEX TAP
  ===================================== */

  if (type === "tap") {
    let score = 0;
    let remaining = 10;
    let running = false;
    let timer = null;

    const clock = document.createElement("p");
    clock.className = "game-status";
    clock.textContent = "TIME: 10 | SCORE: 0";

    const target = document.createElement("button");
    target.type = "button";
    target.className = "game-target";
    target.style.display = "none";
    target.setAttribute("aria-label", "Tap target");

    content.insertBefore(clock, actions);
    content.insertBefore(target, actions);

    target.addEventListener("click", () => {
      if (!running) return;

      score++;
      clock.textContent = `TIME: ${remaining} | SCORE: ${score}`;
    });

    addButton("START CHALLENGE", () => {
      clearInterval(timer);

      score = 0;
      remaining = 10;
      running = true;

      target.style.display = "block";
      clock.textContent = "TIME: 10 | SCORE: 0";
      say("Mulai!");

      timer = setInterval(() => {
        remaining--;

        clock.textContent =
          `TIME: ${remaining} | SCORE: ${score}`;

        if (remaining <= 0) {
          clearInterval(timer);
          running = false;
          target.style.display = "none";
          say(`Selesai. Total klik: ${score}`);
        }
      }, 1000);
    });
  }

  /* =====================================
     02 — QUIZ
  ===================================== */

  if (type === "quiz") {
    const choices = [
      "Tata Boga",
      "Busana",
      "Teknik Mesin",
      "Akuntansi"
    ];

    choices.forEach(choice => {
      addButton(choice, () => {
        say(choice === "Busana"
          ? "BENAR — X Busana 3."
          : "Belum tepat. Coba lagi.");
      });
    });
  }

  /* =====================================
     03 — SLIDER EXPERIMENT
  ===================================== */

  if (type === "slider") {
    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = "0";
    slider.max = "100";
    slider.value = "50";
    slider.className = "game-slider";

    const value = document.createElement("p");
    value.className = "game-status";
    value.textContent = "INTENSITY: 50%";

    content.insertBefore(value, actions);
    content.insertBefore(slider, actions);

    slider.addEven
