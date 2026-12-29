/* ======================================================
   i18n.js — Troca de idioma (PT / EN / ES)
   Aplica as traduções em qualquer elemento marcado com
   data-i18n (texto), data-i18n-html (HTML), data-i18n-tooltip
   e data-i18n-aria. Persiste a escolha no LocalStorage e
   dispara o evento "languagechange" para módulos que
   dependem do idioma (ex.: o efeito de digitação do hero).
   ====================================================== */

const STORAGE_KEY = "lang";
const root = document.documentElement;

/** Idiomas suportados e o valor correspondente do atributo lang. */
const LOCALES = { pt: "pt-BR", en: "en", es: "es" };
const DEFAULT_LANG = "pt";

/* ── Dicionário de traduções ─────────────────────── */
export const translations = {
  /* -------------------------------------------------- PT */
  pt: {
    "meta.title": "Enzo Nascimento — Desenvolvedor Web Front-End & Back-End",

    "skip": "Pular para o conteúdo",
    "preloader.aria": "Carregando",

    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.journey": "Jornada",
    "nav.projects": "Projetos",
    "nav.skills": "Skills",
    "nav.contact": "Contato",

    "tt.color": "Cor principal",
    "tt.theme": "Tema claro/escuro",
    "tt.lang": "Idioma",
    "aria.color": "Escolher cor principal",
    "aria.theme": "Alternar tema claro e escuro",
    "aria.lang": "Escolher idioma",
    "color.title": "Cor de destaque",
    "lang.title": "Idioma",

    // Hero
    "hero.title": 'Olá, sou <span class="hero__name">Enzo</span>',
    "hero.desc":
      "Desenvolvedor web júnior de 15 anos apaixonado por transformar ideias em experiências digitais. Construo interfaces limpas e responsivas — uma linha de código por vez.",
    "hero.btnProjects": "Ver Projetos",
    "hero.btnContact": "Contato",
    "hero.photoAlt": "Retrato de Enzo Nascimento",
    "hero.scrollCue": "Rolar para a próxima seção",
    "roles": [
      "Front-End Developer",
      "Web Developer",
      "PHP Developer",
      "Full Stack em evolução",
    ],

    // Sobre
    "about.eyebrow": "Sobre mim",
    "about.title": 'Iniciante em dev &amp; <span>cheio de vontade</span>',
    "about.photoAlt": "Enzo programando no computador",
    "about.badge": "anos de<br />idade",
    "about.p1":
      "Comecei a programar quando entrei como <strong>Jovem Aprendiz</strong> na área de T.I. da <strong>Gazin Tech</strong>. Foi lá que descobri que gostava mesmo disso — e desde então não parei mais de aprender.",
    "about.p2":
      "Hoje divido meu tempo entre estudar, praticar e construir projetos reais. Cada linha de código é uma chance de melhorar um pouco mais.",
    "about.quote":
      "“Programar é a arte de resolver problemas — e eu curto cada <strong>desafio</strong>.”",
    "about.card1t": "Paraná",
    "about.card1s": "Brasil",
    "about.card2t": "Jovem Aprendiz",
    "about.card2s": "Área de T.I.",
    "about.card3t": "Gazin Tech",
    "about.card3s": "Onde tudo começou",
    "about.card4t": "Dev Web",
    "about.card4s": "Front &amp; Back",

    // Jornada
    "journey.eyebrow": "Evolução",
    "journey.title": "Minha <span>jornada</span>",
    "journey.subtitle":
      "Os cursos que fiz e os marcos do caminho — do primeiro <code>&lt;html&gt;</code> até os projetos que construo hoje. Use as setas ou arraste para explorar.",
    "journey.prev": "Etapa anterior",
    "journey.next": "Próxima etapa",
    "journey.course": "Curso",
    "journey.milestone": "Marco",
    "journey.ongoing": "Em andamento",
    // Área dos marcos (rodapé do card)
    "area.career": "Carreira",
    "area.programming": "Programação",
    "j1t": "Entrei na Gazin",
    "j1d": "Entrei como jovem aprendiz na Gazin Tech, onde passei a viver de perto a rotina de um time de tecnologia.",
    "j2t": "O início",
    "j2d": "Dei os primeiros passos na programação: lógica, curiosidade e a vontade de entender como a web funciona.",
    "j3d": "Aprendi a estruturar páginas com HTML semântico e a estilizá-las com CSS.",
    "j4d": "Dei vida às páginas com interatividade e lógica.",
    "j5d": "Aprofundei no JavaScript moderno e na orientação a objetos.",
    "j6d": "Passei a montar layouts responsivos bem mais rápido com o grid e os componentes prontos do Bootstrap.",
    "j7d": "Adotei o utility-first: estilizo direto no HTML, com mais agilidade e um visual consistente.",
    "j8d": "Comecei no back-end com PHP e aprendi a modelar e consultar bancos de dados.",
    "j9t": "Primeiro CRUD",
    "j9d": "Juntei PHP e MySQL no meu primeiro sistema completo: cadastrar, listar, editar e excluir dados de verdade.",
    "j10d": "Comecei a construir interfaces com componentes reutilizáveis, estado e uma organização bem mais limpa.",
    "j11d": "Evoluí no back-end com um framework PHP robusto.",
    "j12d": "Aprendi a containerizar aplicações e padronizar ambientes.",
    "j13year": "Hoje",
    "j13t": "Continuo evoluindo",
    "j13d": "Sigo estudando e colocando tudo em prática em novos projetos — sempre com a próxima tecnologia na mira.",

    // Projetos
    "projects.eyebrow": "Portfólio",
    "projects.title": "Meus <span>projetos</span>",
    "projects.subtitle":
      "Cada projeto abaixo me ensinou algo novo e me ajudou a evoluir um pouco mais como desenvolvedor.",
    "proj.badge": "Um Projeto LZdev",
    "status.dev": "Em desenvolvimento",
    "proj.time.desc":
      "Site de hora certa com cronômetro, temporizador, calendário e fusos horários.",
    "proj.lzdev.desc":
      "Site oficial da LZdev, marca que cria sites e sistemas web sob medida.",
    "proj.fileosophy.desc":
      "Mais de 70 ferramentas para converter, comprimir e editar arquivos direto no navegador.",
    "proj.soon.name": "Novo projeto chegando…",
    "proj.soon.desc":
      "Estou construindo algo novo agora mesmo. Em breve mais um projeto aparece por aqui — fica de olho! 🚀",
    "tag.soon": "Em breve",
    "btn.viewProject": "Ver Projeto",
    "btn.soon": "Em breve",

    // Skills
    "skills.eyebrow": "Habilidades",
    "skills.title": "Minhas <span>tecnologias</span>",
    "skills.subtitle":
      "Organizadas pelo papel que cada uma cumpre no meu trabalho — com destaque para as que já usei em projetos publicados.",
    "skills.coreT": "Stack principal",
    "skills.coreS": "Tecnologias que já usei nos projetos publicados.",
    "skills.coreLink": "Ver projetos",
    "skills.langsT": "Linguagens",
    "skills.langsS": "A base de tudo que construo",
    "skills.feT": "Front-end",
    "skills.feS": "Interfaces e estilização",
    "skills.beT": "Back-end",
    "skills.beS": "Lógica do lado do servidor",
    "skills.dbT": "Banco de dados",
    "skills.dbS": "Onde os dados vivem",
    "skills.toolsT": "Ferramentas",
    "skills.toolsS": "Meu dia a dia de trabalho",

    // Contato
    "contact.eyebrow": "Contato",
    "contact.title": "Vamos <span>conversar</span>",
    "contact.subtitle":
      "Quer falar comigo? Escolha o canal que preferir — costumo responder bem rápido!",
    "contact.location": "Paraná, Brasil",
    "contact.waDesc": "Conversa rápida e direta",
    "contact.ghDesc": "Código dos meus projetos",
    "contact.mailDesc": "Propostas e oportunidades",
    "contact.waCta": "Chamar agora",
    "contact.ghCta": "Ver perfil",
    "contact.mailCta": "Enviar e-mail",

    // Footer
    "footer.copy": "Todos os direitos reservados.",
  },

  /* -------------------------------------------------- EN */
  en: {
    "meta.title": "Enzo Nascimento — Front-End & Back-End Web Developer",

    "skip": "Skip to content",
    "preloader.aria": "Loading",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.journey": "Journey",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "tt.color": "Accent color",
    "tt.theme": "Light/dark theme",
    "tt.lang": "Language",
    "aria.color": "Choose accent color",
    "aria.theme": "Toggle light and dark theme",
    "aria.lang": "Choose language",
    "color.title": "Accent color",
    "lang.title": "Language",

    // Hero
    "hero.title": "Hi, I'm <span class=\"hero__name\">Enzo</span>",
    "hero.desc":
      "A 15-year-old junior web developer passionate about turning ideas into digital experiences. I build clean, responsive interfaces — one line of code at a time.",
    "hero.btnProjects": "View Projects",
    "hero.btnContact": "Contact",
    "hero.photoAlt": "Portrait of Enzo Nascimento",
    "hero.scrollCue": "Scroll to the next section",
    "roles": [
      "Front-End Developer",
      "Web Developer",
      "PHP Developer",
      "Full Stack in progress",
    ],

    // About
    "about.eyebrow": "About me",
    "about.title": "New to dev &amp; <span>full of drive</span>",
    "about.photoAlt": "Enzo coding at the computer",
    "about.badge": "years<br />old",
    "about.p1":
      "I started coding when I joined the IT team at <strong>Gazin Tech</strong> as a <strong>Young Apprentice</strong>. That's where I found out I really enjoyed it — and I haven't stopped learning since.",
    "about.p2":
      "Today I split my time between studying, practicing and building real projects. Every line of code is a chance to get a little bit better.",
    "about.quote":
      "“Programming is the art of solving problems — and I enjoy every <strong>challenge</strong>.”",
    "about.card1t": "Paraná",
    "about.card1s": "Brazil",
    "about.card2t": "Young Apprentice",
    "about.card2s": "IT department",
    "about.card3t": "Gazin Tech",
    "about.card3s": "Where it all began",
    "about.card4t": "Web Dev",
    "about.card4s": "Front &amp; Back",

    // Journey
    "journey.eyebrow": "Evolution",
    "journey.title": "My <span>journey</span>",
    "journey.subtitle":
      "The courses I've taken and the milestones along the way — from my first <code>&lt;html&gt;</code> to the projects I build today. Use the arrows or drag to explore.",
    "journey.prev": "Previous step",
    "journey.next": "Next step",
    "journey.course": "Course",
    "journey.milestone": "Milestone",
    "journey.ongoing": "In progress",
    // Área dos marcos (rodapé do card)
    "area.career": "Career",
    "area.programming": "Programming",
    "j1t": "Joined Gazin",
    "j1d": "Joined Gazin Tech as a young apprentice and got to experience a tech team's day-to-day up close.",
    "j2t": "The beginning",
    "j2d": "Took my first steps in programming: logic, curiosity and the urge to understand how the web works.",
    "j3d": "Learned to structure pages with semantic HTML and style them with CSS.",
    "j4d": "Brought pages to life with interactivity and logic.",
    "j5d": "Went deeper into modern JavaScript and object-oriented programming.",
    "j6d": "Started building responsive layouts much faster with Bootstrap's grid and ready-made components.",
    "j7d": "Adopted utility-first: I style right in the HTML, faster and with a consistent look.",
    "j8d": "Got into the back-end with PHP and learned to model and query databases.",
    "j9t": "First CRUD",
    "j9d": "Combined PHP and MySQL in my first complete system: creating, listing, editing and deleting real data.",
    "j10d": "Started building interfaces with reusable components, state and a much cleaner structure.",
    "j11d": "Leveled up on the back-end with a robust PHP framework.",
    "j12d": "Learned to containerize apps and standardize environments.",
    "j13year": "Today",
    "j13t": "Still evolving",
    "j13d": "Still studying and putting it all into practice in new projects — always with the next technology in sight.",

    // Projects
    "projects.eyebrow": "Portfolio",
    "projects.title": "My <span>projects</span>",
    "projects.subtitle":
      "Each project below taught me something new and helped me grow a little more as a developer.",
    "proj.badge": "An LZdev Project",
    "status.dev": "In development",
    "proj.time.desc":
      "Accurate time website with a stopwatch, timer, calendar and time zones.",
    "proj.lzdev.desc":
      "Official website of LZdev, a brand that builds custom websites and web systems.",
    "proj.fileosophy.desc":
      "Over 70 tools to convert, compress and edit files right in the browser.",
    "proj.soon.name": "New project coming soon…",
    "proj.soon.desc":
      "I'm building something new right now. Another project will show up here soon — stay tuned! 🚀",
    "tag.soon": "Soon",
    "btn.viewProject": "View Project",
    "btn.soon": "Soon",

    // Skills
    "skills.eyebrow": "Skills",
    "skills.title": "My <span>technologies</span>",
    "skills.subtitle":
      "Organized by the role each one plays in my work — highlighting the ones I've already used in published projects.",
    "skills.coreT": "Core stack",
    "skills.coreS": "Technologies I've used in my published projects.",
    "skills.coreLink": "See projects",
    "skills.langsT": "Languages",
    "skills.langsS": "The foundation of everything I build",
    "skills.feT": "Front-end",
    "skills.feS": "Interfaces and styling",
    "skills.beT": "Back-end",
    "skills.beS": "Server-side logic",
    "skills.dbT": "Databases",
    "skills.dbS": "Where the data lives",
    "skills.toolsT": "Tools",
    "skills.toolsS": "My everyday workflow",

    // Contact
    "contact.eyebrow": "Contact",
    "contact.title": "Let's <span>talk</span>",
    "contact.subtitle":
      "Want to reach out? Pick whichever channel you prefer — I usually reply pretty fast!",
    "contact.location": "Paraná, Brazil",
    "contact.waDesc": "Quick, direct chat",
    "contact.ghDesc": "Code for my projects",
    "contact.mailDesc": "Proposals and opportunities",
    "contact.waCta": "Message now",
    "contact.ghCta": "View profile",
    "contact.mailCta": "Send email",

    // Footer
    "footer.copy": "All rights reserved.",
  },

  /* -------------------------------------------------- ES */
  es: {
    "meta.title": "Enzo Nascimento — Desarrollador Web Front-End & Back-End",

    "skip": "Saltar al contenido",
    "preloader.aria": "Cargando",

    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.journey": "Trayectoria",
    "nav.projects": "Proyectos",
    "nav.skills": "Skills",
    "nav.contact": "Contacto",

    "tt.color": "Color principal",
    "tt.theme": "Tema claro/oscuro",
    "tt.lang": "Idioma",
    "aria.color": "Elegir color principal",
    "aria.theme": "Alternar tema claro y oscuro",
    "aria.lang": "Elegir idioma",
    "color.title": "Color de acento",
    "lang.title": "Idioma",

    // Hero
    "hero.title": "Hola, soy <span class=\"hero__name\">Enzo</span>",
    "hero.desc":
      "Desarrollador web júnior de 15 años apasionado por convertir ideas en experiencias digitales. Construyo interfaces limpias y responsivas — una línea de código a la vez.",
    "hero.btnProjects": "Ver Proyectos",
    "hero.btnContact": "Contacto",
    "hero.photoAlt": "Retrato de Enzo Nascimento",
    "hero.scrollCue": "Desplazarse a la siguiente sección",
    "roles": [
      "Front-End Developer",
      "Web Developer",
      "PHP Developer",
      "Full Stack en evolución",
    ],

    // Sobre
    "about.eyebrow": "Sobre mí",
    "about.title": "Principiante en dev &amp; <span>con muchas ganas</span>",
    "about.photoAlt": "Enzo programando en la computadora",
    "about.badge": "años de<br />edad",
    "about.p1":
      "Empecé a programar cuando entré como <strong>Joven Aprendiz</strong> en el área de T.I. de <strong>Gazin Tech</strong>. Fue ahí donde descubrí que de verdad me gustaba — y desde entonces no paré de aprender.",
    "about.p2":
      "Hoy reparto mi tiempo entre estudiar, practicar y construir proyectos reales. Cada línea de código es una oportunidad para mejorar un poco más.",
    "about.quote":
      "“Programar es el arte de resolver problemas — y disfruto cada <strong>desafío</strong>.”",
    "about.card1t": "Paraná",
    "about.card1s": "Brasil",
    "about.card2t": "Joven Aprendiz",
    "about.card2s": "Área de T.I.",
    "about.card3t": "Gazin Tech",
    "about.card3s": "Donde todo empezó",
    "about.card4t": "Dev Web",
    "about.card4s": "Front &amp; Back",

    // Trayectoria
    "journey.eyebrow": "Evolución",
    "journey.title": "Mi <span>trayectoria</span>",
    "journey.subtitle":
      "Los cursos que hice y los hitos del camino — desde mi primer <code>&lt;html&gt;</code> hasta los proyectos que construyo hoy. Usa las flechas o arrastra para explorar.",
    "journey.prev": "Etapa anterior",
    "journey.next": "Siguiente etapa",
    "journey.course": "Curso",
    "journey.milestone": "Hito",
    "journey.ongoing": "En progreso",
    // Área dos marcos (rodapé do card)
    "area.career": "Carrera",
    "area.programming": "Programación",
    "j1t": "Entré en Gazin",
    "j1d": "Entré como joven aprendiz en Gazin Tech, donde empecé a vivir de cerca el día a día de un equipo de tecnología.",
    "j2t": "El comienzo",
    "j2d": "Di mis primeros pasos en la programación: lógica, curiosidad y ganas de entender cómo funciona la web.",
    "j3d": "Aprendí a estructurar páginas con HTML semántico y a estilizarlas con CSS.",
    "j4d": "Di vida a las páginas con interactividad y lógica.",
    "j5d": "Profundicé en JavaScript moderno y en la orientación a objetos.",
    "j6d": "Empecé a montar diseños responsivos mucho más rápido con el grid y los componentes listos de Bootstrap.",
    "j7d": "Adopté el utility-first: estilizo directo en el HTML, con más agilidad y un estilo consistente.",
    "j8d": "Empecé en el back-end con PHP y aprendí a modelar y consultar bases de datos.",
    "j9t": "Primer CRUD",
    "j9d": "Uní PHP y MySQL en mi primer sistema completo: registrar, listar, editar y eliminar datos reales.",
    "j10d": "Empecé a construir interfaces con componentes reutilizables, estado y una organización mucho más limpia.",
    "j11d": "Evolucioné en el back-end con un framework PHP robusto.",
    "j12d": "Aprendí a contenerizar aplicaciones y estandarizar entornos.",
    "j13year": "Hoy",
    "j13t": "Sigo evolucionando",
    "j13d": "Sigo estudiando y poniendo todo en práctica en nuevos proyectos — siempre con la próxima tecnología en la mira.",

    // Proyectos
    "projects.eyebrow": "Portafolio",
    "projects.title": "Mis <span>proyectos</span>",
    "projects.subtitle":
      "Cada proyecto de abajo me enseñó algo nuevo y me ayudó a crecer un poco más como desarrollador.",
    "proj.badge": "Un Proyecto LZdev",
    "status.dev": "En desarrollo",
    "proj.time.desc":
      "Sitio de hora exacta con cronómetro, temporizador, calendario y husos horarios.",
    "proj.lzdev.desc":
      "Sitio oficial de LZdev, marca que crea sitios y sistemas web a medida.",
    "proj.fileosophy.desc":
      "Más de 70 herramientas para convertir, comprimir y editar archivos directamente en el navegador.",
    "proj.soon.name": "Nuevo proyecto en camino…",
    "proj.soon.desc":
      "Estoy construyendo algo nuevo ahora mismo. Pronto aparecerá otro proyecto por aquí — ¡mantente atento! 🚀",
    "tag.soon": "Pronto",
    "btn.viewProject": "Ver Proyecto",
    "btn.soon": "Pronto",

    // Skills
    "skills.eyebrow": "Habilidades",
    "skills.title": "Mis <span>tecnologías</span>",
    "skills.subtitle":
      "Organizadas según el papel que cumple cada una en mi trabajo — destacando las que ya usé en proyectos publicados.",
    "skills.coreT": "Stack principal",
    "skills.coreS": "Tecnologías que ya usé en mis proyectos publicados.",
    "skills.coreLink": "Ver proyectos",
    "skills.langsT": "Lenguajes",
    "skills.langsS": "La base de todo lo que construyo",
    "skills.feT": "Front-end",
    "skills.feS": "Interfaces y estilos",
    "skills.beT": "Back-end",
    "skills.beS": "Lógica del lado del servidor",
    "skills.dbT": "Bases de datos",
    "skills.dbS": "Donde viven los datos",
    "skills.toolsT": "Herramientas",
    "skills.toolsS": "Mi día a día de trabajo",

    // Contacto
    "contact.eyebrow": "Contacto",
    "contact.title": "Vamos a <span>hablar</span>",
    "contact.subtitle":
      "¿Quieres hablar conmigo? Elige el canal que prefieras — ¡suelo responder bastante rápido!",
    "contact.location": "Paraná, Brasil",
    "contact.waDesc": "Conversación rápida y directa",
    "contact.ghDesc": "Código de mis proyectos",
    "contact.mailDesc": "Propuestas y oportunidades",
    "contact.waCta": "Escribir ahora",
    "contact.ghCta": "Ver perfil",
    "contact.mailCta": "Enviar correo",

    // Footer
    "footer.copy": "Todos los derechos reservados.",
  },
};

