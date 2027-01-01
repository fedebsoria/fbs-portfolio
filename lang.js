// Built collaboratively by Federico Bernardo Soria and Google Gemini.

const translations = {
  es: {
    pageTitle: "Federico Bernardo Soria — Sysadmin Linux & Infraestructura",
    metaDescription:
      "Administrador de Sistemas Linux orientado a infraestructura, virtualización, automatización con Ansible y bastionado de seguridad.",
    navLinksAria: "Enlaces principales",
    copyEmailAria: "Copiar correo electrónico",
    techListAria: "Tecnologías",
    eyebrow: "Administrador de Sistemas Linux · Infraestructura y Automatización",
    subtitle:
      "Málaga, España · Disponible para remoto y reubicación. Construyo entornos de servidor fiables, automatizados y bastionados con Proxmox VE, Ansible, Docker y seguridad en profundidad.",
    copyEmailHero: "Email",
    aboutTitle: "Sobre mí",
    aboutText:
      "Técnico Superior en Administración de Sistemas (ASIR) especializado en servidores Linux, virtualización (Proxmox VE, KVM, Hyper-V), Infraestructura como Código (Ansible, cloud-init) y seguridad en profundidad (ENS Categoría Media, Wazuh, UFW y PKI privada). Disfruto automatizando despliegues, diagnosticando incidencias de red mediante análisis de causa raíz, creando herramientas ligeras en Python y Bash e integrando la IA como herramienta de apoyo respetando las mejores prácticas de seguridad, revisión y aislamiento de secretos.",
    projectsTitle: "Proyectos destacados",
    proj1Desc:
      "Demonio backend en Python 3 sin dependencias externas integrado con Nginx para telemetría en tiempo real desde <code>/proc</code> y <code>/sys</code>, health checks same-origin y control bajo demanda de servicios y backups con enlace exclusivo a loopback.",
    proj2Title: "Homelab benita-server",
    proj2Desc:
      "Bastionado en 5 fases sobre Ubuntu 24.04 LTS: aislamiento UFW por VLAN, PKI privada OpenSSL (<code>*.benita.lan</code>), diagnóstico RCA de red mesh TP-Link Omada, expansión LVM2 a 7.3 TiB y backups automáticos diarios.",
    proj3Title: "Mundo Chip (TFG ASIR)",
    proj3Desc:
      "Despliegue y bastionado de Ubuntu Server 24.04 LTS en Hyper-V alojando una API REST en Flask con MariaDB (transacciones ACID y <code>scrypt</code>), proxy inverso Nginx, UFW y Systemd validados con pruebas de integración.",
    viewGithub: "Ver en GitHub →",
    viewGithubProfile: "Ver perfil en GitHub →",
    stackTitle: "Stack",
    aiTag: "Flujos asistidos por IA",
    languagesTitle: "Idiomas",
    langEs: "Español — Nativo",
    langEn: "Inglés — Bilingüe / Fluido",
    langDe: "Alemán — Intermedio",
    langSv: "Sueco — Elemental",
    copyEmailFooter: "Copiar email",
    copiedFeedback: "¡Copiado!",
    copiedAnnouncement: "Correo electrónico copiado al portapapeles.",
    copyFallbackAnnouncement: "No se pudo copiar automáticamente. Dirección visible en el botón.",
  },
  en: {
    pageTitle: "Federico Bernardo Soria — Linux Sysadmin & Infrastructure",
    metaDescription:
      "Linux Systems Administrator focused on infrastructure, virtualization, Ansible automation, and defense-in-depth security hardening.",
    navLinksAria: "Primary links",
    copyEmailAria: "Copy email address",
    techListAria: "Technologies",
    eyebrow: "Linux Systems Administrator · Infrastructure & Automation",
    subtitle:
      "Málaga, Spain · Open to remote and relocation. I build reliable, automated, and hardened server environments with Proxmox VE, Ansible, Docker, and defense-in-depth security.",
    copyEmailHero: "Email",
    aboutTitle: "About",
    aboutText:
      "Infrastructure-focused Systems Administrator (ASIR) specializing in Linux servers, virtualization (Proxmox VE, KVM, Hyper-V), Infrastructure as Code (Ansible, cloud-init), and defense-in-depth security (ENS Medium, Wazuh, UFW, and private PKI). I enjoy automating deployments, diagnosing network incidents through root cause analysis, building lightweight Python and Bash tools, and integrating AI-assisted workflows while following best practices for security, code review, and secret isolation.",
    projectsTitle: "Featured Projects",
    proj1Desc:
      "Zero-dependency Python 3 backend daemon integrated with Nginx for real-time telemetry from <code>/proc</code> and <code>/sys</code>, same-origin health checks, and on-demand service and backup controls bound exclusively to loopback.",
    proj2Title: "benita-server Homelab",
    proj2Desc:
      "5-step hardening plan on Ubuntu 24.04 LTS: per-VLAN UFW isolation, private OpenSSL PKI (<code>*.benita.lan</code>), TP-Link Omada mesh RCA troubleshooting, online LVM2 expansion to 7.3 TiB, and automated daily backups.",
    proj3Title: "Mundo Chip (ASIR Capstone)",
    proj3Desc:
      "Hardened Ubuntu Server 24.04 LTS VM on Hyper-V hosting a Flask REST API with MariaDB (ACID transactions and <code>scrypt</code>), Nginx reverse proxy, UFW, and Systemd validated with an automated integration test suite.",
    viewGithub: "View on GitHub →",
    viewGithubProfile: "View GitHub profile →",
    stackTitle: "Tech Stack",
    aiTag: "AI-assisted workflows",
    languagesTitle: "Languages",
    langEs: "Spanish — Native",
    langEn: "English — Bilingual / Fluent",
    langDe: "German — Intermediate",
    langSv: "Swedish — Elementary",
    copyEmailFooter: "Copy email",
    copiedFeedback: "Copied!",
    copiedAnnouncement: "Email address copied to clipboard.",
    copyFallbackAnnouncement: "Automatic copy failed. Email address shown on the button.",
  },
};

