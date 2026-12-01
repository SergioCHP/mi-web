/* =========================================================
   script.js — Portada (index) y juegos.html
   Idioma ES/VA, typewriter, GitHub en vivo, reveal, spotlight,
   tilt 3D, filtros de proyectos, formulario Supabase, tiempo,
   buscador de videojuegos (IGDB) y carrusel del hero.
   El tema y el acento están en js/theme.js.
   ========================================================= */

(function () {
  const root = document.documentElement;
  const yearElement = document.getElementById("year");

  root.classList.add("js");

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Año dinámico ---------- */
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* Tema y acento: los gestiona js/theme.js (compartido por todas las páginas) */

  /* =========================================================
     Selector de Idioma (ES / VA) Completo
     ========================================================= */
  const langButton = document.getElementById("langToggle");
  let currentLang = "es";

  try {
    const savedLang = localStorage.getItem("sergio-lang");
    if (savedLang === "es" || savedLang === "va") {
      currentLang = savedLang;
    }
  } catch (e) {}

  const translations = {
    es: {
      btnLabel: "VA",
      btnTitle: "Canviar a valencià",
      nav: ["Sobre mí", "Trayectoria", "Intereses", "Proyectos", "Contacto"],
      status: "Disponible para nuevos retos & proyectos",
      heroText:
        "Estudio 1º de DAM en el IES Simarro. Aprendo programando: cada proyecto es una excusa para probar algo nuevo y hacer que se vea y funcione bien.",

      // Frases del typewriter
      typePhrases: [
        "Construyo universos interactivos desde cero.",
        "Estudiante de 1º DAM en el IES Simarro.",
        "Del código nacen proyectos funcionales y limpios.",
        "Gamer, lector y futuro desarrollador de software."
      ],
      gamesHeaderTitle: "Mis juegos favoritos",
      gamesHeaderDesc:
        "Gira el carrusel y toca una tarjeta para ver más detalles.",
      buscadorTitle: "Buscador de videojuegos",
      buscadorIntro:
        "Busca un título y pulsa un resultado para ver portada, tráiler, capturas, duración y juegos parecidos. Datos de IGDB.",
      buscadorBtn: "Buscar",
      igdbFooter: "Datos de juegos: IGDB",
      flipHint: "Voltear",
      gameCards: [
        {
          platform: "Saga · JRPG",
          desc: "Magia, cristales y revoluciones. Una franquicia que redefine el espectáculo visual, las bandas sonoras orquestales y las historias memorables en cada entrega."
        },
        {
          platform: "Saga · Stealth / Acción",
          desc: "La obra cumbre del espionaje táctico. Una narrativa compleja, reflexiva y antibélica que rompió la cuarta pared y transformó la industria."
        },
        {
          platform: "Saga · Acción / Aventura",
          desc: "De la cólera mitológica en Grecia a la madurez y la paternidad en tierras nórdicas. Un combate contundente con una dirección artística monumental."
        },
        {
          platform: "Saga · Survival Horror",
          desc: "Pionero indiscutible del terror interactivo. Gestión estricta de inventario, puzles legendarios y tensión constante ante amenazas biológicas."
        },
        {
          platform: "Saga · Narrativa / Acción",
          desc: "Un viaje desgarrador sobre el apego, el duelo y los límites morales. Narrativa cinematográfica con una ambientación postapocalíptica sobrecogedora."
        },
        {
          platform: "Saga · Aventura / Rol",
          desc: "La máxima expresión de la aventura. Un sentido del descubrimiento inigualable, puzles ingeniosos y un diseño de mundo que ha dictado las reglas de la industria."
        },
        {
          platform: "Saga · RPG de Fantasía",
          desc: "Un mundo de fantasía oscura y madura donde los monstruos a menudo son humanos. Decisiones con peso real que te atrapan en una red de moralidad gris."
        },
        {
          platform: "Saga · Mundo Abierto / Western",
          desc: "El ocaso del Salvaje Oeste plasmado con un nivel de detalle obsesivo. Una obra maestra melancólica sobre la lealtad, el honor y el fin de una era."
        }
      ],

      // Sección Sobre mí
      sobreMiTitle: "Sobre mí",
      sobreMiSub: "Perfil personal, académico y motivación principal.",
      aboutPs: [
        "Soy Sergio Chorques y estudio 1º de DAM en el IES Simarro.",
        "Antes hice SMR y me saqué algunos certificados de Cisco, pero lo que de verdad me gusta es programar, así que decidí dar el salto.",
        "Lo que más me engancha es ver cómo algo que empieza en un archivo vacío acaba siendo una herramienta o un pequeño mundo con el que puedes interactuar. Esta web es mi campo de pruebas: aquí voy subiendo lo que aprendo."
      ],

      // Sección Trayectoria (Lo que he hecho)
      trayectoriaTitle: "Lo que he hecho",
      trayectoriaSub: "Experiencias recientes, formación previa e hitos personales.",
      trayectoriaCards: [
        {
          title: "Formación Base",
          desc: "Módulo de Grado Medio de SMR (Sistemas Microinformáticos y Redes) completado con éxito."
        },
        {
          title: "Reto Programación",
          desc: "Salto a 1º DAM orientado al dominio de desarrollo en lenguajes estructurados y POO."
        },
        {
          title: "Certificaciones Cisco",
          desc: "Credenciales oficiales obtenidas a través de Cisco Networking Academy:"
        },
        {
          title: "Desconexión",
          desc: "Este verano lo he pasado entre una casa de campo en Enguera y un viaje en familia a El Puerto de Santa María (Cádiz) para recargar energía."
        }
      ],

      // Sección Intereses (Me gusta)
      interesesTitle: "Me gusta",
      gamingCta: "¡Pulsa aquí para superar el reto y ver mis favoritos! ➔",
      interesesSub: "Aficiones, entretenimiento y áreas de inspiración.",
      interesesCards: [
        {
          title: "Videojuegos",
          desc: "Juego en todas las consolas, de Nintendo a Xbox, pero mi favorita es la PS5. Lo que más me engancha es una buena historia, y si además tiene unos gráficos bonitos, mejor."
        },
        {
          title: "Cine & Anime",
          desc: "Me quedo con la épica y la ciencia ficción, como El señor de los anillos o Matrix. En anime disfruto tanto de clásicos como Dragon Ball Z como de las series más actuales."
        },
        {
          title: "Lectura",
          desc: "Leo cuando me queda tiempo, sobre todo fantasía y ciencia ficción. También cómics de superhéroes de Marvel y DC, y algo de manga."
        }
      ],

      // Sección Proyectos
      proyectosTitle: "Proyectos",
      proyectosSub:
        "Prácticas, experimentos y aplicaciones donde aplico código real y diseño de interfaces.",
      filterAll: "Todos",
      projectCards: [
        {
          desc: "Portal personal con soporte para temas dinámicos, microinteracciones reactivas y accesibilidad integrada.",
          link: "Ver código",
          aria: "Ver código del proyecto Mi web personal",
          caseLink: "Caso de estudio"
        },
        {
          desc: "Combate por turnos con barra ATB en Canvas, inspirado en Final Fantasy VII. Reescrito en 29 módulos ES por capas y probado con simulaciones en Node.",
          link: "Jugar",
          aria: "Jugar al minijuego JRPG",
          caseLink: "Caso de estudio"
        },
        {
          desc: "Mi biblioteca en el móvil: los libros se ven en una estantería con lomos, baldas, temas y adornos. Busca por título o ISBN, escanea el código de barras y lleva rachas, retos y notas. Sin cuenta: todo se guarda en el móvil.",
          link: "Ver capturas",
          aria: "Ver capturas de la app Páginas"
        },
        {
          desc: "Caja de herramientas de terminal con más de 40 órdenes en castellano: ordenar Descargas, renombrar fotos, convertir archivos, calcular subredes, repasar con tarjetas… Siempre enseña lo que va a hacer, pregunta y se puede deshacer.",
          link: "Ver código",
          aria: "Ver código del proyecto Navaja"
        },
        {
          desc: "Página web temática desarrollada con WordPress. Un proyecto del año pasado centrado en el diseño, personalización y gestión de contenidos.",
          link: "Visitar web",
          aria: "Visitar la web de El Señor de los Anillos"
        }
      ],

      // Sección Contacto + Modal
      contactTitle: "Contacto",
      contactSub:
        "¿Interesado en hablar sobre desarrollo de software, proyectos o colaborar? Escríbeme.",
      contactAddress:
        "Abierto a consultas académicas, proyectos compartidos y conexiones profesionales.",
      contactSend: "Enviar Correo",
      contactCallBtn: "¿Te llamo?",
      modalKicker: "Contacto directo",
      modalTitle: "¿Te llamo?",
      modalLead:
        "Déjame tus datos y te llamo cuando te venga bien. Sin compromiso.",
      modalName: "Nombre",
      modalNamePh: "Tu nombre",
      modalEmail: "Email",
      modalPhone: "Teléfono",
      modalWhen: "¿Cuándo te va bien?",
      modalWhenDefault: "Elige una franja",
      modalWhenOpts: [
        "Mañanas (9–13h)",
        "Mediodía (13–16h)",
        "Tardes (16–20h)",
        "Da igual, cuando puedas"
      ],
      modalMsg: "¿Sobre qué?",
      modalMsgOpt: "(opcional)",
      modalMsgPh: "Proyecto, práctica, colaboración…",
      modalSubmit: "Enviar solicitud",
      modalPrivacy:
        '<strong>Tus datos, en corto:</strong> los trato yo, Sergio Chorques, solo para llamarte o contestarte, porque me lo pides al enviar el formulario. No los cedo a nadie y los borro como máximo a los 6 meses. Puedes pedir verlos, corregirlos o borrarlos en <a href="mailto:serchoper@alu.edu.gva.es">serchoper@alu.edu.gva.es</a>. <a href="privacidad.html" target="_blank" rel="noopener">Política de privacidad<span class="sr-only"> (se abre en una pestaña nueva)</span></a>.',
      footerPrivacy: "Privacidad",
      modalSuccessTitle: "¡Solicitud enviada!",
      modalSuccessDesc: "Te llamaré muy pronto.",

      // GitHub Widget
      ghTitle: "Actividad en GitHub",
      ghBadgeLive: "API GitHub · En vivo",
      ghBadgeOffline: "Desconectado",
      ghReposLabel: "Repos",
      ghFollowersLabel: "Seguidores",
      ghSinceLabel: "En GitHub desde",
      ghUpdatedLabel: "Act",
      ghCodeLabel: "Código",
      ghDefaultBio: "Perfil de GitHub activo con {n} repositorios públicos.",
      ghError: "No se pudieron sincronizar los datos de GitHub en este momento."
    },
    va: {
      btnLabel: "ES",
      btnTitle: "Cambiar a castellano",
      nav: ["Sobre mi", "Trajectòria", "Interessos", "Projectes", "Contacte"],
      status: "Disponible per a nous reptes & projectes",
      heroText:
        "Estudie 1r de DAM a l'IES Simarro. Aprenc programant: cada projecte és una excusa per a provar alguna cosa nova i fer que es veja i funcione bé.",

      // Frases del typewriter
      typePhrases: [
        "Construïsc universos interactius des de zero.",
        "Estudiant de 1r DAM a l'IES Simarro.",
        "Del codi naixen projectes funcionals i nets.",
        "Gamer, lector i futur desenvolupador de programari."
      ],
      gamesHeaderTitle: "Els meus jocs favorits",
      gamesHeaderDesc:
        "Gira el carrusel i toca una targeta per a veure més detalls.",
      buscadorTitle: "Cercador de videojocs",
      buscadorIntro:
        "Busca un títol i polsa un resultat per a veure portada, tràiler, captures, durada i jocs semblants. Dades d'IGDB.",
      buscadorBtn: "Cercar",
      igdbFooter: "Dades de jocs: IGDB",
      flipHint: "Girar",
      gameCards: [
        {
          platform: "Saga · JRPG",
          desc: "Màgia, cristalls i revolucions. Una franquícia que redefinix l'espectacle visual, les bandes sonores orquestrals i les històries memorables en cada entrega."
        },
        {
          platform: "Saga · Sigil / Acció",
          desc: "L'obra cimera de l'espionatge tàctic. Una narrativa complexa, reflexiva i antibèl·lica que va trencar la quarta paret i va transformar la indústria."
        },
        {
          platform: "Saga · Acció / Aventura",
          desc: "De la còlera mitològica a Grècia a la maduresa i la paternitat en terres nòrdiques. Un combat contundent amb una direcció artística monumental."
        },
        {
          platform: "Saga · Survival Horror",
          desc: "Pioner indiscutible del terror interactiu. Gestió estricta d'inventari, puzles llegendaris i tensió constant davant d'amenaces biològiques."
        },
        {
          platform: "Saga · Narrativa / Acció",
          desc: "Un viatge punyent sobre l'aferrament, el dol i els límits morals. Narrativa cinematogràfica amb una ambientació postapocalíptica colpidora."
        },
        {
          platform: "Saga · Aventura / Rol",
          desc: "La màxima expressió de l'aventura. Un sentit de la descoberta inigualable, puzles enginyosos i un disseny de món que ha marcat les regles de la indústria."
        },
        {
          platform: "Saga · RPG de Fantasia",
          desc: "Un món de fantasia fosca i madura on els monstres sovint són humans. Decisions amb pes real que t'atrapen en una xarxa de moralitat grisa."
        },
        {
          platform: "Saga · Món Obert / Western",
          desc: "L'ocàs del Salvatge Oest plasmat amb un nivell de detall obsessiu. Una obra mestra melancòlica sobre la lleialtat, l'honor i la fi d'una era."
        }
      ],

      // Sección Sobre mi
      sobreMiTitle: "Sobre mi",
      sobreMiSub: "Perfil personal, acadèmic i motivació principal.",
      aboutPs: [
        "Sóc Sergio Chorques i estudie 1r de DAM a l'IES Simarro.",
        "Abans vaig fer SMR i em vaig traure alguns certificats de Cisco, però el que de veritat m'agrada és programar, així que vaig decidir fer el salt.",
        "El que més m'enganxa és veure com una cosa que comença en un arxiu buit acaba sent una ferramenta o un xicotet món amb què pots interactuar. Esta web és el meu camp de proves: ací vaig pujant el que aprenc."
      ],

      // Sección Trajectòria (El que he fet)
      trayectoriaTitle: "El que he fet",
      trayectoriaSub: "Experiències recents, formació prèvia i fites personals.",
      trayectoriaCards: [
        {
          title: "Formació Base",
          desc: "Mòdul de Grau Mitjà de SMR (Sistemes Microinformàtics i Xarxes) completat amb èxit."
        },
        {
          title: "Repte Programació",
          desc: "Salt a 1r DAM orientat al domini de desenvolupament en llenguatges estructurats i POO."
        },
        {
          title: "Certificacions Cisco",
          desc: "Credencials oficials obtingudes mitjançant Cisco Networking Academy:"
        },
        {
          title: "Desconnexió",
          desc: "Aquest estiu l'he passat entre una casa de camp a Enguera i un viatge en família a El Puerto de Santa María (Cadis) per a recarregar energia."
        }
      ],

      // Sección Interessos (M'agrada)
      interesesTitle: "M'agrada",
      gamingCta: "Prem ací per a superar el repte i veure els meus preferits! ➔",
      interesesSub: "Aficions, entreteniment i àrees d'inspiració.",
      interesesCards: [
        {
          title: "Videojocs",
          desc: "Jugue en totes les consoles, de Nintendo a Xbox, però la meua preferida és la PS5. El que més m'enganxa és una bona història, i si a més té uns gràfics bonics, millor."
        },
        {
          title: "Cinema & Anime",
          desc: "Em quede amb l'èpica i la ciència-ficció, com El senyor dels anells o Matrix. En anime gaudisc tant de clàssics com Dragon Ball Z com de les sèries més actuals."
        },
        {
          title: "Lectura",
          desc: "Llig quan em queda temps, sobretot fantasia i ciència-ficció. També còmics de superherois de Marvel i DC, i una mica de manga."
        }
      ],

      // Sección Projectes
      proyectosTitle: "Projectes",
      proyectosSub:
        "Pràctiques, experiments i aplicacions on aplique codi real i disseny d'interfícies.",
      filterAll: "Tots",
      projectCards: [
        {
          desc: "Portal personal amb suport per a temes dinàmics, microinteraccions reactives i accessibilitat integrada.",
          link: "Veure codi",
          aria: "Veure codi del projecte La meua web personal",
          caseLink: "Cas d'estudi"
        },
        {
          desc: "Combat per torns amb barra ATB en Canvas, inspirat en Final Fantasy VII. Reescrit en 29 mòduls ES per capes i provat amb simulacions en Node.",
          link: "Jugar",
          aria: "Jugar al minijoc JRPG",
          caseLink: "Cas d'estudi"
        },
        {
          desc: "La meua biblioteca al mòbil: els llibres es veuen en una prestatgeria amb lloms, prestatges, temes i adorns. Busca per títol o ISBN, escaneja el codi de barres i porta ratxes, reptes i notes. Sense compte: tot es guarda al mòbil.",
          link: "Veure captures",
          aria: "Veure captures de l'app Páginas"
        },
        {
          desc: "Caixa d'eines de terminal amb més de 40 ordres en castellà: ordenar Descàrregues, canviar el nom de fotos, convertir arxius, calcular subxarxes, repassar amb targetes… Sempre mostra el que farà, pregunta i es pot desfer.",
          link: "Veure codi",
          aria: "Veure codi del projecte Navaja"
        },
        {
          desc: "Pàgina web temàtica desenvolupada amb WordPress. Un projecte de l'any passat centrat en el disseny, personalització i gestió de continguts.",
          link: "Visitar web",
          aria: "Visitar la web d'El Senyor dels Anells"
        }
      ],

      // Sección Contacte + Modal
      contactTitle: "Contacte",
      contactSub:
        "Interessat en parlar sobre desenvolupament de programari, projectes o col·laborar? Escriu-me.",
      contactAddress:
        "Obert a consultes acadèmiques, projectes compartits i connexions professionals.",
      contactSend: "Enviar Correu",
      contactCallBtn: "Et cride?",
      modalKicker: "Contacte directe",
      modalTitle: "Et cride?",
      modalLead:
        "Deixa'm les teues dades i et cride quan et vinga bé. Sense compromís.",
      modalName: "Nom",
      modalNamePh: "El teu nom",
      modalEmail: "Correu electrònic",
      modalPhone: "Telèfon",
      modalWhen: "Quan et va bé?",
      modalWhenDefault: "Tria una franja",
      modalWhenOpts: [
        "Matins (9–13h)",
        "Migdia (13–16h)",
        "Vesprades (16–20h)",
        "Tant se val, quan pugues"
      ],
      modalMsg: "Sobre què?",
      modalMsgOpt: "(opcional)",
      modalMsgPh: "Projecte, pràctica, col·laboració…",
      modalSubmit: "Enviar sol·licitud",
      modalPrivacy:
        '<strong>Les teues dades, en breu:</strong> les tracte jo, Sergio Chorques, només per a cridar-te o contestar-te, perquè m\'ho demanes en enviar el formulari. No les cedisc a ningú i les esborre com a màxim als 6 mesos. Pots demanar veure-les, corregir-les o esborrar-les en <a href="mailto:serchoper@alu.edu.gva.es">serchoper@alu.edu.gva.es</a>. <a href="privacidad.html" target="_blank" rel="noopener">Política de privacitat<span class="sr-only"> (s\'obri en una pestanya nova)</span></a>.',
      footerPrivacy: "Privacitat",
      modalSuccessTitle: "Sol·licitud enviada!",
      modalSuccessDesc: "Et cridaré ben prompte.",

      // GitHub Widget
      ghTitle: "Activitat en GitHub",
      ghBadgeLive: "API GitHub · En viu",
      ghBadgeOffline: "Desconnectat",
      ghReposLabel: "Repos",
      ghFollowersLabel: "Seguidors",
      ghSinceLabel: "En GitHub des de",
      ghUpdatedLabel: "Act",
      ghCodeLabel: "Codi",
      ghDefaultBio: "Perfil de GitHub actiu amb {n} repositoris públics.",
      ghError: "No s'han pogut sincronitzar les dades de GitHub en este moment."
    }
  };

  let cachedGitHubData = null;

  function renderGitHubWidget() {
    const bioEl = document.getElementById("ghBio");
    const statsEl = document.getElementById("ghStats");
    const reposEl = document.getElementById("ghRepos");
    const badgeEl = document.getElementById("ghStatusBadge");
    const titleEl = document.querySelector(".github-header h3");

    if (!bioEl || !reposEl || !cachedGitHubData) return;

    const t = translations[currentLang] || translations.es;

    if (titleEl) titleEl.textContent = t.ghTitle;

    if (cachedGitHubData.error) {
      if (badgeEl) {
        badgeEl.textContent = t.ghBadgeOffline;
        badgeEl.style.color = "#ef4444";
      }
      bioEl.textContent = t.ghError;
      if (statsEl) statsEl.replaceChildren();
      reposEl.replaceChildren();
      return;
    }

    const { user, repos } = cachedGitHubData;

    if (badgeEl) {
      badgeEl.textContent = t.ghBadgeLive;
      badgeEl.style.color = "";
    }

    bioEl.textContent = user.bio ||
      (t.ghDefaultBio
        ? t.ghDefaultBio.replace("{n}", user.public_repos)
        : `Perfil con ${user.public_repos} repositorios.`);

    if (statsEl) {
      const stats = [
        [`📦 ${t.ghReposLabel}: `, user.public_repos],
        [`👥 ${t.ghFollowersLabel}: `, user.followers],
        [`📅 ${t.ghSinceLabel}: `, new Date(user.created_at).getFullYear()]
      ];

      statsEl.replaceChildren(...stats.map(([label, value]) => {
        const item = document.createElement("div");
        item.className = "gh-stat-item";
        item.append(document.createTextNode(label));

        const strong = document.createElement("strong");
        strong.textContent = String(value);
        item.append(strong);
        return item;
      }));
    }

    const locale = currentLang === "va" ? "ca-ES" : "es-ES";
    const developmentText = currentLang === "va"
      ? "Projecte en desenvolupament"
      : "Proyecto en desarrollo";

    reposEl.replaceChildren(...repos.map((repo) => {
      const card = document.createElement("a");
      card.href = `https://github.com/SergioCHP/${encodeURIComponent(repo.name)}`;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.className = "gh-repo-card";

      const details = document.createElement("div");
      const name = document.createElement("div");
      name.className = "gh-repo-name";
      name.append(document.createTextNode("📂 "));
      name.append(document.createTextNode(repo.name));

      const description = document.createElement("p");
      description.className = "gh-repo-desc";
      description.textContent = repo.description || developmentText;
      details.append(name, description);

      const footer = document.createElement("div");
      footer.className = "gh-repo-footer";
      const language = document.createElement("span");
      language.textContent = `🔹 ${repo.language || t.ghCodeLabel}`;
      const date = document.createElement("span");
      const pushedAt = new Date(repo.pushed_at);
      const formattedDate = Number.isNaN(pushedAt.getTime())
        ? ""
        : pushedAt.toLocaleDateString(locale, { month: "short", day: "numeric" });
      date.textContent = `${t.ghUpdatedLabel}: ${formattedDate}`;
      footer.append(language, date);

      card.append(details, footer);
      return card;
    }));
  }

  /* ---------- Typewriter multilenguaje ---------- */
  const typewriterCtrl = (function () {
    const textEl = document.getElementById("typeText");
    const srEl = document.getElementById("typeTextSr"); // versión para lectores de pantalla
    if (!textEl) return { restart: () => {} };

    let phrases = translations[currentLang].typePhrases;
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timerId = null;

    const typeSpeed = 50;
    const deleteSpeed = 25;
    const pauseEnd = 1600;
    const pauseStart = 400;

    function clearTimer() {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    }

    function tick() {
      const current = phrases[phraseIdx] || "";

      if (!deleting) {
        charIdx++;
        textEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          timerId = setTimeout(tick, pauseEnd);
          return;
        }
        timerId = setTimeout(tick, typeSpeed);
      } else {
        charIdx--;
        textEl.textContent = current.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          timerId = setTimeout(tick, pauseStart);
          return;
        }
        timerId = setTimeout(tick, deleteSpeed);
      }
    }

    function start() {
      clearTimer();
      phrases = translations[currentLang].typePhrases;
      if (srEl) srEl.textContent = phrases.join(" ");
      phraseIdx = 0;
      charIdx = 0;
      deleting = false;

      if (prefersReducedMotion) {
        textEl.textContent = phrases[0];
        return;
      }

      textEl.textContent = "";
      timerId = setTimeout(tick, 500);
    }

    // Arranque inicial
    start();

    return {
      restart: start
    };
  })();

  /* ---------- Aplicar idioma ---------- */
  const applyLanguage = (lang) => {
    const t = translations[lang];
    if (!t) return;

    root.setAttribute("lang", lang === "va" ? "ca-ES-valencia" : "es");

    // Botón de idioma
    if (langButton) {
      const langSpan = langButton.querySelector("span");
      if (langSpan) langSpan.textContent = t.btnLabel;
      langButton.setAttribute("title", t.btnTitle);
      langButton.setAttribute("aria-label", t.btnTitle);
    }

    // Navegación
    const navLinks = document.querySelectorAll(".nav-links a");
    t.nav.forEach((text, i) => {
      if (navLinks[i]) navLinks[i].textContent = text;
    });

    // Navegación en juegos.html
    const navHome = document.getElementById("navHome");
    const navReplay = document.getElementById("navReplay");
    const navCine = document.getElementById("navCine");
    if (navHome) navHome.textContent = lang === "va" ? "Inici" : "Inicio";
    if (navReplay) navReplay.textContent = lang === "va" ? "Jugar de nou" : "Jugar de nuevo";
    if (navCine) navCine.textContent = lang === "va" ? "Cinema & Anime" : "Cine & Anime";

    // Cabecera en juegos.html
    const gamesH2 = document.querySelector(".games-header h1");
    if (gamesH2) gamesH2.textContent = t.gamesHeaderTitle;

    const gamesP = document.querySelector(".games-header p");
    if (gamesP) gamesP.textContent = t.gamesHeaderDesc;

    // Buscador de videojuegos en juegos.html
    const buscadorTitleEl = document.getElementById("buscadorTitulo");
    if (buscadorTitleEl) buscadorTitleEl.textContent = t.buscadorTitle;

    const buscadorIntroEl = document.querySelector(".buscador__intro");
    if (buscadorIntroEl) buscadorIntroEl.textContent = t.buscadorIntro;

    const buscadorSubmitBtn = document.querySelector(".buscador__btn");
    if (buscadorSubmitBtn) buscadorSubmitBtn.textContent = t.buscadorBtn;

    // Enlace IGDB en footer de juegos.html
    const igdbFooterLink = document.querySelector('.contact-links a[href*="igdb.com"]');
    if (igdbFooterLink) igdbFooterLink.textContent = t.igdbFooter;

    // Traducir las tarjetas del carrusel en juegos.html
    const carouselCards = document.querySelectorAll(".carousel-card");
    if (carouselCards.length > 0 && t.gameCards) {
      carouselCards.forEach((card, idx) => {
        const cardData = t.gameCards[idx];
        if (!cardData) return;

        const platformEl = card.querySelector(".game-platform");
        const descEl = card.querySelector(".game-desc");

        if (platformEl) platformEl.textContent = cardData.platform;
        if (descEl) descEl.textContent = cardData.desc;
      });
    }

    // Traducir el texto de "Voltear" / "Girar"
    document.querySelectorAll(".flip-hint").forEach((hint) => {
      const svg = hint.querySelector("svg");
      hint.replaceChildren(svg, document.createTextNode(" " + (t.flipHint || "Voltear")));
    });

    // Hero & Status
    const statusText = document.querySelector(".status-pill span:last-child");
    if (statusText) statusText.textContent = t.status;

    const heroP = document.querySelector(".hero-text");
    if (heroP) heroP.textContent = t.heroText;

    // Sección: Sobre mí
    const smTitle = document.getElementById("sobre-mi-title");
    if (smTitle) {
      smTitle.textContent = t.sobreMiTitle;
      if (smTitle.nextElementSibling) {
        smTitle.nextElementSibling.textContent = t.sobreMiSub;
      }
    }

    const aboutPs = document.querySelectorAll(".about-card > p");
    t.aboutPs.forEach((text, idx) => {
      if (aboutPs[idx]) aboutPs[idx].textContent = text;
    });

    // Sección: Trayectoria (Lo que he hecho)
    const hechoTitle = document.getElementById("hecho-title");
    if (hechoTitle) {
      hechoTitle.textContent = t.trayectoriaTitle;
      if (hechoTitle.nextElementSibling) {
        hechoTitle.nextElementSibling.textContent = t.trayectoriaSub;
      }
    }

    const trayectoriaCards = document.querySelectorAll(
      "#lo-que-he-hecho .card"
    );
    t.trayectoriaCards.forEach((cardData, idx) => {
      const card = trayectoriaCards[idx];
      if (!card) return;

      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");

      if (h3) h3.textContent = cardData.title;
      if (p) p.textContent = cardData.desc;
    });

    // Sección: Intereses (Me gusta)
    const gustaTitle = document.getElementById("gusta-title");
    if (gustaTitle) {
      gustaTitle.textContent = t.interesesTitle;
      if (gustaTitle.nextElementSibling) {
        gustaTitle.nextElementSibling.textContent = t.interesesSub;
      }
    }

    const interesesCards = document.querySelectorAll("#me-gusta .card");
    t.interesesCards.forEach((cardData, idx) => {
      const card = interesesCards[idx];
      if (!card) return;

      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");

      if (h3) h3.textContent = cardData.title;
      if (p) p.textContent = cardData.desc;
    });

    const gamingCta = document.querySelector("#me-gusta .card-cta");
    if (gamingCta) gamingCta.textContent = t.gamingCta;

    // Sección: Proyectos
    const proyTitle = document.getElementById("proyectos-title");
    if (proyTitle) {
      proyTitle.textContent = t.proyectosTitle;
      if (proyTitle.nextElementSibling) {
        proyTitle.nextElementSibling.textContent = t.proyectosSub;
      }
    }

    const filterBtnAll = document.querySelector('.filter-btn[data-filter="all"]');
    if (filterBtnAll) filterBtnAll.textContent = t.filterAll;

    const projectCardsLang = document.querySelectorAll(".project-card");
    t.projectCards.forEach((cardData, idx) => {
      const card = projectCardsLang[idx];
      if (!card) return;

      const pDesc = card.querySelector(".project-desc");
      const aLink = card.querySelector(".project-link");

      if (pDesc) pDesc.textContent = cardData.desc;
      if (aLink) {
        aLink.textContent = cardData.link;
        if (cardData.aria) aLink.setAttribute("aria-label", cardData.aria);
      }
      const caseLink = card.querySelector(".project-link--case");
      if (caseLink && cardData.caseLink) caseLink.textContent = cardData.caseLink;
    });

    // Sección: Contacto y Footer
    const contactoTitle = document.getElementById("contacto-title");
    if (contactoTitle) {
      contactoTitle.textContent = t.contactTitle;
      if (contactoTitle.nextElementSibling) {
        contactoTitle.nextElementSibling.textContent = t.contactSub;
      }
    }

    const address = document.querySelector(".contact-address");
    if (address) address.textContent = t.contactAddress;

    const mailLink = document.querySelector('.contact-links a[href^="mailto:"]');
    if (mailLink) mailLink.textContent = t.contactSend;

    // Botón de llamada en footer
    const callBtnSpan = document.querySelector("#openCall span");
    if (callBtnSpan) callBtnSpan.textContent = t.contactCallBtn;

    // Elementos del Modal
    const modalKicker = document.querySelector(".modal__kicker");
    if (modalKicker) modalKicker.textContent = t.modalKicker;

    const modalTitle = document.getElementById("callTitle");
    if (modalTitle) modalTitle.textContent = t.modalTitle;

    const modalLead = document.querySelector(".modal__lead");
    if (modalLead) modalLead.textContent = t.modalLead;

    // Campos del formulario
    const nameLabel = document.querySelector('label[for="cf-name"]');
    if (nameLabel) nameLabel.textContent = t.modalName;
    const nameInput = document.getElementById("cf-name");
    if (nameInput) nameInput.placeholder = t.modalNamePh;

    const emailLabel = document.querySelector('label[for="cf-email"]');
    if (emailLabel) emailLabel.textContent = t.modalEmail;

    const phoneLabel = document.querySelector('label[for="cf-phone"]');
    if (phoneLabel) phoneLabel.textContent = t.modalPhone;

    const whenLabel = document.querySelector('label[for="cf-when"]');
    if (whenLabel) whenLabel.textContent = t.modalWhen;

    const whenSelect = document.getElementById("cf-when");
    if (whenSelect && whenSelect.options.length > 0) {
      // Resetear selección para que el placeholder se re-traduzca bien
      whenSelect.selectedIndex = 0;
      whenSelect.options[0].textContent = t.modalWhenDefault;
      t.modalWhenOpts.forEach((text, i) => {
        if (whenSelect.options[i + 1]) {
          whenSelect.options[i + 1].textContent = text;
        }
      });
    }

    const msgLabel = document.querySelector('label[for="cf-msg"]');
    if (msgLabel) {
      msgLabel.innerHTML = `${t.modalMsg} <span class="opt">${t.modalMsgOpt}</span>`;
    }
    const msgInput = document.getElementById("cf-msg");
    if (msgInput) msgInput.placeholder = t.modalMsgPh;

    const submitBtn = document.getElementById("callSubmit");
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.textContent = t.modalSubmit;
    }

    // Aviso de protección de datos (texto fijo nuestro, sin datos del usuario)
    const privacyNote = document.getElementById("callPrivacy");
    if (privacyNote) privacyNote.innerHTML = t.modalPrivacy;

    const privacyLink = document.querySelector(".copy__privacy");
    if (privacyLink) privacyLink.textContent = t.footerPrivacy;

    const successEl = document.getElementById("callSuccess");
    if (successEl) {
      const successP = successEl.querySelector("p");
      if (successP) {
        successP.innerHTML = `<strong>${t.modalSuccessTitle}</strong><br>${t.modalSuccessDesc}`;
      }
    }

    // Reiniciar typewriter con el nuevo idioma
    typewriterCtrl.restart();
    // Actualizar textos del widget de GitHub al cambiar de idioma
    if (typeof renderGitHubWidget === "function") {
      renderGitHubWidget();
    }
  };

  if (langButton) {
    langButton.addEventListener("click", () => {
      currentLang = currentLang === "es" ? "va" : "es";
      try {
        localStorage.setItem("sergio-lang", currentLang);
      } catch (e) {}
      applyLanguage(currentLang);
    });
  }

  try {
    applyLanguage(currentLang);
  } catch (e) {
    console.warn("No se pudo aplicar el idioma:", e);
  }

    (async function initGitHub() {
    if (!document.getElementById("ghBio") || !document.getElementById("ghRepos")) return;

    const username = "SergioCHP";
    const CACHE_KEY = "sergio-gh-cache";
    const CACHE_MS = 60 * 60 * 1000; // 1 hora: la API sin token solo permite 60 peticiones/hora

    let cache = null;
    try { cache = JSON.parse(localStorage.getItem(CACHE_KEY)); } catch (e) {}

    // Copia reciente → no se llama a la API
    if (cache && Date.now() - cache.t < CACHE_MS) {
      cachedGitHubData = { user: cache.user, repos: cache.repos };
      renderGitHubWidget();
      return;
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=3`)
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error("API GitHub");

      const user = await userRes.json();
      const repos = await reposRes.json();
      if (!Array.isArray(repos)) throw new Error("Repos no válidos");

      cachedGitHubData = { user, repos };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), user, repos }));
      } catch (e) {}
    } catch (error) {
      // Sin console.error: se usa la copia antigua si existe, o el aviso "Desconectado"
      cachedGitHubData = cache ? { user: cache.user, repos: cache.repos } : { error: true };
    }

    renderGitHubWidget();
  })();

  /* ---------- Reveal con IntersectionObserver ---------- */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Luz de Fondo Reactiva (Mouse Glow) ---------- */
  if (!prefersReducedMotion) {
    window.addEventListener("pointermove", (e) => {
      root.style.setProperty("--mouse-x", `${e.clientX}px`);
      root.style.setProperty("--mouse-y", `${e.clientY}px`);
    });
  }

  /* ---------- Efecto Spotlight en Tarjetas ---------- */
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--card-x", `${x}px`);
      card.style.setProperty("--card-y", `${y}px`);
    });
  });

  /* ---------- Filtro de Proyectos ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });

      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      projectCards.forEach((card) => {
        const categories = card.dataset.category || "";
        const isVisible = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !isVisible);
      });
    });
  });

  /* ---------- Tilt 3D sin retrasos ---------- */
  if (
    !prefersReducedMotion &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover)").matches
  ) {
    const tiltCards = document.querySelectorAll(".tilt");

    tiltCards.forEach((card) => {
      const reset = () => {
        card.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      };

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const strength = parseFloat(card.dataset.tiltStrength) || 1;
        const rotateX = (y / rect.height - 0.5) * -10 * strength;
        const rotateY = (x / rect.width - 0.5) * 12 * strength;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("mouseleave", reset);
    });
  }

  /* =========================================================
     Spy Scroll mejorado (indicador activo en el menú)
     ========================================================= */
  const navLinksList = document.querySelectorAll(".nav-links a");
  const trackedSections = document.querySelectorAll("section[id], footer[id]");

  if ("IntersectionObserver" in window && navLinksList.length > 0) {
    // Guardamos la sección visible más cercana al top para evitar parpadeos
    const visibleSections = new Map();

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id");
          if (entry.isIntersecting) {
            visibleSections.set(id, entry.boundingClientRect.top);
          } else {
            visibleSections.delete(id);
          }
        });

        if (visibleSections.size === 0) return;

        // Elegimos la sección más cercana al top (la primera visible)
        let closestId = null;
        let closestTop = Infinity;
        visibleSections.forEach((top, id) => {
          if (top < closestTop) {
            closestTop = top;
            closestId = id;
          }
        });

        if (!closestId) return;

        navLinksList.forEach((link) => {
          const href = link.getAttribute("href");
          if (href === `#${closestId}`) {
            link.classList.add("is-active");
          } else {
            link.classList.remove("is-active");
          }
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1]
      }
    );

    trackedSections.forEach((section) => spyObserver.observe(section));
  }

  /* ---------- Barra de progreso de scroll ---------- */
  const progressBar = document.getElementById("scrollProgressBar");

  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      progressBar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------- Botón Volver Arriba ---------- */
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (scrollTopBtn) {
    const updateScrollTopVisibility = () => {
      if (window.scrollY > 350) {
        scrollTopBtn.classList.add("is-visible");
      } else {
        scrollTopBtn.classList.remove("is-visible");
      }
    };

    window.addEventListener("scroll", updateScrollTopVisibility, {
      passive: true
    });
    updateScrollTopVisibility();

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
})();

