let state = {
  lang: "en",
  levelId: null,
  classId: null,
  subjectId: null,
  tab: "book" // 'book' | 'notes' | 'exam' | 'knowledge'
};

// 1. Holographic Boot Sequence
window.addEventListener("DOMContentLoaded", () => {
  init3DBackground();
  const bar = document.getElementById("boot-bar");
  let progress = 0;
  const timer = setInterval(() => {
    progress += 25;
    bar.style.width = progress + "%";
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        document.getElementById("boot-screen").classList.add("hidden");
        render();
      }, 350);
    }
  }, 180);
});

// 2. Three.js Pure Dark + Cyber Blue 3D Neural Particle Field
function init3DBackground() {
  const canvas = document.getElementById("bg-canvas");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 28;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Wireframe Icosahedron Core
  const geo = new THREE.IcosahedronGeometry(9, 2);
  const mat = new THREE.MeshBasicMaterial({ color: 0x0066ff, wireframe: true, transparent: true, opacity: 0.22 });
  const core = new THREE.Mesh(geo, mat);
  scene.add(core);

  // Starfield Particles
  const starGeo = new THREE.BufferGeometry();
  const count = 900;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 90;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0x00f0ff, size: 0.18, transparent: true, opacity: 0.7 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  function animate() {
    requestAnimationFrame(animate);
    core.rotation.y += 0.0022;
    core.rotation.x += 0.001;
    stars.rotation.y -= 0.0006;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// 3. Language & Navigation Helpers
function t(obj) {
  return obj ? (obj[state.lang] || obj.en) : "";
}

function setLang(lang) {
  state.lang = lang;
  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ne").classList.toggle("active", lang === "ne");
  document.getElementById("nav-home").textContent = lang === "en" ? "DASHBOARD" : "मुख्य पृष्ठ";
  render();
}

function goHome() {
  state.levelId = null;
  state.classId = null;
  state.subjectId = null;
  state.tab = "book";
  render();
}

function selectLevel(levelId) {
  state.levelId = levelId;
  state.classId = null;
  state.subjectId = null;
  render();
}

function selectClass(classId) {
  state.classId = classId;
  state.subjectId = null;
  render();
}

function selectSubject(subjectId) {
  state.subjectId = subjectId;
  state.tab = "book";
  render();
}

function setTab(tabName) {
  state.tab = tabName;
  render();
}

function toggleAnswer(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle("open");
}

// 4. Main Render Engine
function render() {
  const viewport = document.getElementById("app-viewport");
  const crumb = document.getElementById("breadcrumb");

  const level = CURRICULUM_DB.levels.find(l => l.id === state.levelId);
  const cls = level ? level.classes.find(c => c.id === state.classId) : null;
  const sub = cls ? cls.subjects.find(s => s.id === state.subjectId) : null;

  // Breadcrumb
  let crumbs = [`<a class="crumb-link" onclick="goHome()">${state.lang === "en" ? "Home" : "गृहपृष्ठ"}</a>`];
  if (level) crumbs.push(`<span>/</span><a class="crumb-link" onclick="selectLevel('${level.id}')">${t(level.title)}</a>`);
  if (cls) crumbs.push(`<span>/</span><a class="crumb-link" onclick="selectClass('${cls.id}')">${t(cls.name)}</a>`);
  if (sub) crumbs.push(`<span>/</span><span>${t(sub.name)}</span>`);
  crumb.innerHTML = crumbs.join(" ");

  // VIEW 1: Dashboard (4 Levels)
  if (!level) {
    viewport.innerHTML = `
      <div class="hero-banner">
        <h2>${state.lang === "en" ? "DEEP NEPAL EDUCATION // NEURAL LEARNING PORTAL" : "डिप नेपाल एजुकेसन // डिजिटल सिकाइ पोर्टल"}</h2>
        <p>${state.lang === "en"
          ? "Select your academic tier below. Built strictly according to Nepal CDC, NEB, TU, and Loksewa Aayog syllabus with bilingual EN/नेपाली support."
          : "आफ्नो शैक्षिक तह छान्नुहोस्। नेपालको पाठ्यक्रम विकास केन्द्र (CDC), NEB, TU र लोकसेवा आयोगको वास्तविक पाठ्यक्रममा आधारित।"}</p>
      </div>
      <div class="grid-cards">
        ${CURRICULUM_DB.levels.map(lvl => `
          <div class="sci-card" onclick="selectLevel('${lvl.id}')">
            <span class="card-badge">${lvl.badge}</span>
            <h3>${t(lvl.title)}</h3>
            <p>${t(lvl.desc)}</p>
          </div>
        `).join("")}
      </div>
    `;
    return;
  }

  // VIEW 2: Classes inside Level (e.g., Class 6, 7, 8, 9, 10)
  if (!cls) {
    viewport.innerHTML = `
      <div class="hero-banner">
        <h2>${t(level.title)}</h2>
        <p>${t(level.desc)}</p>
      </div>
      <div class="grid-cards">
        ${level.classes.map((c, idx) => `
          <div class="sci-card" onclick="selectClass('${c.id}')">
            <span class="card-badge">MODULE 0${idx + 1}</span>
            <h3>${t(c.name)}</h3>
            <p>${t(c.subtitle)}</p>
          </div>
        `).join("")}
      </div>
    `;
    return;
  }

  // VIEW 3: Subjects inside Class
  if (!sub) {
    viewport.innerHTML = `
      <div class="hero-banner">
        <h2>${t(cls.name)}</h2>
        <p>${state.lang === "en" ? "Choose a subject to open its Full Book, Unit Notes, Exam Model, and Visual Knowledge." : "किताब, एकाइ नोट्स, परीक्षा मोडल र चित्रसहितको ज्ञान हेर्न विषय छान्नुहोस्।"}</p>
      </div>
      <div class="grid-cards">
        ${cls.subjects.map((s, idx) => `
          <div class="sci-card" onclick="selectSubject('${s.id}')">
            <span class="card-badge">SUBJECT 0${idx + 1}</span>
            <h3>${t(s.name)}</h3>
            <p>${state.lang === "en" ? "4 Learning Modules Available" : "४ वटा सिकाइ खण्ड उपलब्ध छन्"}</p>
          </div>
        `).join("")}
      </div>
    `;
    return;
  }

  // VIEW 4: Subject Workspace (4 Core Sci-Fi Buttons)
  const tabs = [
    { id: "book", num: "01 // TEXTBOOK", label: { en: "Full Book", ne: "पूरा किताब" } },
    { id: "notes", num: "02 // REVISION", label: { en: "Unit-Wise Notes", ne: "एकाइगत नोट्स" } },
    { id: "exam", num: "03 // QUESTION BANK", label: { en: "Exam Model & Answers", ne: "परीक्षा मोडल र उत्तर" } },
    { id: "knowledge", num: "04 // VISUAL CONCEPT", label: { en: "Personal Knowledge & Diagram", ne: "व्यावहारिक ज्ञान र चित्र" } }
  ];

  let bodyHTML = "";
  if (state.tab === "book") {
    bodyHTML = sub.units.map(u => `
      <div class="unit-block">
        <h4>${t(u.unit)}</h4>
        <p style="white-space: pre-line;">${t(u.book)}</p>
      </div>
    `).join("");
  } else if (state.tab === "notes") {
    bodyHTML = sub.units.map(u => `
      <div class="unit-block">
        <h4>${t(u.unit)} — ${state.lang === "en" ? "Key Notes" : "मुख्य नोट्स"}</h4>
        <p style="white-space: pre-line;">${t(u.notes)}</p>
      </div>
    `).join("");
  } else if (state.tab === "exam") {
    bodyHTML = sub.examModel.map((grp, gIdx) => `
      <div class="q-group">
        <div class="q-group-header">${t(grp.qGroup)}</div>
        ${grp.questions.map((item, qIdx) => {
          const ansId = `ans-${gIdx}-${qIdx}`;
          return `
            <div class="q-item">
              <div class="q-top">
                <strong>${t(item.q)}</strong>
                <span class="marks-tag">${item.marks}</span>
              </div>
              <button class="ans-toggle" onclick="toggleAnswer('${ansId}')">
                ${state.lang === "en" ? "Show Model Answer" : "उत्तर हेर्नुहोस्"}
              </button>
              <div class="ans-box" id="${ansId}" style="white-space: pre-line;">${t(item.a)}</div>
            </div>
          `;
        }).join("")}
      </div>
    `).join("");
  } else if (state.tab === "knowledge") {
    bodyHTML = sub.units.map(u => `
      <div class="unit-block">
        <h4>${t(u.unit)} — ${state.lang === "en" ? "Real-World Concept" : "व्यावहारिक सिकाइ"}</h4>
        <p>${t(u.knowledge)}</p>
        <div class="diagram-frame">${u.svg}</div>
      </div>
    `).join("");
  }

  viewport.innerHTML = `
    <div class="hero-banner">
      <h2>${t(cls.name)} — ${t(sub.name)}</h2>
      <p>${state.lang === "en" ? "Switch between the 4 sci-fi modules below or toggle EN / नेपाली at the top." : "तलका ४ वटा बटनबाट किताब, नोट्स, प्रश्नोत्तर र चित्रसहितको ज्ञान छान्नुहोस्।"}</p>
    </div>

    <div class="four-btn-grid">
      ${tabs.map(tb => `
        <button class="mode-btn ${state.tab === tb.id ? "active" : ""}" onclick="setTab('${tb.id}')">
          <span class="mode-num">${tb.num}</span>
          <span class="mode-title">${t(tb.label)}</span>
        </button>
      `).join("")}
    </div>

    <div class="content-box">${bodyHTML}</div>
  `;
}
