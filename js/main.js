/* =========================================================
   Stacks — edite aqui para adicionar/remover tecnologias
   ========================================================= */
const STACKS = [
  {
    name: "AWS",
    desc: "CloudFormation · SAM · Lambda · Bedrock",
    logo: `<svg viewBox="0 0 32 24" aria-hidden="true">
             <text x="16" y="13" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#232f3e">aws</text>
             <path d="M5 16.5c6.5 4 15.5 4 22 0" stroke="#ff9900" stroke-width="2" fill="none" stroke-linecap="round"/>
             <path d="M24.5 14.8l2.9 1.4-1.6 2.8" stroke="#ff9900" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>`,
  },
  {
    name: "C#",
    desc: ".NET · APIs · Back-end",
    logo: `<svg viewBox="0 0 24 24" aria-hidden="true">
             <path d="M12 1.5l9.1 5.25v10.5L12 22.5l-9.1-5.25V6.75L12 1.5Z" fill="#68217a"/>
             <text x="12" y="15.6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="9" fill="#fff">C#</text>
           </svg>`,
  },
  {
    name: "AI",
    desc: "Bedrock · LLMs · Claude Code",
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <path d="M12 2.5c.4 4.6 2.9 7.1 7.5 7.5-4.6.4-7.1 2.9-7.5 7.5-.4-4.6-2.9-7.1-7.5-7.5 4.6-.4 7.1-2.9 7.5-7.5Z" fill="#1d2230"/>
             <path d="M19 15.5c.2 2 1.2 3 3 3.2-1.8.2-2.8 1.2-3 3.3-.2-2.1-1.2-3.1-3-3.3 1.8-.2 2.8-1.2 3-3.2Z" fill="#d9772f"/>
           </svg>`,
  },
  {
    name: "PostgreSQL",
    desc: "AWS RDS · DDL/DML · Schemas",
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#336791"/>
             <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" stroke="#336791" stroke-width="2" fill="#336791" fill-opacity=".15"/>
             <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#336791" stroke-width="1.6"/>
           </svg>`,
  },
  {
    name: "Azure DevOps",
    desc: "CI/CD · Git Flow · Pull Requests",
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <path d="M21 5.5v13l-4.5 3-7.5-2.7v2.7L4 15.5V7l5-3.5L16.5 6 21 5.5Z" fill="#0078d4"/>
             <path d="M9 9.5v6l6.5 2V7.5L9 9.5Z" fill="#fff" fill-opacity=".9"/>
           </svg>`,
  },
  {
    name: "Java",
    desc: "POO · Back-end · APIs",
    logo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
             <path d="M6 12h9a3 3 0 0 1 0 6H9a3 3 0 0 1-3-3v-3Z" fill="#e76f00"/>
             <path d="M15 13h2a2 2 0 0 1 0 4h-2" stroke="#e76f00" stroke-width="1.8"/>
             <path d="M9 9c1-1.5-.5-2.5.5-4M13 9c1-1.5-.5-2.5.5-4" stroke="#5382a1" stroke-width="1.6" stroke-linecap="round"/>
           </svg>`,
  },
];

const chipHTML = (s) => `
  <div class="chip">
    <span class="chip__logo">${s.logo}</span>
    <span>
      <div class="chip__name">${s.name}</div>
      <div class="chip__desc">${s.desc}</div>
    </span>
  </div>`;

/* Pilha passando: o conjunto é duplicado para o loop ficar contínuo */
(function buildReel() {
  const track = document.getElementById("stack-track");
  let base = [...STACKS];
  while (base.length < 6) base = base.concat(STACKS);   // garante altura suficiente
  const html = base.map(chipHTML).join("");
  track.innerHTML = html + html;
  track.style.setProperty("--reel-duration", `${base.length * 2.2}s`);
})();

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

function openSection(card) {
  if (activeCard) return;
  activeCard = card;

  const tpl = card.querySelector(".card__content");
  panelTitle.textContent = card.querySelector(".card__title").textContent;
  panelIndex.textContent = card.querySelector(".card__index").textContent;
  panelBody.innerHTML = "";
  panelBody.appendChild(tpl.content.cloneNode(true));

  const grid = panelBody.querySelector("#stack-grid");
  if (grid) grid.innerHTML = STACKS.map(chipHTML).join("");

  panel.classList.remove("is-animating");
  applyRect(rectFor(card));
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-locked");

  void panel.offsetWidth;                 // força reflow antes de animar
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

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => openSection(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSection(card); }
  });
});

closeBtn.addEventListener("click", closeSection);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSection(); });

window.addEventListener("resize", () => {
  if (!activeCard) return;
  panel.classList.remove("is-animating");
  applyRect(targetRect());
});
