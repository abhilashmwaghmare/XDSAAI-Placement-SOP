(() => {
  const PDF_URL = './ATS-Resume-Kit/CloudBlitz%20-%202026%20ATS%20Resume%20Playbook%20%26%20Sample%20Library.pdf';
  const DOCX_BASE = './ATS-Resume-Kit/Editable-DOCX-Templates/';
  const CHECK_KEY = 'cloudblitz-xdsaai-ats-kit-checks-v1';

  const CHECKS = [
    'Downloaded a 100% single-column .docx ATS template (zero Canva 2-column or skill bars)',
    'Replaced XYZ company placeholder with real verified internship/company name & dates',
    'Header includes clickable LinkedIn, GitHub, Live Demo & 60-Sec Video Intro links',
    'Tailored Headline, 3-Line Summary & Skills order to top 10 keywords of the target JD',
    'Every internship & project bullet uses Google XYZ format with real quantified metrics',
    'Included at least 1 verifiable 2026 AI skill (RAG/MCP, Power BI Copilot, AIOps, Spring AI)',
    'Exported via Word/Docs Save As PDF (never Print-to-PDF) and strictly 1 page (0–2 yrs)',
    'Passed the 10-Second Notepad Ctrl+A / Ctrl+C copy-paste text extraction test cleanly',
    '4-Way Recruiter Sync done: Resume, Naukri, LinkedIn & pinned GitHub repos match 100%',
    'Named cleanly as FirstName_LastName_TargetRole_Exp_City.pdf (≤500 KB, zero typos)'
  ];

  const TEMPLATES = [
    // Data Science & GenAI highlighted first for XDSAAI learners!
    {
      id: '04', domain: 'data', theme: 'orange',
      badge: 'FRESHER · 8-MO INTERN', format: 'Harvard / Jake Classic ATS',
      title: 'Junior Data & BI Analyst (SQL, Python, Power BI)',
      desc: 'Highlights 8-month analytics internship, 1.2M-row SQL/DAX executive dashboards, KPI automation & NL-to-SQL / Power BI Copilot workflows.',
      file: '04_Data_Analytics_BI_Fresher_Internship_ATS.docx'
    },
    {
      id: '05', domain: 'data', theme: 'orange',
      badge: 'FRESHER · 6-MO INTERN', format: 'Modern Executive ATS',
      title: 'GenAI & Production RAG Developer',
      desc: 'Tailored for 2026 AI engineering roles: Hybrid Vector+BM25 RAG, LangChain, FastAPI, Qdrant/FAISS & RAGAS faithfulness evaluations.',
      file: '05_GenAI_RAG_Developer_Fresher_Internship_ATS.docx'
    },
    {
      id: '06', domain: 'data', theme: 'orange',
      badge: 'LATERAL · 2.5 YRS EXP', format: 'Modern Executive ATS',
      title: 'Cloud Data & Lakehouse Engineer (AWS / Spark)',
      desc: 'Converts Ops/Reporting experience into Cloud Data Engineering using PySpark, AWS Glue, S3 Medallion Lakehouse, Redshift & Airflow.',
      file: '06_Data_Engineer_Experienced_Lateral_ATS.docx'
    },
    {
      id: '10', domain: 'fullstack', theme: 'dark',
      badge: 'FRESHER · 8-MO INTERN', format: 'Modern Executive ATS',
      title: 'Python Full-Stack (FastAPI / Django + React)',
      desc: 'High-demand 2026 Python backend + React/TypeScript + PostgreSQL + Celery/Redis + Async LLM APIs template with 8-month AI Systems internship.',
      file: '10_FullStack_Python_FastAPI_React_Internship_ATS.docx'
    },
    {
      id: '01', domain: 'cloud', theme: 'navy',
      badge: 'FRESHER · 8-MO INTERN', format: 'Harvard / Jake Classic ATS',
      title: 'AWS Cloud & AI-Augmented DevOps Engineer',
      desc: 'Single-column gold standard for MNCs, Big-4 & Workday/Naukri ATS. Includes 8-month XYZ Cloud internship + AWS EKS/Terraform/ArgoCD projects.',
      file: '01_Cloud_AWS_DevOps_Fresher_Internship_ATS.docx'
    },
    {
      id: '02', domain: 'cloud', theme: 'navy',
      badge: 'FRESHER · 9-MO INTERN', format: 'Modern Executive ATS',
      title: 'Cloud Support & AIOps Engineer (L1 / L2)',
      desc: 'Built for AWS/Linux operations & rotational cloud support roles with 9-month internship, CloudWatch auto-remediation & LLM log triage.',
      file: '02_Cloud_Support_AIOps_Fresher_Internship_ATS.docx'
    },
    {
      id: '03', domain: 'cloud', theme: 'navy',
      badge: 'LATERAL · 2.5 YRS EXP', format: 'Modern Executive ATS',
      title: 'Site Reliability Engineer (SRE) & AIOps',
      desc: 'Bridges prior IT Support / Linux SysAdmin experience into Cloud SRE with Prometheus, Grafana, Kubernetes HPA & FinOps cost savings.',
      file: '03_Cloud_DevOps_Experienced_SRE_ATS.docx'
    },
    {
      id: '07', domain: 'fullstack', theme: 'dark',
      badge: 'FRESHER · 8-MO INTERN', format: 'Harvard / Jake Classic ATS',
      title: 'Java Spring Boot + Spring AI & React Developer',
      desc: 'Enterprise Java 17 + Spring Boot 3 + Spring AI + React + MySQL template with 8-month internship, JWT RBAC & sub-180ms query optimization.',
      file: '07_FullStack_Java_React_Fresher_Internship_ATS.docx'
    },
    {
      id: '08', domain: 'fullstack', theme: 'navy',
      badge: 'FRESHER · 6-MO INTERN', format: 'Modern Executive ATS',
      title: 'MERN + GenAI Full-Stack Developer',
      desc: 'React, TypeScript, Node.js, Express, MongoDB, Redis & streaming LLM APIs template with 6-month internship and AWS/Docker deployment proof.',
      file: '08_FullStack_MERN_GenAI_Fresher_Internship_ATS.docx'
    },
    {
      id: '09', domain: 'fullstack', theme: 'orange',
      badge: 'LATERAL · 2.5 YRS EXP', format: 'Tech-Compact ATS',
      title: 'Full-Stack Developer (QA Automation → Dev)',
      desc: 'Positions QA/SDET background as a quality superpower alongside Java/Spring Boot, React, Playwright/JUnit regression & zero-defect CI/CD.',
      file: '09_FullStack_Experienced_Lateral_ATS.docx'
    }
  ];

  const KEYWORDS = [
    {
      id: 'data', theme: 'orange', title: 'Data Science, Analytics & GenAI',
      core: ['SQL (CTEs, Window Functions)', 'Python (Pandas, NumPy, SciPy)', 'Power BI, DAX & Tableau', 'PySpark & AWS Glue / Athena', 'Redshift / BigQuery / dbt', 'Apache Airflow Orchestration', 'Scikit-Learn & XGBoost', 'MLflow & SHAP Explainability', 'FastAPI Model Deployment', 'Star Schema & Medallion ETL'],
      ai: ['Hybrid RAG (BM25 + Vector)', 'LangChain & LangGraph Agents', 'Model Context Protocol (MCP)', 'RAGAS Faithfulness & Eval Guardrails', 'NL-to-SQL & Power BI Copilot']
    },
    {
      id: 'cloud', theme: 'navy', title: 'Cloud, DevOps & AIOps',
      core: ['AWS (EC2, EKS, VPC, IAM, S3, RDS)', 'Azure / AKS', 'Terraform (IaC Modules)', 'Docker & Multi-Stage Builds', 'Kubernetes & Helm Charts', 'Jenkins / GitLab CI / GitHub Actions', 'ArgoCD (GitOps)', 'Linux (Ubuntu/RHEL) & Bash', 'Prometheus, Grafana & Loki', 'SonarQube, Trivy & Gitleaks'],
      ai: ['AIOps Anomaly & Log Triage', 'Cloud FinOps & GPU Cost Control', 'Checkov / Copilot IaC Policy Checks', 'vLLM / FastAPI Model Serving', 'Zero-Downtime Canary Rollouts']
    },
    {
      id: 'fullstack', theme: 'dark', title: 'Full-Stack, Python & AI-Native Dev',
      core: ['Python (FastAPI / Django)', 'Java 17 & Spring Boot 3', 'React, Next.js & TypeScript', 'Node.js, Express & Angular', 'PostgreSQL, MySQL & MongoDB', 'Redis Caching & Celery Queues', 'JWT / OAuth2 & RBAC Security', 'REST APIs & Microservices', 'Docker & AWS EC2/RDS/ECS', 'JUnit, Pytest & Playwright'],
      ai: ['Spring AI / OpenAI / Gemini APIs', 'Streaming LLM UI & SSE', 'LLM API Gateway & Rate-Limiting', 'Prompt-Injection Guardrails', 'AI-Assisted Unit & E2E Testing']
    }
  ];

  const STUDENT_TAILOR_PROMPT = `Act as a senior technical recruiter & ATS optimization specialist. Tailor ONLY my Resume Headline, 3-Line Summary, Technical Skills ordering, and Internship/Experience + Top 2 Project bullets to align cleanly with the Target JD below.

Strict Honesty & Anti-AI-Slop Rules:
1. NEVER invent tools, job titles, companies, or metrics not already present in my master resume. If a JD skill is missing, list it separately under "Gap Skills to Learn" instead of faking it.
2. Mirror exact JD terminology naturally where I genuinely have that experience (e.g., "CI/CD" -> "GitLab CI/CD" if I used it).
3. Rewrite weak bullets into Google XYZ format (Action Verb + Stack + Scale + Quantified Metric), strictly under 2 lines each.
4. BANNED words: "passionate", "results-driven", "synergy", "dynamic", "hardworking", "cutting-edge", "delve", "team player".

Input: [Paste Target Client JD] + [Paste My Master CloudBlitz Resume Text]`;

  const SELF_AUDIT_PROMPT = `You are a strict Enterprise ATS & Engineering Hiring Manager Auditor. Compare my resume against the target JD below and output a crisp 5-point screening verdict:

1. ATS Match Score (0–100%): Score keyword, role-title, and experience-level alignment (Apply Gate: >=85%).
2. Top Missing High-Priority JD Keywords: List the exact 3–6 missing terms (separate "already implied in projects" vs. "genuinely missing").
3. Recruiter Red-Flag Scan: Flag any "institute/student" phrasing, missing metrics, generic CRUD/Kaggle projects, AI buzzwords, or missing GitHub/60-Sec Video Intro links.
4. Exact 3-Line Quick Fix: Give the fastest 3 edits I can make in 3 minutes to cross 85%+.
5. 1-Line Application Hook (Max 15 Words): Write a factual 1-line intro hook for my job application note or LinkedIn message.

Input: [Paste Target JD] + [Paste My Resume Text]`;

  const XYZ_REWRITES = [
    { domain: 'Data Analytics', bad: 'Created Power BI dashboards for sales data analysis.', good: 'Built an automated SQL + Python ETL pipeline feeding a 1.2M-row Power BI DAX dashboard, cutting weekly retail reporting effort by 80% (12 hrs → 2.4 hrs).' },
    { domain: 'GenAI / RAG', bad: 'Made a chatbot using LangChain and OpenAI API.', good: 'Engineered a Hybrid RAG assistant (BM25 + Qdrant + FastAPI) across 500+ policy PDFs with RAGAS eval guardrails — achieving 96% grounded accuracy in <4s latency.' },
    { domain: 'Data Science / ML', bad: 'Built a machine learning model for customer churn.', good: 'Trained & tracked 5 churn models in MLflow with SMOTE + SHAP explainability, deploying an XGBoost FastAPI microservice achieving 89% recall on high-risk customers.' },
    { domain: 'Cloud Data Engg', bad: 'Worked on AWS Glue and PySpark ETL scripts.', good: 'Architected an S3 Medallion Lakehouse with PySpark, AWS Glue, and Parquet partitioning over 2M+ records — cutting Athena query latency by 75% and storage cost by 60%.' },
    { domain: 'Cloud / DevOps', bad: 'Worked on AWS EC2, Docker, and Jenkins during training.', good: 'Automated multi-tier AWS EKS deployment using modular Terraform, multi-stage Dockerfiles, and Jenkins + ArgoCD GitOps — cutting release time by 70% (40m → 11m).' },
    { domain: 'Python / Full-Stack', bad: 'Built a web app in React and FastAPI.', good: 'Shipped an async FastAPI + React/TypeScript SaaS workspace with PostgreSQL, Redis caching, and streaming LLM summaries — cutting dashboard load time by 60%.' }
  ];

  let activeTab = 'templates';
  let activeDomain = 'all';
  let query = '';

  const esc = v => String(v ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[m]));
  const getSaved = () => { try { return JSON.parse(localStorage.getItem(CHECK_KEY) || '[]'); } catch { return []; } };

  function copyText(text, btnId) {
    const done = () => {
      const b = document.getElementById(btnId);
      if (!b) return;
      const prev = b.textContent;
      b.textContent = '✓ Copied';
      b.classList.add('copied');
      setTimeout(() => { b.textContent = prev; b.classList.remove('copied'); }, 1800);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  }
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove(); cb();
  }

  function renderTemplatesTab(done, pct) {
    const q = query.trim().toLowerCase();
    const list = TEMPLATES.filter(t =>
      (activeDomain === 'all' || t.domain === activeDomain) &&
      (!q || (t.title + ' ' + t.badge + ' ' + t.desc + ' ' + t.file).toLowerCase().includes(q))
    );

    return `
      <div class="k-grid-2">
        <div>
          <div class="k-card">
            <h3>10 Editable ATS-Safe Word (.docx) Templates — 1-Click Download</h3>
            <p class="k-sub">100% single-column, zero tables/text-boxes, 4 clickable links (LinkedIn, GitHub, Live Demo &amp; 60-Sec Video). Open in Word or Google Docs, replace <code>XYZ ... Pvt. Ltd.</code> with your real internship/company, and use <strong>Save As PDF</strong>.</p>
            <div class="k-filter-row">
              <div class="k-pills">
                <button class="k-dpill ${activeDomain==='all'?'active':''}" onclick="arFilterDomain('all')">All Templates (10)</button>
                <button class="k-dpill ${activeDomain==='data'?'active':''}" onclick="arFilterDomain('data')">Data &amp; GenAI (3)</button>
                <button class="k-dpill ${activeDomain==='cloud'?'active':''}" onclick="arFilterDomain('cloud')">Cloud &amp; DevOps (3)</button>
                <button class="k-dpill ${activeDomain==='fullstack'?'active':''}" onclick="arFilterDomain('fullstack')">Full-Stack &amp; Python (4)</button>
              </div>
              <input class="k-search" value="${esc(query)}" oninput="arSearch(this.value)" placeholder="Search role/skill (RAG, Power BI, FastAPI)…" />
            </div>
            <div class="k-tpl-grid">
              ${list.map(t => `
                <article class="k-tpl ${t.theme}">
                  <div>
                    <div class="k-tpl-top">
                      <span class="k-badge">${esc(t.badge)}</span>
                      <span class="k-fmt">${esc(t.format)}</span>
                    </div>
                    <h4>${t.id}. ${esc(t.title)}</h4>
                    <p>${esc(t.desc)}</p>
                  </div>
                  <div>
                    <div class="k-tpl-meta">${esc(t.file)}</div>
                    <div class="k-tpl-foot">
                      <span style="font-size:11px;font-weight:700;color:#15803d;">✓ 99% ATS Parseable</span>
                      <a class="kit-btn primary sm" href="${DOCX_BASE}${encodeURIComponent(t.file)}" download="${esc(t.file)}">⬇ Download .docx</a>
                    </div>
                  </div>
                </article>`).join('') || '<div style="grid-column:1/-1;padding:16px;color:#64748b;">No templates match your search. Clear the filter to see all 10 templates.</div>'}
            </div>
          </div>

          <div class="k-card">
            <h3>Career-Gap, 4-Way Recruiter Sync &amp; 10-Second ATS PDF Self-Test</h3>
            <div class="k-info-grid">
              <div class="k-mini">
                <b>1. Non-IT &amp; Career-Gap Rule</b>
                <p>Never hide a 1–2 yr gap or Non-IT degree. Bridge dates transparently with <em>Dedicated Technical Upskilling + 6–9 Mo Internship + 10+ GitHub Repos</em> (see Sample 20 in Page 24 of the PDF).</p>
              </div>
              <div class="k-mini navy">
                <b>2. 4-Way Recruiter Sync</b>
                <p>Keep <strong>Resume ↔ Naukri ↔ LinkedIn ↔ GitHub</strong> 100% aligned on notice period, target headline, internship dates &amp; top 3 pinned repos. Refresh Naukri every morning at 8:30 AM.</p>
              </div>
              <div class="k-mini">
                <b>3. 10-Sec Notepad ATS Test</b>
                <p>Open your exported PDF → press <code>Ctrl+A</code> → <code>Ctrl+C</code> → paste into Windows Notepad. If text scrambles or turns blank, re-export via Word <strong>Save As PDF</strong> (never Print-to-PDF).</p>
              </div>
            </div>
          </div>
        </div>

        <aside class="k-check-card">
          <div class="k-check-head">
            <div><span class="eyebrow">SHORTLIST GATE</span><h3>ATS Readiness Check</h3></div>
            <b>${done.length}/${CHECKS.length}</b>
          </div>
          <div class="k-prog"><i style="width:${pct}%"></i></div>
          ${CHECKS.map((item, i) => `
            <label>
              <input type="checkbox" ${done.includes(i) ? 'checked' : ''} onchange="arToggleCheck(${i}, this.checked)" />
              <span>${esc(item)}</span>
              <b>${done.includes(i) ? '✓' : ''}</b>
            </label>`).join('')}
        </aside>
      </div>`;
  }

  function renderKeywordsTab() {
    return `
      <div class="k-kw-grid">
        ${KEYWORDS.map(k => `
          <article class="k-kw-card ${k.theme}">
            <div class="k-kw-head">
              <h4>${esc(k.title)}</h4>
              <button id="k-cp-kw-${k.id}" class="k-copy-btn" onclick="arCopyKeywords('${k.id}')">Copy</button>
            </div>
            <div>
              <div class="k-kw-label">Core Recruiter ATS Keywords</div>
              <div class="k-tags">${k.core.map(x => `<span class="k-tag">${esc(x)}</span>`).join('')}</div>
            </div>
            <div>
              <div class="k-kw-label">2026 AI Shortlist Differentiators</div>
              <div class="k-tags">${k.ai.map(x => `<span class="k-tag ai">${esc(x)}</span>`).join('')}</div>
            </div>
          </article>`).join('')}
      </div>

      <div class="k-prompt-box">
        <div class="k-prompt-head">
          <b>PROMPT 1 — STUDENT 5-MINUTE JD-TO-RESUME TAILORING PROMPT (STRICT ANTI-AI-SLOP)</b>
          <button id="k-cp-tailor" class="k-copy-btn" onclick="arCopyPrompt('tailor')">Copy Prompt</button>
        </div>
        <pre class="k-prompt-text">${esc(STUDENT_TAILOR_PROMPT)}</pre>
      </div>

      <div class="k-prompt-box" style="border-left-color:#38bdf8;">
        <div class="k-prompt-head">
          <b>PROMPT 2 — 20-SECOND AI ATS-MATCH SELF-AUDITOR (CHECK ≥85% BEFORE APPLYING)</b>
          <button id="k-cp-audit" class="k-copy-btn" onclick="arCopyPrompt('audit')">Copy Prompt</button>
        </div>
        <pre class="k-prompt-text">${esc(SELF_AUDIT_PROMPT)}</pre>
      </div>

      <div class="k-card">
        <h3>Weak Training Bullets → 10/10 Google XYZ Shortlist Bullets</h3>
        <p class="k-sub">Formula: <strong>Accomplished [X] as measured by [Y], by doing [Z]</strong>. Replace vague tool lists with measurable engineering outcomes.</p>
        <div class="k-xyz-grid">
          ${XYZ_REWRITES.map(x => `
            <div class="k-xyz">
              <strong style="font-size:11.5px;color:#0f172a;letter-spacing:.04em;text-transform:uppercase;">${esc(x.domain)}</strong>
              <div class="bad"><strong>✕ Weak:</strong> ${esc(x.bad)}</div>
              <div class="good"><strong>✓ 10/10 XYZ:</strong> ${esc(x.good)}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderPdfTab() {
    return `
      <div class="k-pdf-shell">
        <div class="k-pdf-bar">
          <div class="k-pdf-meta">
            <strong>CloudBlitz — 2026 ATS Resume Playbook &amp; Sample Library (26-Page Candidate Edition)</strong>
            <span>Pages 01–26 · 3 ATS Layouts, 2026 Keyword Bank, 20 Complete Samples (Internship, Lateral, Python &amp; Career-Gap), 4-Way Sync &amp; AI Prompts</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="kit-btn" href="${PDF_URL}" target="_blank" rel="noopener">↗ Open Fullscreen</a>
            <a class="kit-btn primary" href="${PDF_URL}" download="CloudBlitz - 2026 ATS Resume Playbook & Sample Library.pdf">⬇ Download 26-Page PDF</a>
          </div>
        </div>
        <iframe class="k-pdf-frame" src="${PDF_URL}#view=FitH" title="CloudBlitz 2026 ATS Resume Playbook (26-Page PDF)"></iframe>
        <div class="k-pdf-fallback">
          <span><strong>On mobile or inline PDF blocked?</strong> Open or download the 26-page playbook directly — or grab your editable Word <code>.docx</code> template in Tab 1 above.</span>
          <a class="kit-btn light" href="${PDF_URL}" target="_blank" rel="noopener">Open PDF in New Tab ↗</a>
        </div>
      </div>`;
  }

  function render() {
    const root = document.getElementById('atsKitApp');
    if (!root) return;
    const done = getSaved();
    const pct = Math.round((done.length / CHECKS.length) * 100);
    const body = activeTab === 'pdf' ? renderPdfTab() : activeTab === 'keywords' ? renderKeywordsTab() : renderTemplatesTab(done, pct);

    root.innerHTML = `
      <section class="kit-hero-dark">
        <div>
          <span class="eyebrow">CLOUDBLITZ · XDSAAI · 2026 ATS RESUME ARCHITECTURE · 20 SAMPLES + 10 DOCX</span>
          <h1>2026 ATS Resume Playbook &amp; Editable Templates</h1>
          <p>99% parseable on Naukri RMS, Workday, Greenhouse &amp; Darwinbox. Download 10 ready-to-edit single-column Word (.docx) templates with 6–9 month internship framing, explore 20 full sample resumes (Data/Analytics/GenAI, Python FastAPI, Cloud/DevOps, Java/MERN &amp; Non-IT Career-Gap), and tailor to any JD in 5 minutes.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a class="kit-btn primary" href="${PDF_URL}" target="_blank" rel="noopener">↗ Open 26-Page PDF</a>
            <a class="kit-btn" href="${PDF_URL}" download="CloudBlitz - 2026 ATS Resume Playbook & Sample Library.pdf">⬇ Download 26-Page PDF</a>
            <button class="kit-btn" onclick="arSetTab('keywords')">⚡ 2026 Keyword Bank &amp; AI Prompts</button>
          </div>
        </div>
        <div class="kit-score"><b>${pct}%</b><small>ATS Ready</small></div>
      </section>

      <nav class="kit-tabs" aria-label="ATS Resume Kit sections">
        <button class="kit-tab ${activeTab==='templates'?'active':''}" onclick="arSetTab('templates')">📝 10 Editable .DOCX &amp; Checklist <span class="kpill">${pct}%</span></button>
        <button class="kit-tab ${activeTab==='keywords'?'active':''}" onclick="arSetTab('keywords')">⚡ 2026 Keywords &amp; AI Prompts <span class="kpill">3 Domains</span></button>
        <button class="kit-tab ${activeTab==='pdf'?'active':''}" onclick="arSetTab('pdf')">📄 26-Page Playbook PDF <span class="kpill">20 Samples</span></button>
      </nav>
      ${body}`;
  }

  window.arSetTab = t => { activeTab = t; render(); };
  window.arFilterDomain = d => { activeDomain = d; render(); };
  window.arSearch = v => { query = v; render(); };
  window.arToggleCheck = (i, checked) => {
    let a = getSaved();
    if (checked && !a.includes(i)) a.push(i);
    if (!checked) a = a.filter(x => x !== i);
    localStorage.setItem(CHECK_KEY, JSON.stringify(a));
    render();
  };
  window.arCopyPrompt = kind => copyText(kind === 'tailor' ? STUDENT_TAILOR_PROMPT : SELF_AUDIT_PROMPT, kind === 'tailor' ? 'k-cp-tailor' : 'k-cp-audit');
  window.arCopyKeywords = id => {
    const k = KEYWORDS.find(x => x.id === id);
    if (!k) return;
    copyText(`[${k.title} — 2026 ATS Keywords]\nCore: ${k.core.join(', ')}\n2026 AI Differentiators: ${k.ai.join(', ')}`, `k-cp-kw-${id}`);
  };

  render();
})();
