const projects = [
  {
    title: "Travel Platform",
    tag: "BOOKING / JOURNEY",
    description: "Search, booking flow, destination data, user journeys, and admin operations connected into one platform ecosystem.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Real Estate Platform",
    tag: "PROPERTY / MARKET",
    description: "Property discovery, listing management, inquiry flow, and operational controls for real estate platforms.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Admin Dashboard",
    tag: "DATA / CONTROL",
    description: "A precision interface for managing data, users, analytics, and platform state in real time.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Booking System",
    tag: "SCHEDULE / FLOW",
    description: "Availability logic, reservation state, customer flow, and back-office tools for scheduled services.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Portfolio Website",
    tag: "SHADER / IDENTITY",
    description: "A cinematic developer identity system built around soft shaders, motion, and spatial interaction.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80"
  }
];

const featureItems = [
  {
    id: "security",
    label: "Enterprise Security",
    icon: "OK",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    description: "Bank-grade security protocols for sensitive platform data."
  },
  {
    id: "automation",
    label: "Magic Automations",
    icon: "**",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    description: "Let intelligent workflows handle the repetitive operational tasks."
  },
  {
    id: "local",
    label: "Locally Owned",
    icon: "ID",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    description: "Supporting nearby businesses, creators, and real community needs."
  },
  {
    id: "sustainable",
    label: "Sustainable Sourcing",
    icon: "SO",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    description: "Ethically sourced ingredients and inputs from trusted local partners."
  },
  {
    id: "community",
    label: "Community Focused",
    icon: "CF",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    description: "Building stronger bonds through shared digital experiences."
  },
  {
    id: "global",
    label: "Global Reach",
    icon: "GL",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    description: "Connecting ideas, teams, and products across every continent."
  },
  {
    id: "award",
    label: "Award Winning",
    icon: "AW",
    image: "https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?auto=format&fit=crop&w=1200&q=80",
    description: "Recognized craft in interface design and platform innovation."
  }
];

const velocityImages = [
  {
    title: "Robot Arm Prototype",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=720&q=70"
  },
  {
    title: "Circuit Lab",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=720&q=70"
  },
  {
    title: "Automation Desk",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=720&q=70"
  },
  {
    title: "Dashboard System",
    image: "https://images.unsplash.com/photo-1551288049-bbda38a10ad5?auto=format&fit=crop&w=720&q=70"
  },
  {
    title: "Network Control",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=720&q=70"
  }
];

function initUniverse() {
  const canvas = document.getElementById("universe");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let dpr = 1;
  let mouseX = 0;
  let mouseY = 0;
  let lastRender = 0;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1);
    w = Math.floor(innerWidth * dpr);
    h = Math.floor(innerHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
  }

  function shade(x, y, t) {
    const nx = x / w - 0.5;
    const ny = y / h - 0.5;
    const mx = mouseX * 0.22;
    const my = mouseY * 0.18;

    const bend = Math.sin((nx * 2.4 + ny * 1.7 + t * 0.16) * Math.PI);
    const foldA = Math.exp(-Math.abs(ny - Math.sin(nx * 3.2 + t * 0.42) * 0.18 - 0.05) * 7.5);
    const foldB = Math.exp(-Math.abs(nx + ny * 0.68 + Math.sin(t * 0.26) * 0.16) * 5.6);
    const valley = Math.exp(-((nx - 0.26 - mx) ** 2 * 6 + (ny + 0.18 - my) ** 2 * 3.2));
    const glow = Math.exp(-((nx + 0.08 + mx) ** 2 * 10 + (ny - 0.16 + my) ** 2 * 8));
    const vignette = Math.sqrt(nx * nx + ny * ny);

    let v = 0.18;
    v += foldA * 0.36;
    v += foldB * 0.18;
    v += glow * 0.38;
    v -= valley * 0.31;
    v += bend * 0.035;
    v -= vignette * 0.42;
    return Math.max(0, Math.min(1, v));
  }

  function render(time) {
    if (time - lastRender < 50) {
      requestAnimationFrame(render);
      return;
    }
    lastRender = time;
    const t = time * 0.001;
    const step = Math.max(5, Math.floor(7 * dpr));
    ctx.fillStyle = "#080808";
    ctx.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const v = shade(x, y, t);
        const c = Math.floor(v * 255);
        ctx.fillStyle = `rgb(${c},${c},${c})`;
        ctx.fillRect(x, y, step + 1, step + 1);
      }
    }

    const sweep = ctx.createLinearGradient(w * 0.12, h * 0.72, w * 0.82, h * 0.22);
    sweep.addColorStop(0, "rgba(255,255,255,0)");
    sweep.addColorStop(0.48, `rgba(255,255,255,${0.05 + Math.sin(t) * 0.02})`);
    sweep.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sweep;
    ctx.fillRect(0, 0, w, h);

    requestAnimationFrame(render);
  }

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX / innerWidth - 0.5;
    mouseY = event.clientY / innerHeight - 0.5;
  });
  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(render);
}