/** Rótulos curtos exibidos no botão da navbar. */
const LANG_LABEL = { pt: "PT", en: "EN", es: "ES" };

/** Bandeira (imagem) de cada idioma, exibida no botão da navbar.
   Usamos imagens locais em vez de emoji porque o Windows não renderiza
   as bandeiras de emoji (mostra apenas as letras do país). */
const LANG_FLAG = {
  pt: '<img src="assets/images/flags/br.png" srcset="assets/images/flags/br@2x.png 2x" alt="" width="20" height="14" />',
  en: '<img src="assets/images/flags/us.png" srcset="assets/images/flags/us@2x.png 2x" alt="" width="20" height="14" />',
  es: '<img src="assets/images/flags/es.png" srcset="assets/images/flags/es@2x.png 2x" alt="" width="20" height="14" />',
};

let currentLang = DEFAULT_LANG;

/** Lê o idioma salvo (ou o padrão). */
function readSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {
    /* ignora */
  }
  return DEFAULT_LANG;
}

/** Idioma ativo no momento. */
export function getLang() {
  return currentLang;
}

/** Lista de "roles" (efeito de digitação) do idioma atual. */
export function getRoles() {
  return translations[currentLang]?.roles || translations[DEFAULT_LANG].roles;
}

/* ── Aplica as traduções no DOM ──────────────────── */
function applyLang(lang) {
  const dict = translations[lang] || translations[DEFAULT_LANG];
  currentLang = lang;

  root.setAttribute("lang", LOCALES[lang] || "pt-BR");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const v = dict[el.dataset.i18nHtml];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-tooltip]").forEach((el) => {
    const v = dict[el.dataset.i18nTooltip];
    if (v != null) el.setAttribute("data-tooltip", v);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const v = dict[el.dataset.i18nAria];
    if (v != null) el.setAttribute("aria-label", v);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const v = dict[el.dataset.i18nAlt];
    if (v != null) el.setAttribute("alt", v);
  });

  // Título da aba (SEO)
  const metaTitle = dict["meta.title"];
  if (metaTitle) document.title = metaTitle;

  updateLangUI(lang);

  // Avisa outros módulos (ex.: o efeito de digitação do hero).
  document.dispatchEvent(
    new CustomEvent("languagechange", { detail: { lang } })
  );
}

