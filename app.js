/* =========================================================
   DATA: symptoms, illnesses, look-alikes, signs, career
   Edit here if the game ever changes. Everything else reads from these.
   ========================================================= */
const SYMPTOMS = {
  headache:  { label: "Headache",          icon: "🤕" },
  earSteam:  { label: "Steam from Ears",   icon: "♨️" },
  cough:     { label: "Cough",             icon: "😷" },
  fever:     { label: "Fever",             icon: "🌡️" },
  splotchy:  { label: "Splotchy Rash",     icon: "🟠" },
  itching:   { label: "Itching",           icon: "🫳" },
  gas:       { label: "Gas",               icon: "💨" },
  giggles:   { label: "Giggles",           icon: "😆" },
  tiger:     { label: "Tiger-Stripe Rash", icon: "🐯" },
  dizziness: { label: "Dizziness",         icon: "💫" },
  delirium:  { label: "Delirium / Swatting at the Air", icon: "🌀" },
  swirl:     { label: "Swirl Rash",        icon: "🍥" },
  stomach:   { label: "Stomach Ache",      icon: "🤢" }
};

const TREAT_ICON = { Medication: "💊", Injection: "💉", Surgery: "🔪" };

// The main database: exactly the confirmed core symptoms. Do not add unverified ones here.
const ILLNESSES = [
  { id: "bloaty",  name: "Bloaty Head",     icon: "🎈", symptoms: ["headache", "earSteam"],         treatment: "Injection",
    hint: "Headache plus steam from the ears. Only two core symptoms.",
    detail: "Look for head-touching with a faint red halo. Ear steam is the giveaway. Some guides also link ear steam to fever, so make sure the headache is there too." },
  { id: "llama",   name: "Llama Flu",       icon: "🦙", symptoms: ["cough", "fever", "splotchy"],    treatment: "Injection",
    hint: "Coughing marks it apart from Sweaty Shivers.",
    detail: "Coughing and fever with orange/green splotches. If you see itching instead of coughing, it's Sweaty Shivers, which is also an injection." },
  { id: "sweaty",  name: "Sweaty Shivers",  icon: "🥶", symptoms: ["fever", "splotchy", "itching"],  treatment: "Injection",
    hint: "Itching marks it apart from Llama Flu.",
    detail: "Fever (forehead wiping, thermometer thought) with splotches and scratching. Same treatment as Llama Flu." },
  { id: "gas",     name: "Gas and Giggles", icon: "😂", symptoms: ["gas", "giggles", "tiger"],       treatment: "Medication",
    hint: "Gas means medication. Itching instead means Itchy Plumbob.",
    detail: "Random laughing and green gas clouds with a tiger-stripe rash. The patient may rub their belly." },
  { id: "starry",  name: "Starry Eyes",     icon: "✨", symptoms: ["dizziness", "delirium", "swirl"], treatment: "Medication",
    hint: "Swatting at the air means medication. Coughing instead means Triple Threat.",
    detail: "Stars over the head, grabbing or swatting at invisible things, and a swirl-pattern rash." },
  { id: "itchy",   name: "Itchy Plumbob",   icon: "💎", symptoms: ["itching", "giggles", "tiger"],   treatment: "Surgery",
    hint: "Looks like Gas and Giggles, but with itching and no gas.",
    detail: "Rare and serious. Confirm with an X-ray before operating, because Gas and Giggles only needs medication." },
  { id: "triple",  name: "Triple Threat",   icon: "⚡", symptoms: ["dizziness", "cough", "swirl"],   treatment: "Surgery",
    hint: "Looks like Starry Eyes, but with coughing and no air-swatting.",
    detail: "Rare and serious. Run an X-ray or treadmill test before operating, because Starry Eyes only needs medication." },
  { id: "burnin",  name: "Burnin' Belly",   icon: "🔥", symptoms: ["stomach", "fever"],              treatment: "Surgery",
    hint: "Stomach clutching and fever, with no gas.",
    detail: "Belly rubbing, sometimes a pink medicine-bottle thought bubble, plus fever. The easiest rare illness to spot, but still worth one extra test." }
];