/* =========================================================
   MODAL ¿TE LLAMO? + ENVÍO A SUPABASE API
   ========================================================= */
// Datos públicos de Supabase (los usan el formulario y el buscador de juegos).
// La anon key es pública por diseño: la seguridad la ponen RLS y las Edge Functions.
const SUPABASE_URL = "https://kusmmtgvrecayytatvbf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt1c21tdGd2cmVjYXl5dGF0dmJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA2Mjc3NzgsImV4cCI6MjEwNjIwMzc3OH0.y_p7oKUQPueKn8fSqWGqlRafnDaQelFX0cvFmQv3AqI";

(() => {

  const modal = document.getElementById("callModal");
  const openBtn = document.getElementById("openCall");
  const form = document.getElementById("callForm");
  const submitBtn = document.getElementById("callSubmit");
  const statusEl = document.getElementById("callStatus");
  const successEl = document.getElementById("callSuccess");

  if (!modal || !openBtn || !form) return;

  const isVa = () => (document.documentElement.getAttribute("lang") || "").startsWith("ca");
  
  const setSubmitState = (disabled, text) => { 
    if (submitBtn) { submitBtn.disabled = disabled; submitBtn.textContent = text; } 
  };
  
  const setStatus = (msg, isError) => { 
    if (statusEl) { 
      statusEl.textContent = msg || ""; 
      statusEl.className = isError ? "modal__status is-error" : "modal__status"; 
    } 
  };
  
  // Foco atrapado en el diálogo, Esc para cerrar y vuelta al botón (js/a11y.js)
  const focus = window.a11y ? window.a11y.modal(modal, () => closeModal()) : null;

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (focus) focus.abierto(modal.querySelector("#cf-name"));
  };

  const closeModal = () => {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (focus) focus.cerrado();
  };

  openBtn.addEventListener("click", openModal);
  modal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("", false);

    const formData = new FormData(form);
    
    // Antispam (Honeypot)
    if (formData.get("_gotcha")) {
      setStatus("Spam detectado.", true);
      return;
    }

    setSubmitState(true, isVa() ? "Enviant…" : "Enviando…");

    // Datos que se envían (los nombres coinciden con las columnas de la tabla)
    const payload = {
      nombre: formData.get("Nombre"),
      email: formData.get("Email"),
      telefono: formData.get("Teléfono"),
      disponibilidad: formData.get("Disponibilidad"),
      mensaje: formData.get("Mensaje")
    };

    const headers = {
      "Content-Type": "application/json",
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
    };
    const textoBoton = () => (isVa() ? "Enviar sol·licitud" : "Enviar solicitud");

    /* 1) Edge Function «contacto»: guarda el mensaje, me avisa por correo
          y envía la respuesta automática (supabase/functions/contacto).
       2) Plan B: si la función aún no está desplegada (404) o no responde,
          se guarda directamente en la tabla como antes, sin correo. */
    const enviarPorFuncion = async () => {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/contacto`, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...payload, idioma: isVa() ? "va" : "es" })
      });
      if (res.status === 404) throw new Error("sin-funcion");
      const datos = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, correo: Boolean(datos.correo) };
    };

    const enviarDirecto = async () => {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/mensajes`, {
        method: "POST",
        headers: { ...headers, "Prefer": "return=minimal" },
        body: JSON.stringify(payload)
      });
      return { ok: res.ok, status: res.status, correo: false };
    };

    let resultado;
    try {
      try {
        resultado = await enviarPorFuncion();
      } catch {
        resultado = await enviarDirecto();
      }
    } catch {
      setStatus(isVa() ? "Error de connexió." : "Error de conexión.", true);
      setSubmitState(false, textoBoton());
      return;
    }

    if (resultado.ok) {
      // Si ha salido el correo de confirmación, se avisa en el mensaje de éxito
      const extra = successEl.querySelector(".modal__success-mail");
      if (extra) {
        extra.hidden = !resultado.correo;
        extra.textContent = isVa()
          ? "T'he enviat un correu de confirmació."
          : "Te he enviado un correo de confirmación.";
      }
      form.hidden = true;
      successEl.hidden = false;
      setTimeout(() => {
        closeModal();
        form.reset();
        form.hidden = false;
        successEl.hidden = true;
        setSubmitState(false, textoBoton());
      }, resultado.correo ? 3600 : 2600);
    } else {
      const mensajes = {
        400: isVa() ? "Revisa les dades del formulari." : "Revisa los datos del formulario.",
        429: isVa() ? "Has enviat massa sol·licituds. Torna-ho a provar d'ací una estona." : "Has enviado demasiadas solicitudes. Inténtalo de nuevo en un rato."
      };
      setStatus(mensajes[resultado.status] || (isVa() ? "No s'ha pogut enviar." : "No se pudo enviar."), true);
      setSubmitState(false, textoBoton());
    }
  });
})();