function initInteractions() {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${y * -10}deg) rotateY(${x * 13}deg) translateZ(44px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll("[data-scene]").forEach((scene) => {
    let frame = 0;
    scene.addEventListener("mousemove", (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      scene.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
      });
    });
    scene.addEventListener("mouseleave", () => {
      scene.style.transform = "";
    });
  });
}

function initCardStack() {
  const stage = document.getElementById("stackStage");
  const dots = document.getElementById("stackDots");
  const prev = document.getElementById("stackPrev");
  const next = document.getElementById("stackNext");
  if (!stage || !dots || !prev || !next) return;

  let active = 0;
  let hovering = false;
  let timer;

  stage.innerHTML = projects.map((project, index) => `
    <article class="project-card" data-index="${index}" aria-label="${project.title}">
      <img src="${project.image}" alt="${project.title}" draggable="false" />
      <div class="project-card__content">
        <span class="project-card__tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    </article>
  `).join("");

  dots.innerHTML = projects.map((project, index) => `
    <button type="button" data-index="${index}" aria-label="Go to ${project.title}"></button>
  `).join("");

  const cards = [...stage.querySelectorAll(".project-card")];
  const dotButtons = [...dots.querySelectorAll("button")];

  function wrap(value) {
    return (value + projects.length) % projects.length;
  }

  function signedOffset(index) {
    const raw = index - active;
    const alt = raw > 0 ? raw - projects.length : raw + projects.length;
    return Math.abs(alt) < Math.abs(raw) ? alt : raw;
  }

  function render() {
    cards.forEach((card, index) => {
      const off = signedOffset(index);
      const abs = Math.abs(off);
      const visible = abs <= 2;
      const x = off * 245;
      const rotate = off * -13;
      const z = -abs * 130;
      const y = abs * 22;
      const scale = off === 0 ? 1.04 : 0.9;
      card.style.opacity = visible ? "1" : "0";
      card.style.pointerEvents = visible ? "auto" : "none";
      card.style.zIndex = String(20 - abs);
      card.style.filter = off === 0 ? "brightness(1.08)" : "brightness(.72)";
      card.style.transform = `
        translateX(calc(-50% + ${x}px))
        translateY(${y}px)
        translateZ(${z}px)
        rotateY(${off * -10}deg)
        rotateZ(${rotate}deg)
        scale(${scale})
      `;
    });

    dotButtons.forEach((dot, index) => {
      dot.classList.toggle("active", index === active);
    });
  }

  function go(index) {
    active = wrap(index);
    render();
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => go(index));
  });
  dotButtons.forEach((dot, index) => {
    dot.addEventListener("click", () => go(index));
  });
  prev.addEventListener("click", () => go(active - 1));
  next.addEventListener("click", () => go(active + 1));
  stage.addEventListener("mouseenter", () => { hovering = true; });
  stage.addEventListener("mouseleave", () => { hovering = false; });

  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") go(active - 1);
    if (event.key === "ArrowRight") go(active + 1);
  });

  timer = window.setInterval(() => {
    if (!hovering) go(active + 1);
  }, 2600);

  render();
}