// Look-alike pairs for the comparison section.
const LOOKALIKES = [
  { title: "Tiger Stripes + Giggles", shared: ["tiger", "giggles"],
    a: { key: "gas", ill: "gas" }, b: { key: "itching", ill: "itchy" },
    warn: "Check whether the patient has gas or itching before selecting treatment." },
  { title: "Dizziness + Swirl Rash", shared: ["dizziness", "swirl"],
    a: { key: "delirium", ill: "starry", keyLabel: "Swatting at the air" }, b: { key: "cough", ill: "triple", keyLabel: "Coughing" },
    warn: "Look carefully at the patient's behavior. Swatting at the air indicates delirium, while coughing points to Triple Threat." },
  { title: "Fever + Splotchy Rash", shared: ["fever", "splotchy"],
    a: { key: "cough", ill: "llama", keyLabel: "Coughing" }, b: { key: "itching", ill: "sweaty" },
    warn: "Both illnesses use injections, so although the diagnosis matters, the treatment is the same." },
  { title: "Stomach Clutching", shared: ["stomach"],
    a: { key: "fever", ill: "burnin", keyLabel: "Fever, no gas" }, b: { key: "gas", ill: "gas", keyLabel: "Gas + giggles + tiger stripes" },
    warn: "Stomach clutching with fever and no gas = Burnin' Belly (surgery). If there's gas, look for giggles and tiger stripes instead." }
];

const SIGNS = [
  { ico: "🌡️", name: "Fever",        look: "Wipes forehead, steam off the body, or a thermometer thought bubble" },
  { ico: "🤕", name: "Headache",     look: "Touches head, with a red halo around it" },
  { ico: "💫", name: "Dizziness",    look: "Stars spin over the head, dizzy wobble" },
  { ico: "🌀", name: "Delirium",     look: "Swats or grabs at invisible things in the air" },
  { ico: "🤢", name: "Stomach Ache", look: "Clutches or rubs belly, sometimes a pink bottle thought bubble" },
  { ico: "♨️", name: "Steam from Ears", look: "Puffs of steam out of the ears" },
  { ico: "😷", name: "Cough",        look: "Coughs and covers mouth" },
  { ico: "🫳", name: "Itching",      look: "Keeps scratching themselves" },
  { ico: "💨", name: "Gas",          look: "Green gas clouds" },
  { ico: "😆", name: "Giggles",      look: "Laughs randomly, sometimes uncontrollably" },
  { ico: "🎨", name: "Rashes",       look: "Splotchy (orange/green spots), tiger stripes, or swirls" }
];

const CAREER = [
  { stage: "Early career: treat patients" },
  { n: 1,  title: "Medical Intern",              task: "Attend an active work day", unlock: "" },
  { n: 2,  title: "Orderly",                     task: "Treat 2 patients", unlock: "Doctor Xavier Ray's Display, Not So Blind Eye Chart" },
  { n: 3,  title: "Medical Assistant",           task: "Treat 3 patients", unlock: "Give Medical Advice; X-ray machines usable at work" },
  { stage: "Intermediate: diagnose and treat" },
  { n: 4,  title: "Medical Technologist",        task: "Successfully diagnose and treat 1 patient", unlock: "Medical treadmills usable" },
  { n: 5,  title: "Assistant Nurse",             task: "Successfully diagnose and treat 2 patients", unlock: "Surgery tables usable for severe illnesses" },
  { n: 6,  title: "R.N.",                        task: "Successfully diagnose and treat 3 patients", unlock: "Doctor of Medicine Diploma; can tell a pregnant Sim's baby's gender" },
  { stage: "Advanced: surgery and specialties" },
  { n: 7,  title: "Doctor – General Practitioner", task: "Perform surgery on 3 patients", unlock: "Seat of Health" },
  { n: 8,  title: "Medical Specialist",          task: "Deliver a baby (a work emergency)", unlock: "Sickness Resistance trait, Diligent Doctor's Desk" },
  { n: 9,  title: "Surgeon",                     task: "Successfully diagnose and treat 5 patients", unlock: "Skelly Sim" },
  { stage: "Top of the career" },
  { n: 10, title: "Chief of Staff",              task: "Go to work", unlock: "General Hospital room" }
];

/* =========================================================
   HELPERS
   ========================================================= */
