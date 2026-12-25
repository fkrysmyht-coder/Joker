(() => {
  const DATA = window.DECK_DATA;
  const TOTAL = document.querySelectorAll(".slide").length;
  const state = {
    lang: localStorage.getItem("hl_lang") || "ar",
    idx: 0,
    sceneIdx: 0,
    autoplay: false,
    autoTimer: null,
    autoProgress: 0,
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: false,
    quizDone: false
  };

  const t = (k) => (DATA.ui[state.lang] && DATA.ui[state.lang][k]) || DATA.ui.ar[k] || k;
  const loc = (obj) => (obj && (obj[state.lang] || obj.ar || obj.en)) || "";

  // Ambient Canvas Particles
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let cursorSparks = [];
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  function initParticles() {
    resizeCanvas();
    const colors = ["rgba(0,230,118,0.5)", "rgba(155,81,255,0.45)", "rgba(255,46,85,0.35)"];
    particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -Math.random() * 0.45 - 0.12,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
  }
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.shadowBlur = 12;
      ctx.shadowColor = p.c;
      ctx.fill();
    });
    // Cursor trail sparks
    for (let i = cursorSparks.length - 1; i >= 0; i--) {
      const s = cursorSparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.032;
      if (s.life <= 0) { cursorSparks.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
      ctx.fillStyle = s.c;
      ctx.globalAlpha = s.life;
      ctx.shadowBlur = 10;
      ctx.shadowColor = s.c;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateParticles);
  }
  window.addEventListener("resize", resizeCanvas);
  initParticles();
  animateParticles();

  // ==========================================================
  // 2027 Mouse-Tracking 3D Multi-Outfit Joker Parallax Engine
  // ==========================================================
  const stageEl = document.getElementById("jokerStage");
  const depthEl = document.getElementById("stageDepth");
  const spotEl = document.getElementById("stageSpotlight");
  const haloEl = document.getElementById("cursorHalo");
  const pVest = document.getElementById("pVest");
  const pCoat = document.getElementById("pCoat");
  const pNurse = document.getElementById("pNurse");
  let stageMode = "auto"; // auto | coat | vest | nurse
  let soloStage = false;
  let targetX = 0.5, targetY = 0.45;
  let curX = 0.5, curY = 0.45;
  let lastMoveX = 0, lastMoveY = 0;

  function updateOutfitFocus(nx) {
    let active = stageMode;
    if (active === "auto") {
      if (nx < 0.34) active = "vest";
      else if (nx > 0.66) active = "nurse";
      else active = "coat";
    }
    pVest.classList.toggle("focused", active === "vest");
    pCoat.classList.toggle("focused", active === "coat");
    pNurse.classList.toggle("focused", active === "nurse");
  }

  function runParallax() {
    // Smooth spring-like lerp toward cursor
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
    const dx = curX - 0.5; // -0.5 .. +0.5
    const dy = curY - 0.5;

    // Update spotlight CSS vars & cursor halo
    spotEl.style.setProperty("--mx", `${(curX * 100).toFixed(2)}%`);
    spotEl.style.setProperty("--my", `${(curY * 100).toFixed(2)}%`);
    haloEl.style.left = `${curX * window.innerWidth}px`;
    haloEl.style.top = `${curY * window.innerHeight}px`;

    // Deep Gotham rain street backdrop counter-parallax
    depthEl.style.transform = `translate3d(${(-dx * 36).toFixed(1)}px, ${(-dy * 24).toFixed(1)}px, 0) scale(1.09)`;

    // 3D gaze-follow tilt & horizontal shift for all 3 Joker outfits
    const rotY = dx * 22; // look left/right with mouse!
    const rotX = -dy * 12;
    const vestFocused = pVest.classList.contains("focused");
    const coatFocused = pCoat.classList.contains("focused");
    const nurseFocused = pNurse.classList.contains("focused");

    pVest.style.transform = `translate3d(${(dx * 58 + (vestFocused ? 38 : -10)).toFixed(1)}px, ${(dy * 22).toFixed(1)}px, ${vestFocused ? 60 : -40}px) rotateY(${(rotY + 8).toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${vestFocused ? 1.08 : 0.96})`;
    pCoat.style.transform = `translate3d(${(dx * 78).toFixed(1)}px, ${(dy * 26).toFixed(1)}px, ${coatFocused ? 80 : -20}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${coatFocused ? 1.07 : 0.97})`;
    pNurse.style.transform = `translate3d(${(dx * 58 + (nurseFocused ? -38 : 10)).toFixed(1)}px, ${(dy * 22).toFixed(1)}px, ${nurseFocused ? 60 : -40}px) rotateY(${(rotY - 8).toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${nurseFocused ? 1.08 : 0.96})`;

    updateOutfitFocus(curX);
    requestAnimationFrame(runParallax);
  }

  function handlePointer(clientX, clientY) {
    targetX = Math.max(0, Math.min(1, clientX / window.innerWidth));
    targetY = Math.max(0, Math.min(1, clientY / window.innerHeight));
    haloEl.style.opacity = "1";

    const speed = Math.hypot(clientX - lastMoveX, clientY - lastMoveY);
    if (speed > 12 && cursorSparks.length < 40) {
      const sparkCols = ["#00e676", "#b785ff", "#ff2e55"];
      cursorSparks.push({
        x: clientX,
        y: clientY,
        r: Math.random() * 3.5 + 1.5,
        vx: (Math.random() - 0.5) * 2.2,
        vy: (Math.random() - 0.5) * 2.2 - 0.6,
        life: 0.95,
        c: sparkCols[Math.floor(Math.random() * sparkCols.length)]
      });
    }
    lastMoveX = clientX;
    lastMoveY = clientY;
  }

  window.addEventListener("mousemove", (e) => handlePointer(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => {
    if (e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener("mouseleave", () => { haloEl.style.opacity = "0"; });

  // Outfit dock buttons
  document.querySelectorAll(".outfit-chip[data-mode]").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".outfit-chip[data-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      stageMode = btn.dataset.mode;
      updateOutfitFocus(curX);
    };
  });

  document.getElementById("soloStageBtn").onclick = () => {
    soloStage = !soloStage;
    document.body.classList.toggle("stage-solo", soloStage);
    document.getElementById("soloStageBtn").classList.toggle("active", soloStage);
    document.getElementById("soloStageBtn").textContent =
      state.lang === "ar"
        ? (soloStage ? "📄 إظهار العرض" : "👁 الخلفية فقط")
        : (soloStage ? "📄 Show Slides" : "👁 Backdrop Only");
  };

  function syncDockLang() {
    const labels = state.lang === "ar"
      ? { auto: "🎯 يتبع الماوس", coat: "🟣 المعطف البنفسجي", vest: "🟢 الصديرية الخضراء", nurse: "⚪ زي الممرضة" }
      : { auto: "🎯 Mouse Track", coat: "🟣 Purple Coat", vest: "🟢 Green Vest", nurse: "⚪ Nurse Look" };
    document.querySelectorAll(".outfit-chip[data-mode]").forEach((b) => {
      b.textContent = labels[b.dataset.mode];
    });
    document.getElementById("soloStageBtn").textContent =
      state.lang === "ar"
        ? (soloStage ? "📄 إظهار العرض" : "👁 الخلفية فقط")
        : (soloStage ? "📄 Show Slides" : "👁 Backdrop Only");
    document.getElementById("stageHint").textContent =
      state.lang === "ar"
        ? "حرّك الماوس يميناً ويساراً — الجوكر يتابعك بكل أزيائه ✨"
        : "Move your mouse left & right — the Joker follows you in every outfit ✨";
  }

  runParallax();

  // Render Dynamic Sections
  function renderStaticCopy() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll("[data-th]").forEach((el) => { el.innerHTML = t(el.dataset.th); });
    document.getElementById("playLbl").textContent = state.autoplay ? t("btnPause") : t("btnPlay");
  }

  function renderMethod() {
    document.getElementById("methodGrid").innerHTML = DATA.method
      .map(
        (m) => `
      <div class="glass method-card">
        <div class="method-num">${m.num}</div>
        <h3>${m[state.lang].t}</h3>
        <p>${m[state.lang].d}</p>
      </div>`
      )
      .join("");
  }

  function renderScenes() {
    const s = DATA.scenes[state.sceneIdx];
    const imgEl = document.getElementById("sceneImg");
    imgEl.style.opacity = "0.2";
    setTimeout(() => {
      imgEl.src = s.img;
      imgEl.style.opacity = "1";
    }, 140);
    document.getElementById("sceneQuote").textContent = loc(s.quote);
    document.getElementById("sceneFact").textContent = loc(s.fact);

    const tabs = document.getElementById("sceneTabs");
    tabs.innerHTML = DATA.scenes
      .map(
        (sc, i) => `
      <button class="scene-tab ${i === state.sceneIdx ? "active" : ""}" data-s="${i}">
        <small>${loc(sc.badge)}</small>
        <strong>${loc(sc.title)}</strong>
        <span>${loc(sc.sub)}</span>
      </button>`
      )
      .join("");
    tabs.querySelectorAll("button").forEach((btn) => {
      btn.onclick = () => {
        state.sceneIdx = Number(btn.dataset.s);
        renderScenes();
      };
    });
  }

  function renderRoles() {
    const grid = document.getElementById("rolesGrid");
    grid.innerHTML = DATA.roles
      .map(
        (r, i) => `
      <article class="role-card" data-role="${i}">
        <div class="role-img">
          <img src="${r.img}" alt="${r.title}" loading="lazy" />
          <span class="role-year">${r.year}</span>
        </div>
        <div class="role-body">
          <h3>${r.title}</h3>
          <span class="role-char">${loc(r.char)}</span>
          <p>${loc(r.short)}</p>
        </div>
      </article>`
      )
      .join("");
    grid.querySelectorAll(".role-card").forEach((card) => {
      card.onclick = () => openRoleModal(Number(card.dataset.role));
    });
  }

  function openRoleModal(i) {
    const r = DATA.roles[i];
    document.getElementById("roleModalImg").src = r.img;
    document.getElementById("roleModalYear").textContent = r.year;
    document.getElementById("roleModalTitle").textContent = r.title;
    document.getElementById("roleModalChar").textContent = loc(r.char);
    document.getElementById("roleModalDetail").textContent = loc(r.detail);
    document.getElementById("roleModal").classList.add("open");
  }

  function renderTimeline() {
    document.getElementById("timelineTrack").innerHTML = DATA.timeline
      .map(
        (item) => `
      <div class="glass tl-node">
        <div class="tl-dot"></div>
        <div class="tl-year">${item.year}</div>
        <h4>${item[state.lang].t}</h4>
        <p>${item[state.lang].d}</p>
      </div>`
      )
      .join("");
  }

  function renderStats(animate = false) {
    const grid = document.getElementById("statsGrid");
    grid.innerHTML = DATA.stats
      .map(
        (s, i) => `
      <div class="glass stat-card ${s.gold ? "gold" : ""}">
        <div class="stat-num" id="statVal-${i}">0${s.suffix}</div>
        <strong>${s[state.lang].t}</strong>
        <span>${s[state.lang].d}</span>
      </div>`
      )
      .join("");

    DATA.stats.forEach((s, i) => {
      const el = document.getElementById(`statVal-${i}`);
      if (!animate) {
        el.textContent = (s.dec ? s.count.toFixed(s.dec) : s.count) + s.suffix;
        return;
      }
      const start = performance.now();
      const dur = 950;
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = s.count * eased;
        el.textContent = (s.dec ? val.toFixed(s.dec) : Math.round(val)) + s.suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function renderTalents() {
    document.getElementById("talentList").innerHTML = DATA.talents
      .map(
        (tl) => `
      <div class="glass talent-card">
        <span class="talent-icon">${tl.icon}</span>
        <h3>${tl[state.lang].t}</h3>
        <p>${tl[state.lang].d}</p>
      </div>`
      )
      .join("");
  }

  function renderQuiz() {
    const box = document.getElementById("quizBox");
    if (state.quizDone) {
      const msg =
        state.lang === "ar"
          ? `نتيجتك: ${state.quizScore} من ${DATA.quiz.length} 🏆`
          : `Your Score: ${state.quizScore} / ${DATA.quiz.length} 🏆`;
      const sub =
        state.quizScore === DATA.quiz.length
          ? state.lang === "ar"
            ? "خبير حقيقي في أسطورة الجوكر!"
            : "True Dark Knight legend!"
          : state.lang === "ar"
          ? "ممتاز! جرّب مرة أخرى للوصول للعلامة الكاملة."
          : "Awesome run! Try again for a perfect score.";
      box.innerHTML = `
        <div style="font-size:2.8rem;margin-bottom:10px;">🃏</div>
        <h3 style="font-size:1.8rem;color:var(--emerald);margin-bottom:8px;">${msg}</h3>
        <p style="color:var(--ink-dim);margin-bottom:22px;">${sub}</p>
        <button class="cta-primary" id="quizRetryBtn">${t("s9Retry")}</button>`;
      document.getElementById("quizRetryBtn").onclick = () => {
        state.quizIdx = 0; state.quizScore = 0; state.quizAnswered = false; state.quizDone = false;
        renderQuiz();
      };
      return;
    }

    const item = DATA.quiz[state.quizIdx];
    box.innerHTML = `
      <div class="quiz-progress">0${state.quizIdx + 1} / 0${DATA.quiz.length}</div>
      <div class="quiz-q">${loc(item.q)}</div>
      <div class="quiz-opts">
        ${item.opts.map((o, i) => `<button class="quiz-opt" data-opt="${i}">${loc(o)}</button>`).join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>
      <div class="quiz-actions" id="quizActions"></div>`;

    box.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.onclick = () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const isOk = item.opts[chosen].ok;
        if (isOk) state.quizScore += 1;

        box.querySelectorAll(".quiz-opt").forEach((b, i) => {
          b.disabled = true;
          if (item.opts[i].ok) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
        });

        document.getElementById("quizFeedback").textContent = loc(item.exp);
        const act = document.getElementById("quizActions");
        const isLast = state.quizIdx === DATA.quiz.length - 1;
        act.innerHTML = `<button class="cta-primary" id="quizNextBtn">${isLast ? t("s9Finish") : t("s9Next")}</button>`;
        document.getElementById("quizNextBtn").onclick = () => {
          state.quizAnswered = false;
          if (isLast) state.quizDone = true;
          else state.quizIdx += 1;
          renderQuiz();
        };
      };
    });
  }

  function renderDotsAndOverview() {
    const dots = document.getElementById("dotTrack");
    dots.innerHTML = Array.from({ length: TOTAL }, (_, i) =>
      `<button class="dot ${i === state.idx ? "active" : ""}" data-go="${i}" aria-label="Slide ${i + 1}"></button>`
    ).join("");
    dots.querySelectorAll(".dot").forEach((d) => {
      d.onclick = () => goToSlide(Number(d.dataset.go));
    });

    const ov = document.getElementById("overviewGrid");
    ov.innerHTML = DATA.slidesMeta
      .map(
        (m, i) => `
      <button class="ov-tile ${i === state.idx ? "current" : ""}" data-ov="${i}">
        <div class="ov-num">0${i + 1 === 10 ? "" : ""}${i + 1}</div>
        <strong>${loc(m)}</strong>
        <span>${state.lang === "ar" ? "اضغط للانتقال" : "Click to jump"}</span>
      </button>`
      )
      .join("");
    ov.querySelectorAll(".ov-tile").forEach((tile) => {
      tile.onclick = () => {
        document.getElementById("overviewModal").classList.remove("open");
        goToSlide(Number(tile.dataset.ov));
      };
    });
  }

  // Slide Navigation
  function goToSlide(target) {
    const next = Math.max(0, Math.min(TOTAL - 1, target));
    const slides = document.querySelectorAll(".slide");
    slides.forEach((sl, i) => {
      sl.classList.remove("active", "exit-up");
      if (i < next) sl.classList.add("exit-up");
    });
    state.idx = next;
    slides[state.idx].classList.add("active");
    slides[state.idx].scrollTop = 0;

    document.getElementById("slideCounter").textContent = `${String(state.idx + 1).padStart(2, "0")} / ${String(TOTAL).padStart(2, "0")}`;
    document.getElementById("prevBtn").disabled = state.idx === 0;
    document.getElementById("nextBtn").disabled = state.idx === TOTAL - 1;
    renderDotsAndOverview();
    if (state.idx === 6) renderStats(true);
    state.autoProgress = 0;
  }

  // Autoplay
  function toggleAutoplay(force) {
    state.autoplay = typeof force === "boolean" ? force : !state.autoplay;
    document.getElementById("autoplayBtn").classList.toggle("active", state.autoplay);
    document.getElementById("playIcon").textContent = state.autoplay ? "⏸" : "▶";
    document.getElementById("playLbl").textContent = state.autoplay ? t("btnPause") : t("btnPlay");
    clearInterval(state.autoTimer);
    if (!state.autoplay) {
      document.getElementById("autoplayBar").style.width = "0%";
      return;
    }
    state.autoProgress = 0;
    state.autoTimer = setInterval(() => {
      state.autoProgress += 1.4;
      document.getElementById("autoplayBar").style.width = `${Math.min(100, state.autoProgress)}%`;
      if (state.autoProgress >= 100) {
        state.autoProgress = 0;
        goToSlide(state.idx === TOTAL - 1 ? 0 : state.idx + 1);
      }
    }, 100);
  }

  function applyAll() {
    renderStaticCopy();
    renderMethod();
    renderScenes();
    renderRoles();
    renderTimeline();
    renderStats(state.idx === 6);
    renderTalents();
    renderQuiz();
    renderDotsAndOverview();
    syncDockLang();
  }

  // Bindings
  document.getElementById("prevBtn").onclick = () => goToSlide(state.idx - 1);
  document.getElementById("nextBtn").onclick = () => goToSlide(state.idx + 1);
  document.getElementById("startDeckBtn").onclick = () => goToSlide(1);
  document.getElementById("jumpRolesBtn").onclick = () => goToSlide(4);
  document.getElementById("restartBtn").onclick = () => goToSlide(0);
  document.getElementById("clueFlipStage").onclick = () => {
    document.getElementById("clueFlipCard").classList.toggle("flipped");
  };

  document.getElementById("overviewBtn").onclick = () => document.getElementById("overviewModal").classList.add("open");
  document.getElementById("tributeOverviewBtn").onclick = () => document.getElementById("overviewModal").classList.add("open");
  document.getElementById("closeOverviewBtn").onclick = () => document.getElementById("overviewModal").classList.remove("open");
  document.getElementById("closeRoleModalBtn").onclick = () => document.getElementById("roleModal").classList.remove("open");
  document.getElementById("roleModal").onclick = (e) => {
    if (e.target.id === "roleModal") e.target.classList.remove("open");
  };

  document.getElementById("autoplayBtn").onclick = () => toggleAutoplay();
  document.getElementById("fullscreenBtn").onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  document.getElementById("langBtn").onclick = () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("hl_lang", state.lang);
    applyAll();
  };

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("overviewModal").classList.remove("open");
      document.getElementById("roleModal").classList.remove("open");
      return;
    }
    if (e.key === "ArrowRight") goToSlide(state.lang === "ar" ? state.idx - 1 : state.idx + 1);
    else if (e.key === "ArrowLeft") goToSlide(state.lang === "ar" ? state.idx + 1 : state.idx - 1);
    else if (e.key === " ") { e.preventDefault(); goToSlide(state.idx + 1); }
    else if (e.key.toLowerCase() === "o") document.getElementById("overviewModal").classList.toggle("open");
    else if (e.key.toLowerCase() === "p") toggleAutoplay();
    else if (e.key.toLowerCase() === "f") document.getElementById("fullscreenBtn").click();
  });

  // Touch Swipe
  let touchStartX = 0;
  document.getElementById("deck").addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  document.getElementById("deck").addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 55) {
      const forward = state.lang === "ar" ? dx > 0 : dx < 0;
      goToSlide(forward ? state.idx + 1 : state.idx - 1);
    }
  }, { passive: true });

  applyAll();
  goToSlide(0);
})();