/* =========================================================
   MODAL VISOR DE CERTIFICADOS CISCO
   ========================================================= */
(() => {
  const modal = document.getElementById("certModal");
  const modalImg = document.getElementById("certModalImg");
  const modalTitle = document.getElementById("certModalTitle");
  const certBtns = document.querySelectorAll(".cert-btn");

  if (!modal || !modalImg || !modalTitle) return;

  // Foco atrapado en el visor, Esc para cerrar y vuelta al botón (js/a11y.js)
  const focus = window.a11y ? window.a11y.modal(modal, () => closeCert()) : null;

  const openCert = (src, title) => {
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (focus) focus.abierto(modal.querySelector(".modal__close"));
  };

  const closeCert = () => {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalImg.src = "";
    if (focus) focus.cerrado();
  };

  certBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-cert-src");
      const title = btn.getAttribute("data-cert-title");
      openCert(src, title);
    });
  });

  modal.querySelectorAll("[data-close-cert]").forEach((el) => {
    el.addEventListener("click", closeCert);
  });

})();

/* =========================================================
   GALERÍA DE CAPTURAS DE PROYECTOS (Páginas)
   Reutiliza los estilos del visor de certificados y de capturas.
   ========================================================= */
(() => {
  const modal = document.getElementById("galeriaModal");
  const imagen = document.getElementById("galeriaModalImg");
  const titulo = document.getElementById("galeriaModalTitle");
  const botones = document.querySelectorAll("[data-galeria]");
  if (!modal || !imagen || !titulo || !botones.length) return;

  const enVa = () => (document.documentElement.getAttribute("lang") || "").startsWith("ca");
  const t = (es, va) => (enVa() ? va : es);

  // Cada captura: archivo y pie en castellano y valenciano
  const GALERIAS = {
    paginas: {
      nombre: "Páginas",
      capturas: [
        ["images/paginas/estanteria.webp", "Estantería", "Prestatgeria"],
        ["images/paginas/adornos.webp", "Adornos en las baldas", "Adorns als prestatges"],
        ["images/paginas/ficha.webp", "Ficha de libro", "Fitxa de llibre"],
        ["images/paginas/progreso.webp", "Progreso y rachas", "Progrés i ratxes"],
        ["images/paginas/leer.webp", "Sesión de lectura", "Sessió de lectura"],
        ["images/paginas/cuaderno.webp", "Cuaderno de citas y notas", "Quadern de cites i notes"],
        ["images/paginas/deseos.webp", "Lista de deseos", "Llista de desitjos"],
        ["images/paginas/tema-torre.webp", "Tema Torre del dragón", "Tema Torre del drac"],
        ["images/paginas/tema-nave.webp", "Tema Nave espacial", "Tema Nau espacial"]
      ]
    }
  };

  const focus = window.a11y ? window.a11y.modal(modal, () => cerrar()) : null;
  let galeria = null;
  let indice = 0;

  const pintar = () => {
    const lista = galeria.capturas;
    const [src, es, va] = lista[indice];
    const pie = t(es, va);
    imagen.src = src;
    imagen.alt = `${galeria.nombre}: ${pie}`;
    titulo.textContent = `${galeria.nombre} · ${pie} · ${indice + 1}/${lista.length}`;
    modal.querySelectorAll("[data-galeria-paso]").forEach((b) => { b.hidden = lista.length < 2; });
    modal.querySelector(".modal__close")?.setAttribute("aria-label", t("Cerrar visor", "Tancar visor"));
    modal.querySelector('[data-galeria-paso="-1"]')?.setAttribute("aria-label", t("Captura anterior", "Captura anterior"));
    modal.querySelector('[data-galeria-paso="1"]')?.setAttribute("aria-label", t("Captura siguiente", "Captura següent"));
    // Precarga la siguiente para que el cambio sea inmediato
    const sig = lista[(indice + 1) % lista.length];
    if (sig) new Image().src = sig[0];
  };

  const mover = (paso) => {
    const total = galeria?.capturas.length || 0;
    if (total < 2) return;
    indice = (indice + paso + total) % total;
    pintar();
  };

  const onTecla = (e) => {
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  };

  function abrir(id) {
    galeria = GALERIAS[id];
    if (!galeria) return;
    indice = 0;
    pintar();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.addEventListener("keydown", onTecla);
    if (focus) focus.abierto(modal.querySelector(".modal__close"));
  }

  function cerrar() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", onTecla);
    imagen.removeAttribute("src");
    if (focus) focus.cerrado();
  }

  botones.forEach((b) => b.addEventListener("click", () => abrir(b.dataset.galeria)));
  modal.querySelectorAll("[data-cerrar-galeria]").forEach((el) => el.addEventListener("click", cerrar));
  modal.querySelectorAll("[data-galeria-paso]").forEach((b) =>
    b.addEventListener("click", () => mover(Number(b.dataset.galeriaPaso))));

  // Si se cambia el idioma con la galería abierta, se traducen el pie y los botones
  new MutationObserver(() => {
    if (galeria && modal.classList.contains("is-open")) pintar();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();

/* =========================================================
   WIDGET DISCRETO DEL TIEMPO — Open-Meteo
   ========================================================= */
(() => {
  const widget = document.getElementById("weatherWidget");
  if (!widget) return;

  const iconEl = document.getElementById("weatherIcon");
  const textEl = document.getElementById("weatherText");

  // Cambia esto por tu ciudad / coordenadas
  const LOCATION = {
    city: "Enguera",
    lat: 39.2278,
    lon: -0.7550
  };

  const UI_TEXT = {
    es: {
      loading: "Cargando el tiempo…",
      error: "Tiempo no disponible",
      wind: "viento"
    },
    va: {
      loading: "Carregant el temps…",
      error: "Temps no disponible",
      wind: "vent"
    }
  };

  const WEATHER_CODES = {
    0: { es: "Despejado", va: "Desemparat", icon: "☀️" },
    1: { es: "Mayormente despejado", va: "Majoritàriament desemparat", icon: "🌤️" },
    2: { es: "Parcialmente nublado", va: "Parcialment ennuvolat", icon: "⛅" },
    3: { es: "Nublado", va: "Ennuvolat", icon: "☁️" },
    45: { es: "Niebla", va: "Boira", icon: "🌫️" },
    48: { es: "Niebla con escarcha", va: "Boira amb gebada", icon: "🌫️" },
    51: { es: "Llovizna ligera", va: "Pluja fina lleugera", icon: "🌦️" },
    53: { es: "Llovizna", va: "Pluja fina", icon: "🌦️" },
    55: { es: "Llovizna intensa", va: "Pluja fina intensa", icon: "🌧️" },
    56: { es: "Llovizna helada", va: "Pluja fina gelada", icon: "🌧️" },
    57: { es: "Llovizna helada intensa", va: "Pluja fina gelada intensa", icon: "🌧️" },
    61: { es: "Lluvia ligera", va: "Pluja lleugera", icon: "🌦️" },
    63: { es: "Lluvia", va: "Pluja", icon: "🌧️" },
    65: { es: "Lluvia intensa", va: "Pluja intensa", icon: "🌧️" },
    66: { es: "Lluvia helada", va: "Pluja gelada", icon: "🌧️" },
    67: { es: "Lluvia helada intensa", va: "Pluja gelada intensa", icon: "🌧️" },
    71: { es: "Nieve ligera", va: "Neu lleugera", icon: "🌨️" },
    73: { es: "Nieve", va: "Neu", icon: "❄️" },
    75: { es: "Nieve intensa", va: "Neu intensa", icon: "❄️" },
    77: { es: "Granizo", va: "Calamarsa", icon: "🌨️" },
    80: { es: "Chubascos ligeros", va: "Ruixades lleugeres", icon: "🌦️" },
    81: { es: "Chubascos", va: "Ruixades", icon: "🌧️" },
    82: { es: "Chubascos violentos", va: "Ruixades violentes", icon: "🌧️" },
    85: { es: "Chubascos de nieve", va: "Ruixades de neu", icon: "🌨️" },
    86: { es: "Chubascos de nieve intensos", va: "Ruixades de neu intenses", icon: "🌨️" },
    95: { es: "Tormenta", va: "Tempesta", icon: "⛈️" },
    96: { es: "Tormenta con granizo", va: "Tempesta amb calamarsa", icon: "⛈️" },
    99: { es: "Tormenta con granizo fuerte", va: "Tempesta amb calamarsa forta", icon: "⛈️" },
    default: { es: "Variable", va: "Variable", icon: "🌡️" }
  };

  let cached = null;
  let isLoading = false;
  let lastError = false;

  const getLang = () =>
    (document.documentElement.getAttribute("lang") || "").startsWith("ca") ? "va" : "es";

  function describe(code) {
    return WEATHER_CODES[code] || WEATHER_CODES.default;
  }

  function render() {
    if (!cached) return;

    const lang = getLang();
    const info = describe(cached.code);

    const tempText = Number.isFinite(cached.temp)
      ? `${Math.round(cached.temp)}°`
      : "—";

    const windText = Number.isFinite(cached.wind)
      ? `${Math.round(cached.wind)} km/h`
      : "—";

    if (iconEl) iconEl.textContent = info.icon;

    if (textEl) {
      textEl.textContent = `${LOCATION.city}: ${tempText} ${info[lang]}`;
    }

    widget.setAttribute(
      "title",
      `${LOCATION.city}: ${tempText} ${info[lang]} · ${UI_TEXT[lang].wind} ${windText} · Open-Meteo`
    );

    widget.classList.remove("is-error");
    lastError = false;
  }

  function showError() {
    const lang = getLang();

    if (iconEl) iconEl.textContent = "⚠️";

    if (textEl) {
      textEl.textContent = UI_TEXT[lang].error;
    }

    widget.setAttribute("title", UI_TEXT[lang].error);
    widget.classList.add("is-error");
    lastError = true;
  }

  async function loadWeather() {
    if (isLoading) return;

    isLoading = true;
    widget.classList.add("is-loading");
    widget.classList.remove("is-error");

    if (textEl && !cached) {
      textEl.textContent = UI_TEXT[getLang()].loading;
    }

    try {
      const params = new URLSearchParams({
        latitude: LOCATION.lat,
        longitude: LOCATION.lon,
        current: "temperature_2m,weather_code,wind_speed_10m",
        timezone: "auto"
      });

      const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const current = data.current;

      if (!current) {
        throw new Error("Respuesta sin datos actuales");
      }

      cached = {
        temp: current.temperature_2m,
        code: current.weather_code,
        wind: current.wind_speed_10m,
        time: current.time
      };

      render();
    } catch (error) {
      cached = null;
      showError();
    } finally {
      isLoading = false;
      widget.classList.remove("is-loading");
    }
  }

  // Texto inicial
  if (textEl) {
    textEl.textContent = UI_TEXT[getLang()].loading;
  }

  // Carga perezosa: solo pide el tiempo cuando el widget se acerca
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadWeather();
            observer.disconnect();
          }
        });
      },
      { rootMargin: "140px 0px" }
    );

    io.observe(widget);
  } else {
    loadWeather();
  }

  // Si cambia el idioma, actualiza textos sin recargar la página
  if ("MutationObserver" in window) {
    const langObserver = new MutationObserver(() => {
      if (cached) {
        render();
      } else if (lastError) {
        showError();
      } else if (textEl) {
        textEl.textContent = UI_TEXT[getLang()].loading;
      }
    });

    langObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });
  }

  // Actualización automática cada 15 minutos
  setInterval(() => {
    if (cached) {
      loadWeather();
    }
  }, 15 * 60 * 1000);
})();

