/* =========================================================
   Stacks — edite aqui para adicionar/remover tecnologias
   ========================================================= */
let currentLang = "pt";

const STACKS = [
  {
    name: "AWS",
    desc: {
      pt: "CloudFormation · SAM · Lambda · Bedrock",
      en: "CloudFormation · SAM · Lambda · Bedrock",
    },
    logo: `<svg viewBox="0 0 32 24" aria-hidden="true">
             <text x="16" y="13" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#232f3e">aws</text>
             <path d="M5 16.5c6.5 4 15.5 4 22 0" stroke="#ff9900" stroke-width="2" fill="none" stroke-linecap="round"/>
             <path d="M24.5 14.8l2.9 1.4-1.6 2.8" stroke="#ff9900" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>`,
  },
  {
    name: "C#",
    desc: {
      pt: ".NET · APIs · Back-end",
      en: ".NET · APIs · Back-end",
    },
    logo: `<svg viewBox="0 0 24 24" aria-hidden="true">
             <path d="M12 1.5l9.1 5.25v10.5L12 22.5l-9.1-5.25V6.75L12 1.5Z" fill="#68217a"/>
             <text x="12" y="15.6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="9" fill="#fff">C#</text>
           </svg>`,
  },
  {
    name: "AI",
    desc: {
      pt: "Bedrock · FMs · RAG · Fine-tuning",
      en: "Bedrock · FMs · RAG · Fine-tuning",
    },
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <path d="M12 2.5c.4 4.6 2.9 7.1 7.5 7.5-4.6.4-7.1 2.9-7.5 7.5-.4-4.6-2.9-7.1-7.5-7.5 4.6-.4 7.1-2.9 7.5-7.5Z" fill="#1d2230"/>
             <path d="M19 15.5c.2 2 1.2 3 3 3.2-1.8.2-2.8 1.2-3 3.3-.2-2.1-1.2-3.1-3-3.3 1.8-.2 2.8-1.2 3-3.2Z" fill="#d9772f"/>
           </svg>`,
  },
  {
    name: "Antigravity",
    desc: {
      pt: "MCP · Agentes · Automação",
      en: "MCP · Agents · Automation",
    },
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <defs>
               <linearGradient id="ag-google" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
                 <stop offset="0%" stop-color="#4285F4"/>
                 <stop offset="38%" stop-color="#34A853"/>
                 <stop offset="70%" stop-color="#FBBC05"/>
                 <stop offset="100%" stop-color="#EA4335"/>
               </linearGradient>
             </defs>
             <path d="M5.2 19.6c-1.1.7-2.2-.3-1.6-1.5C6.1 13 8.4 6.4 10.6 4.4c1-.9 2.2-.9 3.1.1 2.1 2.2 4.3 8.6 6.7 13.6.6 1.2-.5 2.2-1.6 1.5-2.6-1.7-4.5-3.9-6.8-3.9s-4.2 2.2-6.8 3.9Z" fill="url(#ag-google)"/>
           </svg>`,
  },
  {
    name: "PostgreSQL",
    desc: {
      pt: "AWS RDS · DDL/DML · Schemas",
      en: "AWS RDS · DDL/DML · Schemas",
    },
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#336791"/>
             <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" stroke="#336791" stroke-width="2" fill="#336791" fill-opacity=".15"/>
             <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#336791" stroke-width="1.6"/>
           </svg>`,
  },
  {
    name: "Azure DevOps",
    desc: {
      pt: "CI/CD · Git Flow · Pull Requests",
      en: "CI/CD · Git Flow · Pull Requests",
    },
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <path d="M21 5.5v13l-4.5 3-7.5-2.7v2.7L4 15.5V7l5-3.5L16.5 6 21 5.5Z" fill="#0078d4"/>
             <path d="M9 9.5v6l6.5 2V7.5L9 9.5Z" fill="#fff" fill-opacity=".9"/>
           </svg>`,
  },
  {
    name: "Java",
    desc: {
      pt: "POO · Back-end · APIs",
      en: "OOP · Back-end · APIs",
    },
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <path d="M6 12h9a3 3 0 0 1 0 6H9a3 3 0 0 1-3-3v-3Z" fill="#e76f00"/>
             <path d="M15 13h2a2 2 0 0 1 0 4h-2" stroke="#e76f00" stroke-width="1.8"/>
             <path d="M9 9c1-1.5-.5-2.5.5-4M13 9c1-1.5-.5-2.5.5-4" stroke="#5382a1" stroke-width="1.6" stroke-linecap="round"/>
           </svg>`,
  },
];

const AWS_LOGO_SVG = `<svg viewBox="0 0 32 24"><text x="16" y="13" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#232f3e">aws</text><path d="M5 16.5c6.5 4 15.5 4 22 0" stroke="#ff9900" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M24.5 14.8l2.9 1.4-1.6 2.8" stroke="#ff9900" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const I18N = {
  pt: {
    htmlLang: "pt-BR",
    docTitle: "Marcos Souza · Currículo & Portfólio",
    roleTitle: "Back-End Development Intern · Business Transformation",
    closeLabel: "Fechar",
    closeAria: "Fechar seção",
    toggleText: "EN",
    toggleAria: "Mudar idioma para inglês",
    emailCopied: "E-mail copiado: marcos.eredin123@gmail.com",
    sections: {
      historia: {
        title: "Minha história",
        teaser: "Como entrei na tecnologia, Cloud, Back-End & AI.",
        aria: "Abrir: Minha história",
        body: `
          <p class="lead">Sou estudante de Ciências da Computação (5.º semestre) no Centro Universitário Braz Cubas, movido pela interseção entre engenharia de software, arquitetura na nuvem e Inteligência Artificial (AI).</p>
          <p>Minha entrada no mundo da tecnologia começou a partir da vivência prática com processos operacionais e comunicação visual na <strong>Tamany Ibrasil visual.brand</strong> (2023–2024). O contato diário com fluxos de produção e normas de qualidade (ISO 9001) despertou minha curiosidade para resolver gargalos com lógica e automação — o que me levou a iniciar a graduação em Ciências da Computação em 2024 e mergulhar em programação.</p>
          <p>Desde então, venho construindo uma base sólida em Back-End, Cloud e AI. Hoje atuo como estagiário de Back-End e Transformação Digital na <strong>NSK</strong> (São Paulo, Brasil), conectando operações industriais tradicionais à tecnologia moderna com C# (.NET), AWS e soluções de IA generativa.</p>
          <p>No dia a dia, foco em sistemas resilientes, integração de agentes e modelos de IA (Amazon Bedrock, MCP, Claude Code) e práticas modernas de DevOps com Azure DevOps (CI/CD e Git Flow) e AWS (API Gateway, Cognito, CloudFormation/SAM, Lambda, SQS, S3, RDS e CloudFront).</p>`,
      },
      formacao: {
        title: "Formação & certificação",
        teaser: "Computer Science · 2x AWS Certified.",
        aria: "Abrir: Formação e certificação",
        body: `
          <ul class="timeline">
            <li>
              <strong>Bacharelado em Ciências da Computação (Computer Science)</strong>
              <span>Centro Universitário Braz Cubas · jun. de 2024 – ago. de 2028 (5.º semestre)</span>
            </li>
            <li>
              <div class="timeline__row">
                <span class="timeline__logo" aria-hidden="true">${AWS_LOGO_SVG}</span>
                <div class="timeline__meta">
                  <strong>AWS Certified Cloud Practitioner</strong>
                  <span>Amazon Web Services (AWS) · Emitido em nov. de 2026 · Expira em nov. de 2029 · Credencial: 0645fd0551904feb9e1a5f6af24fe181</span>
                  <a class="verify-link" href="https://aws.amazon.com/verification" target="_blank" rel="noopener">Verificar credencial na AWS ↗</a>
                </div>
              </div>
            </li>
            <li>
              <div class="timeline__row">
                <span class="timeline__logo" aria-hidden="true">${AWS_LOGO_SVG}</span>
                <div class="timeline__meta">
                  <strong>AWS Certified AI Practitioner</strong>
                  <span>Amazon Web Services (AWS) · Emitido em set. de 2026 · Expira em set. de 2029 · Credencial: 23754f467d714ecfbcfee46a4c3a352e</span>
                  <a class="verify-link" href="https://aws.amazon.com/verification" target="_blank" rel="noopener">Verificar credencial na AWS ↗</a>
                </div>
              </div>
            </li>
          </ul>`,
      },
      metas: {
        title: "Minhas metas do ano!",
        teaser: "Conquistas de 2026 e próximos passos.",
        aria: "Abrir: Minhas metas do ano",
        body: `
          <ul class="goals">
            <li><input type="checkbox" id="goal-1" checked disabled /><label for="goal-1">Conquistar estágio em tecnologia — Back-End Development Intern na NSK (fev. 2026)</label></li>
            <li><input type="checkbox" id="goal-2" checked disabled /><label for="goal-2">Conquistar certificação AWS Certified AI Practitioner (set. 2026)</label></li>
            <li><input type="checkbox" id="goal-3" checked disabled /><label for="goal-3">Conquistar certificação AWS Certified Cloud Practitioner (nov. 2026)</label></li>
            <li><input type="checkbox" id="goal-4" disabled /><label for="goal-4">Aprofundar arquitetura serverless, IA generativa (Amazon Bedrock) e CI/CD em 2027</label></li>
          </ul>`,
      },
      projetos: {
        title: "O que eu fiz / sei fazer",
        teaser: "Experiência na NSK, AWS, .NET, CI/CD e IA Generativa.",
        aria: "Abrir: O que eu fiz e sei fazer",
        body: `
          <p class="lead"><strong>NSK</strong> — Back-End Development Intern · Business Transformation (fev. de 2026 – o momento · Híbrido)</p>
          <div class="projects">
            <section>
              <h3>Otimização em C# (.NET)</h3>
              <p>Refatoração do motor de equivalência de peças para eliminar produtos cartesianos ineficientes via code parsing, normalização de dados e deduplicação de alta performance.</p>
            </section>
            <section>
              <h3>IaC na AWS (CloudFormation / SAM)</h3>
              <p>Ambientes multi-ambiente com Lambda, SQS, S3, CloudFront e integração com VPC, API Gateway e Cognito.</p>
            </section>
            <section>
              <h3>Modelagem Relacional (PostgreSQL)</h3>
              <p>PostgreSQL no AWS RDS: criação de schemas, DDL/DML, tabelas, chaves, relacionamentos e cargas de dados.</p>
            </section>
            <section>
              <h3>CI/CD &amp; DevOps (Azure DevOps)</h3>
              <p>Pipelines multi-ambiente no Azure DevOps, automação de builds e deploys, revisão por Pull Requests, políticas de ramificação e governança com Git Flow.</p>
            </section>
            <section>
              <h3>IA Generativa (FMs, RAG &amp; Fine-tuning)</h3>
              <p>Integração de Foundational Models (FMs) via Amazon Bedrock, arquiteturas RAG (Retrieval-Augmented Generation) para consultas em base de conhecimento própria e estratégias de Fine-tuning para adaptar modelos a domínios específicos.</p>
            </section>
          </div>
          <a class="github-cta" href="https://github.com/MacQueenDev" target="_blank" rel="noopener">Ver repositórios no GitHub ↗</a>`,
      },
      stacks: {
        title: "Stacks",
        aria: "Abrir: Stacks",
        body: `
          <p class="lead">Principais tecnologias e ferramentas que utilizo no dia a dia.</p>
          <div class="stack-grid" id="stack-grid"></div>`,
      },
    },
  },
  en: {
    htmlLang: "en",
    docTitle: "Marcos Souza · Resume & Portfolio",
    roleTitle: "Back-End Development Intern · Business Transformation",
    closeLabel: "Close",
    closeAria: "Close section",
    toggleText: "PT",
    toggleAria: "Switch language to Portuguese",
    emailCopied: "Email copied: marcos.eredin123@gmail.com",
    sections: {
      historia: {
        title: "My Story",
        teaser: "How I entered tech, Cloud, Back-End & AI.",
        aria: "Open: My Story",
        body: `
          <p class="lead">I am a 5th-semester Computer Science student at Centro Universitário Braz Cubas, driven by the intersection of software engineering, cloud architecture, and Artificial Intelligence (AI).</p>
          <p>My journey into technology started from hands-on experience with operational workflows and visual communication at <strong>Tamany Ibrasil visual.brand</strong> (2023–2024). Working daily with production processes and quality standards (ISO 9001) sparked my curiosity to solve bottlenecks with logic and automation — leading me to start my Computer Science degree in 2024 and dive into programming.</p>
          <p>Since then, I have been building a solid foundation in Back-End, Cloud, and AI. Today, I work as a Back-End &amp; Business Transformation Intern at <strong>NSK</strong> (São Paulo, Brazil), bridging traditional industrial operations and modern technology with C# (.NET), AWS, and generative AI solutions.</p>
          <p>Day to day, I focus on resilient systems, AI agents and model integration (Amazon Bedrock, MCP, Claude Code), and modern DevOps practices with Azure DevOps (CI/CD and Git Flow) and AWS (API Gateway, Cognito, CloudFormation/SAM, Lambda, SQS, S3, RDS, and CloudFront).</p>`,
      },
      formacao: {
        title: "Education & Certifications",
        teaser: "Computer Science · 2x AWS Certified.",
        aria: "Open: Education & Certifications",
        body: `
          <ul class="timeline">
            <li>
              <strong>B.Sc. in Computer Science</strong>
              <span>Centro Universitário Braz Cubas · Jun 2024 – Aug 2028 (5th semester)</span>
            </li>
            <li>
              <div class="timeline__row">
                <span class="timeline__logo" aria-hidden="true">${AWS_LOGO_SVG}</span>
                <div class="timeline__meta">
                  <strong>AWS Certified Cloud Practitioner</strong>
                  <span>Amazon Web Services (AWS) · Issued Nov 2026 · Expires Nov 2029 · Credential: 0645fd0551904feb9e1a5f6af24fe181</span>
                  <a class="verify-link" href="https://aws.amazon.com/verification" target="_blank" rel="noopener">Verify credential on AWS ↗</a>
                </div>
              </div>
            </li>
            <li>
              <div class="timeline__row">
                <span class="timeline__logo" aria-hidden="true">${AWS_LOGO_SVG}</span>
                <div class="timeline__meta">
                  <strong>AWS Certified AI Practitioner</strong>
                  <span>Amazon Web Services (AWS) · Issued Sep 2026 · Expires Sep 2029 · Credential: 23754f467d714ecfbcfee46a4c3a352e</span>
                  <a class="verify-link" href="https://aws.amazon.com/verification" target="_blank" rel="noopener">Verify credential on AWS ↗</a>
                </div>
              </div>
            </li>
          </ul>`,
      },
      metas: {
        title: "Yearly Goals!",
        teaser: "2026 milestones & what's next.",
        aria: "Open: Yearly Goals",
        body: `
          <ul class="goals">
            <li><input type="checkbox" id="goal-1" checked disabled /><label for="goal-1">Land an internship in tech — Back-End Development Intern at NSK (Feb 2026)</label></li>
            <li><input type="checkbox" id="goal-2" checked disabled /><label for="goal-2">Earn AWS Certified AI Practitioner certification (Sep 2026)</label></li>
            <li><input type="checkbox" id="goal-3" checked disabled /><label for="goal-3">Earn AWS Certified Cloud Practitioner certification (Nov 2026)</label></li>
            <li><input type="checkbox" id="goal-4" disabled /><label for="goal-4">Go deeper into serverless architecture, Generative AI (Amazon Bedrock), and CI/CD in 2027</label></li>
          </ul>`,
      },
      projetos: {
        title: "What I've Built & Know",
        teaser: "NSK experience, AWS, .NET, CI/CD & Generative AI.",
        aria: "Open: What I've Built & Know",
        body: `
          <p class="lead"><strong>NSK</strong> — Back-End Development Intern · Business Transformation (Feb 2026 – Present · Hybrid)</p>
          <div class="projects">
            <section>
              <h3>Algorithm Optimization in C# (.NET)</h3>
              <p>Refactored the parts equivalence engine to eliminate inefficient Cartesian products through code parsing, data normalization, and high-performance deduplication.</p>
            </section>
            <section>
              <h3>AWS IaC (CloudFormation / SAM)</h3>
              <p>Multi-environment infrastructure with Lambda, SQS, S3, CloudFront, and integration with VPC, API Gateway, and Cognito.</p>
            </section>
            <section>
              <h3>Relational Modeling (PostgreSQL)</h3>
              <p>PostgreSQL on AWS RDS: schema design, DDL/DML, tables, keys, relationships, and data loading.</p>
            </section>
            <section>
              <h3>CI/CD &amp; DevOps (Azure DevOps)</h3>
              <p>Multi-environment CI/CD pipelines in Azure DevOps, automated builds and deployments, Pull Request reviews, branch policies, and Git Flow governance.</p>
            </section>
            <section>
              <h3>Generative AI (FMs, RAG &amp; Fine-tuning)</h3>
              <p>Integrating Foundational Models (FMs) via Amazon Bedrock, building RAG (Retrieval-Augmented Generation) workflows over proprietary knowledge bases, and applying Fine-tuning strategies to adapt models to domain-specific tasks.</p>
            </section>
          </div>
          <a class="github-cta" href="https://github.com/MacQueenDev" target="_blank" rel="noopener">View repositories on GitHub ↗</a>`,
      },
      stacks: {
        title: "Stacks",
        aria: "Open: Stacks",
        body: `
          <p class="lead">Core technologies and tools I work with every day.</p>
          <div class="stack-grid" id="stack-grid"></div>`,
      },
    },
  },
};

const chipHTML = (s) => `
  <div class="chip">
    <span class="chip__logo">${s.logo}</span>
    <span>
      <div class="chip__name">${s.name}</div>
      <div class="chip__desc">${s.desc[currentLang]}</div>
    </span>
  </div>`;

/* Pilha passando: o conjunto é duplicado para o loop ficar contínuo */
function buildReel() {
  const track = document.getElementById("stack-track");
  let base = [...STACKS];
  while (base.length < 6) base = base.concat(STACKS);
  const html = base.map(chipHTML).join("");
  track.innerHTML = html + html;
  track.style.setProperty("--reel-duration", `${base.length * 2.2}s`);
}

buildReel();

/* =========================================================
   Painel expansível
   ========================================================= */
const board = document.getElementById("board");
const panel = document.getElementById("panel");
const panelTitle = document.getElementById("panel-title");
const panelIndex = document.getElementById("panel-index");
const panelBody = document.getElementById("panel-body");
const closeBtn = document.getElementById("panel-close");
const divider = document.querySelector(".divider");
const langToggle = document.getElementById("lang-toggle");

let activeCard = null;
const DURATION = 600;

const isFixed = () => getComputedStyle(panel).position === "fixed";

/* Retângulo do card no sistema de coordenadas do painel */
function rectFor(card) {
  const r = card.getBoundingClientRect();
  if (isFixed()) return { top: r.top, left: r.left, width: r.width, height: r.height };
  const b = board.getBoundingClientRect();
  return { top: r.top - b.top, left: r.left - b.left, width: r.width, height: r.height };
}

/* Área-alvo: tudo abaixo da linha (nunca sobrepõe a capa) */
function targetRect() {
  const pad = parseFloat(getComputedStyle(document.querySelector(".grid")).paddingLeft);
  if (isFixed()) {
    const top = Math.max(divider.getBoundingClientRect().bottom, 0) + 12;
    return { top, left: 12, width: window.innerWidth - 24, height: window.innerHeight - top - 12 };
  }
  return { top: pad, left: pad, width: board.clientWidth - pad * 2, height: board.clientHeight - pad * 2 };
}

function applyRect(r) {
  panel.style.top = `${r.top}px`;
  panel.style.left = `${r.left}px`;
  panel.style.width = `${r.width}px`;
  panel.style.height = `${r.height}px`;
}

function renderPanelContent(card) {
  const sec = I18N[currentLang].sections[card.dataset.section];
  panelTitle.textContent = sec.title;
  panelIndex.textContent = card.querySelector(".card__index").textContent;
  panelBody.innerHTML = sec.body;

  const grid = panelBody.querySelector("#stack-grid");
  if (grid) grid.innerHTML = STACKS.map(chipHTML).join("");
}

function openSection(card) {
  if (activeCard) return;
  activeCard = card;

  renderPanelContent(card);

  panel.classList.remove("is-animating");
  applyRect(rectFor(card));
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-locked");

  void panel.offsetWidth;
  panel.classList.add("is-animating");
  applyRect(targetRect());
  setTimeout(() => panel.classList.add("is-expanded"), DURATION * 0.45);
  setTimeout(() => closeBtn.focus({ preventScroll: true }), DURATION);
}

function closeSection() {
  if (!activeCard) return;
  const card = activeCard;
  panel.classList.remove("is-expanded");
  panel.classList.add("is-animating");
  applyRect(rectFor(card));

  setTimeout(() => {
    panel.classList.remove("is-open", "is-animating");
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("panel-locked");
    card.focus({ preventScroll: true });
    activeCard = null;
  }, DURATION);
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = I18N[lang];

  document.documentElement.lang = t.htmlLang;
  document.title = t.docTitle;
  document.getElementById("role-title").textContent = t.roleTitle;
  closeBtn.querySelector("span").textContent = t.closeLabel;
  closeBtn.setAttribute("aria-label", t.closeAria);

  langToggle.textContent = t.toggleText;
  langToggle.setAttribute("aria-label", t.toggleAria);

  document.querySelectorAll(".card").forEach((card) => {
    const sec = t.sections[card.dataset.section];
    if (!sec) return;
    card.querySelector(".card__title").textContent = sec.title;
    const teaser = card.querySelector(".card__teaser");
    if (teaser && sec.teaser) teaser.textContent = sec.teaser;
    card.setAttribute("aria-label", sec.aria);
  });

  buildReel();
  if (activeCard) renderPanelContent(activeCard);
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "pt" ? "en" : "pt");
});

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => openSection(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSection(card); }
  });
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

closeBtn.addEventListener("click", closeSection);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSection(); });

window.addEventListener("resize", () => {
  if (!activeCard) return;
  panel.classList.remove("is-animating");
  applyRect(targetRect());
});

/* =========================================================
   Copiar e-mail + Toast
   ========================================================= */
const EMAIL = "marcos.eredin123@gmail.com";
const copyEmailBtn = document.getElementById("copy-email");
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(I18N[currentLang].emailCopied);
});

/* =========================================================
   Tema Claro / Escuro
   ========================================================= */
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const MOON_PATH = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
const SUN_PATH = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeIcon.innerHTML = dark ? SUN_PATH : MOON_PATH;
  try { localStorage.setItem("cv-theme", dark ? "dark" : "light"); } catch {}
}

try {
  if (localStorage.getItem("cv-theme") === "dark") applyTheme(true);
} catch {}

themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme !== "dark");
});