const byId = Object.fromEntries(ILLNESSES.map(i => [i.id, i]));
const label = k => SYMPTOMS[k].label;
const badge = t => `<span class="badge t-${t}">${TREAT_ICON[t]} ${t}</span>`;
const tags = (keys, cls) => keys.map(k => `<span class="s-tag ${cls}">${label(k)}</span>`).join("");
const joinNice = arr => arr.length <= 1 ? arr.join("") : arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1];

/* =========================================================
   DIAGNOSIS LOGIC (pure function, no DOM)
   Returns one of:
   - { status: "empty" }
   - { status: "exact", illness, lookalikes: [...] }      all core symptoms, nothing extra
   - { status: "possible", candidates: [...], extraNote } incomplete or extra symptoms
   - { status: "none" }                                   nothing fits
   ========================================================= */
function diagnose(selected) {
  const sel = new Set(selected);
  if (sel.size === 0) return { status: "empty" };

  const scored = ILLNESSES.map(ill => {
    const matched = ill.symptoms.filter(s => sel.has(s));
    const missing = ill.symptoms.filter(s => !sel.has(s));
    const extra   = [...sel].filter(s => !ill.symptoms.includes(s));
    return { ill, matched, missing, extra };
  });

  // 1. Exact match: every core symptom present and nothing unexplained.
  const exact = scored.find(r => r.missing.length === 0 && r.extra.length === 0);
  if (exact) {
    // Illnesses that share at least 2 symptoms count as look-alikes.
    const lookalikes = ILLNESSES
      .filter(o => o.id !== exact.ill.id)
      .map(o => ({
        other: o,
        shared: o.symptoms.filter(s => exact.ill.symptoms.includes(s)),
        otherHas: o.symptoms.filter(s => !exact.ill.symptoms.includes(s)),
        thisHas: exact.ill.symptoms.filter(s => !o.symptoms.includes(s))
      }))
      .filter(x => x.shared.length >= 2);
    return { status: "exact", illness: exact.ill, matched: exact.matched, lookalikes };
  }

  // 2. Otherwise list possibilities: any illness sharing at least one symptom.
  const candidates = scored
    .filter(r => r.matched.length > 0)
    .sort((a, b) =>
      (a.missing.length - b.missing.length) ||           // closest to complete first
      (b.matched.length - a.matched.length) ||
      (a.extra.length - b.extra.length));

  if (candidates.length === 0) return { status: "none" };

  // If no single illness explains every selected symptom, say so clearly.
  const explainsAll = candidates.some(c => c.extra.length === 0);
  return { status: "possible", candidates, explainsAll, single: sel.size === 1 };
}

/* =========================================================
   RENDER: symptom checker
   ========================================================= */
const selected = new Set();
const chipsEl = document.getElementById("chips");
const resultEl = document.getElementById("result");

Object.entries(SYMPTOMS).forEach(([key, s]) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.dataset.key = key;
  b.setAttribute("aria-pressed", "false");
  b.textContent = `${s.icon} ${s.label}`;
  b.addEventListener("click", () => {
    selected.has(key) ? selected.delete(key) : selected.add(key);
    b.setAttribute("aria-pressed", String(selected.has(key)));
    renderResult();
  });
  chipsEl.appendChild(b);
});

document.getElementById("clearBtn").addEventListener("click", () => {
  selected.clear();
  chipsEl.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", "false"));
  renderResult();
});