/* ===== Buscador de videojuegos (IGDB) =====
   La búsqueda pasa por la Edge Function «juegos» (supabase/functions/juegos),
   que consulta IGDB con las claves de Twitch guardadas en Supabase y devuelve
   los datos con el mismo formato que usaba RAWG. */
const JUEGOS_URL = `${SUPABASE_URL}/functions/v1/juegos`;
const JUEGOS_TIMEOUT_MS = 8000;
// Súbelo cuando cambie lo que devuelve la función: así el navegador no usa
// respuestas guardadas con el formato antiguo (se guardan 1 hora).
const JUEGOS_VERSION = 6;
// Se enseñan 5 (caben en una fila) y «Ver más» añade el resto, hasta 10.
const JUEGOS_POR_FILA = 5;
const JUEGOS_MAX = 10;

const buscadorForm = document.getElementById("buscadorForm");
const buscadorInput = document.getElementById("buscadorInput");
const buscadorEstado = document.getElementById("buscadorEstado");
const buscadorGrid = document.getElementById("buscadorGrid");
const buscadorFicha = document.getElementById("buscadorFicha");
const buscadorMas = document.getElementById("buscadorMas");
const searchChips = document.querySelectorAll(".search-chip");

const gamesCache = new Map();
let currentResults = [];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function estado(msg, err = false) {
  if (!buscadorEstado) return;
  buscadorEstado.textContent = msg;
  buscadorEstado.classList.toggle("is-error", err);
}

