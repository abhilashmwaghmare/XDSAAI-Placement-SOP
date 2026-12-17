(() => {
  'use strict';

  // 1. Mobile hamburger toggle on every .sop-nav subpage
  const nav = document.querySelector('.sop-nav');
  if (nav) {
    let linksWrap = nav.querySelector('.sop-links');
    if (!linksWrap) {
      linksWrap = document.createElement('div');
      linksWrap.className = 'sop-links';
      [...nav.querySelectorAll('.navlink')].forEach(a => linksWrap.appendChild(a));
      nav.appendChild(linksWrap);
    }
    if (!nav.querySelector('.sop-menu-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sop-menu-btn';
      btn.setAttribute('aria-label', 'Toggle navigation menu');
      btn.textContent = '☰';
      btn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        btn.textContent = open ? '✕' : '☰';
      });
      nav.insertBefore(btn, linksWrap);
    }
    linksWrap.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        const b = nav.querySelector('.sop-menu-btn');
        if (b) b.textContent = '☰';
      });
    });
  }

  // 2. Persistent localStorage checklists on LinkedIn.html, Naukri-.html, GitHub.html
  document.querySelectorAll('.checklist[data-storage-key]').forEach(list => {
    const key = list.getAttribute('data-storage-key');
    const boxes = [...list.querySelectorAll('input[type="checkbox"]')];
    if (!key || !boxes.length) return;

    const load = () => {
      try {
        const v = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(v) ? v : [];
      } catch {
        return [];
      }
    };

    const meta = document.createElement('div');
    meta.className = 'checklist-meta';
    meta.innerHTML = `<span class="cl-count"></span><div class="cl-track"><i></i></div><button type="button" class="cl-reset">Reset</button>`;
    list.parentNode.insertBefore(meta, list);

    const countEl = meta.querySelector('.cl-count');
    const barEl = meta.querySelector('.cl-track i');
    const resetBtn = meta.querySelector('.cl-reset');

    const syncUi = (saved) => {
      const done = saved.length;
      const pct = Math.round((done / boxes.length) * 100);
      countEl.textContent = `${done} of ${boxes.length} completed (${pct}%)`;
      barEl.style.width = `${pct}%`;
    };

    const initial = load();
    boxes.forEach((b, idx) => {
      b.checked = initial.includes(idx);
      b.addEventListener('change', () => {
        const checkedIdxs = boxes.reduce((acc, el, i) => (el.checked ? [...acc, i] : acc), []);
        try { localStorage.setItem(key, JSON.stringify(checkedIdxs)); } catch {}
        syncUi(checkedIdxs);
      });
    });

    resetBtn.addEventListener('click', () => {
      boxes.forEach(b => { b.checked = false; });
      try { localStorage.removeItem(key); } catch {}
      syncUi([]);
    });

    syncUi(initial);
  });

  // 3. 1-Click Copy buttons for Headlines & Sample Introductions
  const copyStr = (text, btn) => {
    const ok = () => {
      const prev = btn.textContent;
      btn.textContent = '✓ Copied';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = prev; btn.classList.remove('copied'); }, 1800);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(ok).catch(() => fallback(text, ok));
    } else {
      fallback(text, ok);
    }
  };
  const fallback = (text, cb) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
    cb();
  };

  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const el = document.querySelector(btn.getAttribute('data-copy-target'));
      if (!el) return;
      copyStr(el.innerText.trim(), btn);
    });
  });

  // 4. Active sidebar TOC highlight while scrolling
  const tocLinks = [...document.querySelectorAll('.toc a[href^="#"]')];
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const targets = tocLinks
      .map(a => ({ a, el: document.querySelector(a.getAttribute('href')) }))
      .filter(x => x.el);
    if (targets.length) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            tocLinks.forEach(x => x.classList.remove('active'));
            const match = targets.find(t => t.el === entry.target);
            if (match) match.a.classList.add('active');
          }
        });
      }, { rootMargin: '-20% 0px -65% 0px' });
      targets.forEach(t => io.observe(t.el));
    }
  }
})();