function renderResult() {
  const r = diagnose([...selected]);
  let html = "";

  if (r.status === "empty") {
    html = `<div class="empty"><div class="big">🩺</div><strong>No symptoms selected yet</strong><br>Tap what you see on your patient.</div>`;
  }

  else if (r.status === "none") {
    html = `<div class="dx-label">Result</div><div class="dx-name dx-small">No exact match – observe more symptoms</div>`;
  }

  else if (r.status === "exact") {
    const ill = r.illness;
    const surgery = ill.treatment === "Surgery";
    html = `
      <div class="dx-label">Diagnosis</div>
      <div class="dx-head"><div class="dx-name" data-testid="dx-name">${ill.icon} ${ill.name}</div></div>
      <div class="dx-treat">Treatment: <span data-testid="dx-treat">${badge(ill.treatment)}</span></div>
      <p class="reason"><strong>Why:</strong> ${joinNice(ill.symptoms.map(label))} match ${ill.name} exactly.</p>
      <div class="sym-list">${tags(ill.symptoms, "s-match")}</div>`;
    if (r.lookalikes.length) {
      html += `<div class="box box-alike"><strong>⚠️ Don't confuse it with:</strong>` +
        r.lookalikes.map(x => `<div class="alike-line">${x.other.icon} <strong>${x.other.name}</strong> (${badge(x.other.treatment)}) would have <strong>${joinNice(x.otherHas.map(label))}</strong>${x.thisHas.length ? `, not ${joinNice(x.thisHas.map(label))}` : ""}.</div>`).join("") +
        `</div>`;
    }
    if (ill.id === "burnin") {
      html += `<div class="box box-info">Make sure there's <strong>no gas</strong>. Gas with stomach rubbing points to Gas and Giggles.</div>`;
    }
    if (surgery) {
      html += `<div class="box box-warn">🩻 <strong>Surgery illness.</strong> Run an X-ray or treadmill test before operating if you're not fully sure.</div>`;
    }
  }

  else if (r.status === "possible") {
    const top = r.candidates.slice(0, 4);
    html = `<div class="dx-label">Not confirmed yet</div>
      <div class="dx-name dx-small">${r.single ? "Possible matches – observe more symptoms" : (r.explainsAll ? "Possible matches – keep observing" : "No exact match – observe more symptoms")}</div>`;
    if (!r.explainsAll) {
      html += `<div class="box box-warn">No single illness has <em>all</em> the symptoms you picked. Double-check what you saw. Pink tags below are symptoms that illness doesn't have.</div>`;
    }
    html += top.map(c => `
      <div class="poss" data-testid="poss">
        <div class="poss-top"><span>${c.ill.icon} ${c.ill.name}</span><span class="if-confirmed">if confirmed: ${badge(c.ill.treatment)}</span></div>
        <div class="sym-list">${tags(c.matched, "s-match")}${tags(c.missing, "s-miss")}${tags(c.extra, "s-extra")}</div>
        ${c.missing.length ? `<div class="muted">Look for: ${joinNice(c.missing.map(label))}</div>` : `<div class="muted">Has all its symptoms, but you also selected ${joinNice(c.extra.map(label))}.</div>`}
      </div>`).join("");
    html += `<div class="muted legend"><span class="s-tag s-match">seen</span> <span class="s-tag s-miss">still to look for</span> <span class="s-tag s-extra">doesn't fit</span></div>`;
  }

  resultEl.innerHTML = html;
  updateMiniResult(r);
}

/* =========================================================
   PHONE RESULT BAR
   On narrow screens the result card sits below the chips, so a
   small bar at the bottom shows the current result while you tap.
   ========================================================= */
const miniEl = document.getElementById("miniResult");
let chipsVisible = false, resultVisible = false, miniText = "";

function updateMiniResult(r) {
  if (r.status === "exact") miniText = `${r.illness.icon} ${r.illness.name} · ${TREAT_ICON[r.illness.treatment]} ${r.illness.treatment}`;
  else if (r.status === "possible") miniText = r.explainsAll
    ? `${r.candidates.length} possible ${r.candidates.length === 1 ? "match" : "matches"}`
    : "No exact match yet";
  else if (r.status === "none") miniText = "No exact match yet";
  else miniText = "";
  miniEl.innerHTML = miniText ? `<span class="mini-text">${miniText}</span><span class="mini-go">See result ↓</span>` : "";
  syncMiniResult();
}
function syncMiniResult() {
  miniEl.hidden = !(miniText && chipsVisible && !resultVisible);
}
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.target === chipsEl) chipsVisible = e.isIntersecting;
      // The result counts as "seen" once its top 120px are on screen.
      if (e.target === resultEl) resultVisible = e.intersectionRect.height >= 120;
    });
    syncMiniResult();
  }, { threshold: [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1] });
  io.observe(chipsEl);
  io.observe(resultEl);
}

/* =========================================================
   RENDER: illness cards + search + filter
   ========================================================= */