/* --- Textos de la ficha en castellano y valenciano --- */
const enVa = () => (document.documentElement.lang || "").startsWith("ca");
const tx = (es, va) => (enVa() ? va : es);

// IGDB da los modos de juego en inglés
const MODOS = {
  "Single player": ["Un jugador", "Un jugador"],
  "Multiplayer": ["Multijugador", "Multijugador"],
  "Co-operative": ["Cooperativo", "Cooperatiu"],
  "Split screen": ["Pantalla dividida", "Pantalla dividida"],
  "Massively Multiplayer Online (MMO)": ["MMO", "MMO"],
  "Battle Royale": ["Battle royale", "Battle royale"]
};
const traducirModo = (m) => (MODOS[m] ? MODOS[m][enVa() ? 1 : 0] : m);

const ICONO_PLAY = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;

let fichaActual = null;

function renderFicha(j) {
  if (!buscadorFicha) return;
  fichaActual = j;

  // Portada vertical si la hay (encaja con el hueco 3:4); si no, la imagen apaisada
  const portada = j.cover || j.background_image;
  const img = portada
    ? `<img class="buscador__img" src="${esc(portada)}" alt="${esc(tx("Portada de ", "Portada de ") + j.name)}" loading="lazy" />`
    : `<div class="buscador__img buscador__img--vacio">${tx("Sin imagen", "Sense imatge")}</div>`;

  // Plataformas, géneros y modos como etiquetas; estudio y editora como texto
  const etiquetas = (arr, max) => (arr || []).slice(0, max)
    .map((t) => `<li class="ficha__tag">${esc(t)}</li>`).join("");
  const texto = (arr, max) => (arr || []).slice(0, max).map(esc).join(", ");
  const plataformas = etiquetas((j.platforms || []).map((p) => p.platform.name), 8);
  const generos = etiquetas((j.genres || []).map((g) => g.name), 6);
  const modos = etiquetas((j.modes || []).map(traducirModo), 5);
  const estudio = texto(j.developers, 3);
  const editora = texto(j.publishers, 3);

  // Fecha legible: «17 nov 2009»
  const fecha = j.released
    ? new Date(`${j.released}T12:00:00`).toLocaleDateString(enVa() ? "ca-ES" : "es-ES",
        { day: "numeric", month: "short", year: "numeric" })
    : null;
  const nota = typeof j.rating === "number" ? j.rating.toFixed(1) : null;
  const meta = typeof j.metacritic === "number" ? j.metacritic : null;
  const dur = j.duration || {};
  const desc = (j.short_description || j.description_raw || "")
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  // Casilla de dato: valor grande, unidad pequeña y etiqueta debajo
  const stat = (valor, unidad, etiqueta) => valor == null ? "" : `
    <div class="ficha__stat">
      <span class="ficha__stat-valor">${esc(valor)}${unidad ? `<small>${unidad}</small>` : ""}</span>
      <span class="ficha__stat-label">${etiqueta}</span>
    </div>`;
  const fila = (etiqueta, valor, esLista) => !valor ? "" : `
    <div class="ficha__fila">
      <dt>${etiqueta}</dt>
      <dd>${esLista ? `<ul class="ficha__tags">${valor}</ul>` : valor}</dd>
    </div>`;

  const tiendas = (j.stores || [])
    .map((s) => `<a class="buscador__tienda" href="${esc(s.store.url)}" target="_blank" rel="noopener">${esc(s.store.name)}</a>`)
    .join("");

  // Tráiler: solo un botón; YouTube no se carga hasta que se pulsa
  const trailer = j.trailer
    ? `<div class="detail-trailer buscador__trailer">
         <p class="detail-trailer__label">${ICONO_PLAY}${tx("Tráiler", "Tràiler")}</p>
         <button type="button" class="buscador__trailer-btn" data-trailer="${esc(j.trailer.id)}"
                 aria-label="${esc(tx("Ver el tráiler de ", "Veure el tràiler de ") + j.name)}">
           ${portada ? `<img src="${esc(j.background_image || portada)}" alt="" loading="lazy" />` : ""}
           <span class="buscador__trailer-play">${ICONO_PLAY}${tx("Ver tráiler", "Veure tràiler")}</span>
         </button>
       </div>`
    : "";

  const capturas = (j.screenshots || []).length
    ? `<div class="buscador__bloque">
         <p class="buscador__subtitulo">${tx("Capturas", "Captures")}</p>
         <div class="buscador__galeria">
           ${j.screenshots.map((c, i) => `
             <button type="button" class="buscador__captura" data-captura="${i}"
                     aria-label="${esc(tx(`Ampliar captura ${i + 1} de `, `Ampliar captura ${i + 1} de `) + j.name)}">
               <img src="${esc(c.mini)}" alt="" loading="lazy" />
             </button>`).join("")}
         </div>
       </div>`
    : "";

  const similares = (j.similar || []).length
    ? `<div class="buscador__bloque">
         <p class="buscador__subtitulo">${tx("Si te gusta, prueba", "Si t'agrada, prova")}</p>
         <div class="buscador__chips buscador__similares">
           ${j.similar.map((n) => `<button type="button" class="search-chip" data-similar="${esc(n)}">${esc(n)}</button>`).join("")}
         </div>
       </div>`
    : "";

  buscadorFicha.innerHTML = `
    ${img}
    <div class="buscador__contenido">
      <h4 class="buscador__nombre">${esc(j.name)}</h4>
      ${fecha ? `<p class="ficha__fecha">${tx("Lanzado el", "Eixit el")} ${esc(fecha)}</p>` : ""}

      <div class="ficha__stats">
        ${stat(nota, "/10", tx("Nota IGDB", "Nota IGDB"))}
        ${stat(meta, "/100", tx("Crítica", "Crítica"))}
        ${stat(dur.historia ? `~${dur.historia}` : null, "h", tx("Historia", "Història"))}
        ${stat(dur.completo ? `~${dur.completo}` : null, "h", tx("Al 100 %", "Al 100 %"))}
      </div>

      <dl class="ficha__datos">
        ${fila(tx("Plataformas", "Plataformes"), plataformas, true)}
        ${fila(tx("Géneros", "Gèneres"), generos, true)}
        ${fila(tx("Modos", "Modes"), modos, true)}
        ${fila(tx("Estudio", "Estudi"), estudio)}
        ${fila(tx("Editora", "Editora"), editora)}
      </dl>

      ${desc ? `
        <div class="ficha__sinopsis">
          <p class="buscador__subtitulo">${tx("Sinopsis", "Sinopsi")} <span class="ficha__idioma">(${tx("en inglés", "en anglés")})</span></p>
          <p class="buscador__desc" lang="en">${esc(desc)}</p>
        </div>` : ""}
      ${tiendas ? `<div class="buscador__tiendas">${tiendas}</div>` : ""}
    </div>
    ${trailer || capturas || similares ? `<div class="buscador__extra">${trailer}${capturas}${similares}</div>` : ""}`;
  buscadorFicha.hidden = false;
  buscadorFicha.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* --- Clics dentro de la ficha (delegados: la ficha se redibuja entera) --- */
buscadorFicha?.addEventListener("click", (e) => {
  // Tráiler: el reproductor de YouTube sustituye al botón
  const btnTrailer = e.target.closest("[data-trailer]");
  if (btnTrailer) {
    const marco = document.createElement("div");
    marco.className = "detail-trailer__frame";
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(btnTrailer.dataset.trailer)}?autoplay=1&rel=0`;
    iframe.title = tx("Tráiler de ", "Tràiler de ") + (fichaActual?.name || "");
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    marco.appendChild(iframe);
    btnTrailer.replaceWith(marco);
    iframe.focus();
    return;
  }

  // Captura: se abre en grande
  const btnCaptura = e.target.closest("[data-captura]");
  if (btnCaptura) {
    visorCapturas.abrir(Number(btnCaptura.dataset.captura));
    return;
  }

  // Juego similar: se busca
  const btnSimilar = e.target.closest("[data-similar]");
  if (btnSimilar) {
    const nombre = btnSimilar.dataset.similar;
    if (buscadorInput) buscadorInput.value = nombre;
    buscarJuego(nombre);
    document.getElementById("buscador")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Si se cambia el idioma con una ficha abierta, se vuelve a pintar traducida
new MutationObserver(() => {
  if (fichaActual && buscadorFicha && !buscadorFicha.hidden) renderFicha(fichaActual);
}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

/* --- Visor de capturas (mismo modal que el de certificados) --- */
const visorCapturas = (() => {
  const modal = document.getElementById("capturaModal");
  const imagen = document.getElementById("capturaModalImg");
  const titulo = document.getElementById("capturaModalTitle");
  if (!modal || !imagen || !titulo) return { abrir() {} };

  const focus = window.a11y ? window.a11y.modal(modal, () => cerrar()) : null;
  let indice = 0;

  const pintar = () => {
    const capturas = fichaActual?.screenshots || [];
    const c = capturas[indice];
    if (!c) return;
    imagen.src = c.grande;
    imagen.alt = tx(`Captura ${indice + 1} de `, `Captura ${indice + 1} de `) + fichaActual.name;
    titulo.textContent = `${fichaActual.name} · ${indice + 1}/${capturas.length}`;
    modal.querySelectorAll("[data-paso]").forEach((b) => { b.hidden = capturas.length < 2; });
    // Etiquetas de los botones en el idioma actual
    modal.querySelector(".modal__close")?.setAttribute("aria-label", tx("Cerrar visor", "Tancar visor"));
    modal.querySelector('[data-paso="-1"]')?.setAttribute("aria-label", tx("Captura anterior", "Captura anterior"));
    modal.querySelector('[data-paso="1"]')?.setAttribute("aria-label", tx("Captura siguiente", "Captura següent"));
  };

  const mover = (paso) => {
    const total = fichaActual?.screenshots?.length || 0;
    if (total < 2) return;
    indice = (indice + paso + total) % total;
    pintar();
  };

  const onTecla = (e) => {
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  };

  function abrir(i) {
    indice = i;
    pintar();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.addEventListener("keydown", onTecla);
    if (focus) focus.abierto(modal.querySelector(".modal__close"));
  }

  function cerrar() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", onTecla);
    imagen.removeAttribute("src");
    if (focus) focus.cerrado();
  }

  modal.querySelectorAll("[data-cerrar-captura]").forEach((el) => el.addEventListener("click", cerrar));
  modal.querySelectorAll("[data-paso]").forEach((b) =>
    b.addEventListener("click", () => mover(Number(b.dataset.paso))));

  return { abrir };
})();


function renderGrid(games, todos = false, abierto = null) {
  if (!buscadorGrid) return;
  buscadorGrid.innerHTML = "";

  // Primero 5; el botón «Ver más» vuelve a pintar con todos
  const visibles = todos ? games : games.slice(0, JUEGOS_POR_FILA);
  const quedan = games.length - visibles.length;
  if (buscadorMas) {
    buscadorMas.hidden = quedan <= 0;
    buscadorMas.textContent = tx(`Ver ${quedan} más`, `Veure'n ${quedan} més`);
  }

  // Como en anime: primero solo los resultados; la ficha sale al pulsar uno.
  // Con «Ver más» se mantiene la ficha que estuviera abierta.
  if (!abierto) {
    fichaActual = null;
    if (buscadorFicha) {
      buscadorFicha.innerHTML = "";
      buscadorFicha.hidden = true;
    }
  }

  visibles.forEach((game) => {
    const card = document.createElement("article");
    card.className = "game-mini-card";
    const imgUrl = game.background_image || "";
    const year = game.released ? game.released.split("-")[0] : "";

    card.innerHTML = `
      ${imgUrl ? `<img src="${esc(imgUrl)}" alt="${esc(game.name)}" loading="lazy" />` : '<div style="height:90px;background:var(--surface)"></div>'}
      <div class="game-mini-info">
        <div class="game-mini-title">${esc(game.name)}</div>
        <span class="game-mini-year">${year}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      document.querySelectorAll(".game-mini-card").forEach(c => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      renderFicha(game);
    });
    a11y.hacerAccesible(card, year ? `${game.name} (${year})` : game.name);

    if (game === abierto) card.classList.add("is-selected");
    buscadorGrid.appendChild(card);
  });

  buscadorGrid.hidden = false;
}

async function buscarJuego(nombre) {
  const q = (nombre || "").trim();
  if (q.length < 2) { estado(tx("Escribe al menos 2 letras.", "Escriu almenys 2 lletres."), true); return; }

  const cacheKey = q.toLowerCase();
  if (gamesCache.has(cacheKey)) {
    currentResults = gamesCache.get(cacheKey);
    renderGrid(currentResults);
    estado("");
    return;
  }

  estado(tx("Buscando títulos…", "Buscant títols…"));
  if (buscadorGrid) buscadorGrid.hidden = true;
  if (buscadorMas) buscadorMas.hidden = true;
  if (buscadorFicha) buscadorFicha.hidden = true;

  const btn = document.querySelector(".buscador__btn");
  btn?.classList.add("is-busy");

  // Si IGDB o la función tardan demasiado, se corta y se avisa.
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), JUEGOS_TIMEOUT_MS);

  try {
    const url = `${JUEGOS_URL}?search=${encodeURIComponent(q)}&v=${JUEGOS_VERSION}`;
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${SUPABASE_ANON_KEY}` }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      estado(tx(`Sin resultados para “${q}”.`, `Sense resultats per a “${q}”.`), true);
      return;
    }

    currentResults = data.results.slice(0, JUEGOS_MAX);
    gamesCache.set(cacheKey, currentResults);
    renderGrid(currentResults);
    estado("");
  } catch (e) {
    estado(tx("El buscador de juegos no responde ahora mismo. Inténtalo más tarde.",
              "El cercador de jocs no respon ara mateix. Torna-ho a provar més tard."), true);
  } finally {
    clearTimeout(timer);
    btn?.classList.remove("is-busy");
  }
}