const STORAGE_KEY = "portfolio-lang";
const langButtons = document.querySelectorAll("[data-lang-btn]");
const copyButtons = document.querySelectorAll("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const metaDescription = document.querySelector('meta[name="description"]');

const copyTimers = new WeakMap();
const copiedStates = new WeakSet();

let currentLang = "es";

// Build text safely without innerHTML; supports inline <code> segments only.
function renderRichText(element, value) {
  const parts = value.split(/(<code>.*?<\/code>)/g);
  const fragment = document.createDocumentFragment();

  parts.forEach((part) => {
    if (part.startsWith("<code>") && part.endsWith("</code>")) {
      const code = document.createElement("code");
      code.textContent = part.slice(6, -7);
      fragment.appendChild(code);
    } else if (part) {
      fragment.appendChild(document.createTextNode(part));
    }
  });

  element.replaceChildren(fragment);
}

function getBaseLabel(btn) {
  const labelEl = btn.querySelector("[data-copy-label]");
  if (!labelEl) return "";
  const key = labelEl.dataset.i18n;
  return key && Object.hasOwn(translations[currentLang], key)
    ? translations[currentLang][key]
    : "";
}

function applyLanguage(lang) {
  const activeLang = Object.hasOwn(translations, lang) ? lang : "es";
  const dict = translations[activeLang];
  currentLang = activeLang;

  document.documentElement.lang = activeLang;
  document.title = dict.pageTitle;
  if (metaDescription) {
    metaDescription.setAttribute("content", dict.metaDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!Object.hasOwn(dict, key)) return;
    if (dict[key].includes("<code>")) {
      renderRichText(el, dict[key]);
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (Object.hasOwn(dict, key)) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  // Keep active copied feedback synchronized when switching languages mid-timeout.
  copyButtons.forEach((btn) => {
    if (copiedStates.has(btn)) {
      const labelEl = btn.querySelector("[data-copy-label]");
      if (labelEl) labelEl.textContent = dict.copiedFeedback;
    }
  });

  langButtons.forEach((btn) => {
    const isActive = btn.dataset.langBtn === activeLang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem(STORAGE_KEY, activeLang);
  } catch {
    // Ignore storage errors in restricted contexts (e.g., private file:// access).
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.langBtn);
  });
});

let initialLang = "es";
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && Object.hasOwn(translations, saved)) {
    initialLang = saved;
  }
} catch {
  // Default to Spanish when storage is unavailable.
}
applyLanguage(initialLang);

// Assemble the contact alias at runtime to avoid static mailto: links in HTML.
const contactEmail = ["contact", "federicosoria.work"].join("@");

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      ok ? resolve() : reject(new Error("Copy failed"));
    } catch (err) {
      document.body.removeChild(textarea);
      reject(err);
    }
  });
}

function resetCopyButton(btn) {
  copiedStates.delete(btn);
  btn.classList.remove("is-copied");
  const labelEl = btn.querySelector("[data-copy-label]");
  if (labelEl) {
    labelEl.textContent = getBaseLabel(btn);
  }
}

copyButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const labelEl = btn.querySelector("[data-copy-label]");
    const dict = translations[currentLang];

    const existingTimer = copyTimers.get(btn);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
    }

    try {
      await copyToClipboard(contactEmail);
      copiedStates.add(btn);
      btn.classList.add("is-copied");
      if (labelEl) labelEl.textContent = dict.copiedFeedback;
      if (copyStatus) copyStatus.textContent = dict.copiedAnnouncement;

      const timer = window.setTimeout(() => {
        resetCopyButton(btn);
        copyTimers.delete(btn);
      }, 2000);
      copyTimers.set(btn, timer);
    } catch {
      // Fallback: display the alias briefly if clipboard access is blocked.
      copiedStates.delete(btn);
      btn.classList.remove("is-copied");
      if (labelEl) labelEl.textContent = contactEmail;
      if (copyStatus) copyStatus.textContent = dict.copyFallbackAnnouncement;

      const timer = window.setTimeout(() => {
        resetCopyButton(btn);
        copyTimers.delete(btn);
      }, 4000);
      copyTimers.set(btn, timer);
    }
  });
});