const gridEl = document.getElementById("illGrid");
gridEl.innerHTML = ILLNESSES.map(ill => `
  <article class="card ill accent-${ill.treatment}" data-name="${ill.name.toLowerCase()}" data-treat="${ill.treatment}">
    <h3><span class="icon" aria-hidden="true">${ill.icon}</span>${ill.name}</h3>
    <ul>${ill.symptoms.map(s => `<li>${SYMPTOMS[s].icon} ${label(s)}</li>`).join("")}</ul>
    ${badge(ill.treatment)}
    <div class="hint">💡 ${ill.hint}</div>
    <details><summary>More details</summary><p>${ill.detail}</p></details>
  </article>`).join("");

let activeFilter = "All";
const searchEl = document.getElementById("search");
function applyFilters() {
  const q = searchEl.value.trim().toLowerCase();
  let shown = 0;
  gridEl.querySelectorAll(".ill").forEach(card => {
    const ok = card.dataset.name.includes(q) && (activeFilter === "All" || card.dataset.treat === activeFilter);
    card.style.display = ok ? "" : "none";
    if (ok) shown++;
  });
  document.getElementById("noResults").style.display = shown ? "none" : "block";
}
searchEl.addEventListener("input", applyFilters);
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  activeFilter = btn.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  applyFilters();
}));

/* =========================================================
   RENDER: look-alikes
   ========================================================= */
function side(s) {
  const ill = byId[s.ill];
  return `<div class="vs-side side-${ill.treatment}">
    <div class="if">If you see</div>
    <div class="key">${SYMPTOMS[s.key].icon} ${s.keyLabel || label(s.key)}</div>
    <div class="name">${ill.name}</div>${badge(ill.treatment)}</div>`;
}
document.getElementById("alikes").innerHTML = LOOKALIKES.map(p => `
  <div class="card alike">
    <h3>${p.title}</h3>
    <div class="shared">Shared: ${joinNice(p.shared.map(label))}</div>
    <div class="vs">${side(p.a)}<div class="vs-mid">or</div>${side(p.b)}</div>
    <div class="warn-line">⚠️ ${p.warn}</div>
  </div>`).join("");

/* =========================================================
   RENDER: symptom signs
   ========================================================= */
document.getElementById("signGrid").innerHTML = SIGNS.map(s => `
  <div class="card sign"><div class="ico">${s.ico}</div><h3>${s.name}</h3><p>${s.look}</p></div>`).join("");

/* =========================================================
   RENDER: career timeline (current level saved in localStorage)
   ========================================================= */
let currentLevel = 0;
try { currentLevel = Number(localStorage.getItem("doctorLevel")) || 0; } catch (e) {}
// Group levels under their stage heading: each stage is a heading + its own <ol>,
// so screen readers hear 10 levels, not 14 list items.
function careerGroups() {
  const groups = [];
  CAREER.forEach(l => l.stage ? groups.push({ stage: l.stage, levels: [] }) : groups[groups.length - 1].levels.push(l));
  return groups;
}

function renderCareer(focusN) {
  const timelineEl = document.getElementById("timeline");
  timelineEl.innerHTML = careerGroups().map(g => `
    <h3 class="stage">${g.stage}</h3>
    <ol class="levels" start="${g.levels[0].n}">${g.levels.map(l => {
      const here = l.n === currentLevel;
      return `<li class="lvl${here ? " current" : ""}" data-n="${l.n}">
        <span class="num" aria-hidden="true">${l.n}</span>
        <button class="body" type="button" aria-pressed="${here}">
          <span class="title"><span><span class="visually-hidden">Level ${l.n}: </span>${l.title}</span>${here ? `<span class="here">You're here</span>` : ""}</span>
          <span class="task"><span aria-hidden="true">🎯</span> ${l.task}</span>
          ${l.unlock ? `<span class="unlock"><span aria-hidden="true">🎁</span> ${l.unlock}</span>` : ""}
        </button></li>`;
    }).join("")}</ol>`).join("");

  timelineEl.querySelectorAll(".lvl .body").forEach(btn => {
    btn.addEventListener("click", () => {
      const n = Number(btn.parentElement.dataset.n);
      currentLevel = currentLevel === n ? 0 : n;
      try { localStorage.setItem("doctorLevel", String(currentLevel)); } catch (e) {}
      renderCareer(n);
    });
  });
  // Re-rendering replaces the buttons, so put keyboard focus back where it was.
  if (focusN) timelineEl.querySelector(`.lvl[data-n="${focusN}"] .body`).focus();
}

renderResult();
renderCareer();