/* ===== Spotlight del buscador (coherente con .spotlight-card) ===== */
function attachSpotlight(el) {
  if (!el || el.dataset.spotlight) return;
  el.dataset.spotlight = "1";
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--card-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--card-y", `${e.clientY - r.top}px`);
  });
  el.addEventListener("pointerleave", () => {
    el.style.setProperty("--card-x", "-200px");
    el.style.setProperty("--card-y", "-200px");
  });
}
attachSpotlight(document.querySelector(".buscador"));

// Eventos del formulario
buscadorForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  buscarJuego(buscadorInput.value);
});

let buscadorTimer = null;
buscadorInput?.addEventListener("input", () => {
  clearTimeout(buscadorTimer);
  const q = buscadorInput.value.trim();

  // Si se borra la búsqueda o tiene menos de 2 caracteres, limpiamos y ocultamos todo
  if (q.length < 2) {
    if (buscadorGrid) {
      buscadorGrid.innerHTML = "";
      buscadorGrid.hidden = true;
      if (buscadorMas) buscadorMas.hidden = true;
    }
    if (buscadorFicha) {
      buscadorFicha.innerHTML = "";
      buscadorFicha.hidden = true;
    }
    estado("");
    return;
  }

  // Si tiene 2 o más letras, lanzamos la búsqueda tras la pausa
  buscadorTimer = setTimeout(() => {
    buscarJuego(q);
  }, 500);
});

