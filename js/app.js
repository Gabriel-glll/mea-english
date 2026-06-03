/* =========================================================
   MEA English — App (gate de senha, cards, aulas, progresso)
   ========================================================= */
(function () {
  "use strict";

  /* ---- Controle de acesso ----
     Chave = SHA-256 da senha em minúsculas.
     weeks: "all" libera tudo, ou lista [1,2,...] de semanas.
     No futuro, cada aluno terá sua própria entrada aqui. */
  const ACCESS = {
    // gil26
    "15f54d41cbfe598bd87f5109489c4f435db816e9e5ea1d14f335aa742671786b":
      { name: "Aluno(a) MEA", weeks: "all" }
  };

  const SESSION_KEY = "mea_access_v1";
  const PROGRESS_KEY = "mea_progress_v1";
  const NOTES_KEY = "mea_notes_v1";

  /* ---------- util ---------- */
  async function sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function getProgress() { try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch { return {}; } }
  function setProgress(p) { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); }
  function getNotes() { try { return JSON.parse(localStorage.getItem(NOTES_KEY)) || {}; } catch { return {}; } }
  function setNotes(n) { localStorage.setItem(NOTES_KEY, JSON.stringify(n)); }

  function getSession() { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch { return null; } }
  function setSession(o) { sessionStorage.setItem(SESSION_KEY, JSON.stringify(o)); }

  function canAccess(access, week) { return access && (access.weeks === "all" || (Array.isArray(access.weeks) && access.weeks.includes(week))); }

  /* =========================================================
     PÁGINA DE AULAS
     ========================================================= */
  function initAulasPage() {
    const lockWrap = $("#lockWrap");
    const appWrap = $("#appWrap");
    if (!lockWrap || !appWrap) return;

    const session = getSession();
    if (session && ACCESS[session.hash]) {
      revealApp(ACCESS[session.hash]);
    }

    const form = $("#lockForm");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = $("#lockInput");
      const msg = $("#lockMsg");
      const val = input.value.trim().toLowerCase();
      if (!val) { msg.textContent = "Digite a sua senha."; return; }
      const hash = await sha256(val);
      const access = ACCESS[hash];
      if (access) {
        setSession({ hash });
        msg.textContent = "";
        revealApp(access);
      } else {
        msg.textContent = "Senha não encontrada. Confira com a sua professora. 🌱";
        input.focus(); input.select();
      }
    });

    function revealApp(access) {
      lockWrap.style.display = "none";
      appWrap.style.display = "block";
      const lg = $("#logoutBtn"); if (lg) lg.style.display = "";
      $("#studentName") && ($("#studentName").textContent = access.name || "");
      renderCards(access);
      bindLogout();
      // suporte a link direto: aulas.html#week-1
      const hash = location.hash.replace("#", "");
      if (hash && window.LESSONS.some(l => l.id === hash)) openLesson(hash, access);
    }
  }

  function bindLogout() {
    const btn = $("#logoutBtn");
    if (btn && !btn._bound) {
      btn._bound = true;
      btn.addEventListener("click", () => {
        sessionStorage.removeItem(SESSION_KEY);
        location.href = "index.html";
      });
    }
  }

  /* ---------- Cards ---------- */
  function renderCards(access) {
    const grid = $("#cardsGrid");
    const progress = getProgress();
    const lessons = window.LESSONS || [];
    const total = lessons.length;
    let done = 0;

    grid.innerHTML = "";
    lessons.forEach(lesson => {
      const isDone = !!progress[lesson.id];
      if (isDone) done++;
      const unlocked = canAccess(access, lesson.week);

      const card = document.createElement(unlocked ? "button" : "div");
      card.className = "card" + (unlocked ? "" : " locked");
      card.innerHTML = `
        <div class="card-media">
          <img src="${esc(lesson.cover)}" alt="${esc(lesson.title)}" loading="lazy">
          <span class="week-chip">Semana ${lesson.week}</span>
          <span class="status-badge ${isDone ? "done" : "todo"}">
            <span class="ck"></span>${isDone ? "Concluída" : "A fazer"}
          </span>
        </div>
        <div class="card-body">
          <div class="ttl">${esc(lesson.title)}</div>
          <div class="desc">${esc(lesson.desc)}</div>
          <div class="card-meta">
            <span class="dur">⏱️ ${esc(lesson.duration || "")}</span>
            <span class="go">${unlocked ? "Abrir aula →" : "🔒 Em breve"}</span>
          </div>
        </div>`;
      if (unlocked) card.addEventListener("click", () => openLesson(lesson.id, access));
      grid.appendChild(card);
    });

    // placeholder "em breve" para dar a sensação de jornada contínua
    const soon = document.createElement("div");
    soon.className = "empty-soon";
    soon.innerHTML = `<div class="big">🌿</div><b>Novas aulas a caminho</b><span>A cada semana, uma nova etapa aparece aqui para você.</span>`;
    grid.appendChild(soon);

    // progresso geral
    const pct = total ? Math.round((done / total) * 100) : 0;
    const fill = $("#progressFill"); if (fill) fill.style.width = pct + "%";
    const label = $("#progressLabel"); if (label) label.textContent = `${done} de ${total} concluída${done === 1 ? "" : "s"}`;
  }

  /* =========================================================
     RENDER DE UMA AULA (fluida, bloco a bloco)
     ========================================================= */
  function openLesson(id, access) {
    const lesson = (window.LESSONS || []).find(l => l.id === id);
    if (!lesson) return;
    if (!canAccess(access, lesson.week)) return;

    const gridView = $("#gridView");
    const lessonView = $("#lessonView");
    gridView.classList.add("hidden");
    lessonView.classList.add("active");
    history.replaceState(null, "", "#" + id);
    window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });

    const notes = getNotes();
    const progress = getProgress();

    let html = `<div class="wrap">
      <button class="back-link" id="backToGrid">← Voltar para as aulas</button>
      <div class="lesson-hero">
        <img src="${esc(lesson.heroImg)}" alt="${esc(lesson.title)}">
        <div class="veil"></div>
        <div class="lh-content">
          <span class="eyebrow">Ciclo ${lesson.cycle} · Semana ${lesson.week}</span>
          <h1>${esc(lesson.title)}</h1>
          <p>${esc(lesson.subtitle)}</p>
        </div>
      </div>
      <div class="reader">`;

    lesson.blocks.forEach((b, i) => { html += renderBlock(b, lesson.id, i, notes); });

    const isDone = !!progress[lesson.id];
    html += `
        <div class="complete-zone block ${isDone ? "is-done" : ""}" id="completeZone">
          <div class="todo-state">
            <p class="b-text" style="text-align:center;color:var(--c-ink-soft)">Terminou esta aula? Marque como concluída para acompanhar a sua jornada.</p>
            <button class="btn btn-primary btn-lg" id="completeBtn">✓ Marcar como concluída</button>
          </div>
          <div class="done-state">
            <div class="done-badge">🌱 Aula concluída — parabéns!</div>
            <div style="margin-top:1rem"><button class="btn btn-ghost" id="undoBtn">Desfazer</button>
            <button class="btn btn-soft" id="backToGrid2">Voltar para as aulas</button></div>
          </div>
        </div>
      </div>
    </div>`;

    lessonView.innerHTML = html;

    bindLessonInteractions(lesson, access);
    setupReveal(lessonView);
  }

  function renderBlock(b, lid, idx, notes) {
    switch (b.type) {
      case "text":
        return `<div class="block">
          ${b.eyebrow ? `<span class="b-eyebrow">${esc(b.eyebrow)}</span>` : ""}
          ${b.title ? `<h2 class="b-title">${esc(b.title)}</h2>` : ""}
          ${b.html ? `<div class="b-text${b.lead ? " lead" : ""}">${b.html}</div>` : ""}
        </div>`;

      case "image":
        return `<div class="block"><figure class="lesson-figure">
          <img src="${esc(b.src)}" alt="${esc(b.alt || "")}" loading="lazy">
          ${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}
        </figure></div>`;

      case "bi":
        return `<div class="block"><div class="bi">
          <div class="en">${esc(b.en)}</div><div class="pt">${esc(b.pt)}</div>
        </div></div>`;

      case "callout":
        return `<div class="block"><div class="callout ${b.variant || "tip"}">
          <span class="ci">${b.icon || "💡"}</span>
          <div><h4>${esc(b.title)}</h4><p>${esc(b.text)}</p></div>
        </div></div>`;

      case "write": {
        const rows = b.prompts.map((p, i) => {
          const key = `${lid}:${idx}:${i}`;
          return `<div class="wq">${esc(p.q)}${p.sub ? `<small>${esc(p.sub)}</small>` : ""}</div>
            <textarea data-note="${esc(key)}" placeholder="${esc(p.ph || "Escreva aqui...")}">${esc(notes[key] || "")}</textarea>`;
        }).join("");
        return `<div class="block"><div class="write-box">
          <h3 class="b-title" style="font-size:1.35rem">${esc(b.title)}</h3>
          ${b.hint ? `<p class="b-text" style="font-size:.95rem;color:var(--c-ink-soft)">${esc(b.hint)}</p>` : ""}
          ${rows}
          <div class="saved-note">✓ Salvo automaticamente</div>
        </div></div>`;
      }

      case "flip": {
        const cards = b.cards.map(c => `
          <div class="flip" tabindex="0" role="button" aria-label="Virar cartão">
            <div class="flip-inner">
              <div class="flip-face flip-front">
                <div class="lab">${esc(c.lab)}</div>
                <div class="ph">${esc(c.ph)}</div>
                <div class="tr">${esc(c.tr)}</div>
                <div class="tap">Toque para ressignificar →</div>
              </div>
              <div class="flip-face flip-back">
                <div class="lab">${esc(c.backLab)}</div>
                <div class="ph">${esc(c.backPh)}</div>
                <div class="tr">${esc(c.backTr)}</div>
              </div>
            </div>
          </div>`).join("");
        return `<div class="block"><div class="flip-row">${cards}</div></div>`;
      }

      case "reframe":
        return `<div class="block"><div class="reframe">
          <div class="side before"><div class="lab">${esc(b.before.lab)}</div><div class="ph">${esc(b.before.ph)}</div></div>
          <div class="arrow">→</div>
          <div class="side after"><div class="lab">${esc(b.after.lab)}</div><div class="ph">${esc(b.after.ph)}</div></div>
        </div></div>`;

      case "steps": {
        const items = b.items.map((s, i) => `
          <div class="step"><div class="n">${i + 1}</div>
            <div><h4>${esc(s.h)}</h4><p>${esc(s.p)}</p></div></div>`).join("");
        return `<div class="block">
          ${b.title ? `<h3 class="b-title" style="font-size:1.4rem;margin-bottom:1rem">${esc(b.title)}</h3>` : ""}
          <div class="steps">${items}</div></div>`;
      }

      case "acc": {
        const items = b.items.map(it => `
          <div class="acc-item">
            <button class="acc-head" type="button">
              <span class="num">${esc(it.num)}</span>${esc(it.head)}
              <span class="chev">▾</span>
            </button>
            <div class="acc-body"><div class="inner">${it.body}</div></div>
          </div>`).join("");
        return `<div class="block">
          ${b.title ? `<h3 class="b-title" style="font-size:1.4rem;margin-bottom:1rem">${esc(b.title)}</h3>` : ""}
          <div class="acc">${items}</div></div>`;
      }

      case "bigquote":
        return `<div class="block"><div class="bigquote">
          <div class="en">“${esc(b.en)}”</div><div class="pt">${esc(b.pt)}</div>
        </div></div>`;

      case "vocab": {
        const cards = b.items.map(v => `
          <div class="fc" tabindex="0" role="button" aria-label="Virar flashcard">
            <div class="fc-inner">
              <div class="fc-face fc-front"><div><div class="w">${esc(v.en)}</div><small>EN · toque</small></div></div>
              <div class="fc-face fc-back"><div><div class="w">${esc(v.pt)}</div><small>PT</small></div></div>
            </div>
          </div>`).join("");
        return `<div class="block">
          <div class="vocab-head"><h3 class="b-title" style="margin:0;font-size:1.4rem">${esc(b.title)}</h3>
          ${b.sub ? `<small>${esc(b.sub)}</small>` : ""}</div>
          <div class="fc-row">${cards}</div></div>`;
      }

      case "quiz": {
        const opts = b.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join("");
        return `<div class="block"><div class="quiz" data-answer="${b.answer}" data-explain="${esc(b.explain || "")}">
          <div class="qq">${esc(b.q)}</div>
          <div class="opts">${opts}</div>
          <div class="quiz-fb"></div>
        </div></div>`;
      }

      default: return "";
    }
  }

  /* ---------- interações da aula ---------- */
  function bindLessonInteractions(lesson, access) {
    const root = $("#lessonView");

    const back = () => { $("#lessonView").classList.remove("active"); $("#gridView").classList.remove("hidden");
      history.replaceState(null, "", location.pathname); renderCards(access);
      const bar = $(".read-progress"); if (bar) bar.style.width = "0%"; window.scrollTo({ top: 0 }); };
    $("#backToGrid") && $("#backToGrid").addEventListener("click", back);
    root.addEventListener("click", e => { if (e.target.id === "backToGrid2") back(); });

    // flip cards (reframe + vocab)
    $$(".flip, .fc", root).forEach(el => {
      const toggle = () => el.classList.toggle("flipped");
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });

    // accordion
    $$(".acc-head", root).forEach(h => h.addEventListener("click", () => h.parentElement.classList.toggle("open")));

    // notes autosave
    const notes = getNotes();
    $$("textarea[data-note]", root).forEach(t => {
      let timer;
      t.addEventListener("input", () => {
        notes[t.dataset.note] = t.value;
        clearTimeout(timer);
        timer = setTimeout(() => {
          setNotes(notes);
          const note = t.closest(".write-box").querySelector(".saved-note");
          if (note) { note.classList.add("show"); setTimeout(() => note.classList.remove("show"), 1400); }
        }, 450);
      });
    });

    // quizzes
    $$(".quiz", root).forEach(q => {
      const ans = +q.dataset.answer;
      const fb = q.querySelector(".quiz-fb");
      $$(".opt", q).forEach(opt => opt.addEventListener("click", () => {
        const i = +opt.dataset.i;
        $$(".opt", q).forEach(o => o.classList.add("disabled"));
        if (i === ans) { opt.classList.add("correct"); fb.style.color = "#2f6b58"; fb.textContent = "✓ " + q.dataset.explain; }
        else {
          opt.classList.add("wrong");
          q.querySelector(`.opt[data-i="${ans}"]`).classList.add("correct");
          fb.style.color = "#a4542f"; fb.textContent = "Quase! " + q.dataset.explain;
        }
      }));
    });

    // completar
    const zone = $("#completeZone");
    $("#completeBtn") && $("#completeBtn").addEventListener("click", () => {
      const p = getProgress(); p[lesson.id] = { done: true, at: Date.now() }; setProgress(p);
      zone.classList.add("is-done");
      burst();
    });
    root.addEventListener("click", e => {
      if (e.target.id === "undoBtn") {
        const p = getProgress(); delete p[lesson.id]; setProgress(p);
        zone.classList.remove("is-done");
      }
    });
  }

  /* ---------- reveal on scroll + barra de leitura ---------- */
  function setupReveal(scope) {
    const blocks = $$(".block", scope);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      blocks.forEach(b => io.observe(b));
    } else blocks.forEach(b => b.classList.add("in"));

    let bar = $(".read-progress");
    if (!bar) { bar = document.createElement("div"); bar.className = "read-progress"; document.body.appendChild(bar); }
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight || 1) * 100;
      bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- pequena celebração ---------- */
  function burst() {
    const colors = ["#5eb8c9", "#7fc6b1", "#cfe3ea", "#4f9a85", "#b6d4de"];
    for (let i = 0; i < 28; i++) {
      const d = document.createElement("div");
      d.style.cssText = `position:fixed;z-index:90;top:55%;left:50%;width:9px;height:9px;border-radius:2px;
        background:${colors[i % colors.length]};pointer-events:none;`;
      document.body.appendChild(d);
      const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 160;
      d.animate([
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: `translate(${Math.cos(ang) * dist - 50}%, ${Math.sin(ang) * dist - 50 + 120}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => d.remove();
    }
  }

  document.addEventListener("DOMContentLoaded", initAulasPage);
})();
