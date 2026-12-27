(function () {
  'use strict';

  var WHATSAPP = 'https://wa.me/5511937168957';
  var EMAIL = 'lhvideo.editor@gmail.com';
  var STORAGE_KEY = 'lh-language';

  var META = {
    pt: {
      title: 'LH · editor de vídeo',
      description: 'Lucas · LH. Edição de talking heads e reels para especialistas: identidade audiovisual, ritmo e autoridade. Conheça os trabalhos e peça uma proposta.',
      whatsapp: 'Oi Lucas! Vi seu portfólio e quero um orçamento pros meus vídeos.',
      watch: 'Assistir', thumbnail: 'Miniatura', copied: 'Copiado ✓'
    },
    en: {
      title: 'LH · video editor',
      description: 'Lucas · LH. Talking head and reel editing for experts: visual identity, pacing and authority. See the work and request a proposal.',
      whatsapp: "Hi Lucas! I saw your portfolio and I'd like a quote for my videos.",
      watch: 'Watch', thumbnail: 'Thumbnail', copied: 'Copied ✓'
    }
  };

  // Texts that are not written in the HTML (video titles).
  var EXTRA = {
    pt: {
      'method.s1video': 'Identidade visual',
      'method.s2video': 'Som e legenda',
      'videos.6JrZ1LtipeU': '9 previsões para o Mercado da Tecnologia em 2026',
      'videos.Oe160AKF5hk': 'Por que Python está dominando o Mercado de Dados',
      'videos.7yl0PCmDerM': 'MedCof · corte 01',
      'videos.IAVIWPqmYDY': 'MedCof · corte 02',
      'videos.dWvC5yQN7fE': 'MedCof · corte 03',
      'videos.HBAvd1XUH2M': 'MedCof · corte 04',
      'videos.c8P_YpbL9Xo': 'Ludens · reel 01',
      'videos.v7CPtBnNuXg': 'Ludens · reel 02',
      'videos.km8cKfe_dXA': 'Ludens · reel 03',
      'videos.z8yGGOIqJY8': 'Ludens · reel 04',
      'videos.DbWdd2O46vU': 'Want to Sell AI Automation? Start Here',
      'videos.Z12YgEFrhUg': 'VSL de 40 min · primeiros 5 min'
    },
    en: {
      'method.s1video': 'Visual identity',
      'method.s2video': 'Sound & captions',
      'videos.6JrZ1LtipeU': '9 predictions for the tech market in 2026',
      'videos.Oe160AKF5hk': 'Why Python is taking over the data market',
      'videos.7yl0PCmDerM': 'MedCof · clip 01',
      'videos.IAVIWPqmYDY': 'MedCof · clip 02',
      'videos.dWvC5yQN7fE': 'MedCof · clip 03',
      'videos.HBAvd1XUH2M': 'MedCof · clip 04',
      'videos.c8P_YpbL9Xo': 'Ludens · reel 01',
      'videos.v7CPtBnNuXg': 'Ludens · reel 02',
      'videos.km8cKfe_dXA': 'Ludens · reel 03',
      'videos.z8yGGOIqJY8': 'Ludens · reel 04',
      'videos.DbWdd2O46vU': 'Want to Sell AI Automation? Start Here',
      'videos.Z12YgEFrhUg': '40-min VSL · first 5 min'
    }
  };

  // English versions of every text marked with data-i18n / data-i18n-aria / data-i18n-alt.
  var EN = {
    'language.label': 'Select language',
    'hero.coverAlt': 'LH cover: gridded night clouds with an eye in the center',
    'hero.portraitAlt': 'Lucas · LH, video editor',
    'hero.availability': 'Available for work',
    'hero.headline': 'I edit talking heads and videos that make experts look like the authority they already are.',
    'hero.p1v': '3 years', 'hero.p1l': 'Editing',
    'hero.p2v': '50k views', 'hero.p2l': 'On a single vlog',
    'hero.p3v': '20k views', 'hero.p3l': 'In 2 months for a brand-new profile',
    'hero.primaryCta': 'I want my videos like this',
    'hero.secondaryCta': 'See my work',
    'method.label': 'How I edit',
    'method.title': "Good video isn't luck. It's method.",
    'method.s1label': 'Step 01 · Visual identity',
    'method.s1title': "Before I cut, I build your video's identity.",
    'method.s1text': "Most editors jump straight into cutting. I start with identity: colors, typography, pacing and sound style built around your niche and your personality. It's what makes people recognize your video before they see your name, and what separates those who become a reference from those who become just another face in the feed. That's why it's always step one.",
    'method.s2label': 'Step 02 · Sound & captions',
    'method.s2title': 'What holds attention is what you barely notice.',
    'method.s2text': 'Sound effects set the rhythm and give weight to every idea. Dynamic captions highlight the right words for people watching on mute, which is most of them. Together, they keep people watching until the end. And people who watch until the end trust, follow and buy.',
    'clients.label': 'Clients',
    'clients.title': 'Who has trusted my work',
    'clients.hashtagLink': 'See Hashtag Treinamentos channel',
    'clients.medcofLink': 'See Grupo MedCof channel',
    'clients.ludensLink': 'See Ludens profile',
    'clients.challenge': 'The challenge',
    'clients.solution': 'What I did',
    'clients.outcome': 'The result',
    'clients.ludensChallenge': 'A brand-new profile with no audience.',
    'clients.ludensSolution': 'Identity, pacing and captions for talking-head reels, posted consistently.',
    'clients.ludensOutcome': 'Almost 20k views and 200 Instagram followers in 2 months.',
    'clients.ludensResult': '0 → 20k views in 2 months',
    'clients.medcofChallenge': 'Turn long medical-niche podcasts into short videos that build authority and help sell.',
    'clients.medcofSolution': 'More than 600 clips in a 3-month partnership.',
    'clients.medcofOutcome': 'The clips helped bring in many students during Black Friday.',
    'clients.medcofResult': '600+ clips in 3 months',
    'clients.hashtagChallenge': 'Videos that exist to sell: every second has to hold the viewer.',
    'clients.hashtagSolution': "Talking heads and VSLs with a hook in the first seconds and a structure that drives action, for one of Brazil's largest programming and data schools. Includes a 40-minute VSL with motion design (here, the first 5 minutes).",
    'clients.hashtagOutcome': 'More students subscribing to the course platforms, and a partnership that lasted 9 months.',
    'clients.hashtagResult': '9-month partnership',
    'clients.isaLink': 'See isa gets lost channel',
    'clients.intlName2': 'International project',
    'clients.isaChallenge': 'An English narrative vlog: tell a long story, her move to Brazil, and keep viewers watching to the end.',
    'clients.isaSolution': 'Narrative editing, with story pacing, music and sound that follow every moment of the vlog.',
    'clients.isaOutcome': 'More than 50k YouTube views on a single vlog.',
    'clients.isaResult': '50k views on one vlog',
    'clients.maxLink': 'See Max and Jacqui Travel Guides channel',
    'clients.maxChallenge': 'An English travel guide: bring together where to stay, transport, costs and a 3-day itinerary for Bocas del Toro, Panama, in a single video.',
    'clients.maxSolution': 'Editing of the full guide, almost 13 minutes long, with the practical information first and then the itinerary, day by day.',
    'clients.intlName': 'International project',
    'clients.intlChallenge': 'Explain, in English, how to sell AI automation, a technical topic, to people who are just starting out.',
    'clients.intlSolution': 'Clean, objective editing, with SaaS-style motion (animated screens and interfaces) to show what the host is explaining, and cuts that follow the speech so the idea stays clear from start to finish.',
    'process.label': 'How it works',
    'process.title': 'You record. I handle the rest.',
    'process.s1t': 'You record',
    'process.s1': 'Record in batches, even on your phone, and send me the footage along with your references.',
    'process.s2t': 'I edit',
    'process.s2': 'Identity, pacing, captions, motion design, sound, color and audio. You never have to explain anything twice.',
    'process.s3t': 'You post',
    'process.s3': 'Get it ready to post, with 2 rounds of revisions included.',
    'packages.label': 'Packages',
    'packages.title': 'Choose your pace',
    'packages.formatAria': 'Package format',
    'packages.demoBadge': 'Start here',
    'packages.demoDesc': 'Try it before you commit.',
    'packages.demoReels': '1 reel',
    'packages.demoYoutube': '1 long video',
    'packages.demoCta': 'I want to try it',
    'packages.tapeBadge': 'Most popular',
    'packages.tapeDesc': 'Consistency without thinking about editing.',
    'packages.tapeReels': '12 reels per month',
    'packages.tapeYoutube': '2 long videos per month',
    'packages.quote': 'Get a quote',
    'packages.loopDesc': 'Reels and YouTube with the same identity, in one plan.',
    'packages.loopExclusive': '1 spot · exclusive service',
    'packages.loopQty': '22 reels + 4 long videos per month',
    'packages.loopCta': 'I want the loop',
    'packages.cta': "Want to know the price for your profile? Message me and I'll send you a video quote.",
    'packages.capacity': 'I only take a few clients per month to keep the quality high.',
    'faq.label': 'FAQ',
    'faq.title': 'Before the first play',
    'faq.q1': 'Do I need professional gear?',
    'faq.a1': 'No. A phone with good lighting is enough.',
    'faq.q2': "What if I don't like the edit?",
    'faq.a2': 'You get 2 rounds of revisions on every video, and you approve everything before it goes live.',
    'faq.q3': 'How long does it take?',
    'faq.a3': 'Your first videos arrive within 7 days. After that, deliveries follow the agreed schedule.',
    'faq.q4': 'Do you edit for any niche?',
    'faq.a4': "I focus on experts, mentors and specialists who sell their knowledge. If that's you, let's talk.",
    'about.label': 'About me',
    'about.title': 'Editing with personality.',
    'about.text': "I'm Lucas, a video editor with 3 years of experience and a degree in audiovisual production. I turn raw footage into high-retention stories, focusing on talking heads and narrative vlogs, building every cut around pacing, personality and the moments that hook the audience. My job is to make viewers realize, within seconds, that you're a reference in what you do.",
    'certs.label': 'Certificates',
    'certs.title': 'Education',
    'certs.c1': 'Audiovisual Production degree',
    'certs.c2': 'Adobe Premiere specialist',
    'certs.c3': 'Certified in After Effects',
    'contact.nextPhase': 'Rec · Next project',
    'contact.title': 'Have a project in mind?',
    'contact.subtitle': "Tell me about the project or the role, and I'll get back to you quickly.",
    'contact.cta': "Let's talk",
    'contact.copy': 'Copy',
    'contact.socialAria': 'Social media',
    'contact.closing': 'Your authority never sleeps.',
    'contact.signature': 'lh · Taking care of your authority until late.',
    'contact.whatsappAria': 'Chat on WhatsApp'
  };

  var ICONS = {
    whatsapp: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" stroke="currentColor" stroke-width="1.7"/><path d="M8.2 7.5c-.8.6-.7 2 .4 3.6 1.2 1.8 3.4 3.5 5.3 3.9 1.1.2 2-.4 2.2-1.2l-2.4-1.3-.9.9c-1.4-.6-2.6-1.8-3.2-3.1l.8-.9-1.3-2.2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/><circle cx="17" cy="7" r="1.2" fill="currentColor"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="m4 8 8 5.5L20 8" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
  };

  var PT = {};
  var language = 'pt';

  function $all(selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); }

  // Capture the Portuguese texts written in the HTML so they can be restored.
  $all('[data-i18n]').forEach(function (el) { PT[el.getAttribute('data-i18n')] = el.textContent; });
  $all('[data-i18n-aria]').forEach(function (el) { PT[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });
  $all('[data-i18n-alt]').forEach(function (el) { PT[el.getAttribute('data-i18n-alt')] = el.getAttribute('alt'); });

  function t(key) {
    var dict = language === 'en' ? EN : PT;
    if (dict[key] != null) return dict[key];
    if (EXTRA[language][key] != null) return EXTRA[language][key];
    return PT[key] != null ? PT[key] : key;
  }

  function whatsappUrl() {
    return WHATSAPP + '?text=' + encodeURIComponent(META[language].whatsapp);
  }

  // Icons
  $all('svg[data-icon]').forEach(function (svg) {
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ICONS[svg.getAttribute('data-icon')] || '';
  });

  // Pixel flags
  $all('svg[data-flag]').forEach(function (svg) {
    var lang = svg.getAttribute('data-flag');
    var parts = [];
    for (var i = 0; i < 150; i++) {
      var x = i % 15, y = Math.floor(i / 15), color;
      if (lang === 'pt') {
        var diamond = Math.abs(x - 7) + Math.abs(y - 4.5) <= 5.5;
        var blue = (y === 3 || y === 6) ? (x >= 6 && x <= 8) : ((y === 4 || y === 5) && x >= 5 && x <= 9);
        color = blue ? 'blue' : diamond ? 'yellow' : 'green';
      } else {
        var canton = x < 6 && y < 5;
        var star = (x === 1 && y === 1) || (x === 4 && y === 1) || (x === 2 && y === 3);
        color = canton ? (star ? 'white' : 'blue') : (y % 2 === 0 ? 'red' : 'white');
      }
      parts.push('<rect x="' + x + '" y="' + y + '" width="1" height="1" class="flag-' + color + '"/>');
    }
    var grid = '';
    for (var c = 1; c < 15; c++) grid += 'M' + c + ' 0v10 ';
    for (var r = 1; r < 10; r++) grid += 'M0 ' + r + 'h15 ';
    parts.push('<path class="flag-grid" d="' + grid + '"/>');
    svg.innerHTML = parts.join('');
  });

  // Click-to-load YouTube players (nothing loads from YouTube until the visitor clicks).
  function buildPlayer(el) {
    var id = el.getAttribute('data-video');
    var title = el.getAttribute('data-title') || t(el.getAttribute('data-title-key'));
    el.innerHTML = '';
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-poster';
    button.setAttribute('aria-label', META[language].watch + ' ' + title);
    button.title = META[language].watch + ' ' + title;
    button.innerHTML = '<img src="assets/posters/' + id + '.jpg" alt="' + META[language].thumbnail + ': ' + title.replace(/"/g, '&quot;') + '" loading="lazy">' +
      '<span class="video-shade" aria-hidden="true"></span>' +
      '<span class="play-symbol" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 5 11 7-11 7Z" fill="currentColor"/></svg></span>' +
      '<span class="video-label"></span>';
    button.querySelector('.video-label').textContent = title;
    button.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(id) + '?rel=0&autoplay=1';
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      el.innerHTML = '';
      el.appendChild(iframe);
      el.setAttribute('data-playing', 'true');
    });
    el.appendChild(button);
  }

  function renderPlayers() {
    $all('.video-player[data-video]').forEach(function (el) {
      if (el.getAttribute('data-playing') !== 'true') buildPlayer(el);
    });
  }

  function applyLanguage(next, save) {
    language = next;
    $all('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $all('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $all('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
    $all('[data-whatsapp]').forEach(function (el) { el.href = whatsappUrl(); });
    $all('.language-option').forEach(function (el) { el.setAttribute('aria-pressed', String(el.getAttribute('data-lang') === language)); });
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title = META[language].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[language].description);
    renderPlayers();
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, language); } catch (e) { /* storage unavailable */ }
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', language === 'pt' ? 'pt-BR' : 'en');
        history.replaceState(history.state, '', url);
      } catch (e) { /* address not writable */ }
    }
  }

  function parseLanguage(value) {
    if (!value) return null;
    var v = String(value).toLowerCase();
    if (v === 'pt' || v.indexOf('pt-') === 0) return 'pt';
    if (v === 'en' || v.indexOf('en-') === 0) return 'en';
    return null;
  }

  function detectLanguage() {
    var fromUrl = parseLanguage(new URLSearchParams(window.location.search).get('lang'));
    if (fromUrl) return fromUrl;
    try {
      var saved = parseLanguage(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) { /* storage unavailable */ }
    var list = [navigator.language].concat(navigator.languages || []);
    for (var i = 0; i < list.length; i++) {
      var found = parseLanguage(list[i]);
      if (found) return found;
    }
    return 'en';
  }

  $all('.language-option').forEach(function (button) {
    button.addEventListener('click', function () { applyLanguage(button.getAttribute('data-lang'), true); });
  });

  // Reels / YouTube toggle (only DEMO and TAPE change; the loop stays fixed).
  var grid = document.getElementById('package-grid');
  $all('.format-option').forEach(function (button) {
    button.addEventListener('click', function () {
      var format = button.getAttribute('data-format');
      $all('.format-option').forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      $all('[data-show]').forEach(function (el) { el.hidden = el.getAttribute('data-show') !== format; });
      if (grid) { grid.classList.remove('swap'); void grid.offsetWidth; grid.classList.add('swap'); }
    });
  });

  // Copy e-mail
  var copyButton = document.getElementById('copy-email');
  if (copyButton) {
    copyButton.addEventListener('click', function () {
      function done() {
        copyButton.textContent = META[language].copied;
        setTimeout(function () { copyButton.textContent = t('contact.copy'); }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var field = document.createElement('textarea');
        field.value = EMAIL;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        try { document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(field);
        done();
      }
    });
  }

  // Reveal on scroll (and the closing eye blink).
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    $all('.reveal').forEach(function (el) { observer.observe(el); });
  } else {
    $all('.reveal').forEach(function (el) { el.classList.add('revealed'); });
  }

  // Analytics (GoatCounter, no cookies): the page view is counted by count.js;
  // here we count clicks on contacts, videos and links, always with Portuguese names.
  function track(name) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: name, title: name, event: true });
    }
  }

  function videoName(button) {
    var player = button.closest('.video-player');
    if (!player) return button.title;
    var key = player.getAttribute('data-title-key');
    var title = player.getAttribute('data-title') ||
      (PT[key] != null ? PT[key] : (EXTRA.pt && EXTRA.pt[key]) || key);
    return title + ' (' + player.getAttribute('data-video') + ')';
  }

  document.addEventListener('click', function (event) {
    var el = event.target.closest && event.target.closest('a, button');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    if (el.hasAttribute('data-whatsapp')) {
      var where = el.classList.contains('whatsapp-float') ? 'flutuante' : (el.closest('.hero') ? 'topo' : 'contato');
      track('whatsapp-' + where);
    } else if (el.classList.contains('video-poster')) {
      track('video: ' + videoName(el));
    } else if (el.classList.contains('language-option')) {
      track('idioma-' + el.getAttribute('data-lang'));
    } else if (el.id === 'copy-email') {
      track('email-copiado');
    } else if (href.indexOf('mailto:') === 0) {
      track('email');
    } else if (href === '#clientes') {
      track('ver-trabalhos');
    } else if (/instagram\.com\/lhvideoeditor/.test(href)) {
      track('instagram');
    } else if (/linkedin\.com\/in\/lhvideoeditor/.test(href)) {
      track('linkedin');
    } else if (/x\.com\/lhvideoeditor/.test(href)) {
      track('x');
    } else if (/^https?:/.test(href)) {
      track('link: ' + href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''));
    }
  }, true);

  applyLanguage(detectLanguage(), false);
})();