/** Persiste a escolha (tolerante a storage indisponível). */
function save(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignora */
  }
}

/** Troca de idioma (aplica + persiste). */
export function setLang(lang) {
  if (!translations[lang] || lang === currentLang) {
    if (translations[lang]) applyLang(lang); // reaplica se for o mesmo
    return;
  }
  applyLang(lang);
  save(lang);
}

/* ── Estado visual do seletor ────────────────────── */
function updateLangUI(lang) {
  const current = document.getElementById("langCurrent");
  if (current) current.textContent = LANG_LABEL[lang] || "PT";

  const flag = document.getElementById("langFlag");
  if (flag) flag.innerHTML = LANG_FLAG[lang] || LANG_FLAG.pt;

  document.querySelectorAll(".lang-option").forEach((opt) => {
    const active = opt.dataset.lang === lang;
    opt.classList.toggle("is-active", active);
    opt.setAttribute("aria-checked", String(active));
  });
}

/* ── Popover do seletor (abre/fecha) ─────────────── */
function initLangPopover() {
  const wrap = document.querySelector(".lang-switch");
  const btn = document.getElementById("langBtn");
  if (!wrap || !btn) return;

  const close = () => {
    wrap.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = wrap.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });

  wrap.querySelectorAll(".lang-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      setLang(opt.dataset.lang);
      close();
    });
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* ── Inicialização ───────────────────────────────── */
export function initI18n() {
  currentLang = readSavedLang();
  applyLang(currentLang);
  initLangPopover();
}
