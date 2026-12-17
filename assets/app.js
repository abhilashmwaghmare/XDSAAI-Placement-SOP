(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  // 1. Live Placement Readiness Scorecard (reads real localStorage progress across all 6 SOP pillars)
  const PILLARS = [
    { id: 'ats', label: 'ATS Kit', key: 'cloudblitz-xdsaai-ats-kit-checks-v1', total: 10, href: './ATS-Resume-Kit.html' },
    { id: 'video', label: '60s Video', key: 'cloudblitz-xdsaai-video-sop-checks-v1', total: 10, href: './60-Sec-Video-Intro-SOP.html' },
    { id: 'linkedin', label: 'LinkedIn', key: 'cloudblitz-xdsaai-linkedin-checks-v1', total: 14, href: './LinkedIn.html' },
    { id: 'naukri', label: 'Naukri', key: 'cloudblitz-xdsaai-naukri-checks-v1', total: 15, href: './Naukri-.html' },
    { id: 'github', label: 'GitHub', key: 'cloudblitz-xdsaai-github-checks-v1', total: 10, href: './GitHub.html' },
  ];
  const STUDIO_KEY = 'cloudblitz-xdssai-sop-checklist-v3';

  function readArrayCount(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v.length : 0;
    } catch { return 0; }
  }
  function readStudioCount() {
    try {
      const v = JSON.parse(localStorage.getItem(STUDIO_KEY) || '{}') || {};
      return Object.values(v).filter(Boolean).length;
    } catch { return 0; }
  }

  function injectLiveSections() {
    const kits = $('#kits-2026');
    const anchor = kits || $('.metrics');
    if (anchor && !$('#readiness')) {
      anchor.insertAdjacentHTML('afterend', `
        <section class="readiness-section" id="readiness">
          <div class="readiness-wrap">
            <div>
              <div class="readiness-kicker">LIVE PLACEMENT READINESS · AUTO-SYNCED SCORECARD</div>
              <h2 class="readiness-title">Track one unified profile across every platform.</h2>
              <p class="readiness-copy">Every checklist item you complete inside the ATS Resume Kit, 60-Sec Video SOP, LinkedIn, Naukri, GitHub, and Final Gate automatically updates your real readiness score in this browser.</p>
              <div class="readiness-actions">
                <a class="button primary" href="#journey-premium">Follow 8-step journey <span>↓</span></a>
                <a class="button light" href="#visual-guides">4-Way Sync blueprints <span>↓</span></a>
              </div>
            </div>
            <div class="readiness-score" id="premiumReadiness">
              <div class="score-head">
                <small>YOUR LIVE READINESS</small>
                <span class="score-number" id="liveTotalPct">0%</span>
              </div>
              <div class="score-ring" id="liveScoreRing">
                <strong id="liveRingNum">0</strong>
                <small>READY</small>
              </div>
              <div class="score-lines" id="liveScoreLines"></div>
              <div class="score-foot">
                <span id="liveScoreNote">Complete checklists on each SOP page to reach 100%.</span>
                <button type="button" class="score-reset" id="resetAllScore">Reset all</button>
              </div>
            </div>
          </div>
        </section>`);
    }

    const lib = $('#library');
    if (lib && !$('#journey-premium')) {
      lib.insertAdjacentHTML('beforebegin', `
        <section class="journey-premium" id="journey-premium">
          <div class="journey-premium-inner">
            <div class="journey-premium-head">
              <div>
                <div class="eyebrow dark-eyebrow">PLACEMENT JOURNEY · 08 CLICKABLE STEPS</div>
                <h2>From ATS resume to interview-ready in 8 steps.</h2>
              </div>
              <p>Click any step below to jump directly into the exact blueprint, editable template, or interactive checklist for that stage.</p>
            </div>
            <div class="journey-rail">
              <a class="journey-node" href="./INTRODUCTION_SOP.html"><b>01</b><strong>Understand</strong><small>SOP overview</small></a>
              <a class="journey-node" href="./ATS-Resume-Kit.html"><b>02</b><strong>ATS Resume</strong><small>10 .docx + 26p</small></a>
              <a class="journey-node" href="./GitHub.html"><b>03</b><strong>GitHub</strong><small>3–4 pinned repos</small></a>
              <a class="journey-node" href="./LinkedIn.html"><b>04</b><strong>LinkedIn</strong><small>All-Star + pin</small></a>
              <a class="journey-node" href="./Naukri-.html"><b>05</b><strong>Naukri</strong><small>100% + refresh</small></a>
              <a class="journey-node" href="./60-Sec-Video-Intro-SOP.html"><b>06</b><strong>60s Video</strong><small>20 scripts + timer</small></a>
              <a class="journey-node" href="./DOS-AND-DONTS.html"><b>07</b><strong>Audit</strong><small>Do's &amp; Don'ts</small></a>
              <a class="journey-node" href="#checklist"><b>08</b><strong>Apply</strong><small>Final 6-pt gate</small></a>
            </div>
          </div>
        </section>`);
    }

    if (lib && !$('#visual-guides')) {
      lib.insertAdjacentHTML('beforebegin', `
        <section class="visual-guides" id="visual-guides">
          <div class="visual-guides-inner">
            <div class="eyebrow dark-eyebrow">4-WAY RECRUITER SYNC · VISUAL BLUEPRINTS</div>
            <h2>What recruiters cross-check in 15 seconds.</h2>
            <p class="lead">Keep your ATS Resume, LinkedIn, Naukri, and GitHub 100% consistent on target role headline, internship dates, top keywords, and joining availability.</p>
            <div class="guide-grid guide-grid-3">
              <article class="guide-card">
                <div class="guide-top"><strong>LinkedIn · 100% All-Star</strong><span>PILLAR 02</span></div>
                <div class="platform-frame">
                  <div class="platform-bar"><i class="platform-dot"></i><i class="platform-dot"></i><i class="platform-dot"></i></div>
                  <div class="platform-body">
                    <div class="mock-profile"><div class="mock-avatar">in</div><div><div class="mock-name">Data &amp; GenAI Engineer</div><div class="mock-role">Python · SQL · Power BI · Hybrid RAG · FastAPI</div><span class="mock-pill">Featured: 60s Video + GitHub</span></div></div>
                    <div class="guide-checks"><div class="guide-check"><b>✓</b>Headline</div><div class="guide-check"><b>✓</b>About</div><div class="guide-check"><b>✓</b>Dates Sync</div><div class="guide-check"><b>✓</b>Featured</div></div>
                  </div>
                </div>
                <div class="real-shot-note"><a href="./LinkedIn.html">Open LinkedIn 100% SOP &amp; 14-Pt Gate →</a></div>
              </article>
              <article class="guide-card">
                <div class="guide-top"><strong>Naukri · 100% Search Rank</strong><span>PILLAR 03</span></div>
                <div class="platform-frame">
                  <div class="platform-bar"><i class="platform-dot"></i><i class="platform-dot"></i><i class="platform-dot"></i></div>
                  <div class="platform-body">
                    <div class="mock-profile"><div class="mock-avatar">N</div><div><div class="mock-name">Data / AI Candidate</div><div class="mock-role">Single-Column ATS PDF · 15 Key Skills</div><span class="mock-pill">Active Today · 8:30 AM Refresh</span></div></div>
                    <div class="guide-checks"><div class="guide-check"><b>✓</b>ATS PDF</div><div class="guide-check"><b>✓</b>Headline</div><div class="guide-check"><b>✓</b>15 Skills</div><div class="guide-check"><b>✓</b>Notice Sync</div></div>
                  </div>
                </div>
                <div class="real-shot-note"><a href="./Naukri-.html">Open Naukri 100% SOP &amp; 15-Pt Gate →</a></div>
              </article>
              <article class="guide-card">
                <div class="guide-top"><strong>GitHub · Tech Lead Proof</strong><span>PILLAR 04</span></div>
                <div class="platform-frame">
                  <div class="platform-bar"><i class="platform-dot"></i><i class="platform-dot"></i><i class="platform-dot"></i></div>
                  <div class="platform-body">
                    <div class="mock-profile"><div class="mock-avatar">GH</div><div><div class="mock-name">3–4 Pinned Flagship Repos</div><div class="mock-role">Architecture Diagram · Metrics · Docker</div><span class="mock-pill">Zero Secrets · Reproducible</span></div></div>
                    <div class="guide-checks"><div class="guide-check"><b>✓</b>Profile MD</div><div class="guide-check"><b>✓</b>3–4 Pinned</div><div class="guide-check"><b>✓</b>Diagrams</div><div class="guide-check"><b>✓</b>.gitignore</div></div>
                  </div>
                </div>
                <div class="real-shot-note"><a href="./GitHub.html">Open GitHub 100% SOP &amp; 10-Pt Gate →</a></div>
              </article>
            </div>
          </div>
        </section>`);
    }
  }

  function updateLiveScorecard() {
    const linesEl = $('#liveScoreLines');
    const ringEl = $('#liveScoreRing');
    const totalEl = $('#liveTotalPct');
    const numEl = $('#liveRingNum');
    const noteEl = $('#liveScoreNote');
    if (!linesEl || !ringEl) return;

    let doneSum = 0;
    let totalSum = 0;
    const rows = PILLARS.map(p => {
      const d = Math.min(readArrayCount(p.key), p.total);
      const pct = Math.round((d / p.total) * 100);
      doneSum += d;
      totalSum += p.total;
      return `<a class="score-line" href="${p.href}" title="Open ${p.label} checklist"><span>${p.label}</span><div class="score-bar"><span style="width:${pct}%"></span></div><b>${pct}%</b></a>`;
    });

    const studioDone = Math.min(readStudioCount(), 6);
    doneSum += studioDone;
    totalSum += 6;
    const studioPct = Math.round((studioDone / 6) * 100);
    rows.push(`<a class="score-line" href="#checklist" title="Open Final Gate checklist"><span>Final Gate</span><div class="score-bar"><span style="width:${studioPct}%"></span></div><b>${studioPct}%</b></a>`);

    const overall = totalSum ? Math.round((doneSum / totalSum) * 100) : 0;
    linesEl.innerHTML = rows.join('');
    totalEl.textContent = `${overall}%`;
    numEl.textContent = `${overall}`;
    ringEl.style.background = `conic-gradient(#fb923c 0 ${overall}%, #ffffff16 ${overall}% 100%)`;
    noteEl.textContent = overall === 100
      ? 'All 65 readiness checks complete — ready to apply!'
      : `${doneSum} of ${totalSum} total checks completed across 6 pillars.`;
  }

  injectLiveSections();
  updateLiveScorecard();

  $('#resetAllScore')?.addEventListener('click', () => {
    PILLARS.forEach(p => { try { localStorage.removeItem(p.key); } catch {} });
    try { localStorage.removeItem(STUDIO_KEY); } catch {}
    $$('[data-check]').forEach(b => { b.checked = false; });
    updateChecklistUi();
    updateLiveScorecard();
  });

  // 2. Resource Library Search & Category Filter
  const search = $('#resourceSearch');
  const cards = $$('#resourceGrid .resource-card');
  const filters = $$('.filter');
  const empty = $('#emptyState');
  let filter = 'all';

  function refreshLibrary() {
    const q = (search?.value || '').trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const okFilter = filter === 'all' || cats.includes(filter);
      const okQuery = !q || (card.dataset.search + ' ' + card.textContent).toLowerCase().includes(q);
      const show = okFilter && okQuery;
      card.hidden = !show;
      if (show) count++;
    });
    if (empty) empty.hidden = count !== 0;
  }
  filters.forEach(btn => btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filters.forEach(b => b.classList.toggle('active', b === btn));
    refreshLibrary();
  }));
  search?.addEventListener('input', refreshLibrary);

  // 3. Mobile Nav Toggle
  const nav = $('#mainNav');
  $('#menuToggle')?.addEventListener('click', () => nav?.classList.toggle('open'));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  // 4. Final Checklist (synced live with Scorecard above)
  const boxes = $$('[data-check]');
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STUDIO_KEY) || '{}') || {}; } catch {}

  function updateChecklistUi() {
    const count = boxes.filter(b => b.checked).length;
    const el = $('#checkCount');
    const bar = $('#checkBar');
    if (el) el.textContent = `${count} of ${boxes.length} completed`;
    if (bar) bar.style.width = `${boxes.length ? (count / boxes.length) * 100 : 0}%`;
  }
  boxes.forEach(b => {
    b.checked = !!saved[b.dataset.check];
    b.addEventListener('change', () => {
      saved[b.dataset.check] = b.checked;
      try { localStorage.setItem(STUDIO_KEY, JSON.stringify(saved)); } catch {}
      updateChecklistUi();
      updateLiveScorecard();
    });
  });
  $('#resetChecks')?.addEventListener('click', () => {
    saved = {};
    boxes.forEach(b => { b.checked = false; });
    try { localStorage.removeItem(STUDIO_KEY); } catch {}
    updateChecklistUi();
    updateLiveScorecard();
  });

  window.addEventListener('storage', updateLiveScorecard);

  // 5. Scroll Reveal & Subtle 3D Tilt
  const reveal = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    reveal.forEach(el => io.observe(el));
  } else {
    reveal.forEach(el => el.classList.add('visible'));
  }

  const canTilt = window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  $$('.tilt').forEach(card => {
    if (!canTilt) return;
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  const hero = $('#hero3d');
  if (hero && canTilt) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      hero.style.transform = `perspective(1200px) rotateX(${(-y * 1.5).toFixed(2)}deg) rotateY(${(x * 2).toFixed(2)}deg)`;
    });
    hero.addEventListener('pointerleave', () => { hero.style.transform = ''; });
  }

  refreshLibrary();
  updateChecklistUi();
})();