// Manejo del evento de limpiar al pulsar la "x" que algunos navegadores ponen en los input search
buscadorInput?.addEventListener("search", () => {
  if (!buscadorInput.value.trim()) {
    clearTimeout(buscadorTimer);
    if (buscadorGrid) {
      buscadorGrid.innerHTML = "";
      buscadorGrid.hidden = true;
      if (buscadorMas) buscadorMas.hidden = true;
    }
    if (buscadorFicha) {
      buscadorFicha.innerHTML = "";
      buscadorFicha.hidden = true;
    }
    estado("");
  }
});

// «Ver más»: añade el resto de resultados y lleva el foco al primero nuevo
buscadorMas?.addEventListener("click", () => {
  renderGrid(currentResults, true, fichaActual);
  buscadorGrid?.children[JUEGOS_POR_FILA]?.focus();
});

// Eventos de los chips sugeridos
searchChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const query = chip.getAttribute("data-query");
    if (buscadorInput) buscadorInput.value = query;
    buscarJuego(query);
  });
});

/* =========================================================
   SELECTOR DINÁMICO DE IMAGEN HERO (FLECHA + AUTOPLAY)
   ========================================================= */
(() => {
  const heroImg =
    document.getElementById("heroBgImg") ||
    document.querySelector(".hero-bg-img");
  const heroSource = document.getElementById("heroBgSource"); // <source> de móvil en el <picture>
  const nextBtn =
    document.getElementById("heroNextBtn") ||
    document.querySelector(".hero-arrow-btn");
  if (!heroImg || !nextBtn) return;

  /* Fotos hero-1 … hero-8. En móvil se usa un recorte vertical centrado en mí
     (hero-N-movil.webp, la mitad de peso) y se saltan la 3 y la 8, porque en
     pantalla estrecha casi no se me ve. */
  const TOTAL = 8;
  const SOLO_ESCRITORIO = [3, 8];
  const MOVIL = window.matchMedia("(max-width: 768px)"); // = media del <source>

  const disponibles = () => {
    const todas = Array.from({ length: TOTAL }, (_, i) => i + 1);
    return MOVIL.matches ? todas.filter((n) => !SOLO_ESCRITORIO.includes(n)) : todas;
  };
  const rutaEscritorio = (n) => `images/hero-${n}.webp`;
  /* En escritorio la foto cubre la pantalla a lo alto (proporción 2,36:1), así que
     el ancho útil es ~2,36 × el alto de la ventana: con 2240 px basta para pantallas
     de hasta ~950 px de alto; la de 3168 px solo se baja en pantallas grandes. */
  const srcsetEscritorio = (n) => `images/hero-${n}-2240.webp 2240w, ${rutaEscritorio(n)} 3168w`;
  const rutaMovil = (n) => (SOLO_ESCRITORIO.includes(n) ? rutaEscritorio(n) : `images/hero-${n}-movil.webp`);

  let actual = 1;

  function pintar(n) {
    actual = n;
    if (heroSource) heroSource.srcset = rutaMovil(n);
    heroImg.srcset = srcsetEscritorio(n);
    heroImg.src = rutaEscritorio(n);
  }

  // Restaurar la última foto vista (si sigue disponible en este tamaño de pantalla)
  try {
    const guardada = parseInt(localStorage.getItem("sergio-hero"), 10);
    if (disponibles().includes(guardada) && guardada !== 1) pintar(guardada);
  } catch (e) {}

  // Si se estrecha la ventana mostrando la 3 o la 8, se pasa a la siguiente válida
  const alCambiarTamano = () => {
    if (!disponibles().includes(actual)) showNextImage();
  };
  if (MOVIL.addEventListener) MOVIL.addEventListener("change", alCambiarTamano);

  let autoPlayTimer = null;
  const AUTOPLAY_TIME = 7000;

  function showNextImage() {
    const lista = disponibles();
    const pos = lista.indexOf(actual);
    // Si la actual no está en la lista (p. ej. la 3 en móvil), se sigue por la siguiente mayor
    const siguiente = pos === -1
      ? (lista.find((n) => n > actual) ?? lista[0])
      : lista[(pos + 1) % lista.length];

    heroImg.classList.add("is-switching");
    setTimeout(() => pintar(siguiente), 150);
    heroImg.onload = () => heroImg.classList.remove("is-switching");
    heroImg.onerror = () => heroImg.classList.remove("is-switching");

    try {
      localStorage.setItem("sergio-hero", String(siguiente));
    } catch (e) {}
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(showNextImage, AUTOPLAY_TIME);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  // Clic manual: avanza y reinicia el contador de tiempo
  nextBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    showNextImage();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) startAutoPlay();
  });

  // Autoplay: no con "reducir movimiento" (WCAG 2.2.2), y en pausa con la pestaña oculta
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    startAutoPlay();
    document.addEventListener("visibilitychange", () => (document.hidden ? stopAutoPlay() : startAutoPlay()));
  }
})();