function initFeatureCarousel() {
  const carousel = document.getElementById("featureCarousel");
  const rail = document.getElementById("featureRail");
  const stage = document.getElementById("featureStage");
  if (!carousel || !rail || !stage) return;

  let active = 3;
  let paused = false;
  const itemHeight = 64;

  rail.innerHTML = featureItems.map((feature, index) => `
    <button class="feature-chip" type="button" data-index="${index}" aria-label="Show ${feature.label}">
      <span>${feature.icon}</span>
      <b>${feature.label}</b>
    </button>
  `).join("");

  stage.innerHTML = featureItems.map((feature, index) => `
    <article class="orbit-card" data-index="${index}" aria-label="${feature.label}">
      <img src="${feature.image}" alt="${feature.label}" draggable="false" />
      <div class="orbit-card__live"><i></i><span>Live Session</span></div>
      <div class="orbit-card__content">
        <small>${index + 1} . ${feature.label}</small>
        <p>${feature.description}</p>
      </div>
    </article>
  `).join("");

  const chips = [...rail.querySelectorAll(".feature-chip")];
  const cards = [...stage.querySelectorAll(".orbit-card")];

  function wrap(value) {
    return (value + featureItems.length) % featureItems.length;
  }

  function signedOffset(index) {
    const raw = index - active;
    const alt = raw > 0 ? raw - featureItems.length : raw + featureItems.length;
    return Math.abs(alt) < Math.abs(raw) ? alt : raw;
  }

  function render() {
    chips.forEach((chip, index) => {
      const off = signedOffset(index);
      const abs = Math.abs(off);
      chip.classList.toggle("active", index === active);
      chip.style.opacity = String(Math.max(0.18, 1 - abs * 0.22));
      chip.style.transform = `translateY(${off * itemHeight}px)`;
      chip.style.zIndex = String(20 - abs);
    });

    cards.forEach((card, index) => {
      const off = signedOffset(index);
      const abs = Math.abs(off);
      const status = off === 0 ? "active" : off === -1 ? "prev" : off === 1 ? "next" : "hidden";
      card.dataset.status = status;
      card.style.zIndex = status === "active" ? "20" : abs === 1 ? "10" : "0";
    });
  }

  chips.forEach((chip, index) => {
    chip.addEventListener("click", () => {
      active = index;
      render();
    });
  });

  carousel.addEventListener("mouseenter", () => { paused = true; });
  carousel.addEventListener("mouseleave", () => { paused = false; });

  window.setInterval(() => {
    if (!paused) {
      active = wrap(active + 1);
      render();
    }
  }, 3000);

  render();
}

function initRobotIpad() {
  const section = document.getElementById("robot-lab");
  const ipad = document.getElementById("robotIpad");
  if (!section || !ipad) return;

  function render() {
    const rect = section.getBoundingClientRect();
    const viewport = window.innerHeight || 1;
    const progress = Math.min(1, Math.max(0, (viewport - rect.top) / (viewport + rect.height * 0.35)));
    const rotate = 18 - progress * 18;
    const scale = 0.92 + progress * 0.08;
    const y = 70 - progress * 70;
    ipad.style.transform = `rotateX(${rotate}deg) scale(${scale}) translateY(${y}px)`;
  }

  window.addEventListener("scroll", render, { passive: true });
  window.addEventListener("resize", render);
  render();
}

function initScrollVelocity() {
  const stack = document.getElementById("velocityStack");
  if (!stack) return;

  const rows = [...stack.querySelectorAll(".velocity-row")];
  rows.forEach((row, rowIndex) => {
    const images = rowIndex % 2 === 0 ? velocityImages : [...velocityImages].reverse();
    const markup = [...images, ...images].map((item) => `
      <article class="velocity-tile">
        <img src="${item.image}" alt="${item.title}" loading="lazy" draggable="false" />
        <span>${item.title}</span>
      </article>
    `).join("");
    row.innerHTML = `<div class="velocity-track">${markup}</div>`;
  });

  let lastY = window.scrollY;
  let boost = 0;
  let frame = 0;

  function update() {
    const currentY = window.scrollY;
    const delta = currentY - lastY;
    lastY = currentY;
    boost = Math.min(2.3, Math.abs(delta) / 18);
    const direction = delta < 0 ? -1 : 1;
    stack.style.setProperty("--scrollBoost", String(1 + boost));
    stack.style.setProperty("--scrollDirection", String(direction));
    frame = 0;
  }

  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
}

function initMotion() {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".system-pill, .chrome-title span, .hero-copy, .hero-actions", {
    y: 42,
    opacity: 0,
    duration: 1.1,
    stagger: 0.08,
    ease: "power3.out"
  });

  gsap.to(".chrome-title", {
    y: -120,
    scale: 0.88,
    opacity: 0.45,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  gsap.utils.toArray(".feature-card, .section-head, .feature-carousel, .matrix > span, .terminal").forEach((el) => {
    gsap.from(el, {
      y: 70,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 84%" }
    });
  });
}

initUniverse();
initInteractions();
initCardStack();
initFeatureCarousel();
initRobotIpad();
initScrollVelocity();
initMotion();
