(() => {
  const PDF_URL = './60-Sec-Video-Intro-SOP/CloudBlitz%20-%2060-Sec%20Candidate%20Video%20Intro%20SOP.pdf';
  const GDRIVE_PDF_URL = './60-Sec-Video-Intro-SOP/CloudBlitz%20-%20Google%20Drive%20Video%20Upload%20%26%20Link%20Sharing%20SOP.pdf';
  const DEMO_MP4 = './60-Sec-Video-Intro-SOP/CloudBlitz_DataGenAI_Aarav_Kulkarni_Pune_8MoIntern_DEMO.mp4';
  const DEMO_POSTER = './60-Sec-Video-Intro-SOP/CloudBlitz_60Sec_Demo_Poster.jpg';
  const CHECK_KEY = 'cloudblitz-xdsaai-video-sop-checks-v1';

  const CHECKS = [
    'Horizontal 16:9 landscape orientation (never vertical 9:16 selfie)',
    'Eye-level camera, chest-up framing, centered against a real plain wall',
    'Front-facing light (window or ring light — never backlit)',
    'Silent room (ceiling fan/AC hum off) + wired mic + light AI noise cleanup',
    'Smart business-casual collared attire with natural direct lens eye contact',
    'Personalized script using the CloudBlitz Anti-Slop AI Prompt (~135 words)',
    'Named 5–6 production tools + 1 real 2026 AI workflow (RAG/MCP/AIOps/Spring AI)',
    'Explained 1 flagship project (Problem → Architecture → Metric + GitHub/live URL)',
    'Strictly 50–65 seconds, MP4 (H.264) ≤ 25 MB, 1s start/end clicks trimmed',
    'Zero AI avatars, voice clones, eye-gaze filters, virtual blur, or reading off-screen'
  ];

  const ANTI_SLOP_PROMPT = `Act as an engineering hiring manager. Rewrite the closest CloudBlitz template for my profile below into a natural, spoken 60-second video intro (strictly 130–140 words).

Structure:
- [0:00–0:10] Name, City, Target Role, Availability
- [0:10–0:25] Top 5–6 core production tools + 1 real AI engineering workflow
- [0:25–0:48] 1 flagship project (Problem → Architecture → Measurable Result + GitHub/live link)
- [0:48–0:60] WFO/Hybrid readiness + warm close

Strict Anti-AI-Slop Rules: NEVER use "Myself", "passionate", "synergy", "results-driven", "cutting-edge", or "delve". Use short spoken sentences I can say in one breath. Keep ONLY facts & numbers verified in my resume.

My Input: [Paste Resume Bullet Points] + [Target Role / JD] + [City & Notice Period]`;

  const SCRIPTS = [
    // Data Science, Analytics & GenAI first for XDSAAI learners (7)
    { id:'08', domain:'data', theme:'orange', tag:'FRESHER · AI ANALYTICS', title:'Junior Data Analyst (SQL, Python, Power BI & AI BI)',
      t1:'Hi, I’m [Full Name] from [City], a hands-on Data Analyst trained at CloudBlitz across 10+ business intelligence builds with [Immediate] joining availability.',
      t2:'My core analytics stack covers SQL, Python (Pandas, NumPy), Power BI, DAX, Advanced Excel, plus AI-assisted NL-to-SQL & Power BI Copilot insight workflows.',
      t3:'In my flagship project, a retail ops team spent 12 hours weekly reconciling scattered sales and churn sheets. I built an automated Python + SQL cleaning pipeline feeding an executive Power BI dashboard across 1.2 million rows with automated KPI anomaly summaries — surfacing regional margin leaks and cutting weekly reporting time by 80%. Live visuals and GitHub code are on my resume.',
      t4:'I’m ready for [WFO / Hybrid in City] and eager to turn raw data into fast business decisions from Day 1. Thank you!' },
    { id:'09', domain:'data', theme:'orange', tag:'FRESHER · BI ANALYST', title:'BI & Product Analytics Engineer (Tableau, Power BI & SQL)',
      t1:'Hi, I’m [Full Name] based in [City], a Business Intelligence Analyst focused on revenue analytics, self-serve dashboards, and SQL modeling, available [immediately].',
      t2:'I work daily with SQL (Window Functions, CTEs), Power BI, Tableau, Excel Power Query, and Python for cohort diagnostics, demand forecasting, and executive reporting.',
      t3:'For my flagship build, leadership lacked visibility into customer retention across 5 acquisition channels. I modeled a clean star-schema warehouse in SQL and built an interactive Tableau + Power BI cohort suite with automated Python churn-trigger alerts — identifying a 14% retention opportunity in high-value segments. Portfolio links are attached on my resume.',
      t4:'I’m comfortable with [WFO / Hybrid] and excited to support your business and analytics teams. Thanks for watching!' },
    { id:'10', domain:'data', theme:'navy', tag:'FRESHER · DATA ENGG', title:'Cloud Data & AI-Ready Lakehouse Engineer (AWS Glue & Spark)',
      t1:'Hi, I’m [Full Name] from [City], an AWS Cloud Data Engineer specializing in scalable ETL pipelines and AI-ready cloud lakehouses, ready for [Immediate] onboarding.',
      t2:'My verified stack includes Python, SQL, PySpark, AWS S3, AWS Glue, Amazon Athena, Redshift, dbt, and automated schema/feature pipeline orchestration.',
      t3:'In my flagship pipeline, raw daily clickstream and order JSON files were failing manual SQL loads. I designed a medallion lakehouse using AWS S3, Glue PySpark jobs, Parquet partitioning, and Athena processing 2 million+ records into analytics and ML-ready feature tables — cutting query latency by 75% and storage costs by 60%. Architecture diagrams and GitHub code are on my resume.',
      t4:'I’m open to [WFO / Hybrid / Relocation] and ready to build reliable data platforms from Day 1. Thank you for your time!' },
    { id:'11', domain:'data', theme:'orange', tag:'FRESHER · ML / MLOPS', title:'Data Scientist & Applied ML / MLOps Engineer (Fresher)',
      t1:'Hi, I’m [Full Name] in [City], a Junior Data Scientist & ML Engineer with 10+ end-to-end predictive modeling and deployment builds, available [immediately].',
      t2:'My production toolkit covers Python, SQL, Scikit-Learn, XGBoost, Feature Engineering, FastAPI, Docker, MLflow, and SHAP model explainability + drift checks.',
      t3:'For my flagship ML project, a telecom dataset suffered high unplanned customer churn. I resolved class imbalance with SMOTE, engineered behavioral features, tracked 5 benchmark models in MLflow, and deployed an XGBoost API via FastAPI + Docker achieving 89% recall on high-risk churners with business-ready SHAP insights. Code and live API docs are on my resume.',
      t4:'I’m ready for [WFO / Hybrid] roles and excited to ship measurable ML systems with your team. Thanks for reviewing my profile!' },
    { id:'12', domain:'data', theme:'orange', tag:'GENAI · HYBRID RAG', title:'GenAI & Production RAG Engineer (Hybrid Search + Evals)',
      t1:'Hi, I’m [Full Name] from [City], a GenAI & RAG Engineer trained at CloudBlitz on production LLM applications and evaluation pipelines with [Immediate] availability.',
      t2:'I build hands-on with Python, LangChain, OpenAI / Gemini APIs, Hybrid Vector + BM25 Search (FAISS / Qdrant), FastAPI, and RAGAS faithfulness & latency evaluations.',
      t3:'In my flagship GenAI project, support analysts spent 20 minutes searching across 500+ policy PDFs per ticket. I built an enterprise Hybrid RAG assistant with semantic chunking, reranking, citation grounding, and automated RAGAS eval guardrails — delivering cited answers in under 4 seconds at 96%+ grounded accuracy. Live demo and GitHub repo are on my resume.',
      t4:'I’m open to [WFO / Hybrid] roles and eager to build reliable, hallucination-safe GenAI products for your team. Thank you!' },
    { id:'13', domain:'data', theme:'navy', tag:'LATERAL · AGENTIC / MCP', title:'Agentic AI & MCP Systems Engineer (Lateral: Dev/Analyst → AI)',
      t1:'Hi, I’m [Full Name] in [City]. Building on [2 years] of software and analytics experience, I specialized in Agentic AI & LLM Systems and can join within [15 days].',
      t2:'My stack combines Python, LangGraph, Model Context Protocol (MCP), Tool-Calling Agents, RAG, SQL, FastAPI, Docker, AWS, and LLM-as-a-Judge guardrails.',
      t3:'In my flagship build, manual ticket triage and ad-hoc SQL reporting created daily ops backlogs. I built a multi-agent LangGraph + MCP workflow that classifies tickets, runs safe read-only SQL diagnostics, validates output schemas, and posts cited Slack alerts — cutting manual analyst triage effort by 70%. My GitHub repo and 5-sec Loom demo are linked on my resume.',
      t4:'I’m ready for [Hybrid / WFO] engineering squads shipping practical enterprise AI agents. Thank you for watching!' },
    { id:'14', domain:'data', theme:'orange', tag:'LATERAL · 2 YRS → DATA', title:'Data & AI Pipeline Engineer — Career Switcher (Lateral: Ops → Data)',
      t1:'Hi, I’m [Full Name] from [City]. Leveraging [2 years] in enterprise Operations & Reporting, I transitioned into Cloud Data Engineering with [Immediate / 15-Day] availability.',
      t2:'I combine real business domain knowledge with Python, SQL, PySpark, AWS Glue, Airflow, Power BI, and automated data-quality & anomaly alerting.',
      t3:'In my flagship project, I replaced a brittle spreadsheet workflow I lived through firsthand in ops. I built an automated Airflow + PySpark + AWS S3 pipeline ingesting multi-source CSV and API feeds into clean dimensional tables with automated schema/null checks — cutting daily data prep from 4 hours to 12 minutes. Full code and lineage diagrams are on my resume.',
      t4:'I’m ready for [WFO / Hybrid] roles and bring both engineering rigor and business ownership from Day 1. Thanks!' },

    // Cloud, DevOps & AIOps (7)
    { id:'01', domain:'cloud', theme:'navy', tag:'FRESHER · AWS / AIOPS', title:'AWS Cloud & AI-Augmented DevOps Engineer (Fresher / 0–1 Yr)',
      t1:'Hi, I’m [Full Name] from [City], an AWS Cloud & DevOps Engineer trained at CloudBlitz on modern AI-assisted cloud delivery with [Immediate] availability.',
      t2:'My core stack spans AWS, Linux, Docker, Kubernetes, Terraform, Jenkins, ArgoCD, plus GitHub Copilot & Checkov IaC policy automation across 10+ live cloud labs.',
      t3:'In my flagship project, manual releases caused downtime and config drift. I provisioned a multi-tier AWS EKS cluster using modular Terraform, built a Jenkins + ArgoCD GitOps pipeline with automated AI-assisted PR drift checks and Prometheus alerts — cutting release time by 70%. Full architecture and GitHub repo are linked on my resume.',
      t4:'I’m ready for [WFO / Hybrid] roles and excited to scale your cloud workloads reliably from Day 1. Thank you!' },
    { id:'02', domain:'cloud', theme:'navy', tag:'FRESHER · AZURE / AKS', title:'Azure DevOps & Cloud AI Engineer (Fresher / 0–2 Yrs)',
      t1:'Hi, I’m [Full Name] based in [City], an Azure DevOps Engineer with 10+ enterprise cloud deployments and [Immediate / 15-Day] joining availability.',
      t2:'I work hands-on with Microsoft Azure, AKS, Azure DevOps YAML Pipelines, Terraform, Docker, Azure Monitor, and Azure OpenAI / Copilot for automated pipeline diagnostics.',
      t3:'For my flagship build, I automated deployment of a 3-tier e-commerce app that previously required manual VM patching. I wrote Terraform modules for Azure VNet, Key Vault, and AKS, configured multi-stage Azure Pipelines with approval gates and container vulnerability scans, and cut deployment errors by 85%. The repo and YAML are linked on my resume.',
      t4:'I’m open to [WFO / Hybrid / Relocation] and ready to hit the ground running with your Azure squad. Thanks for watching!' },
    { id:'03', domain:'cloud', theme:'navy', tag:'FRESHER · CLOUD AIOPS', title:'Cloud Support & AIOps Engineer — L1 / L2 (Fresher)',
      t1:'Hi, I’m [Full Name] from [City], a Cloud Support & AIOps Engineer trained in multi-cloud infrastructure operations and ready to join [immediately].',
      t2:'My hands-on skills cover AWS EC2, VPC, IAM, S3, RDS, Linux administration, Shell/Python scripting, CloudWatch, Docker, and AI-assisted log triage.',
      t3:'In my flagship operations lab, I built an automated incident-response setup for a high-traffic web stack. I paired CloudWatch alarms, SNS alerts, Auto Scaling Groups, and an LLM-assisted log-summary webhook with automated Shell recovery scripts — dropping simulated outage recovery time from 25 minutes to under 3 minutes. Live runbooks and GitHub scripts are on my resume.',
      t4:'I’m comfortable with [24×7 / Rotational Shifts & WFO] and ready to protect production uptime from Day 1. Thank you!' },
    { id:'04', domain:'cloud', theme:'orange', tag:'LATERAL · 2 YRS → SRE', title:'Site Reliability Engineer / AIOps SRE (Lateral: IT Support → SRE)',
      t1:'Hi, I’m [Full Name] from [City]. Building on [2 years] in IT Infrastructure & Linux Support, I transitioned into Site Reliability Engineering with [15-Day / Immediate] availability.',
      t2:'My stack bridges production ops and automation: AWS, Kubernetes, Terraform, Python, Bash, Prometheus, Grafana, OpenTelemetry/Loki, and AIOps anomaly detection.',
      t3:'In my flagship SRE project, noisy alerts and slow root-cause triage hurt SLAs during traffic spikes. I built an observability stack with Prometheus, Grafana, Loki, Kubernetes HPA autoscaling, and automated incident correlation — cutting mean time to detect issues by 65% under load tests. My GitHub repo and 5-sec dashboard demo are linked on my resume.',
      t4:'I’m open to [Hybrid / WFO] roles and eager to bring real production discipline to your SRE squad. Thanks for your time!' },
    { id:'05', domain:'cloud', theme:'orange', tag:'LATERAL · AI FINOPS', title:'Multi-Cloud DevOps & AI Cloud FinOps Engineer (Lateral)',
      t1:'Hi, I’m [Full Name] in [City]. Leveraging [2.5 years] of Systems Administration experience, I upskilled into Multi-Cloud DevOps & FinOps and can join within [15–30 days].',
      t2:'I specialize in AWS, Azure, Terraform, Ansible, Kubernetes, AWS Cost Explorer, CloudWatch, and Python FinOps automation across compute and AI/GPU workloads.',
      t3:'In my flagship FinOps build, idle non-prod servers, unattached EBS volumes, and unscheduled GPU lab nodes inflated cloud spend by 35%. I built automated AWS Lambda + Python schedulers with Terraform tagging policies and spend anomaly alerts — cutting monthly cloud bills by 32% with zero impact on developer uptime. Full Terraform code is on my resume.',
      t4:'I’m flexible with [WFO / Hybrid] and excited to optimize cloud reliability and spend for your teams. Thank you!' },
    { id:'06', domain:'cloud', theme:'navy', tag:'LATERAL · K8S / MLOPS', title:'Kubernetes, MLOps & Platform Engineer (Mid-Level / 1–3 Yrs)',
      t1:'Hi, I’m [Full Name] from [City], a Kubernetes & Platform Engineer focused on self-service developer platforms and containerized AI/microservice hosting, available [immediately].',
      t2:'My production toolkit spans Kubernetes, Helm Charts, ArgoCD, Docker, AWS EKS, Terraform, Istio/Ingress, and GPU/LLM model serving (vLLM / FastAPI) via GitHub Actions.',
      t3:'In my flagship platform build, engineering teams waited days for isolated staging and AI inference environments. I built reusable Helm charts and a self-service ArgoCD + Terraform GitOps workflow with canary rollouts and RBAC guardrails — spinning up production-grade microservices and LLM endpoints in under 6 minutes. Live manifests and architecture diagrams are on my resume.',
      t4:'I’m ready for [WFO / Hybrid] platform roles and look forward to supporting your engineering velocity. Thanks for watching!' },
    { id:'07', domain:'cloud', theme:'orange', tag:'MODERN · DEVSECOPS', title:'DevSecOps & AI Cloud Security Engineer (Fresher / 0–2 Yrs)',
      t1:'Hi, I’m [Full Name] based in [City], a DevSecOps & Cloud Security Engineer trained at CloudBlitz on secure, AI-assisted delivery pipelines with [Immediate] availability.',
      t2:'My verified stack covers AWS, Docker, Kubernetes, Terraform, Jenkins, SonarQube, Trivy, Gitleaks, and OWASP container + LLM API security guardrails.',
      t3:'In my flagship security build, vulnerable Docker images and exposed API keys risked reaching production. I embedded automated SonarQube static analysis, Trivy CVE scanning, Gitleaks secret blocking, IAM least-privilege policies, and AI-assisted fix triage into a Jenkins + EKS pipeline — blocking 100% of critical CVEs pre-deploy. Full pipeline repo is on my resume.',
      t4:'I’m ready for [WFO / Hybrid] roles and excited to help your team ship faster and safer. Thank you for reviewing my intro!' },

    // Full-Stack & AI-Native Dev (6)
    { id:'15', domain:'fullstack', theme:'dark', tag:'FRESHER · JAVA + SPRING AI', title:'Java Spring Boot + Spring AI Full-Stack Developer (Fresher / 0–2 Yrs)',
      t1:'Hi, I’m [Full Name] from [City], a Java Full-Stack Developer with 10+ deployed web apps and AI-integrated microservices, ready for [Immediate] joining.',
      t2:'My verified stack includes Java, Spring Boot, Spring AI, Hibernate/JPA, REST APIs, React, MySQL, plus Docker, GitHub Copilot-disciplined testing, SonarQube, and AWS.',
      t3:'In my flagship build, I engineered a multi-role Order & Inventory Platform with a Spring AI natural-language stock search assistant. I built modular Spring Boot APIs with JWT RBAC, optimized MySQL indexes for sub-180ms latency, built a responsive React UI, and deployed via Docker on AWS. Live URL and GitHub repo are linked on my resume.',
      t4:'I’m ready for [WFO / Hybrid] roles and excited to ship clean, tested production code with your squad. Thank you!' },
    { id:'16', domain:'fullstack', theme:'navy', tag:'FRESHER · MERN + GENAI', title:'MERN + GenAI Full-Stack Developer (Fresher)',
      t1:'Hi, I’m [Full Name] based in [City], a hands-on MERN Full-Stack Developer trained at CloudBlitz across 10+ production web and AI-enabled builds with [Immediate] availability.',
      t2:'I work end to end with React, TypeScript, Node.js, Express, MongoDB, REST APIs, Redis, plus OpenAI / Gemini streaming APIs and Docker + AWS deployment.',
      t3:'For my flagship app, I built a real-time SaaS Project & Task Collaboration Platform featuring role permissions and streaming AI sprint-summary & blocker insights. I engineered secure Express APIs with MongoDB aggregation pipelines and Redis caching — cutting API payload load times by 60%. The live deployed app and GitHub repo are on my resume.',
      t4:'I’m open to [WFO / Hybrid] roles and eager to accelerate your product engineering roadmap from Day 1. Thanks for watching!' },
    { id:'17', domain:'fullstack', theme:'dark', tag:'FRESHER · ANGULAR + NODE', title:'MEAN / Angular Enterprise Full-Stack Developer (Fresher / 0–2 Yrs)',
      t1:'Hi, I’m [Full Name] from [City], an Angular & Node.js Full-Stack Developer focused on maintainable enterprise portals, ready for [Immediate / 15-Day] joining.',
      t2:'My core skills cover Angular, TypeScript, RxJS, Node.js, Express, MongoDB, MySQL, REST APIs, automated GitHub Actions CI/CD, and AI-assisted unit test coverage.',
      t3:'In my flagship project, I built an enterprise Employee Leave & Shift Scheduling Portal with multi-level approvals and automated schedule-conflict detection. I implemented lazy-loaded Angular feature modules with reactive forms, secure Node.js APIs, and audit logging — cutting page bundle size by 45% and eliminating manual HR errors. Live links and code are on my resume.',
      t4:'I’m comfortable with [WFO / Hybrid] environments and ready to deliver clean enterprise code. Thank you for your time!' },
    { id:'18', domain:'fullstack', theme:'navy', tag:'BACKEND · LLM GATEWAY', title:'Backend API, Microservices & LLM Gateway Engineer (Java / Spring Boot)',
      t1:'Hi, I’m [Full Name] in [City], a Backend Java Engineer specializing in resilient microservices, database tuning, and secure AI API gateways, available [immediately].',
      t2:'My backend stack includes Java, Spring Boot, Spring Security, Hibernate, MySQL, Redis, Docker, JUnit, AWS EC2/RDS, and LLM rate-limiting & prompt-injection guardrails.',
      t3:'In my flagship architecture build, a monolithic checkout and support service struggled under concurrent load. I split it into containerized Spring Boot microservices with API Gateway routing, JWT security, Redis response caching, and MySQL query tuning — passing 1,000-concurrent-user load tests at 99.9% success with 85%+ JUnit coverage. GitHub and Swagger docs are on my resume.',
      t4:'I’m ready for [WFO / Hybrid] backend squads and excited to build resilient, high-throughput APIs with your team. Thank you!' },
    { id:'19', domain:'fullstack', theme:'orange', tag:'FRONTEND · REACT / AI-UX', title:'Frontend React, Next.js & AI-UX Engineer (Fresher / 0–2 Yrs)',
      t1:'Hi, I’m [Full Name] from [City], a Frontend React & Next.js Engineer focused on fast, accessible, AI-enabled web interfaces with [Immediate] availability.',
      t2:'My verified frontend stack spans React, Next.js, TypeScript, Modern JS (ES6+), Tailwind CSS, Redux, streaming AI UI components, REST APIs, and Jest / Playwright testing.',
      t3:'In my flagship build, I engineered an analytics-heavy E-Commerce Admin & Storefront Dashboard handling 10,000+ SKUs with an integrated streaming AI product-search bar. Through code-splitting, virtualized tables, debounced queries, and reusable TypeScript components, I raised Lighthouse performance from 58 to 94 across desktop and mobile. Live demo and GitHub are on my resume.',
      t4:'I’m ready for [WFO / Hybrid] frontend teams and excited to ship crisp, high-speed user experiences from Day 1. Thanks!' },
    { id:'20', domain:'fullstack', theme:'orange', tag:'LATERAL · QA → FULL-STACK', title:'Full-Stack Developer — Career Switcher (Lateral: QA → AI-Augmented Dev)',
      t1:'Hi, I’m [Full Name] in [City]. Building on [2 years] in Software QA & Automation Testing, I transitioned into Full-Stack Development with [15-Day / Immediate] availability.',
      t2:'I pair quality-first engineering discipline with Java, Spring Boot, React, Node.js, REST APIs, MySQL, Docker, and AI-assisted Playwright / JUnit regression suites.',
      t3:'In my flagship full-stack project, I built a Customer Support & SLA Ticketing System end to end — developing Spring Boot APIs with automated AI ticket-priority tagging, a responsive React agent console, automated JUnit/Playwright regression suites, and containerized AWS deployment achieving zero critical SonarQube defects. My GitHub repo and live demo are on my resume.',
      t4:'I’m open to [WFO / Hybrid] roles and bring both developer velocity and QA quality rigor from Day 1. Thank you!' }
  ];

  let activeTab = 'toolkit';
  let activeDomain = 'all';
  let scriptQuery = '';
  let timerSec = 0;
  let timerHandle = null;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[m]));
  const getSaved = () => { try { return JSON.parse(localStorage.getItem(CHECK_KEY) || '[]'); } catch { return []; } };
  const stopTimer = () => { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } };

  function cueFor(sec) {
    if (sec === 0) return ['Ready to Rehearse', 'Target strict 55–65 seconds (~135 words) in one natural take.'];
    if (sec <= 10) return ['0:00–0:10 · Hook & Target Role', 'Name, city, role & joining availability — smile naturally!'];
    if (sec <= 25) return ['0:10–0:25 · Core Stack + AI Workflow', 'Top 5–6 production tools + 1 real 2026 AI skill.'];
    if (sec <= 48) return ['0:25–0:48 · Flagship Project + Metric', 'Problem → Architecture → Measurable Result + GitHub/live URL.'];
    if (sec <= 65) return ['0:48–0:60 · Readiness & Close (Sweet Spot!)', 'Confirm WFO/Hybrid + joining timeline & warm thank you.'];
    return ['Over 65s — Trim Slightly!', 'Tighten filler words to land cleanly between 55 and 62 seconds.'];
  }

  function updateTimerDom() {
    const clk = document.getElementById('k-clock');
    const cue = document.getElementById('k-cue');
    if (!clk || !cue) return;
    const mm = String(Math.floor(timerSec / 60)).padStart(2, '0');
    const ss = String(timerSec % 60).padStart(2, '0');
    clk.textContent = `${mm}:${ss}`;
    clk.className = 'k-clock' + (timerSec >= 50 && timerSec <= 65 ? ' ok' : timerSec > 65 ? ' over' : '');
    const [head, sub] = cueFor(timerSec);
    cue.innerHTML = `<strong>${head}</strong><span>${sub}</span>`;
  }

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

  function renderToolkitTab(done, pct) {
    return `
      <div class="k-grid-2">
        <div>
          <div class="k-demo-card" id="sampleDemoCard">
            <div class="k-demo-head">
              <div>
                <span class="eyebrow" style="color:#fdba74">WATCH REFERENCE MODEL · 57.5 SEC · 16:9 HD</span>
                <h3>Sample AI-Guided 60-Sec Video Intro Demo</h3>
                <small>Follows the exact 4-beat SOP formula (Hook → Stack+AI → Hybrid RAG Live Demo Peek → Close) with verified auto-captions.</small>
              </div>
              <a class="kit-btn sm" href="${DEMO_MP4}" download="CloudBlitz_DataGenAI_Aarav_Kulkarni_Pune_8MoIntern_DEMO.mp4">⬇ Download MP4 (3.8 MB)</a>
            </div>
            <video class="k-demo-player" controls playsinline preload="metadata" poster="${DEMO_POSTER}">
              <source src="${DEMO_MP4}" type="video/mp4" />
              Your browser does not support HTML5 video. <a href="${DEMO_MP4}">Download the sample MP4</a>.
            </video>
            <div class="k-demo-note">
              <span><b>Training Reference Only:</b> Study the pacing, 16:9 framing &amp; captions — always record your own authentic camera take for real HR submissions.</span>
              <a class="kit-btn sm primary" href="${GDRIVE_PDF_URL}" target="_blank" rel="noopener">☁ Google Drive Upload &amp; Sharing SOP (2p PDF) ↗</a>
            </div>
          </div>

          <div class="k-card">
            <h3>60-Second Script Formula (~130–145 Words)</h3>
            <div class="k-timeline">
              <span>0:00–0:10 Hook</span>
              <span>0:10–0:25 Stack + AI</span>
              <span>0:25–0:48 Flagship Project</span>
              <span>0:48–0:60 Close</span>
            </div>
            <div class="k-tools-grid">
              <div class="k-tool"><b>1. AI Script Customizer</b><code>Gemini / ChatGPT</code><p>Use the Anti-Slop Prompt below with your resume + JD to personalize any of the 20 scripts in 20 seconds.</p></div>
              <div class="k-tool"><b>2. AI Speech &amp; Pace Coach</b><code>Yoodli AI / Poised</code><p>Check WPM (target 125–145 words/min) and remove “um/like” fillers before recording your final MP4.</p></div>
              <div class="k-tool"><b>3. Subtle AI Noise Cleanup</b><code>Adobe Podcast / Krisp</code><p>Light 30–50% noise cleanup removes faint hum while preserving 100% authentic natural voice tone.</p></div>
              <div class="k-tool"><b>4. Verified AI Auto-Captions</b><code>Loom AI / CapCut / Drive</code><p>60%+ of HRs preview on mute — spell-check tool names (PySpark, RAGAS, MCP, ArgoCD) cleanly.</p></div>
            </div>
          </div>

          <div class="k-prompt-box">
            <div class="k-prompt-head">
              <b>CLOUDBLITZ ANTI-SLOP 60-SEC SCRIPT PERSONALIZER PROMPT</b>
              <button id="k-cp-prompt" class="k-copy-btn" onclick="vsCopyPrompt()">Copy Prompt</button>
            </div>
            <pre class="k-prompt-text">${esc(ANTI_SLOP_PROMPT)}</pre>
          </div>

          <div class="k-card">
            <h3>2026 AI Authenticity Policy (Zero Deepfake / Zero AI-Slop)</h3>
            <div class="k-ethics">
              <div class="k-eth ok">
                <h4>✓ GREEN-LIGHT: ETHICAL AI ASSIST</h4>
                <ul>
                  <li>AI script rehearsal &amp; grammar polish (spoken naturally)</li>
                  <li>Subtle background noise reduction (Krisp / Adobe Podcast)</li>
                  <li>Verified auto-captions for muted HR playback</li>
                  <li>AI pacing &amp; filler-word rehearsal coaching</li>
                  <li>Optional 5-sec live Loom peek of your real repo/demo</li>
                </ul>
              </div>
              <div class="k-eth no">
                <h4>✕ RED-FLAG: INSTANT-REJECT FAKING</h4>
                <ul>
                  <li>AI avatars or clones (HeyGen, Synthesia, D-ID)</li>
                  <li>AI voice cloning or synthetic TTS dubbing</li>
                  <li>AI eye-gaze correction filters (unnatural pupil lock)</li>
                  <li>Virtual AI backgrounds or heavy fake blur</li>
                  <li>Visibly reading off an AI teleprompter screen</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <aside class="k-check-card">
          <div class="k-check-head">
            <div><span class="eyebrow">PRE-RECORD GATE</span><h3>Candidate Readiness</h3></div>
            <b>${done.length}/${CHECKS.length}</b>
          </div>
          <div class="k-prog"><i style="width:${pct}%"></i></div>
          ${CHECKS.map((item, i) => `
            <label>
              <input type="checkbox" ${done.includes(i) ? 'checked' : ''} onchange="vsToggleCheck(${i}, this.checked)" />
              <span>${esc(item)}</span>
              <b>${done.includes(i) ? '✓' : ''}</b>
            </label>`).join('')}
        </aside>
      </div>`;
  }

  function renderScriptsTab() {
    const q = scriptQuery.trim().toLowerCase();
    const list = SCRIPTS.filter(s =>
      (activeDomain === 'all' || s.domain === activeDomain) &&
      (!q || (s.title + ' ' + s.tag + ' ' + s.t1 + ' ' + s.t2 + ' ' + s.t3 + ' ' + s.t4).toLowerCase().includes(q))
    );
    const [head, sub] = cueFor(timerSec);
    const mm = String(Math.floor(timerSec / 60)).padStart(2, '0');
    const ss = String(timerSec % 60).padStart(2, '0');
    const clkCls = 'k-clock' + (timerSec >= 50 && timerSec <= 65 ? ' ok' : timerSec > 65 ? ' over' : '');

    return `
      <div class="k-timer-bar">
        <div class="k-timer-readout">
          <div id="k-clock" class="${clkCls}">${mm}:${ss}</div>
          <div id="k-cue" class="k-cue"><strong>${head}</strong><span>${sub}</span></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="kit-btn primary" onclick="vsToggleTimer()">${timerHandle ? '⏸ Pause Timer' : '▶ Start 60s Rehearsal Timer'}</button>
          <button class="kit-btn" onclick="vsResetTimer()">↺ Reset</button>
        </div>
      </div>
      <div class="k-filter-row">
        <div class="k-pills">
          <button class="k-dpill ${activeDomain==='all'?'active':''}" onclick="vsFilterDomain('all')">All Domains (20)</button>
          <button class="k-dpill ${activeDomain==='data'?'active':''}" onclick="vsFilterDomain('data')">Data, Analytics &amp; GenAI (7)</button>
          <button class="k-dpill ${activeDomain==='cloud'?'active':''}" onclick="vsFilterDomain('cloud')">Cloud, DevOps &amp; AIOps (7)</button>
          <button class="k-dpill ${activeDomain==='fullstack'?'active':''}" onclick="vsFilterDomain('fullstack')">Full-Stack &amp; Spring AI (6)</button>
        </div>
        <input class="k-search" value="${esc(scriptQuery)}" oninput="vsSearchScripts(this.value)" placeholder="Search skill or role (RAG, Power BI, EKS)…" />
      </div>
      <div class="k-scripts-grid">
        ${list.map(s => `
          <article class="k-scard ${s.theme}">
            <div class="k-shead">
              <h4>SAMPLE ${s.id} — ${esc(s.title)}</h4>
              <div class="k-shead-right">
                <span class="k-stag">${esc(s.tag)}</span>
                <button id="k-cp-${s.id}" class="k-copy-btn" onclick="vsCopyScript('${s.id}')">Copy</button>
              </div>
            </div>
            <div class="k-sbody">
              <p><span class="k-tchip">0:00–0:10</span>“${esc(s.t1)}”</p>
              <p><span class="k-tchip">0:10–0:25</span>“${esc(s.t2)}”</p>
              <p><span class="k-tchip">0:25–0:48</span>“${esc(s.t3)}”</p>
              <p><span class="k-tchip">0:48–0:60</span>“${esc(s.t4)}”</p>
            </div>
          </article>`).join('') || '<div class="k-card">No sample scripts match your search. Clear the filter to view all 20 scripts.</div>'}
      </div>`;
  }

  function renderPdfTab() {
    return `
      <div class="k-pdf-shell">
        <div class="k-pdf-bar">
          <div class="k-pdf-meta">
            <strong>CloudBlitz — 60-Sec Candidate Video Intro SOP (8-Page 2026 AI Edition)</strong>
            <span>Pages 01–08 Candidate Playbook · Recording Guide, 2026 AI Toolkit, Anti-Slop Prompt &amp; 20 Domain Scripts</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="kit-btn" href="${PDF_URL}" target="_blank" rel="noopener">↗ Open Fullscreen</a>
            <a class="kit-btn primary" href="${PDF_URL}" download="CloudBlitz - 60-Sec Candidate Video Intro SOP.pdf">⬇ Download 8-Page PDF</a>
          </div>
        </div>
        <iframe class="k-pdf-frame" src="${PDF_URL}#view=FitH" title="CloudBlitz 60-Sec Candidate Video Intro SOP (8-Page PDF)"></iframe>
        <div class="k-pdf-fallback">
          <span><strong>On mobile or inline PDF blocked?</strong> Open or download the 8-page PDF directly — or switch to the <em>20 AI-Era Scripts</em> tab above for 1-click copy &amp; live 60-sec timer.</span>
          <a class="kit-btn light" href="${PDF_URL}" target="_blank" rel="noopener">Open PDF in New Tab ↗</a>
        </div>
      </div>`;
  }

  function render() {
    const root = document.getElementById('videoSopApp');
    if (!root) return;
    const done = getSaved();
    const pct = Math.round((done.length / CHECKS.length) * 100);
    const body = activeTab === 'pdf' ? renderPdfTab() : activeTab === 'scripts' ? renderScriptsTab() : renderToolkitTab(done, pct);

    root.innerHTML = `
      <section class="kit-hero-dark">
        <div>
          <span class="eyebrow">CLOUDBLITZ · XDSAAI · 2026 AI CANDIDATE PLAYBOOK · 8 PAGES</span>
          <h1>60-Second Candidate Video Intro SOP</h1>
          <p>Complete 8-page candidate guide covering studio 16:9 framing, the 2026 AI prep stack, our Anti-Slop script customizer prompt, anti-deepfake authenticity rules, and 20 ready-to-read spoken scripts across Data/Analytics/GenAI, Cloud/DevOps &amp; Full-Stack.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a class="kit-btn primary" href="${PDF_URL}" target="_blank" rel="noopener">↗ Open 8-Page PDF</a>
            <a class="kit-btn" href="${GDRIVE_PDF_URL}" target="_blank" rel="noopener">☁ Google Drive Sharing SOP (2p PDF)</a>
            <a class="kit-btn" href="${PDF_URL}" download="CloudBlitz - 60-Sec Candidate Video Intro SOP.pdf">⬇ Download 8p PDF</a>
            <button class="kit-btn" onclick="vsSetTab('scripts')">▶ Browse 20 AI-Era Scripts &amp; Timer</button>
          </div>
        </div>
        <div class="kit-score"><b>${pct}%</b><small>Ready Score</small></div>
      </section>

      <nav class="kit-tabs" aria-label="Video Intro SOP sections">
        <button class="kit-tab ${activeTab==='toolkit'?'active':''}" onclick="vsSetTab('toolkit')">⚡ SOP Guide, AI Toolkit &amp; Checklist <span class="kpill">${pct}%</span></button>
        <button class="kit-tab ${activeTab==='scripts'?'active':''}" onclick="vsSetTab('scripts')">🎙 20 AI-Era Scripts &amp; Timer <span class="kpill">3 Domains</span></button>
        <button class="kit-tab ${activeTab==='pdf'?'active':''}" onclick="vsSetTab('pdf')">📄 8-Page SOP PDF Viewer <span class="kpill">8 Pages</span></button>
      </nav>
      ${body}`;
  }

  window.vsSetTab = t => { activeTab = t; render(); };
  window.vsFilterDomain = d => { activeDomain = d; render(); };
  window.vsSearchScripts = v => { scriptQuery = v; render(); };
  window.vsToggleCheck = (i, checked) => {
    let a = getSaved();
    if (checked && !a.includes(i)) a.push(i);
    if (!checked) a = a.filter(x => x !== i);
    localStorage.setItem(CHECK_KEY, JSON.stringify(a));
    render();
  };
  window.vsCopyPrompt = () => copyText(ANTI_SLOP_PROMPT, 'k-cp-prompt');
  window.vsCopyScript = id => {
    const s = SCRIPTS.find(x => x.id === id);
    if (!s) return;
    copyText(`[SAMPLE ${s.id} — ${s.title}]\n\n(0:00–0:10) ${s.t1}\n\n(0:10–0:25) ${s.t2}\n\n(0:25–0:48) ${s.t3}\n\n(0:48–0:60) ${s.t4}`, `k-cp-${id}`);
  };
  window.vsToggleTimer = () => {
    if (timerHandle) { stopTimer(); render(); return; }
    timerHandle = setInterval(() => { timerSec += 1; updateTimerDom(); }, 1000);
    render();
  };
  window.vsResetTimer = () => { stopTimer(); timerSec = 0; render(); };

  render();
})();
