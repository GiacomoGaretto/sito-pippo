/* ==========================================================================
   Filippo Bongioanni — Clean Redesign v2 Interactions & i18n
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '393273240160';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // ========================================================================
  // 1. Dictionary IT / EN
  // ========================================================================
  const I18N = {
    it: {
      pageTitle: 'Filippo Bongioanni · Fisioterapista',
      skip: 'Vai al contenuto',
      role: 'Fisioterapista',
      'nav.approach': 'Approccio',
      'nav.services': 'Ambiti',
      'nav.visit': 'Prima visita',
      'nav.about': 'Chi sono',
      'nav.cta': 'Contattami',
      'hero.title': 'Riparti dalle attività che contano per te.',
      'hero.subtitle': 'Sono Filippo Bongioanni, fisioterapista. Partiamo dalla tua esperienza e da ciò che oggi ti limita: definiamo insieme un percorso attraverso il movimento, con strumenti chiari per ritrovare autonomia.',
      'hero.scrollAria': 'Scorri verso il basso',
      'approach.eyebrow': '01 · Come lavoro',
      'approach.heading': 'Non solo il sintomo, ma la tua vita intorno.',
      'approach.lead': 'Lo stesso dolore ha un peso diverso per ogni persona. Cambia ciò che vuoi recuperare — e cambia il modo in cui costruiamo il percorso.',
      'approach.tab0': 'Vita quotidiana',
      'approach.tab1': 'Ritorno allo sport',
      'approach.tab2': 'Valutazione & progressi',
      'services.eyebrow': '02 · Ambiti di intervento',
      'services.heading': 'Di cosa mi occupo in studio.',
      'services.lead': 'Quattro aree principali, sempre personalizzate sulla tua storia clinica e sugli obiettivi che definiamo insieme.',
      'services.exLabel': 'Esempio',
      'services.s1Title': 'Dolore e movimento',
      'services.s1Desc': 'Valutiamo insieme l\'intensità del dolore e come incide sulle tue attività. Impariamo a modulare i movimenti in modo graduale, costruendo strumenti pratici che restano tuoi anche dopo le sedute.',
      'services.s1Ex': 'Mal di schiena, fastidi alla spalla o rigidità che limitano la giornata.',
      'services.s2Title': 'Ritorno allo sport',
      'services.s2Desc': 'Dal recupero di un infortunio alla ripresa dei carichi di allenamento. Lavoriamo sul gesto specifico del tuo sport — amatoriale o agonistico — per tornare con continuità e criterio.',
      'services.s2Ex': 'Corsa, ciclismo, sci, tennis, tendinopatie e cambi di direzione.',
      'services.s3Title': 'Dopo un intervento',
      'services.s3Desc': 'Un recupero strutturato passo dopo passo nel rispetto dei tempi biologici e delle indicazioni ortopediche, guidandoti dalle prime settimane fino al ritorno alle attività importanti per te.',
      'services.s3Ex': 'Ricostruzione del crociato, interventi a spalla o ginocchio, protesi.',
      'services.s4Title': 'Valutazione funzionale',
      'services.s4Desc': 'Quando utile al tuo percorso, integriamo l\'ascolto clinico con misurazioni oggettive di forza, equilibrio e controllo motorio, così da confrontare in modo chiaro l\'evoluzione nel tempo.',
      'services.s4Ex': 'Test di forza, Y-Balance e monitoraggio dei progressi nel recupero.',
      'services.honesty': '<strong>Chiarezza prima di tutto:</strong> la competenza comprende anche riconoscere i propri limiti. Se dopo la valutazione ritengo che il tuo caso richieda un altro specialista, te lo dico apertamente e ti aiuto a orientarti.',
      'services.honestyCta': 'Hai dubbi sul tuo caso? Scrivimi →',
      'visit.eyebrow': '03 · La prima visita',
      'visit.heading': 'Cosa aspettarti dal primo incontro.',
      'visit.lead': 'Non devi arrivare con una diagnosi pronta né con un obiettivo già perfetto: chiarirlo insieme è la prima parte del lavoro.',
      'visit.diagramLabel': 'Progressione dell\'incontro',
      'visit.bar0': '01 · Ascolto e storia',
      'visit.bar1': '02 · Valutazione',
      'visit.bar2': '03 · Piano condiviso',
      'visit.s0Title': 'Mi racconti cosa succede',
      'visit.s0Desc': 'Ascoltiamo la tua storia: da quanto tempo avverti il problema, cosa lo peggiora, cosa invece funziona già e quali gesti o sport vorresti tornare a fare.',
      'visit.s1Title': 'Osserviamo come ti muovi',
      'visit.s1Desc': 'Scelgo prove e movimenti mirati su ciò che mi hai raccontato. Ti spiego sempre perché propongo un test, cosa sto osservando e cosa resta ancora da chiarire.',
      'visit.s2Title': 'Decidiamo insieme i primi passi',
      'visit.s2Desc': 'Condivido le possibilità di lavoro e concordiamo un primo obiettivo realistico nella tua settimana, inclusi gli strumenti pratici da provare tra una seduta e l\'altra.',
      'visit.p1k': 'Abbigliamento',
      'visit.p1v': 'Comodo per muoverti liberamente',
      'visit.p2k': 'Documenti',
      'visit.p2v': 'Eventuali referti utili, se li hai',
      'visit.p3k': 'Durata & Sede',
      'visit.p3v': 'Dettagli confermati al contatto',
      'about.eyebrow': '04 · Chi sono',
      'about.manifesto': '<span>Tu sai cosa senti.</span><span>Io ti spiego cosa vedo.</span><span class="accent-line">Insieme scegliamo da dove partire.</span>',
      'about.bio1': 'Sono <strong>Filippo Bongioanni</strong>, fisioterapista. Credo in una fisioterapia in cui la persona non subisce passivamente un trattamento, ma comprende cosa sta accadendo al proprio corpo e partecipa alle scelte del percorso.',
      'about.bio2': 'Il risultato a cui tengo di più è ciò che resta <strong>dopo l\'ultima seduta</strong>: strumenti concreti per gestire i carichi, riconoscere i segnali del corpo e tornare con autonomia alle attività che ami.',
      'about.c1Label': 'Formazione',
      'about.c1Val': 'Fisioterapia · Univ. degli Studi di Genova',
      'about.c2Label': 'Lingue delle visite',
      'about.c2Val': 'Italiano · English (expat friendly)',
      'about.sportsLabel': 'Il movimento nella mia vita',
      'about.sp1': 'Bici da strada',
      'about.sp2': 'Sci & Sci alpinismo',
      'about.sp3': 'Tennis',
      'about.sp4': 'Corsa',
      'about.sp5': 'Beach volley',
      'contact.eyebrow': '05 · Contatto',
      'contact.heading': 'Scrivimi per informazioni o per fissare una visita.',
      'contact.lead': 'Puoi scrivermi direttamente su WhatsApp in italiano o in inglese. Se ti fa piacere anticiparmi dove senti fastidio o cosa vorresti tornare a fare, puoi usare la scheda qui accanto — è del tutto facoltativa.',
      'contact.waNote': 'Canale dedicato a informazioni pratiche e richiesta appuntamenti. Le valutazioni cliniche avvengono sempre in visita.',
      'contact.m1k': 'Modalità',
      'contact.m1v': 'In studio, su appuntamento',
      'contact.m2k': 'Lingue',
      'contact.m3k': 'Sede',
      'contact.m3v': 'Da confermare con Filippo',
      'contact.composerTitle': 'Prepara il messaggio',
      'contact.intentVisit': 'Prima visita',
      'contact.intentInfo': 'Informazioni',
      'contact.mapToggle': 'Vuoi indicare dove senti fastidio?',
      'contact.mapSub': 'Facoltativo · Seleziona una o più zone',
      'contact.zonesLabel': 'Zone selezionate',
      'contact.sideLabel': 'Lato (facoltativo)',
      'contact.noteLabel': 'C\'è un\'attività che vorresti tornare a fare? (facoltativo)',
      'contact.notePlaceholder': 'Es. tornare a correre 10 km, fare le scale senza dolore, chiedere disponibilità e costi…',
      'contact.previewLabel': 'Anteprima del messaggio',
      'contact.sendWa': 'Apri su WhatsApp con questo testo',
      'contact.copyBtn': 'Copia testo',
      'contact.copied': 'Testo copiato negli appunti.',
      'zones.collo': 'Collo',
      'zones.spalla': 'Spalla',
      'zones.schiena': 'Schiena',
      'zones.braccio': 'Braccio / Polso',
      'zones.anca': 'Anca / Bacino',
      'zones.ginocchio': 'Ginocchio',
      'zones.caviglia': 'Caviglia / Piede',
      'sides.dx': 'Destro',
      'sides.sx': 'Sinistro',
      'sides.both': 'Entrambi',
      'footer.note': 'Proposta Redesign v2 · Contenuti clinici e sede da validare con Filippo',
      'footer.top': 'Torna su',
      approachSlides: [
        {
          img: 'assets/illustrations/movimento-quotidiano.jpg',
          alt: 'Illustrazione editoriale di movimento quotidiano sulle scale',
          tag: 'Gesto quotidiano · Autonomia',
          title: 'Tornare a muoverti con fiducia, ogni giorno.',
          desc: 'Salire le scale di casa, portare la spesa o passare una giornata senza pensare costantemente al dolore. Partiamo dall\'impatto reale sulla tua routine per adattare i carichi e restituirti sicurezza.',
          qLabel: 'La domanda da cui partiamo',
          quote: '«Qual è quel gesto normale a cui stai rinunciando — e da cosa ci accorgeremo insieme che sta andando meglio?»'
        },
        {
          img: 'assets/illustrations/ritorno-sport.jpg',
          alt: 'Illustrazione editoriale di un ciclista in salita',
          tag: 'Sport & Performance · Gradualità',
          title: 'Riprendere ritmo, salite e cambi di direzione.',
          desc: 'Che tu voglia preparare una gara o semplicemente tornare a pedalare e giocare con gli amici, costruiamo una progressione chiara sul gesto tecnico, senza saltare tappe.',
          qLabel: 'La domanda da cui partiamo',
          quote: '«Quando pensi di riprendere ad allenarti, qual è il movimento che ti fa ancora esitare?»'
        },
        {
          img: 'assets/illustrations/valutazione-clinica.jpg',
          alt: 'Illustrazione editoriale di valutazione biomeccanica ed equilibrio',
          tag: 'Misurazione & Chiarezza · Eredità',
          title: 'Rendere visibili i progressi nel tempo.',
          desc: 'Quando utile al tuo obiettivo, affianchiamo alla valutazione clinica test oggettivi di forza, equilibrio e salto: numeri comprensibili che ci aiutano a decidere insieme il passo successivo.',
          qLabel: 'La domanda da cui partiamo',
          quote: '«Come sta evolvendo davvero la tua forza e quali strumenti puoi portare nella tua settimana?»'
        }
      ],
      visitPhases: [
        {
          k: 'Fase 01 / 03',
          title: 'Ci prendiamo tempo per capire.',
          text: 'Parliamo di cosa stai vivendo, di quanto il dolore incide sulla tua settimana e delle attività che desideri ritrovare. È il momento per fare tutte le domande che hai.'
        },
        {
          k: 'Fase 02 / 03',
          title: 'Osserviamo il movimento con criterio.',
          text: 'Eseguiamo test funzionali mirati e, quando utile, misurazioni di forza o equilibrio. Ti spiego passo dopo passo cosa osservo, senza gergo incomprensibile.'
        },
        {
          k: 'Fase 03 / 03',
          title: 'Scegliamo insieme da dove partire.',
          text: 'Definiamo un primo obiettivo concreto e realistico nella tua routine. Esci dalla visita sapendo cosa fare nei giorni successivi e quando ha senso rivederci.'
        }
      ]
    },
    en: {
      pageTitle: 'Filippo Bongioanni · Physiotherapist',
      skip: 'Skip to content',
      role: 'Physiotherapist',
      'nav.approach': 'Approach',
      'nav.services': 'Areas',
      'nav.visit': 'First visit',
      'nav.about': 'About',
      'nav.cta': 'Get in touch',
      'hero.title': 'Get back to the activities that matter to you.',
      'hero.subtitle': 'I\'m Filippo Bongioanni, physiotherapist. We start from your experience and what limits you today, building a shared plan through movement and practical tools for lasting autonomy.',
      'hero.scrollAria': 'Scroll down',
      'approach.eyebrow': '01 · How I work',
      'approach.heading': 'Not just the symptom — your life around it.',
      'approach.lead': 'The same pain affects every person differently. What you want to return to shapes every decision we make together.',
      'approach.tab0': 'Everyday life',
      'approach.tab1': 'Return to sport',
      'approach.tab2': 'Assessment & progress',
      'services.eyebrow': '02 · Areas of care',
      'services.heading': 'What we work on in the clinic.',
      'services.lead': 'Four core areas, always tailored around your history, your week, and the goals we agree on together.',
      'services.exLabel': 'Example',
      'services.s1Title': 'Pain & movement',
      'services.s1Desc': 'We evaluate how pain affects your daily routine and adapt movement gradually, giving you practical self-management tools that stay with you well beyond sessions.',
      'services.s1Ex': 'Back pain, shoulder discomfort, or stiffness limiting everyday tasks.',
      'services.s2Title': 'Return to sport',
      'services.s2Desc': 'From injury recovery to reloading training safely. We work on the specific demands of your sport — recreational or competitive — to return with confidence.',
      'services.s2Ex': 'Running, cycling, skiing, tennis, tendinopathy, and change of direction.',
      'services.s3Title': 'Post-operative rehab',
      'services.s3Desc': 'Step-by-step recovery respecting healing timelines and surgical guidance, supporting you from the early weeks all the way back to the activities you value.',
      'services.s3Ex': 'ACL reconstruction, knee or shoulder surgery, joint replacement.',
      'services.s4Title': 'Functional assessment',
      'services.s4Desc': 'When helpful for your journey, we combine clinical listening with objective strength, balance, and movement tests to track real change over time.',
      'services.s4Ex': 'Strength testing, Y-Balance, and clear progress benchmarks.',
      'services.honesty': '<strong>Clarity first:</strong> real competence also means knowing one\'s boundaries. If your situation is better served by another specialist, I will tell you openly and help point you in the right direction.',
      'services.honestyCta': 'Not sure if I can help? Write to me →',
      'visit.eyebrow': '03 · First visit',
      'visit.heading': 'What to expect when we first meet.',
      'visit.lead': 'You don\'t need to arrive with a diagnosis or a crystal-clear goal — figuring it out together is the first part of our work.',
      'visit.diagramLabel': 'Session progression',
      'visit.bar0': '01 · Listening & story',
      'visit.bar1': '02 · Assessment',
      'visit.bar2': '03 · Shared plan',
      'visit.s0Title': 'You tell me what\'s going on',
      'visit.s0Desc': 'We talk through your story: how long it\'s been happening, what aggravates it, what already feels better, and which activities you want back.',
      'visit.s1Title': 'We look at how you move',
      'visit.s1Desc': 'I choose specific movement checks based on your story and explain clearly why I suggest each one, what I observe, and what we still need to test.',
      'visit.s2Title': 'We decide the first steps together',
      'visit.s2Desc': 'We review the options and agree on a realistic first goal for your week, including practical tools you can try between appointments.',
      'visit.p1k': 'Clothing',
      'visit.p1v': 'Comfortable clothes to move freely',
      'visit.p2k': 'Documents',
      'visit.p2v': 'Any relevant reports, if you have them',
      'visit.p3k': 'Duration & Clinic',
      'visit.p3v': 'Confirmed directly when we connect',
      'about.eyebrow': '04 · About me',
      'about.manifesto': '<span>You know what it feels like.</span><span>I explain what I see.</span><span class="accent-line">Together we choose where to start.</span>',
      'about.bio1': 'I\'m <strong>Filippo Bongioanni</strong>, physiotherapist. I believe physiotherapy works best when you understand what is happening in your body and take an active part in shaping your plan.',
      'about.bio2': 'What matters most to me is what stays <strong>after our last session</strong>: clear tools to manage load, read your body\'s signals, and move forward with independence.',
      'about.c1Label': 'Education',
      'about.c1Val': 'Physiotherapy · University of Genoa',
      'about.c2Label': 'Session languages',
      'about.c2Val': 'Italian · English (expat friendly)',
      'about.sportsLabel': 'Movement in my own life',
      'about.sp1': 'Road cycling',
      'about.sp2': 'Skiing & Ski touring',
      'about.sp3': 'Tennis',
      'about.sp4': 'Running',
      'about.sp5': 'Beach volleyball',
      'contact.eyebrow': '05 · Contact',
      'contact.heading': 'Write to me for info or to request a visit.',
      'contact.lead': 'You can message me directly on WhatsApp in Italian or English. If you\'d like to share where it bothers you or what you want to get back to, use the optional card beside this.',
      'contact.waNote': 'Dedicated to practical info and appointment requests. Clinical assessments always take place in person.',
      'contact.m1k': 'Format',
      'contact.m1v': 'In-clinic, by appointment',
      'contact.m2k': 'Languages',
      'contact.m3k': 'Location',
      'contact.m3v': 'To be confirmed with Filippo',
      'contact.composerTitle': 'Prepare your message',
      'contact.intentVisit': 'First visit',
      'contact.intentInfo': 'Information',
      'contact.mapToggle': 'Want to indicate where it hurts?',
      'contact.mapSub': 'Optional · Select one or more areas',
      'contact.zonesLabel': 'Selected areas',
      'contact.sideLabel': 'Side (optional)',
      'contact.noteLabel': 'Is there an activity you\'d like to get back to? (optional)',
      'contact.notePlaceholder': 'e.g. getting back to running, taking stairs without pain, asking about availability…',
      'contact.previewLabel': 'Message preview',
      'contact.sendWa': 'Open in WhatsApp with this text',
      'contact.copyBtn': 'Copy text',
      'contact.copied': 'Message copied to clipboard.',
      'zones.collo': 'Neck',
      'zones.spalla': 'Shoulder',
      'zones.schiena': 'Back',
      'zones.braccio': 'Arm / Wrist',
      'zones.anca': 'Hip / Pelvis',
      'zones.ginocchio': 'Knee',
      'zones.caviglia': 'Ankle / Foot',
      'sides.dx': 'Right',
      'sides.sx': 'Left',
      'sides.both': 'Both',
      'footer.note': 'Redesign Proposal v2 · Clinical copy and location pending review with Filippo',
      'footer.top': 'Back to top',
      approachSlides: [
        {
          img: 'assets/illustrations/movimento-quotidiano.jpg',
          alt: 'Editorial illustration of everyday movement climbing stairs',
          tag: 'Everyday gesture · Autonomy',
          title: 'Move through your day with confidence again.',
          desc: 'Taking the stairs at home, carrying groceries, or getting through work without constantly thinking about pain. We start from real daily impact and adapt loads safely.',
          qLabel: 'The question we start from',
          quote: '“What normal daily movement have you been avoiding — and how will we notice together that it\'s getting easier?”'
        },
        {
          img: 'assets/illustrations/ritorno-sport.jpg',
          alt: 'Editorial illustration of a cyclist climbing uphill',
          tag: 'Sport & Performance · Gradual return',
          title: 'Rebuild cadence, climbs, and sharp turns.',
          desc: 'Whether you\'re preparing for a race or simply getting back to riding and playing with friends, we map out a clear progression tailored to your sport.',
          qLabel: 'The question we start from',
          quote: '“When you picture yourself training again, which specific movement still makes you hesitate?”'
        },
        {
          img: 'assets/illustrations/valutazione-clinica.jpg',
          alt: 'Editorial illustration of biomechanical balance assessment',
          tag: 'Measurement & Clarity · Lasting tools',
          title: 'Make your progress visible over time.',
          desc: 'When relevant to your goal, we pair clinical listening with objective strength, balance, and movement checks — clear benchmarks that guide our next step together.',
          qLabel: 'The question we start from',
          quote: '“How is your strength actually evolving, and which tools can you carry into your own week?”'
        }
      ],
      visitPhases: [
        {
          k: 'Phase 01 / 03',
          title: 'We take time to understand.',
          text: 'We talk through what you\'re experiencing, how pain affects your week, and what activities you want back. It\'s your space to ask every question.'
        },
        {
          k: 'Phase 02 / 03',
          title: 'We assess movement with clarity.',
          text: 'We run targeted movement checks and, when helpful, strength or balance measurements. I explain what I\'m observing in plain language.'
        },
        {
          k: 'Phase 03 / 03',
          title: 'We decide where to start together.',
          text: 'We agree on a realistic first goal for your week. You leave knowing what to try next and when it makes sense to check in again.'
        }
      ]
    }
  };

  let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'it';
  let currentApproach = 0;
  let currentVisitStep = 0;
  let intent = 'appointment';
  const selectedZones = new Set();
  let selectedSide = '';

  // ========================================================================
  // 2. Floating Morphing Navbar (preserves silky scroll-collapse behavior)
  // ========================================================================
  const navWrap = $('#nav-wrap');
  const floatNav = $('#float-nav');
  const navLinks = $('#nav-links');
  const menuBtn = $('#nav-menu-btn');
  const mobileDrawer = $('#mobile-drawer');

  function measureNav() {
    const mobile = window.matchMedia('(max-width: 760px)').matches;
    const max = mobile ? 520 : Math.min(920, window.innerWidth - 48);
    floatNav.style.setProperty('--nav-expanded-width', `${Math.min(max, window.innerWidth - 28)}px`);
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function setCollapsed(collapse) {
    if (collapse && (floatNav.contains(document.activeElement) || mobileDrawer.classList.contains('open'))) {
      return;
    }
    floatNav.classList.toggle('collapsed', collapse);
    if (navLinks) navLinks.inert = collapse;
    const ls = $('#lang-switch');
    if (ls) ls.inert = collapse;
  }

  measureNav();
  floatNav.getBoundingClientRect();
  floatNav.classList.add('nav-ready');

  // Hovering over the collapsed capsule gently opens it back up on desktop
  floatNav.addEventListener('mouseenter', () => {
    if (window.matchMedia('(hover: hover)').matches && floatNav.classList.contains('collapsed')) {
      setCollapsed(false);
    }
  });
  floatNav.addEventListener('focusin', () => setCollapsed(false));

  menuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) setCollapsed(false);
  });

  $$('a', mobileDrawer).forEach(a => a.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('#float-nav') && !e.target.closest('#mobile-drawer')) closeDrawer();
  });

  let lastY = window.scrollY;
  let dir = 0;
  let travel = 0;
  let ticking = false;

  function onScroll() {
    const y = Math.max(0, window.scrollY);
    navWrap.classList.toggle('scrolled', y > 24);

    const delta = y - lastY;
    const nextDir = Math.sign(delta);
    if (nextDir && nextDir !== dir) {
      travel = 0;
      dir = nextDir;
    }
    travel += Math.abs(delta);

    if (y < 70) {
      setCollapsed(false);
    } else if (travel > 18 && !mobileDrawer.classList.contains('open')) {
      setCollapsed(dir > 0 && y > 130);
    }

    lastY = y;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    measureNav();
    closeDrawer();
    setCollapsed(false);
  });

  // Active section highlight in navbar
  const navSectionLinks = $$('.nav-links a');
  const observedSections = navSectionLinks
    .map(a => $(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navSectionLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    observedSections.forEach(sec => navObserver.observe(sec));
  }

  // ========================================================================
  // 3. Approach Interactive Switcher (Nano Banana Illustrations)
  // ========================================================================
  const approachTabs = $$('.approach-tab');
  const approachImg = $('#approach-img');
  const approachContent = $('#approach-content');
  const approachTag = $('#approach-tag');
  const approachTitle = $('#approach-title');
  const approachDesc = $('#approach-desc');
  const approachQLabel = $('#approach-q-label');
  const approachQuote = $('#approach-quote');

  function renderApproach(index, animate = true) {
    currentApproach = index;
    const slide = I18N[lang].approachSlides[index];
    approachTabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === index)));

    const applySlide = () => {
      approachImg.src = slide.img;
      approachImg.alt = slide.alt;
      approachTag.textContent = slide.tag;
      approachTitle.textContent = slide.title;
      approachDesc.textContent = slide.desc;
      approachQLabel.textContent = slide.qLabel;
      approachQuote.textContent = slide.quote;
    };

    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applySlide();
      return;
    }

    approachImg.classList.add('is-swapping');
    approachContent.classList.add('is-swapping');
    setTimeout(() => {
      applySlide();
      requestAnimationFrame(() => {
        approachImg.classList.remove('is-swapping');
        approachContent.classList.remove('is-swapping');
      });
    }, 170);
  }

  approachTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (i !== currentApproach) renderApproach(i, true);
    });
  });

  // ========================================================================
  // 4. First Visit 3-Step Progression (Synced with F Logo 3 Bars)
  // ========================================================================
  const visitBars = $$('.visit-f-bar');
  const visitStepBtns = $$('.visit-step-btn');
  const visitBoxK = $('#visit-box-k');
  const visitBoxTitle = $('#visit-box-title');
  const visitBoxText = $('#visit-box-text');

  function renderVisitStep(index) {
    currentVisitStep = index;
    const phase = I18N[lang].visitPhases[index];

    visitBars.forEach((bar, i) => {
      bar.classList.toggle('is-active', i === index);
      bar.classList.toggle('is-done', i < index);
      bar.setAttribute('aria-pressed', String(i === index));
    });

    visitStepBtns.forEach((btn, i) => {
      if (i === index) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });

    visitBoxK.textContent = phase.k;
    visitBoxTitle.textContent = phase.title;
    visitBoxText.textContent = phase.text;
  }

  visitBars.forEach(bar => bar.addEventListener('click', () => renderVisitStep(Number(bar.dataset.step))));
  visitStepBtns.forEach(btn => btn.addEventListener('click', () => renderVisitStep(Number(btn.dataset.step))));

  // ========================================================================
  // 5. Contact Composer & Optional Minimal Body Selector
  // ========================================================================
  const intentBtns = $$('.segmented__btn');
  const mapToggle = $('#bodymap-toggle');
  const mapDrawer = $('#bodymap-drawer');
  const mapSummary = $('#bodymap-summary');
  const hotspots = $$('.body-hotspot');
  const zonePills = $$('.zone-pill');
  const sideBtns = $$('.side-btn');
  const noteInput = $('#activity-note');
  const previewEl = $('#message-preview');
  const sendWaBtn = $('#send-whatsapp');
  const copyBtn = $('#copy-message');
  const copyFeedback = $('#copy-feedback');

  function syncZoneUI() {
    hotspots.forEach(h => h.setAttribute('aria-pressed', String(selectedZones.has(h.dataset.zone))));
    zonePills.forEach(p => p.setAttribute('aria-pressed', String(selectedZones.has(p.dataset.zone))));
    sideBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.side === selectedSide)));

    if (selectedZones.size > 0) {
      const names = [...selectedZones].map(z => I18N[lang][`zones.${z}`]);
      const sideText = selectedSide ? ` (${I18N[lang][`sides.${selectedSide}`]})` : '';
      mapSummary.textContent = `${names.join(', ')}${sideText}`;
    } else {
      mapSummary.textContent = I18N[lang]['contact.mapSub'];
    }
    updateMessagePreview();
  }

  function toggleZone(zone) {
    if (selectedZones.has(zone)) selectedZones.delete(zone);
    else selectedZones.add(zone);
    syncZoneUI();
  }

  hotspots.forEach(h => {
    h.addEventListener('click', () => toggleZone(h.dataset.zone));
    h.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleZone(h.dataset.zone);
      }
    });
  });

  zonePills.forEach(p => p.addEventListener('click', () => toggleZone(p.dataset.zone)));

  sideBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedSide = selectedSide === btn.dataset.side ? '' : btn.dataset.side;
      syncZoneUI();
    });
  });

  mapToggle.addEventListener('click', () => {
    const willOpen = mapDrawer.hidden;
    mapDrawer.hidden = !willOpen;
    mapToggle.setAttribute('aria-expanded', String(willOpen));
  });

  intentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      intent = btn.dataset.intent;
      intentBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      updateMessagePreview();
    });
  });

  noteInput.addEventListener('input', updateMessagePreview);

  function buildMessage() {
    const isEn = lang === 'en';
    const opening = intent === 'appointment'
      ? (isEn ? 'Hi Filippo, I would like to request a first physiotherapy visit.' : 'Ciao Filippo, vorrei richiedere una prima visita di fisioterapia.')
      : (isEn ? 'Hi Filippo, I would like to ask for some information about your physiotherapy sessions.' : 'Ciao Filippo, vorrei chiederti alcune informazioni sulle sedute di fisioterapia.');

    const parts = [opening];

    if (selectedZones.size > 0) {
      const names = [...selectedZones].map(z => I18N[lang][`zones.${z}`]).join(', ');
      const sideText = selectedSide ? ` (${I18N[lang][`sides.${selectedSide}`]})` : '';
      parts.push(isEn ? `Area of concern: ${names}${sideText}.` : `Zona interessata: ${names}${sideText}.`);
    }

    const note = noteInput.value.trim();
    if (note) {
      parts.push(isEn ? `Goal / note: ${note}` : `Attività / nota: ${note}`);
    }

    return parts.join(' ');
  }

  function updateMessagePreview() {
    const msg = buildMessage();
    previewEl.textContent = msg;
    sendWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  copyBtn.addEventListener('click', async () => {
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      copyFeedback.textContent = I18N[lang]['contact.copied'];
      setTimeout(() => { copyFeedback.textContent = ''; }, 2800);
    } catch {
      copyFeedback.textContent = msg;
    }
  });

  // ========================================================================
  // 6. Bilingual Translation Engine (IT / EN Segmented Toggle)
  // ========================================================================
  const langSwitch = $('#lang-switch');
  const langBtns = $$('[data-set-lang]', langSwitch);
  const heroScroll = $('#hero-scroll');

  function applyLanguage() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    langSwitch.dataset.lang = lang;
    langSwitch.setAttribute('aria-label', lang === 'it' ? 'Lingua' : 'Language');
    langBtns.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });
    if (heroScroll) heroScroll.setAttribute('aria-label', dict['hero.scrollAria']);

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    $$('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });

    noteInput.placeholder = dict['contact.notePlaceholder'];
    renderApproach(currentApproach, false);
    renderVisitStep(currentVisitStep);
    syncZoneUI();
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.setLang;
      if (targetLang && targetLang !== lang) {
        lang = targetLang;
        applyLanguage();
      }
    });
  });

  // ========================================================================
  // 7. Gentle Scroll Reveal Choreography
  // ========================================================================
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // Initialize
  applyLanguage();
})();
