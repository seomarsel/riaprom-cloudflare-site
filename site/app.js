(() => {
  const GH_SOURCE = {"owner":"seomarsel","repo":"riaprom-cloudflare-site","branch":"main"};
  const FALLBACK_LEAD_ENDPOINT = "https://riaprom.pages.dev/api/lead";
  const ROOT_PREFIX = (document.body && document.body.dataset && document.body.dataset.rootPrefix) || '';
  const CURRENT_SVC_SLUG = (document.body && document.body.dataset && document.body.dataset.serviceSlug) || '';
  const CURRENT_SVC_ID = (document.body && document.body.dataset && document.body.dataset.serviceId) || '';
  const CURRENT_PAGE_SLUG = (document.body && document.body.dataset && document.body.dataset.pageSlug) || '';
  const CURRENT_PAGE_ID = (document.body && document.body.dataset && document.body.dataset.pageId) || '';
  const CURRENT_PAGE_TEMPLATE = (document.body && document.body.dataset && document.body.dataset.pageTemplate) || '';

  const ACCENT_MAP = {
    terracotta: { primary: '#e01e1e', hover: '#b81414' },
    cobalt: { primary: '#1D4ED8', hover: '#1E40AF' },
    emerald: { primary: '#0e5a3c', hover: '#0a462e' },
    slate: { primary: '#0F172A', hover: '#1E293B' }
  };

  const DEFAULT_REELS = [
    { id: 'reel-1', src: 'https://riaprom.ru/insta/1.mp4', poster: '', title: 'Рабочий день в боксе', subtitle: 'Видео из ремзоны · 01' },
    { id: 'reel-2', src: 'https://riaprom.ru/insta/2.mp4', poster: '', title: 'Диагностика и обслуживание', subtitle: 'Видео из ремзоны · 02' },
    { id: 'reel-3', src: 'https://riaprom.ru/insta/3.mp4', poster: '', title: 'Проверка узлов и ходовой', subtitle: 'Видео из ремзоны · 03' },
    { id: 'reel-4', src: 'https://riaprom.ru/insta/4.mp4', poster: '', title: 'Замена расходников и жидкостей', subtitle: 'Видео из ремзоны · 04' },
    { id: 'reel-5', src: 'https://riaprom.ru/insta/5.mp4', poster: '', title: 'Подъёмники и оснащение постов', subtitle: 'Видео из ремзоны · 05' },
    { id: 'reel-6', src: 'https://riaprom.ru/insta/6.mp4', poster: '', title: 'Ремонт и настройка систем', subtitle: 'Видео из ремзоны · 06' },
    { id: 'reel-7', src: 'https://riaprom.ru/insta/7.mp4', poster: '', title: 'Контроль качества перед выдачей', subtitle: 'Видео из ремзоны · 07' },
    { id: 'reel-8', src: 'https://riaprom.ru/insta/8.mp4', poster: '', title: 'Команда автоцентра РиаПром', subtitle: 'Видео из ремзоны · 08' }
  ];

  const DEFAULT_PHOTOS = [
    { src: '', icon: 'car',    title: 'Зона приёмки',        text: 'Встречаем, осматриваем авто и согласуем работы' },
    { src: '', icon: 'lift',   title: 'Посты ремонта',       text: 'Подъёмники и профессиональное оборудование' },
    { src: '', icon: 'wrench', title: 'Ремонт двигателей',   text: 'Диагностика и капитальный ремонт двигателей' },
    { src: '', icon: 'car',    title: 'Мастера за работой',  text: 'Узкопрофильные специалисты с аттестацией' },
    { src: '', icon: 'tire',   title: 'Сход-развал',         text: 'Компьютерный стенд регулировки углов' },
    { src: '', icon: 'parts',  title: 'Ремонт ходовой',      text: 'Подвеска, рулевое управление, тормозная система' }
  ];

  const DEFAULT_REVIEWS = [
    { name: 'Александр', car: 'BMW', src: '', icon: 'tire', from: 'Яндекс',
      text: 'Отличное отношение к клиентам, человеческий подход к решению проблемы, адекватная стоимость ремонта. Мастер-приёмщик и механик Сергей — спасибо за решённую проблему с ремонтом и сход-развалом. Рекомендую сервис к посещению.' },
    { name: 'Артём', car: 'Porsche Macan', src: '', icon: 'lift', from: '2ГИС',
      text: 'Неоднократно бывал в этом сервисе. Высокая компетентность мастеров и качество, которое я получаю по ремонту автомобиля, сопоставимы с дилерским. Мастер знает и умеет от ремонта электрики до разбора мотора и коробки, всегда подскажет, что нужно делать срочно, а что можно отложить.' },
    { name: 'Виталий', car: 'Lada Granta Sport', src: '', icon: 'car', from: 'Яндекс',
      text: 'Обращаюсь уже не первый раз и каждый раз остаюсь доволен качеством обслуживания. Хочу отметить администратора — он всегда готов помочь в решении любых вопросов. Каждый этап ремонта на связи с клиентом. Свою машину доверяю только им.' },
    { name: 'Марина', car: 'Kia Rio', src: '', icon: 'tire', from: '2ГИС',
      text: 'Делали ремонт ходовой: меняли рычаги и стойки стабилизатора. Показали старые детали, объяснили, что именно изношено. Сроки выдержали, о каждом этапе предупреждали по телефону.' },
    { name: 'Ильдар', car: 'Toyota Camry', src: '', icon: 'wrench', from: 'Яндекс',
      text: 'Приехал на плановое ТО. Сделали быстро, показали замененные детали, объяснили, что стоит поменять в ближайшее время, а что подождёт. Без навязывания лишнего — это дорогого стоит.' },
    { name: 'Екатерина', car: 'Hyundai Solaris', src: '', icon: 'wrench', from: '2ГИС',
      text: 'Обращалась с ремонтом двигателя. Мастер сразу назвал причину неисправности и точную стоимость, гарантию на работы дали письменно. Машина работает как новая, обязательно вернусь.' }
  ];

  let REELS = DEFAULT_REELS.slice();
  let PHOTOS = DEFAULT_PHOTOS.slice();
  let REVIEWS = DEFAULT_REVIEWS.slice();

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && typeof val === 'string' && val.trim()) {
      el.textContent = val;
    }
  }

  function safeHref(raw, fallback) {
    const t = String(raw || '').trim();
    if (!t) return fallback || '#contacts';
    if (t.startsWith('#') || t.startsWith('/')) return t;
    const low = t.toLowerCase();
    if (low.startsWith('https://') || low.startsWith('http://') || low.startsWith('tel:') || low.startsWith('mailto:')) {
      return t;
    }
    if (/^(?:(?:\.\.\/){1,2}|\.\/)(?:#[a-z0-9_-]+)?$/i.test(t)) {
      return t;
    }
    if (/^(?:(?:\.\.\/){0,2}|\.\/)?[a-z0-9_-]+(?:\/[a-z0-9_-]+)*\/(?:#[a-z0-9_-]+)?$/i.test(t)) {
      return t;
    }
    if (/^(?:(?:\.\.\/){0,2}|\.\/)?[a-z0-9_/-]+\.html(?:#[a-z0-9_-]+)?$/i.test(t)) {
      return t;
    }
    return fallback || '#contacts';
  }

  function resolveCanonicalHref(raw, defaultPath) {
    const fallback = defaultPath.startsWith('/') ? defaultPath : '/' + defaultPath;
    const t = String(raw || '').trim();
    if (!t) return fallback;
    if (/[\u0000-\u001f\u007f<>"'`]/.test(t)) return fallback;
    const low = t.toLowerCase();
    if (low.startsWith('https://') || low.startsWith('http://')) {
      try {
        const parsed = new URL(t);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
      } catch (_) {
        return fallback;
      }
      return fallback;
    }
    if (t.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(t)) return fallback;
    const withSlash = t.startsWith('/') ? t : '/' + t;
    if (withSlash.indexOf('..') !== -1) return fallback;
    return withSlash;
  }

  function setCanonicalHref(raw, defaultPath) {
    const el = document.getElementById('seo-canonical');
    if (!el) return;
    const canonical = resolveCanonicalHref(raw, defaultPath);
    let finalHref = canonical;
    if (
      canonical.startsWith('/') &&
      window.location &&
      /^https?:$/i.test(window.location.protocol) &&
      window.location.origin &&
      window.location.origin !== 'null'
    ) {
      finalHref = window.location.origin + canonical;
    }
    el.setAttribute('href', finalHref);
  }

  function safeImgSrc(raw) {
    const t = String(raw || '').trim();
    if (!t) return '';
    if (t.startsWith('/') && !t.startsWith('//')) {
      if (window.__PREVIEW_BRIDGE__ && window.location && window.location.protocol === 'about:' && t.startsWith('/uploads/')) {
        try {
          if (window.parent && window.parent.location && window.parent.location.origin && window.parent.location.origin !== 'null') {
            return window.parent.location.origin + t;
          }
        } catch (_) {}
      }
      return t;
    }
    const low = t.toLowerCase();
    if (low.startsWith('https://') || low.startsWith('http://')) {
      return t;
    }
    const strippedUploads = t.replace(/^(?:\.\.\/|\.\/)+(?=uploads\/)/i, '');
    if (/^uploads\/[a-z0-9][a-z0-9._/-]*$/i.test(strippedUploads) && !strippedUploads.includes('..')) {
      return (ROOT_PREFIX || '') + strippedUploads;
    }
    if (/^data:image\/(?:jpeg|jpg|png|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(t)) {
      return t;
    }
    return '';
  }

  function safeVideoSrc(raw) {
    const t = String(raw || '').trim();
    if (!t) return '';
    if (/[\u0000-\u001f\u007f<>"'`]/.test(t)) return '';
    if (t.startsWith('/') && !t.startsWith('//')) {
      return t.indexOf('..') !== -1 ? '' : t;
    }
    const low = t.toLowerCase();
    if (low.startsWith('https://') || low.startsWith('http://')) {
      return t.indexOf('..') !== -1 ? '' : t;
    }
    const stripped = t.replace(/^(?:\.\.\/|\.\/)+(?=(?:insta|uploads)\/)/i, '');
    if (/^(?:insta|uploads)\/[a-z0-9][a-z0-9._/-]*(?:#t=[0-9.,]+)?$/i.test(stripped) && stripped.indexOf('..') === -1) {
      return (ROOT_PREFIX || '') + stripped;
    }
    return '';
  }

  function withVideoThumb(src, hasPoster) {
    if (!src || hasPoster || src.indexOf('#') !== -1) return src;
    return src + '#t=0.1';
  }

  function cleanTel(phone) {
    const digits = String(phone || '').replace(/[^\d+]/g, '');
    if (!digits) return 'tel:+73472534699';
    const d = digits.replace(/\D/g, '');
    if (d.length === 10) return 'tel:+7' + d;
    if (d.length === 11 && d.startsWith('8')) return 'tel:+7' + d.slice(1);
    return 'tel:' + (digits.startsWith('+') ? digits : '+' + digits);
  }

  function pluralServices(n) {
    const m100 = n % 100;
    const m10 = n % 10;
    if (m100 >= 11 && m100 <= 14) return n + ' услуг';
    if (m10 === 1) return n + ' услуга';
    if (m10 >= 2 && m10 <= 4) return n + ' услуги';
    return n + ' услуг';
  }

  function createSvgIcon(symbolId) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 40 40');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', symbolId);
    svg.appendChild(use);
    return svg;
  }

  const RU_TRANSLIT = {
    а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',
    о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',
    ь:'',э:'e',ю:'yu',я:'ya'
  };

  function slugifyRu(str) {
    const src = String(str || '').toLowerCase();
    let out = '';
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      out += Object.prototype.hasOwnProperty.call(RU_TRANSLIT, ch) ? RU_TRANSLIT[ch] : ch;
    }
    return out.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72) || 'service';
  }

  const SYSTEMS_CAT_IDS = ['cat-7', 'cat-8', 'cat-9', 'cat-10', 'cat-11', 'cat-12', 'cat-13'];
  const DEFAULT_CATEGORY_SLUGS = {
    'cat-0': 'tehnicheskoe-obsluzhivanie',
    'cat-1': 'zamena-masla-i-zhidkostey',
    'cat-2': 'diagnostika-avtomobilya',
    'cat-3': 'remont-hodovoy-chasti',
    'cat-4': 'remont-tormoznoy-sistemy',
    'cat-5': 'remont-rulevogo-upravleniya',
    'cat-6': 'shod-razval',
    'cat-7': 'remont-sistemy-ohlazhdeniya',
    'cat-8': 'remont-toplivnoy-sistemy',
    'cat-9': 'remont-dvigatelya',
    'cat-10': 'remont-transmissii',
    'cat-11': 'remont-avtoelektriki',
    'cat-12': 'obsluzhivanie-konditsionera',
    'cat-13': 'remont-vyhlopnyh-sistem'
  };

  function findCategoryPageJs(cat, customPages) {
    if (!cat || !Array.isArray(customPages)) return null;
    const specSlug = DEFAULT_CATEGORY_SLUGS[cat.id];
    return customPages.find((pg) =>
      pg && (pg.categoryId === cat.id || pg.id === 'page-cat-' + cat.id || (specSlug && pg.slug === specSlug))
    ) || null;
  }

  function resolveCatSlugJs(cat, customPages) {
    if (!cat) return '';
    const matched = findCategoryPageJs(cat, customPages);
    if (matched && matched.slug) return matched.slug;
    return DEFAULT_CATEGORY_SLUGS[cat.id] || slugifyRu(cat.title || cat.quickLabel || cat.id || '');
  }

  function resolveSystemsSlugJs(customPages) {
    if (Array.isArray(customPages)) {
      const matched = customPages.find((pg) => pg && (pg.template === 'systems' || pg.id === 'page-sistemy-avtomobilya'));
      if (matched && matched.slug) return matched.slug;
    }
    return 'sistemy-avtomobilya';
  }

  function resolveCatalogSlugJs(customPages) {
    if (Array.isArray(customPages)) {
      const matched = customPages.find((pg) => pg && (pg.template === 'catalog' || pg.id === 'page-uslugi'));
      if (matched && matched.slug) return matched.slug;
    }
    return 'uslugi';
  }

  function normalizeLegacyHref(raw) {
    const t = String(raw || '').trim();
    if (!t || /^(?:https?:|tel:|mailto:|#)/i.test(t)) return t;
    const idxMatch = /^(?:(?:\.\.\/)*|\.\/|\/)?index\.html?(?:#([a-z0-9_-]+))?$/i.exec(t);
    if (idxMatch) return idxMatch[1] ? '#' + idxMatch[1] : '#top';
    const svcMatch = /^(?:(?:\.\.\/)*|\.\/|\/)?services\/([a-z0-9_-]+)\.html(?:#([a-z0-9_-]+))?$/i.exec(t);
    if (svcMatch) {
      const pfx = t.startsWith('/') ? '/' : '';
      return pfx + 'services/' + svcMatch[1] + '/' + (svcMatch[2] ? '#' + svcMatch[2] : '');
    }
    const pgMatch = /^(?:(?:\.\.\/)*|\.\/|\/)?([a-z0-9_-]+)\.html(?:#([a-z0-9_-]+))?$/i.exec(t);
    if (pgMatch) {
      const pfx = t.startsWith('/') ? '/' : '';
      return pfx + pgMatch[1] + '/' + (pgMatch[2] ? '#' + pgMatch[2] : '');
    }
    return t;
  }

  function resolveHref(raw, fallback) {
    const h = normalizeLegacyHref(safeHref(raw, fallback || '#contacts'));
    const isSubPage = Boolean(CURRENT_SVC_SLUG || CURRENT_PAGE_SLUG);
    if (h.startsWith('#')) {
      if (!isSubPage) return h;
      if (h === '#top') return ROOT_PREFIX || '/';
      const targetId = h.slice(1);
      if (targetId && document.getElementById(targetId)) return h;
      return (ROOT_PREFIX || '/') + h;
    }
    if (
      ROOT_PREFIX &&
      !h.startsWith('/') &&
      !h.startsWith('../') &&
      !/^(?:https?:|tel:|mailto:)/i.test(h)
    ) {
      return ROOT_PREFIX + h.replace(/^\.\//, '');
    }
    return h;
  }

  function applyLinkDataset(a, rawHref, resolvedHref) {
    const normRaw = normalizeLegacyHref(rawHref);
    if (normRaw.startsWith('#')) {
      const targetId = normRaw.slice(1);
      const isSubPage = Boolean(CURRENT_SVC_SLUG || CURRENT_PAGE_SLUG);
      if (isSubPage && (normRaw === '#top' || !targetId || !document.getElementById(targetId))) {
        a.dataset.homeLink = '1';
        a.dataset.hash = normRaw;
      }
      return;
    }
    const svcMatch = /^(?:(?:\.\.\/)*|\.\/|\/)?services\/([a-z0-9_-]+)(?:\.html|\/)(?:#([a-z0-9_-]+))?$/i.exec(resolvedHref);
    if (svcMatch) {
      a.dataset.serviceSlug = svcMatch[1];
      return;
    }
    const homeMatch = /^(?:(?:\.\.\/)+|\.\/|\/)(?:#([a-z0-9_-]+))?$/i.exec(resolvedHref);
    if (homeMatch) {
      a.dataset.homeLink = '1';
      a.dataset.hash = homeMatch[1] ? '#' + homeMatch[1] : '#top';
      return;
    }
    const relMatch = /^(?:(?:\.\.\/)*|\.\/|\/)?([a-z0-9_-]+)(?:\.html|\/)(?:#([a-z0-9_-]+))?$/i.exec(normRaw);
    if (relMatch) {
      const slug = relMatch[1].toLowerCase();
      const hash = relMatch[2] ? '#' + relMatch[2] : '';
      if (slug === 'index') {
        a.dataset.homeLink = '1';
        a.dataset.hash = hash || '#top';
      } else if (slug !== 'services') {
        a.dataset.pageSlug = slug;
        if (hash) a.dataset.hash = hash;
      }
    }
  }

  function renderSocialBlocks(links) {
    if (!Array.isArray(links) || !links.length) return;
    const symMap = { max: '#ic-max', telegram: '#ic-tg', vk: '#ic-vk', whatsapp: '#ic-wa' };
    ['hdr-msg', 'ct-msg', 'f-ico'].forEach((boxId) => {
      const box = document.getElementById(boxId);
      if (!box) return;
      box.replaceChildren();
      links.forEach((item) => {
        if (!item) return;
        let rawSocUrl = String(item.url || '').trim();
        if (item.platform === 'telegram') {
          if (/^@[a-z0-9_]{3,64}$/i.test(rawSocUrl)) {
            rawSocUrl = 'https://t.me/' + rawSocUrl.slice(1);
          } else if (/^(?:t\.me|telegram\.me)\/[a-z0-9_+/=-]+$/i.test(rawSocUrl)) {
            rawSocUrl = 'https://t.me/' + rawSocUrl.split('/').slice(1).join('/');
          }
        }
        const href = resolveHref(rawSocUrl, '#contacts');
        const a = document.createElement('a');
        a.href = href;
        const lbl = item.label || item.platform || 'Мессенджер';
        a.setAttribute('aria-label', 'Написать в ' + lbl);
        a.title = lbl;
        if (href.startsWith('http://') || href.startsWith('https://')) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        } else {
          a.addEventListener('click', (e) => {
            e.preventDefault();
            const contacts = $('#contacts');
            if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
          });
        }
        a.appendChild(createSvgIcon(symMap[item.platform] || '#ic-max'));
        box.appendChild(a);
      });
    });
  }

  function upgradeSeoMainMenuJs(navItems, customPages) {
    const sysSlug = resolveSystemsSlugJs(customPages);
    const sysHref = sysSlug + '/';
    let next = navItems.filter((item) => {
      if (item && item.id === 'nav-1' && /^главная$/i.test(String(item.label || '').trim())) {
        const h = String(item.href || '').trim();
        if (!h || h === '#top' || h === '/' || h === './' || h === 'index.html') return false;
      }
      return true;
    });
    next = next.map((item) => (
      item && item.id === 'nav-3' && String(item.label || '').trim() === 'АКЦИИ!'
        ? { ...item, label: 'Акции' }
        : item
    ));
    const hasLegacyAdv = next.some((item) => item && item.id === 'nav-6' && Array.isArray(item.subItems) && item.subItems.some((s) => s && (s.id === 'ns-8' || s.id === 'ns-9' || s.id === 'ns-adv')));
    const hasAbout = next.some((item) => item && item.id === 'nav-7');
    if (hasLegacyAdv && hasAbout) {
      next = next
        .filter((item) => !item || item.id !== 'nav-6')
        .map((item) => {
          if (!item || item.id !== 'nav-7') return item;
          const legacySubIds = { 'ns-10': 1, 'ns-11': 1, 'ns-12': 1 };
          const subs = Array.isArray(item.subItems) ? item.subItems : [];
          if (subs.every((s) => s && legacySubIds[s.id])) {
            return {
              ...item,
              href: 'o-nas/',
              subItems: [
                { id: 'ns-adv', label: 'Преимущества', href: 'preimuschestva/' },
                { id: 'ns-7', label: 'Гарантия на работы', href: 'garantiya/' }
              ]
            };
          }
          return item;
        });
    }
    next = next.map((item) => {
      if (!item || item.id !== 'nav-2') return item;
      let subs = Array.isArray(item.subItems) ? item.subItems.slice() : [];
      subs = subs.filter((s) => !(s && s.id === 'ns-all' && s.href === 'uslugi/'));
      const isCatMenu = subs.some((s) => s && /^ns-cat-/.test(s.id || ''));
      const hasSys = subs.some((s) => s && (s.id === 'ns-sys' || s.href === sysHref));
      if (isCatMenu && !hasSys) {
        subs = [{ id: 'ns-sys', label: 'Системы автомобиля', href: sysHref }, ...subs];
      }
      subs = subs.map((sub) => {
        if (!sub || !/^ns-cat-/.test(sub.id || '') || !Array.isArray(sub.subItems)) return sub;
        const allAuto = sub.subItems.length > 0 && sub.subItems.every((c) => c && /^ns-svc-/.test(c.id || ''));
        if (allAuto && sub.subItems.length > 5) {
          return { ...sub, subItems: sub.subItems.slice(0, 5) };
        }
        return sub;
      });
      return { ...item, subItems: subs };
    });
    return next;
  }

  function renderMainMenu(navItems, categories, customPages) {
    const ul = document.getElementById('main-menu');
    if (!ul || !Array.isArray(navItems) || !navItems.length) return;
    const cleanedItems = upgradeSeoMainMenuJs(navItems, customPages);
    const nav = $('#nav');
    const burgerEl = $('#burger');
    const closeNavMenu = () => {
      if (nav) nav.classList.remove('open');
      if (burgerEl) burgerEl.setAttribute('aria-expanded', 'false');
      $$('.has-sub.open, .sub-has-child.open', ul).forEach((el) => el.classList.remove('open'));
    };
    ul.replaceChildren();

    cleanedItems.forEach((item) => {
      if (!item || !item.label) return;
      const li = document.createElement('li');
      const rawTop = safeHref(item.href, '#top');
      const resTop = resolveHref(rawTop, '#top');
      const isPromo = item.id === 'nav-3' || /^(?:\/|\.\.\/)*aktsii\/?(?:#.*)?$/i.test(rawTop);
      const subs = Array.isArray(item.subItems) ? item.subItems.filter((s) => s && s.label) : [];
      if (subs.length > 0) {
        li.className = 'has-sub';
        const rowTop = document.createElement('div');
        rowTop.className = 'nav-row';
        const topA = document.createElement('a');
        topA.href = resTop;
        applyLinkDataset(topA, rawTop, resTop);
        if (isPromo) topA.className = 'nav-promo';
        topA.textContent = item.label;
        topA.addEventListener('click', () => {
          closeNavMenu();
        });

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-tog';
        btn.setAttribute('aria-haspopup', 'true');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Открыть подменю ' + item.label);

        const chev = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        chev.setAttribute('class', 'chev');
        chev.setAttribute('viewBox', '0 0 10 10');
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', 'M1 3l4 4 4-4');
        p.setAttribute('fill', 'none');
        p.setAttribute('stroke', 'currentColor');
        p.setAttribute('stroke-width', '1.8');
        chev.appendChild(p);
        btn.appendChild(chev);
        rowTop.append(topA, btn);

        const hasNested = subs.some(
          (s) => Array.isArray(s.subItems) && s.subItems.some((c) => c && c.label)
        );
        const subUl = document.createElement('ul');
        subUl.className = hasNested ? 'sub has-nested' : 'sub';

        subs.forEach((sub) => {
          const sLi = document.createElement('li');
          const sA = document.createElement('a');
          let rawSub = safeHref(sub.href, '#top');
          const legacySubP = /^#p(\d+)$/.exec(rawSub);
          if (legacySubP && (item.id === 'nav-2' || /^ns-cat-/.test(sub.id || '')) && Array.isArray(categories)) {
            const subCat = categories[Number(legacySubP[1])];
            if (subCat) {
              rawSub = resolveCatSlugJs(subCat, customPages) + '/';
            }
          }
          const resSub = resolveHref(rawSub, '#top');
          sA.href = resSub;
          applyLinkDataset(sA, rawSub, resSub);
          sA.addEventListener('click', () => {
            closeNavMenu();
          });

          const children = Array.isArray(sub.subItems)
            ? sub.subItems.filter((c) => c && c.label)
            : [];
          if (children.length > 0) {
            sLi.className = 'sub-has-child';
            const row = document.createElement('div');
            row.className = 'sub-row';
            const lblSpan = document.createElement('span');
            lblSpan.className = 'sub-lbl';
            lblSpan.textContent = sub.label;
            sA.appendChild(lblSpan);

            const tog = document.createElement('button');
            tog.type = 'button';
            tog.className = 'sub-tog';
            tog.setAttribute('aria-label', 'Показать услуги раздела ' + sub.label);
            tog.setAttribute('aria-expanded', 'false');
            const sChev = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            sChev.setAttribute('class', 'sub-chev');
            sChev.setAttribute('viewBox', '0 0 10 10');
            const sp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            sp.setAttribute('d', 'M3 1l4 4-4 4');
            sp.setAttribute('fill', 'none');
            sp.setAttribute('stroke', 'currentColor');
            sp.setAttribute('stroke-width', '1.8');
            sp.setAttribute('stroke-linecap', 'round');
            sp.setAttribute('stroke-linejoin', 'round');
            sChev.appendChild(sp);
            tog.appendChild(sChev);

            tog.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              const opened = sLi.classList.toggle('open');
              tog.setAttribute('aria-expanded', String(opened));
              $$('.sub-has-child', subUl).forEach((other) => {
                if (other !== sLi) {
                  other.classList.remove('open');
                  const ob = $('.sub-tog', other);
                  if (ob) ob.setAttribute('aria-expanded', 'false');
                }
              });
            });

            const lvl3 = document.createElement('ul');
            lvl3.className = 'sub-lvl3';
            const hdrLi = document.createElement('li');
            hdrLi.className = 'sub-lvl3-t';
            hdrLi.setAttribute('aria-hidden', 'true');
            hdrLi.textContent = 'Популярные услуги';
            lvl3.appendChild(hdrLi);
            children.forEach((child) => {
              const cLi = document.createElement('li');
              const cA = document.createElement('a');
              const rawChild = safeHref(child.href, '#prices');
              const resChild = resolveHref(rawChild, '#prices');
              cA.href = resChild;
              applyLinkDataset(cA, rawChild, resChild);
              cA.textContent = child.label;
              cA.addEventListener('click', () => {
                closeNavMenu();
              });
              cLi.appendChild(cA);
              lvl3.appendChild(cLi);
            });

            row.append(sA, tog);
            sLi.append(row, lvl3);
          } else {
            if (sub.id === 'ns-all' || sub.id === 'ns-sys') sLi.className = 'sub-all';
            sA.textContent = sub.label;
            sLi.appendChild(sA);
          }
          subUl.appendChild(sLi);
        });

        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const open = li.classList.toggle('open');
          btn.setAttribute('aria-expanded', String(open));
          $$('.has-sub', ul).forEach((other) => {
            if (other !== li) {
              other.classList.remove('open');
              const ob = $('.nav-tog', other) || $('button', other);
              if (ob) ob.setAttribute('aria-expanded', 'false');
            }
          });
        });

        li.append(rowTop, subUl);
      } else {
        const a = document.createElement('a');
        a.href = resTop;
        applyLinkDataset(a, rawTop, resTop);
        if (isPromo) a.className = 'nav-promo';
        a.textContent = item.label;
        a.addEventListener('click', () => {
          closeNavMenu();
        });
        li.appendChild(a);
      }
      ul.appendChild(li);
    });
  }

  function buildServiceLookup(servicePages) {
    const byId = {};
    const bySlug = {};
    if (Array.isArray(servicePages)) {
      servicePages.forEach((sp) => {
        if (!sp) return;
        if (sp.id) byId[sp.id] = sp;
        if (sp.slug) bySlug[sp.slug] = sp;
      });
    }
    return { byId, bySlug };
  }

  function createServiceRowLi(row, page) {
    const li = document.createElement('li');
    const slug = (page && page.slug) ? page.slug : slugifyRu(row.name || '');
    const published = page ? page.published !== false : true;
    if (published) {
      const a = document.createElement('a');
      a.className = 'row-link';
      a.href = ROOT_PREFIX + 'services/' + slug + '/';
      a.dataset.serviceSlug = slug;
      const nameWrap = document.createElement('span');
      nameWrap.className = 'row-name';
      nameWrap.appendChild(document.createTextNode(row.name || ''));
      const arr = document.createElement('i');
      arr.className = 'row-arr';
      arr.setAttribute('aria-hidden', 'true');
      arr.textContent = '→';
      nameWrap.appendChild(arr);
      const b = document.createElement('b');
      b.textContent = row.price || '';
      a.append(nameWrap, b);
      li.appendChild(a);
    } else {
      const div = document.createElement('div');
      div.className = 'row-static';
      const sp = document.createElement('span');
      sp.textContent = row.name || '';
      const b = document.createElement('b');
      b.textContent = row.price || '';
      div.append(sp, b);
      li.appendChild(div);
    }
    return li;
  }

  function renderPriceCategories(categories, servicePages, customPages, indexMap) {
    const pillBox = document.getElementById('pills');
    const accBox = document.getElementById('acc');
    if (!pillBox || !accBox || !Array.isArray(categories) || !categories.length) return;
    const lookup = buildServiceLookup(servicePages);

    pillBox.replaceChildren();
    accBox.replaceChildren();

    categories.forEach((cat, localIdx) => {
      const idx = Array.isArray(indexMap) && Number.isInteger(indexMap[localIdx]) ? indexMap[localIdx] : localIdx;
      const a = document.createElement('a');
      a.className = 'qp';
      a.href = '#p' + idx;
      a.dataset.i = String(idx);
      a.textContent = cat.quickLabel || cat.title || 'Раздел';
      pillBox.appendChild(a);

      const article = document.createElement('article');
      article.className = 'acc';
      article.id = 'p' + idx;
      article.setAttribute('data-base', '1');

      const accHead = document.createElement('div');
      accHead.className = 'acc-head';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'acc-h';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'p' + idx + 'b');

      const spanT = document.createElement('span');
      spanT.className = 'acc-t';
      spanT.textContent = cat.title || 'Категория';

      const rows = Array.isArray(cat.items) ? cat.items : [];
      const spanCnt = document.createElement('span');
      spanCnt.className = 'cnt';
      spanCnt.textContent = pluralServices(rows.length);

      const chev = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      chev.setAttribute('class', 'acc-chev');
      chev.setAttribute('viewBox', '0 0 10 10');
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', 'M1 3l4 4 4-4');
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'currentColor');
      p.setAttribute('stroke-width', '1.8');
      chev.appendChild(p);

      btn.append(spanT, spanCnt, chev);
      accHead.appendChild(btn);

      const body = document.createElement('div');
      body.className = 'acc-b';
      body.id = 'p' + idx + 'b';
      body.setAttribute('role', 'region');

      const inner = document.createElement('div');
      inner.className = 'acc-in';
      const ul = document.createElement('ul');
      ul.className = 'rows';

      rows.forEach((row) => {
        ul.appendChild(createServiceRowLi(row, lookup.byId[row.id]));
      });

      inner.appendChild(ul);

      const catPage = findCategoryPageJs(cat, customPages);
      if (!catPage || catPage.published !== false) {
        const catSlug = resolveCatSlugJs(cat, customPages);
        if (catSlug) {
          const foot = document.createElement('div');
          foot.className = 'acc-foot';
          const catA = document.createElement('a');
          catA.className = 'acc-cat-link';
          catA.href = (ROOT_PREFIX || '') + catSlug + '/';
          catA.dataset.pageSlug = catSlug;
          catA.textContent = 'Все услуги раздела «' + (cat.title || 'Раздел') + '» →';
          foot.appendChild(catA);
          inner.appendChild(foot);
        }
      }

      body.appendChild(inner);
      article.append(accHead, body);
      accBox.appendChild(article);
    });
  }

  function hydrateServicePage(data) {
    const titleEl = document.getElementById('svc-page-title');
    if (!titleEl || !Array.isArray(data.servicePages)) return;
    const lookup = buildServiceLookup(data.servicePages);
    const svc =
      (CURRENT_SVC_SLUG && lookup.bySlug[CURRENT_SVC_SLUG]) ||
      (CURRENT_SVC_ID && lookup.byId[CURRENT_SVC_ID]) ||
      data.servicePages.find((sp) => sp && (sp.slug === CURRENT_SVC_SLUG || sp.id === CURRENT_SVC_ID));
    if (!svc) return;

    const brand = data.brandName || 'Автоцентр РиаПром';
    document.title = svc.seoTitle || (svc.title + ' — ' + brand);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && svc.seoDescription) {
      metaDesc.setAttribute('content', svc.seoDescription);
    }
    setCanonicalHref(svc.seoCanonical, '/services/' + (svc.slug || CURRENT_SVC_SLUG) + '/');

    setText('svc-cat-crumb', svc.categoryTitle);
    setText('svc-title-crumb', svc.title);
    setText('svc-cat-badge', svc.categoryTitle);
    setText('svc-page-title', svc.title);
    setText('svc-short-desc', svc.shortDescription);
    setText('svc-price-val', svc.price);
    setText('svc-duration-val', svc.duration);
    setText('svc-warranty-val', svc.warranty);
    setText('svc-aside-price', svc.price);
    setText('svc-aside-cat', svc.categoryTitle);
    setText('svc-aside-duration', svc.duration);
    setText('svc-aside-warranty', svc.warranty);

    const catObj = Array.isArray(data.priceCategories)
      ? data.priceCategories.find((c) => c.id === svc.categoryId || c.title === svc.categoryTitle)
      : null;
    const catSlug = catObj ? resolveCatSlugJs(catObj, data.customPages) : '';
    const catCrumb = document.getElementById('svc-cat-crumb');
    if (catCrumb && catSlug) {
      catCrumb.setAttribute('href', (ROOT_PREFIX || '../../') + catSlug + '/');
      delete catCrumb.dataset.homeLink;
      delete catCrumb.dataset.hash;
      catCrumb.dataset.pageSlug = catSlug;
    }
    const catBack = document.getElementById('svc-cat-back');
    if (catBack && catSlug) {
      catBack.setAttribute('href', (ROOT_PREFIX || '../../') + catSlug + '/');
      catBack.dataset.pageSlug = catSlug;
      catBack.textContent = 'Страница раздела «' + (svc.categoryTitle || (catObj && catObj.title) || 'Раздел') + '» →';
    }

    const fullBox = document.getElementById('svc-full-desc');
    if (fullBox && typeof svc.fullDescription === 'string') {
      const paras = svc.fullDescription.split(/\n+/).map((s) => s.trim()).filter(Boolean);
      if (paras.length) {
        fullBox.replaceChildren();
        paras.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          fullBox.appendChild(p);
        });
      }
    }

    const stagesBox = document.getElementById('svc-stages-list');
    if (stagesBox && Array.isArray(svc.stages) && svc.stages.length) {
      stagesBox.replaceChildren();
      svc.stages.forEach((st) => {
        if (!st || !String(st).trim()) return;
        const li = document.createElement('li');
        li.textContent = String(st).trim();
        stagesBox.appendChild(li);
      });
    }

    const firstCalcOpt = document.querySelector('#calcForm .opts label');
    if (firstCalcOpt) {
      const radio = firstCalcOpt.querySelector('input[type="radio"]');
      if (radio) {
        radio.value = svc.title;
        radio.checked = true;
        firstCalcOpt.replaceChildren(radio, document.createTextNode(svc.title));
      }
    }

    const sibUl = document.getElementById('svc-siblings-rows');
    if (sibUl && catObj && Array.isArray(catObj.items)) {
      const siblings = catObj.items.filter((it) => it && it.id !== svc.id);
      sibUl.replaceChildren();
      siblings.forEach((row) => {
        sibUl.appendChild(createServiceRowLi(row, lookup.byId[row.id]));
      });
    }
  }

  function hydrateCustomPage(data) {
    const titleEl = document.getElementById('pg-page-title');
    if (!titleEl || !Array.isArray(data.customPages)) return;
    const pg = data.customPages.find(
      (item) => item && (item.slug === CURRENT_PAGE_SLUG || item.id === CURRENT_PAGE_ID),
    );
    if (!pg) return;

    const brand = data.brandName || 'Автоцентр РиаПром';
    document.title = pg.seoTitle || (pg.title + ' — ' + brand);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && pg.seoDescription) {
      metaDesc.setAttribute('content', pg.seoDescription);
    }
    setCanonicalHref(pg.seoCanonical, '/' + (pg.slug || CURRENT_PAGE_SLUG) + '/');

    setText('pg-nav-crumb', pg.navLabel || pg.title);
    setText('pg-eyebrow', pg.eyebrow);
    setText('pg-page-title', pg.title);
    setText('pg-lead', pg.lead);
    setText('pg-sec-heading', pg.sectionHeading);
    setText('pg-hl-heading', pg.highlightsHeading);
    setText('pg-cards-heading', pg.cardsHeading);
    setText('pg-cta-heading', pg.ctaHeading);
    setText('pg-cta-text', pg.ctaText);
    setText('pg-cta-btn', pg.ctaBtnText);

    const factsBox = document.getElementById('pg-facts');
    if (factsBox && Array.isArray(pg.facts)) {
      factsBox.replaceChildren();
      pg.facts.forEach((f) => {
        if (!f || (!f.label && !f.value)) return;
        const wrap = document.createElement('div');
        wrap.className = 'svc-fact';
        const sm = document.createElement('small');
        sm.textContent = f.label || '';
        const st = document.createElement('strong');
        st.textContent = f.value || '';
        wrap.append(sm, st);
        factsBox.appendChild(wrap);
      });
    }

    const introBox = document.getElementById('pg-intro-text');
    if (introBox && typeof pg.introText === 'string') {
      const paras = pg.introText.split(/\n+/).map((s) => s.trim()).filter(Boolean);
      if (paras.length) {
        introBox.replaceChildren();
        paras.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          introBox.appendChild(p);
        });
      }
    }

    const hlList = document.getElementById('pg-hl-list');
    if (hlList && Array.isArray(pg.highlights)) {
      hlList.replaceChildren();
      pg.highlights.forEach((item) => {
        if (!item || !String(item).trim()) return;
        const li = document.createElement('li');
        li.textContent = String(item).trim();
        hlList.appendChild(li);
      });
    }

    const cardsBox = document.getElementById('pg-cards-grid');
    if (cardsBox && Array.isArray(pg.cards)) {
      cardsBox.replaceChildren();
      pg.cards.forEach((card) => {
        const art = document.createElement('article');
        art.className = 'ab-card';
        if (card.badge) {
          const bdg = document.createElement('span');
          bdg.className = 'pg-card-badge';
          bdg.textContent = card.badge;
          art.appendChild(bdg);
        }
        const h3 = document.createElement('h3');
        h3.textContent = card.title || '';
        art.appendChild(h3);
        if (card.subtitle) {
          const sub = document.createElement('p');
          sub.className = 'pg-card-sub';
          sub.textContent = card.subtitle;
          art.appendChild(sub);
        }
        if (card.text) {
          const p = document.createElement('p');
          p.textContent = card.text;
          art.appendChild(p);
        }
        if (card.meta) {
          const meta = document.createElement('div');
          meta.className = 'pg-card-meta';
          meta.textContent = card.meta;
          art.appendChild(meta);
        }
        cardsBox.appendChild(art);
      });
    }

    if ((pg.template === 'category' || pg.template === 'systems' || CURRENT_PAGE_TEMPLATE === 'category' || CURRENT_PAGE_TEMPLATE === 'systems') && Array.isArray(data.priceCategories)) {
      let currentCat = null;
      if (pg.template === 'category' || CURRENT_PAGE_TEMPLATE === 'category') {
        const targetCatId = pg.categoryId || (pg.id && pg.id.startsWith('page-cat-') ? pg.id.slice('page-cat-'.length) : '');
        currentCat = data.priceCategories.find((c) =>
          c && (
            (targetCatId && c.id === targetCatId) ||
            resolveCatSlugJs(c, data.customPages) === pg.slug ||
            c.title === pg.title
          )
        );
        const catRowsUl = document.getElementById('cat-services-rows');
        if (currentCat && catRowsUl) {
          const lookup = buildServiceLookup(data.servicePages);
          const rows = Array.isArray(currentCat.items) ? currentCat.items : [];
          catRowsUl.replaceChildren();
          rows.forEach((row) => {
            catRowsUl.appendChild(createServiceRowLi(row, lookup.byId[row.id]));
          });
          setText('cat-acc-title', currentCat.title);
          setText('cat-acc-count', pluralServices(rows.length));
          setText('cat-sec-prices-heading', 'Цены раздела «' + currentCat.title + '»');
        }
      }
      const catPillsBox = document.getElementById('cat-pills');
      if (catPillsBox) {
        catPillsBox.replaceChildren();
        const catalogSlug = resolveCatalogSlugJs(data.customPages);
        const allLink = document.createElement('a');
        allLink.className = 'qp';
        allLink.href = (ROOT_PREFIX || '../') + catalogSlug + '/';
        allLink.dataset.pageSlug = catalogSlug;
        allLink.textContent = 'Все цены';
        catPillsBox.appendChild(allLink);

        const isSysPage = pg.template === 'systems' || CURRENT_PAGE_TEMPLATE === 'systems';
        const sysSlug = resolveSystemsSlugJs(data.customPages);
        const sysLink = document.createElement('a');
        sysLink.className = isSysPage ? 'qp on' : 'qp';
        sysLink.href = (ROOT_PREFIX || '../') + sysSlug + '/';
        sysLink.dataset.pageSlug = sysSlug;
        sysLink.textContent = 'Системы автомобиля';
        catPillsBox.appendChild(sysLink);

        data.priceCategories.forEach((c) => {
          const cp = findCategoryPageJs(c, data.customPages);
          if (cp && cp.published === false) return;
          const cSlug = resolveCatSlugJs(c, data.customPages);
          const a = document.createElement('a');
          const isCurrent = !isSysPage && Boolean(currentCat && c.id === currentCat.id);
          a.className = isCurrent ? 'qp on' : 'qp';
          a.href = (ROOT_PREFIX || '../') + cSlug + '/';
          a.dataset.pageSlug = cSlug;
          a.textContent = c.quickLabel || c.title;
          catPillsBox.appendChild(a);
        });
      }
    }
  }

  let rebuildReelsFn = null;
  let rebuildGalleryFn = null;
  let rebuildReviewsFn = null;

  function applyContent(data) {
    if (!data || typeof data !== 'object') return;
    const isServicePage = Boolean(document.getElementById('svc-page-title'));
    const isCustomPage = Boolean(document.getElementById('pg-page-title'));

    const theme = ACCENT_MAP[data.accentTheme] || ACCENT_MAP.terracotta;
    document.body.style.setProperty('--red', theme.primary);
    document.body.style.setProperty('--red-d', theme.hover);

    const LEGACY_SEO_HEADINGS = {
      'Цены на ремонт': 'Цены на ремонт авто в Уфе',
      'Как выглядит сервис': 'Фотогалерея автосервиса в Уфе',
      'Что говорят наши клиенты': 'Отзывы об автосервисе «РиаПром»',
      'Автосервис «Риапром»': 'Надёжный автосервис в Уфе с 1996 года',
      'Автосервис «РиаПром»': 'Надёжный автосервис в Уфе с 1996 года',
      'Как нас найти': 'Контакты автосервиса в Уфе',
    };
    const resolveHydratedHeading = (val) => {
      const trimmed = typeof val === 'string' ? val.trim() : '';
      return LEGACY_SEO_HEADINGS[trimmed] || trimmed;
    };

    if (!isServicePage && !isCustomPage) {
      document.title =
        (typeof data.seoTitle === 'string' && data.seoTitle.trim()) ||
        'Автосервис в Уфе «РиаПром» — ремонт авто и ТО с 1996 года';
      setCanonicalHref(data.seoCanonical, '/');
    }
    if (data.brandName) {
      setText('footer-brand', data.brandName);
    }

    setText('hdr-cta-btn', data.headerCtaText);
    setText('hero-description', data.heroDescription);
    setText('hero-cta', data.heroCtaText);
    setText('toReviews', data.heroReviewsBtnText);
    setText('prices-heading', resolveHydratedHeading(data.pricesHeading));
    setText('prices-note-text', data.pricesNote);
    setText('reelsEyebrow', data.reelsEyebrow);
    setText('reelsTitle', data.reelsHeading);
    setText('galEyebrow', data.galleryEyebrow);
    setText('galTitle', resolveHydratedHeading(data.galleryHeading));
    setText('rvEyebrow', data.reviewsEyebrow);
    setText('rvTitle', resolveHydratedHeading(data.reviewsHeading));
    if (data.reviewsMoreText) {
      const moreEl = document.getElementById('rvMore');
      if (moreEl) {
        const svg = moreEl.querySelector('svg');
        moreEl.textContent = data.reviewsMoreText + ' ';
        if (svg) moreEl.appendChild(svg);
      }
    }
    setText('about-eyebrow', data.aboutEyebrow);
    setText('about-heading', resolveHydratedHeading(data.aboutHeading));
    setText('about-tagline', data.tagline);
    setText('about-text', data.aboutText);
    setText('ab-end-title', data.aboutCtaHeading);
    setText('ab-end-text', data.aboutCtaText);
    setText('ab-end-btn', data.aboutCtaBtnText);
    setText('ctEyebrow', data.contactsEyebrow);
    setText('ctTitle', resolveHydratedHeading(data.contactsHeading));
    setText('ct-cta-btn', data.contactsCtaText);
    setText('f-social-heading', data.footerSocialHeading);
    setText('footer-note', data.footerNote);

    if (data.footerHeadline) {
      setText('footer-headline', data.footerHeadline);
    } else if (data.brandName || data.city) {
      setText(
        'footer-headline',
        (data.brandName || 'АВТОЦЕНТР РИАПРОМ') + ' — автосервис в г. ' + (data.city || 'Уфа'),
      );
    }

    const rawPhones = [
      data.phone,
      ...(Array.isArray(data.extraPhones) ? data.extraPhones : []),
    ]
      .map((x) => String(x || '').trim())
      .filter(Boolean);
    const phonesList = [];
    rawPhones.forEach((p) => {
      if (!phonesList.includes(p)) phonesList.push(p);
    });
    if (phonesList.length) {
      const fillPhoneList = (containerId, singleId, linkClass, separator) => {
        const box = document.getElementById(containerId);
        if (box) {
          box.replaceChildren();
          phonesList.forEach((num, idx) => {
            if (idx > 0 && separator) box.appendChild(document.createTextNode(separator));
            const a = document.createElement('a');
            if (idx === 0 && singleId) a.id = singleId;
            if (linkClass) a.className = linkClass;
            a.href = cleanTel(num);
            a.textContent = num;
            box.appendChild(a);
          });
        } else if (singleId) {
          const el = document.getElementById(singleId);
          if (el) {
            el.textContent = phonesList[0];
            el.setAttribute('href', cleanTel(phonesList[0]));
          }
        }
      };
      fillPhoneList('hdr-phones', 'hdr-phone', 'phone', '');
      fillPhoneList('ct-phones', 'ct-phone', 'ct-v', '');
      fillPhoneList('f-phones', 'f-phone', 'f-phone', '');
      fillPhoneList('pnote-phones', 'pnote-phone', '', ', ');
    }

    if (data.hours) {
      ['hdr-hours', 'ct-hours', 'f-hours'].forEach((id) => setText(id, data.hours));
    }

    if (data.address) {
      ['hdr-addr', 'ct-addr', 'f-addr'].forEach((id) => setText(id, data.address));
    }

    if (Array.isArray(data.socialLinks)) {
      renderSocialBlocks(data.socialLinks);
    }

    if (Array.isArray(data.navItems) && data.navItems.length) {
      renderMainMenu(data.navItems, data.priceCategories, data.customPages);
    }

    const ymRawId = typeof data.metrikaId === 'string' || typeof data.metrikaId === 'number'
      ? String(data.metrikaId).trim()
      : '';
    if (/^\d{4,12}$/.test(ymRawId) && window.__ymLoadedId !== ymRawId && !document.querySelector('script[data-ym-id="' + ymRawId + '"]')) {
      window.__ymLoadedId = ymRawId;
      const ymOpts = data.metrikaOptions && typeof data.metrikaOptions === 'object' ? data.metrikaOptions : {};
      const ymInit = {
        clickmap: ymOpts.clickmap !== false,
        trackLinks: ymOpts.trackLinks !== false,
        accurateTrackBounce: ymOpts.accurateTrackBounce !== false,
        webvisor: ymOpts.webvisor !== false,
      };
      if (typeof window.ym !== 'function') {
        const ymFn = function () { (ymFn.a = ymFn.a || []).push(arguments); };
        ymFn.l = 1 * new Date();
        window.ym = ymFn;
      }
      const ymScript = document.createElement('script');
      ymScript.async = true;
      ymScript.src = 'https://mc.yandex.ru/metrika/tag.js';
      ymScript.setAttribute('data-ym-id', ymRawId);
      document.head.appendChild(ymScript);
      window.ym(Number(ymRawId), 'init', ymInit);
    }

    const gaRawId = typeof data.gaMeasurementId === 'string' ? data.gaMeasurementId.trim().toUpperCase() : '';
    if (/^G-[A-Z0-9]{6,16}$/.test(gaRawId) && window.__gaLoadedId !== gaRawId && !document.querySelector('script[data-ga-id="' + gaRawId + '"]')) {
      window.__gaLoadedId = gaRawId;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', gaRawId);
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaRawId);
      gaScript.setAttribute('data-ga-id', gaRawId);
      document.head.appendChild(gaScript);
    }

    const lines = Array.isArray(data.heroLines)
      ? data.heroLines.map((x) => String(x || '').trim()).filter(Boolean)
      : [];
    const mainHero = typeof data.heroTitle === 'string' && data.heroTitle.trim() ? data.heroTitle.trim() : '';
    const finalLines = lines.length
      ? (mainHero ? [mainHero, ...lines.slice(1)] : lines)
      : (mainHero ? [mainHero, 'Ремонт двигателя', 'Техническое обслуживание'] : []);

    const titlesBox = document.getElementById('hero-titles');
    if (titlesBox && finalLines.length) {
      titlesBox.replaceChildren();
      const resolveLineHrefJs = (txt) => {
        const n = String(txt || '').toLowerCase().trim();
        if (Array.isArray(data.priceCategories)) {
          const hit = data.priceCategories.find((c) => {
            const t = String((c && c.title) || '').toLowerCase();
            const q = String((c && c.quickLabel) || '').toLowerCase();
            return (t && (t.includes(n) || n.includes(t))) || (q && (q.includes(n) || n.includes(q)));
          });
          if (hit) {
            const slug = resolveCatSlugJs(hit, data.customPages);
            if (slug) return slug + '/';
          }
        }
        if (/ходов/.test(n)) return 'remont-hodovoy-chasti/';
        if (/двигат/.test(n)) return 'remont-dvigatelya/';
        if (/техническ/.test(n)) return 'tehnicheskoe-obsluzhivanie/';
        return '#prices';
      };
      finalLines.forEach((line) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const rawL = resolveLineHrefJs(line);
        const resL = resolveHref(rawL, '#prices');
        a.href = resL;
        applyLinkDataset(a, rawL, resL);
        a.textContent = line;
        li.appendChild(a);
        titlesBox.appendChild(li);
      });
    }

    if (Array.isArray(data.heroRatings) && data.heroRatings.length) {
      const rBox = document.getElementById('hero-ratings');
      if (rBox) {
        rBox.replaceChildren();
        data.heroRatings.forEach((rat) => {
          const li = document.createElement('li');
          if (rat.kind === 'dot') {
            const dot = document.createElement('span');
            dot.className = 'dot';
            li.appendChild(dot);
          } else {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('class', 'star on');
            svg.setAttribute('viewBox', '0 0 24 24');
            const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            p.setAttribute('d', 'M12 1.5l3.2 7 7.6.8-5.7 5.1 1.6 7.5L12 18l-6.7 3.9 1.6-7.5L1.2 9.3l7.6-.8z');
            svg.appendChild(p);
            li.appendChild(svg);
          }
          const span = document.createElement('span');
          span.appendChild(document.createTextNode(rat.textBefore || ''));
          const a = document.createElement('a');
          a.href = resolveHref(rat.href, '#contacts');
          a.textContent = rat.linkText || '';
          span.appendChild(a);
          li.appendChild(span);
          rBox.appendChild(li);
        });
      }
    }

    if (Array.isArray(data.priceCategories) && data.priceCategories.length) {
      if (CURRENT_PAGE_TEMPLATE === 'systems') {
        const sysCats = [];
        const sysIndices = [];
        data.priceCategories.forEach((c, idx) => {
          if (c && (SYSTEMS_CAT_IDS.includes(c.id) || idx >= 7)) {
            sysCats.push(c);
            sysIndices.push(idx);
          }
        });
        if (sysCats.length) {
          renderPriceCategories(sysCats, data.servicePages, data.customPages, sysIndices);
        }
      } else if (CURRENT_PAGE_TEMPLATE !== 'category') {
        renderPriceCategories(data.priceCategories, data.servicePages, data.customPages);
      }
    }

    if (isServicePage) {
      hydrateServicePage(data);
    }

    if (isCustomPage) {
      hydrateCustomPage(data);
    }

    if (Array.isArray(data.videoReels)) {
      REELS = data.videoReels.map((item, idx) => ({
        id: (item && item.id) || ('reel-' + (idx + 1)),
        src: safeVideoSrc(item && item.src),
        poster: safeImgSrc(item && item.poster),
        title: (item && item.title) || '',
        subtitle: (item && item.subtitle) || ''
      }));
      if (rebuildReelsFn) rebuildReelsFn();
    }

    if (Array.isArray(data.galleryItems) && data.galleryItems.length) {
      PHOTOS = data.galleryItems.map((item) => {
        const cleanSrc = safeImgSrc(item.src);
        return {
          src: cleanSrc,
          img: cleanSrc || '',
          icon: item.icon || 'car',
          title: item.title || '',
          text: item.text || ''
        };
      });
      if (rebuildGalleryFn) rebuildGalleryFn();
    }

    if (Array.isArray(data.reviewItems) && data.reviewItems.length) {
      REVIEWS = data.reviewItems.map((item) => ({
        name: item.name || '',
        car: item.car || '',
        from: item.from || '',
        src: safeImgSrc(item.src),
        icon: item.icon || 'car',
        text: item.text || ''
      }));
      if (rebuildReviewsFn) rebuildReviewsFn();
    }

    if (Array.isArray(data.metrics) && data.metrics.length > 0) {
      setText('ab-badge-val', data.metrics[0].value);
      setText('ab-badge-lbl', data.metrics[0].label);
    }

    if (Array.isArray(data.aboutBadgeTags)) {
      const bTags = document.getElementById('ab-badge-tags');
      if (bTags) {
        bTags.replaceChildren();
        data.aboutBadgeTags.forEach((tag) => {
          if (!tag || !String(tag).trim()) return;
          const li = document.createElement('li');
          li.textContent = String(tag);
          bTags.appendChild(li);
        });
      }
    }

    if (Array.isArray(data.aboutCards) && data.aboutCards.length) {
      const abGrid = document.getElementById('ab-grid');
      if (abGrid) {
        abGrid.replaceChildren();
        data.aboutCards.forEach((card) => {
          const art = document.createElement('article');
          art.className = 'ab-card';
          const num = document.createElement('div');
          num.className = 'ab-num';
          num.textContent = card.number || '';
          const h3 = document.createElement('h3');
          h3.textContent = card.title || '';
          art.append(num, h3);

          const paras = Array.isArray(card.paragraphs) ? card.paragraphs : [];
          paras.forEach((pText, pIdx) => {
            if (!pText) return;
            const p = document.createElement('p');
            p.textContent = pText;
            art.appendChild(p);
            if (pIdx === 0 && Array.isArray(card.tags) && card.tags.length) {
              const tBox = document.createElement('div');
              tBox.className = 'tags';
              card.tags.forEach((tg) => {
                if (!tg) return;
                const s = document.createElement('span');
                s.textContent = tg;
                tBox.appendChild(s);
              });
              art.appendChild(tBox);
            }
          });

          if (Array.isArray(card.bullets) && card.bullets.length) {
            const ul = document.createElement('ul');
            ul.className = 'checks';
            card.bullets.forEach((bText) => {
              if (!bText) return;
              const li = document.createElement('li');
              li.textContent = bText;
              ul.appendChild(li);
            });
            art.appendChild(ul);
          }

          abGrid.appendChild(art);
        });
      }
    }

    if (data.mapEmbedUrl) {
      const mapEl = document.getElementById('ct-map-iframe');
      const safeMap = safeHref(data.mapEmbedUrl, '');
      if (mapEl && (safeMap.startsWith('https://') || safeMap.startsWith('http://'))) {
        if (mapEl.getAttribute('src') !== safeMap) {
          mapEl.setAttribute('src', safeMap);
        }
      }
    }

    if (data.mapOrgUrl) {
      const mapOrg = document.getElementById('ct-map-link');
      const safeOrg = safeHref(data.mapOrgUrl, '');
      if (mapOrg && (safeOrg.startsWith('https://') || safeOrg.startsWith('http://'))) {
        mapOrg.setAttribute('href', safeOrg);
      }
    }

    if (Array.isArray(data.footerColumns) && data.footerColumns.length) {
      const fcols = document.getElementById('fcols');
      if (fcols) {
        fcols.replaceChildren();
        const sysPageObj = Array.isArray(data.customPages)
          ? data.customPages.find((pg) => pg && (pg.template === 'systems' || pg.id === 'page-sistemy-avtomobilya'))
          : null;
        const canLinkSystems = !sysPageObj || sysPageObj.published !== false;
        const sysSlug = resolveSystemsSlugJs(data.customPages);
        data.footerColumns.forEach((col) => {
          const wrap = document.createElement('div');
          const colHead = document.createElement('div');
          colHead.className = 'f-col-t';
          const colTitle = col.title || '';
          const isSystemsCol = col.id === 'fc-2' || colTitle.trim().toLowerCase() === 'системы автомобиля';
          if (isSystemsCol && canLinkSystems && sysSlug) {
            const hA = document.createElement('a');
            hA.href = (ROOT_PREFIX || '') + sysSlug + '/';
            hA.dataset.pageSlug = sysSlug;
            hA.textContent = colTitle;
            colHead.appendChild(hA);
          } else {
            colHead.textContent = colTitle;
          }
          const ul = document.createElement('ul');
          const links = Array.isArray(col.links) ? col.links : [];
          links.forEach((lnk) => {
            if (!lnk || !lnk.label) return;
            const li = document.createElement('li');
            if (lnk.action === 'calc' || lnk.action === 'live') {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'flink';
              btn.dataset.open = lnk.action;
              btn.textContent = lnk.label;
              btn.addEventListener('click', () => openModal(lnk.action));
              li.appendChild(btn);
            } else {
              let rawHref = safeHref(lnk.href, '#top');
              const legacyMatch = /^#p(\d+)$/.exec(rawHref);
              if (legacyMatch && (col.id === 'fc-1' || col.id === 'fc-2') && Array.isArray(data.priceCategories)) {
                const targetCat = data.priceCategories[Number(legacyMatch[1])];
                if (targetCat) {
                  rawHref = resolveCatSlugJs(targetCat, data.customPages) + '/';
                }
              }
              const resolved = resolveHref(rawHref, '#top');
              const a = document.createElement('a');
              a.href = resolved;
              a.textContent = lnk.label;
              applyLinkDataset(a, rawHref, resolved);
              const matchP = /^#p(\d+)$/.exec(rawHref);
              if (matchP && !a.dataset.homeLink) a.dataset.p = matchP[1];
              li.appendChild(a);
            }
            ul.appendChild(li);
          });
          wrap.append(colHead, ul);
          fcols.appendChild(wrap);
        });
      }
    }
  }

  async function fetchGithubLiveContent() {
    if (!GH_SOURCE || !GH_SOURCE.owner || !GH_SOURCE.repo) return null;
    const branch = GH_SOURCE.branch || 'main';
    const ownerEnc = encodeURIComponent(GH_SOURCE.owner);
    const repoEnc = encodeURIComponent(GH_SOURCE.repo);
    const branchEnc = encodeURIComponent(branch);
    const bust = Date.now();
    try {
      const apiUrl = 'https://api.github.com/repos/' + ownerEnc + '/' + repoEnc +
        '/contents/site/data/content.json?ref=' + branchEnc + '&t=' + bust;
      const apiRes = await fetch(apiUrl, {
        headers: { Accept: 'application/vnd.github.raw+json' },
        cache: 'no-store'
      });
      if (apiRes.ok) {
        return await apiRes.json();
      }
    } catch (_) {
      /* Fallback to raw.githubusercontent.com */
    }
    try {
      const rawUrl = 'https://raw.githubusercontent.com/' + ownerEnc + '/' + repoEnc + '/' +
        branchEnc + '/site/data/content.json?t=' + bust;
      const rawRes = await fetch(rawUrl, { cache: 'no-store' });
      if (rawRes.ok) {
        return await rawRes.json();
      }
    } catch (_) {
      /* Ignore unreachable or private repository */
    }
    return null;
  }

  async function initContentHydration() {
    if (window.__INITIAL_CONTENT__) {
      applyContent(window.__INITIAL_CONTENT__);
      return;
    }
    let localData = null;
    try {
      const dataUrl = (ROOT_PREFIX || './') + 'data/content.json?t=' + Date.now();
      const response = await fetch(dataUrl, { cache: 'no-store' });
      if (response.ok) {
        localData = await response.json();
        applyContent(localData);
      }
    } catch (_) {
      /* Fallback to static HTML defaults */
    }

    const remoteData = await fetchGithubLiveContent();
    if (remoteData && typeof remoteData === 'object') {
      const localTs = localData && localData.updatedAt ? Date.parse(localData.updatedAt) : 0;
      const remoteTs = remoteData.updatedAt ? Date.parse(remoteData.updatedAt) : 0;
      if (!localData || (Number.isFinite(remoteTs) && (!Number.isFinite(localTs) || remoteTs > localTs))) {
        applyContent(remoteData);
      }
    }
  }

  if (window.__PREVIEW_BRIDGE__) {
    document.addEventListener('click', (e) => {
      const svcLink = e.target.closest('a[data-service-slug]');
      if (svcLink && svcLink.dataset.serviceSlug) {
        e.preventDefault();
        window.parent.postMessage({ type: 'edgepress:navigate', serviceSlug: svcLink.dataset.serviceSlug, pageSlug: null }, '*');
        return;
      }
      const pageLink = e.target.closest('a[data-page-slug]');
      if (pageLink && pageLink.dataset.pageSlug) {
        e.preventDefault();
        window.parent.postMessage({ type: 'edgepress:navigate', pageSlug: pageLink.dataset.pageSlug, serviceSlug: null, hash: pageLink.dataset.hash || null }, '*');
        return;
      }
      const homeLink = e.target.closest('a[data-home-link]');
      if (homeLink) {
        e.preventDefault();
        window.parent.postMessage({ type: 'edgepress:navigate', serviceSlug: null, pageSlug: null, hash: homeLink.dataset.hash || '#top' }, '*');
        return;
      }
      const anyA = e.target.closest('a[href]');
      if (anyA) {
        const href = anyA.getAttribute('href') || '';
        const svcPath = /^(?:(?:\.\.\/)*|\.\/|\/)?services\/([a-z0-9_-]+)(?:\.html|\/)(?:#([a-z0-9_-]+))?$/i.exec(href);
        if (svcPath) {
          e.preventDefault();
          window.parent.postMessage({ type: 'edgepress:navigate', serviceSlug: svcPath[1], pageSlug: null }, '*');
          return;
        }
        const homePath = /^(?:(?:\.\.\/)+|\.\/|\/)(?:#([a-z0-9_-]+))?$/i.exec(href);
        if (homePath) {
          e.preventDefault();
          window.parent.postMessage({ type: 'edgepress:navigate', serviceSlug: null, pageSlug: null, hash: homePath[1] ? '#' + homePath[1] : '#top' }, '*');
          return;
        }
        const pgPath = /^(?:(?:\.\.\/)*|\.\/|\/)?([a-z0-9_-]+)(?:\.html|\/)(?:#([a-z0-9_-]+))?$/i.exec(href);
        if (pgPath) {
          e.preventDefault();
          const slug = pgPath[1].toLowerCase();
          const hashPart = pgPath[2] ? '#' + pgPath[2] : null;
          if (slug === 'index') {
            window.parent.postMessage({ type: 'edgepress:navigate', serviceSlug: null, pageSlug: null, hash: hashPart || '#top' }, '*');
          } else if (slug !== 'services') {
            window.parent.postMessage({ type: 'edgepress:navigate', pageSlug: slug, serviceSlug: null, hash: hashPart }, '*');
          }
        }
      }
    });
  }

  /* компактная шапка при скролле */
  const site = $('#site');
  const onScroll = () => site && site.classList.toggle('compact', window.scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* выпадающие меню */
  const closeAllMenuSubs = (except) => {
    $$('.has-sub').forEach((li) => {
      if (li !== except) {
        li.classList.remove('open');
        const btn = $('.nav-tog', li) || $('button', li);
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
    if (!except) {
      $$('.sub-has-child').forEach((li) => {
        li.classList.remove('open');
        const tb = $('.sub-tog', li);
        if (tb) tb.setAttribute('aria-expanded', 'false');
      });
    }
  };
  $$('.has-sub').forEach((li) => {
    const b = $('.nav-tog', li) || $('button', li);
    if (!b) return;
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = li.classList.toggle('open');
      b.setAttribute('aria-expanded', String(open));
      closeAllMenuSubs(li);
    });
  });
  $$('.sub-tog').forEach((tb) => {
    tb.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parentLi = tb.closest('.sub-has-child');
      if (!parentLi) return;
      const open = parentLi.classList.toggle('open');
      tb.setAttribute('aria-expanded', String(open));
      const parentUl = parentLi.parentElement;
      if (parentUl) {
        $$('.sub-has-child', parentUl).forEach((other) => {
          if (other !== parentLi) {
            other.classList.remove('open');
            const ob = $('.sub-tog', other);
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });
      }
    });
  });
  document.addEventListener('click', () => closeAllMenuSubs());

  /* бургер */
  const nav = $('#nav'), burger = $('#burger');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const o = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(o));
    });
  }

  /* модальные окна */
  let lastFocus = null;
  const openModal = (id) => {
    const m = $('#m-' + id);
    if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const target = $('input:not([type=radio])', m) || $('.x', m);
      if (target) target.focus();
    }, 30);
  };
  const closeModal = () => {
    $$('.modal.show').forEach((m) => m.classList.remove('show'));
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => openModal(b.dataset.open)));
  $$('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
  $$('.modal').forEach((m) => m.addEventListener('mousedown', (e) => { if (e.target === m) closeModal(); }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeAllMenuSubs(); } });
  $$('[data-map]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const contacts = $('#contacts');
    if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
  }));

  /* маска телефона +7 (___) ___-__-__ */
  const fmt = (v) => {
    let d = v.replace(/\D/g, '');
    if (d[0] === '8' || d[0] === '7') d = d.slice(1);
    d = d.slice(0, 10);
    if (!d) return '';
    let r = '+7 (' + d.slice(0, 3);
    if (d.length >= 3) r += ') ' + d.slice(3, 6);
    if (d.length >= 6) r += '-' + d.slice(6, 8);
    if (d.length >= 8) r += '-' + d.slice(8, 10);
    return r;
  };
  const bindMask = (inp) => {
    if (!inp) return;
    inp.addEventListener('input', () => { inp.value = fmt(inp.value); });
    inp.addEventListener('focus', () => { if (!inp.value) inp.value = '+7 ('; });
    inp.addEventListener('blur', () => { if (inp.value === '+7 (') inp.value = ''; });
  };
  const valid = (v) => v.replace(/\D/g, '').length === 11;
  const fail = (field, msg, text) => {
    field.classList.remove('err');
    void field.offsetWidth;
    field.classList.add('err');
    msg.textContent = text;
  };

  async function postLeadRequest(endpoint, payload, signal) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal
    });
    let data = {};
    try {
      data = await response.json();
    } catch (_) {
      data = {};
    }
    return { response, data };
  }

  async function sendLeadToTelegram(payload) {
    if (window.location && window.location.protocol === 'file:') {
      return {
        ok: false,
        error: 'Локально через file:// отправка недоступна. Используйте сайт на домене или предпросмотр.'
      };
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 10000) : null;
    try {
      const signal = ctrl ? ctrl.signal : undefined;
      let result = await postLeadRequest('/api/lead', payload, signal);
      const status = result.response.status;
      const currentOrigin = (window.location && window.location.origin) || '';
      if (
        (status === 404 || status === 405 || status === 501) &&
        FALLBACK_LEAD_ENDPOINT &&
        !FALLBACK_LEAD_ENDPOINT.startsWith(currentOrigin + '/')
      ) {
        result = await postLeadRequest(FALLBACK_LEAD_ENDPOINT, payload, signal);
      }
      if (!result.response.ok || !result.data.ok) {
        return {
          ok: false,
          error: result.data.error || 'Не удалось отправить заявку. Позвоните нам по телефону на сайте.'
        };
      }
      return { ok: true };
    } catch (_) {
      return {
        ok: false,
        error: 'Ошибка соединения с сервером. Попробуйте ещё раз или позвоните нам.'
      };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /* форма в первом экране */
  const phone = $('#phone'), field = $('#phoneField'), msg = $('#phoneMsg'), callForm = $('#callForm');
  if (phone && field && msg && callForm) {
    bindMask(phone);
    phone.addEventListener('input', () => { field.classList.remove('err'); msg.textContent = ''; });
    let callSending = false;
    callForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (callSending) return;
      if (!valid(phone.value)) return fail(field, msg, 'Введите номер полностью: +7 (XXX) XXX-XX-XX');
      const agree = $('#agree');
      if (agree && !agree.checked) return fail(field, msg, 'Нужно согласие на обработку данных');

      const btn = $('button[type="submit"]', callForm);
      const prevText = btn ? btn.textContent : '';
      callSending = true;
      msg.textContent = '';
      field.classList.remove('err');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Отправляем…';
      }

      try {
        const res = await sendLeadToTelegram({
          phone: phone.value,
          source: 'call',
          pageTitle: document.title || '',
          pageUrl: window.location && window.location.href ? window.location.href : ''
        });
        if (!res.ok) {
          fail(field, msg, res.error || 'Не удалось отправить заявку.');
          return;
        }
        const okText = $('#okText');
        if (okText) okText.textContent = 'Мы перезвоним на ' + phone.value + ' в течение 10 минут.';
        const card = $('#card');
        if (card) card.classList.add('sent');
      } finally {
        callSending = false;
        if (btn) {
          btn.disabled = false;
          btn.textContent = prevText;
        }
      }
    });
  }

  /* форма расчёта */
  const cp = $('#calcPhone'), cf = $('#calcField'), cm = $('#calcMsg'), calcForm = $('#calcForm');
  if (cp && cf && cm && calcForm) {
    bindMask(cp);
    cp.addEventListener('input', () => { cf.classList.remove('err'); cm.textContent = ''; });
    let calcSending = false;
    calcForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (calcSending) return;
      if (!valid(cp.value)) return fail(cf, cm, 'Введите номер полностью');
      const checked = $('input[name=svc]:checked');
      const svc = checked ? checked.value : 'Консультация';

      const btn = $('button[type="submit"]', calcForm);
      const prevText = btn ? btn.textContent : '';
      calcSending = true;
      cm.textContent = '';
      cf.classList.remove('err');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Отправляем…';
      }

      try {
        const res = await sendLeadToTelegram({
          phone: cp.value,
          service: svc,
          source: 'calc',
          pageTitle: document.title || '',
          pageUrl: window.location && window.location.href ? window.location.href : ''
        });
        if (!res.ok) {
          fail(cf, cm, res.error || 'Не удалось отправить заявку.');
          return;
        }
        const h = document.createElement('div');
        h.className = 'box-title';
        h.textContent = 'Заявка принята';
        const p = document.createElement('p');
        p.textContent = 'Услуга: ' + svc + '. Позвоним на ' + cp.value + ' и назовём стоимость.';
        calcForm.replaceChildren(h, p);
      } finally {
        calcSending = false;
        if (btn) {
          btn.disabled = false;
          btn.textContent = prevText;
        }
      }
    });
  }

  /* плавный переход к отзывам */
  const toReviews = $('#toReviews');
  if (toReviews) {
    toReviews.addEventListener('click', () => {
      const rv = $('#reviews');
      if (rv) rv.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- цены ---------- */
  const accBox = $('#acc'), pillBox = $('#pills');
  const setOpen = (i, open) => {
    const a = $('#p' + i);
    if (!a) return;
    a.classList.toggle('open', open);
    const btn = $('.acc-h', a);
    if (btn) btn.setAttribute('aria-expanded', String(open));
    const pill = $('.qp[data-i="' + i + '"]');
    if (pill) pill.classList.toggle('on', open);
  };
  if (accBox) {
    accBox.addEventListener('click', (e) => {
      const h = e.target.closest('.acc-h');
      if (!h) return;
      const a = h.closest('.acc');
      if (!a) return;
      if (a.id.startsWith('p') && !a.id.startsWith('pc-')) {
        setOpen(a.id.slice(1), !a.classList.contains('open'));
      } else {
        const next = !a.classList.contains('open');
        a.classList.toggle('open', next);
        h.setAttribute('aria-expanded', String(next));
      }
    });
  }
  if (pillBox) {
    pillBox.addEventListener('click', (e) => {
      const p = e.target.closest('.qp');
      if (!p) return;
      e.preventDefault();
      setOpen(p.dataset.i, true);
      const target = $('#p' + p.dataset.i);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  const openPriceAnchorIfMatch = (hashStr) => {
    const m = /^#p(\d+)$/.exec(hashStr || '');
    if (m) {
      setOpen(m[1], true);
      const target = $('#p' + m[1]);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const mainMenuEl = $('#main-menu');
  if (mainMenuEl) {
    mainMenuEl.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#p"]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^#p\d+$/.test(href) && $('#p' + href.slice(2))) {
        e.preventDefault();
        openPriceAnchorIfMatch(href);
      }
    });
  }
  if (window.location.hash && /^#p\d+$/.test(window.location.hash)) {
    setTimeout(() => openPriceAnchorIfMatch(window.location.hash), 60);
  }

  /* ---------- футер: навигация по блокам цен ---------- */
  const fcols = $('#fcols');
  if (fcols) {
    fcols.addEventListener('click', (e) => {
      const l = e.target.closest('a[data-p]');
      if (!l) return;
      const target = $('#p' + l.dataset.p);
      if (!target) return;
      e.preventDefault();
      setOpen(l.dataset.p, true);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  $$('[data-soc]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const contacts = $('#contacts');
    if (contacts) contacts.scrollIntoView({ behavior: 'smooth' });
  }));

  /* плавное появление блока «О нас» */
  const rv = $$('.ab-intro > *, .ab-card, .ab-end');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .12 });
    rv.forEach((el, k) => { el.classList.add('rv'); el.style.transitionDelay = (k % 3) * 90 + 'ms'; io.observe(el); });
  }

  /* лёгкий параллакс боке за курсором */
  const hero = $('#hero'), bk = $$('.bokeh');
  if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('mousemove', (e) => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      bk.forEach((b) => { const s = +b.dataset.s; b.style.transform = 'translate(' + (x * s * 2) + 'px,' + (y * s * 2) + 'px)'; });
    });
  }

  /* ---------- фотогалерея ---------- */
  const GAL_ICONS = {
    car:   '<path d="M-90 20h180M-80 20l12-34c3-8 9-12 17-12h62c8 0 14 4 19 11l17 21c10 2 15 7 15 14v0"/><circle cx="-50" cy="24" r="14"/><circle cx="52" cy="24" r="14"/>',
    lift:  '<path d="M-80 60h160M-60 60V-50M60 60V-50M-60 -50h120M-60 -20h120"/><path d="M-40 -20l8-22h64l8 22"/>',
    wrench:'<path d="M60 -50a30 30 0 0 1-38 38L-56 54a14 14 0 0 1-20-20l66-78A30 30 0 0 1 50 -50l-20 18 6 6z"/>',
    tire:  '<circle cx="0" cy="0" r="60"/><circle cx="0" cy="0" r="34"/><circle cx="0" cy="0" r="8"/><path d="M0 -34v-26M0 34v26M-34 0h-26M34 0h26"/>',
    parts: '<path d="M-60 -40h120v90H-60zM-60 -10h120M-20 -40v30"/><path d="M-60 -40l15 -22h90l15 22"/>'
  };
  const galArt = (icon, i) => {
    const hue = [['#0a2f4d','#143d63'],['#07263d','#1b4a73'],['#0c3556','#07263d']][i % 3];
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + hue[0] + '"/><stop offset="1" stop-color="' + hue[1] + '"/></linearGradient>' +
      '<radialGradient id="r"><stop offset="0" stop-color="#e01e1e" stop-opacity=".55"/><stop offset="1" stop-color="#e01e1e" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="800" height="600" fill="url(#g)"/>' +
      '<circle cx="700" cy="60" r="260" fill="url(#r)"/>' +
      '<circle cx="90" cy="540" r="140" fill="#fff" fill-opacity=".05"/>' +
      '<g transform="translate(400 270) scale(1.7)" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' + (GAL_ICONS[icon] || GAL_ICONS.car) + '</g>' +
      '<rect x="300" y="470" width="200" height="5" rx="2.5" fill="#e01e1e"/></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  const galTrack = $('#galTrack'), galView = $('#galView'), galDots = $('#galDots'), galBar = $('#galBar'), galRoot = $('#gallery');
  if (galTrack && galView && galDots && galBar && galRoot) {
    const DELAY = 4000;
    let idx = 0, playing = true, hold = 0, timer = null;
    const pv = () => +getComputedStyle(galView).getPropertyValue('--pv') || 1;
    const maxIdx = () => Math.max(0, PHOTOS.length - pv());

    let renderedGalSignature = '';
    const galListSignature = (items) =>
      JSON.stringify(
        (Array.isArray(items) ? items : []).map((item) => ({
          src: safeImgSrc(item && item.src) || '',
          icon: (item && item.icon) || 'car',
          title: (item && item.title) || '',
          text: (item && item.text) || '',
        })),
      );

    const bindGalleryImgError = (img, p, i) => {
      img.addEventListener('error', () => {
        const fallbackArt = galArt(p.icon, i);
        if (img.src !== fallbackArt) {
          p.img = fallbackArt;
          img.src = fallbackArt;
        }
      });
    };

    const hydrateSsrGallery = () => {
      const slides = [...galTrack.children];
      if (!slides.length) return false;
      PHOTOS = slides.map((btn, i) => {
        const img = btn.querySelector('img');
        const cap = btn.querySelector('.gal-cap');
        const small = cap ? cap.querySelector('small') : null;
        const titleNode = cap && cap.firstChild && cap.firstChild.nodeType === 3 ? cap.firstChild.textContent : '';
        const title = titleNode || (img ? img.getAttribute('alt') : '') || '';
        const text = small ? small.textContent || '' : '';
        const icon = btn.dataset.icon || 'car';
        const rawSrc = img ? img.getAttribute('src') || '' : '';
        const isFallbackSvg = rawSrc.startsWith('data:image/svg+xml');
        const cleanSrc = isFallbackSvg ? '' : safeImgSrc(rawSrc);
        const resolvedImg = cleanSrc || rawSrc || galArt(icon, i);
        const entry = { src: cleanSrc, img: resolvedImg, icon, title, text };
        btn.dataset.i = String(i);
        if (img) {
          if (cleanSrc && img.getAttribute('src') !== cleanSrc) {
            img.src = cleanSrc;
          }
          bindGalleryImgError(img, entry, i);
        }
        return entry;
      });
      renderedGalSignature = galListSignature(PHOTOS);
      return true;
    };

    const populateGallerySlides = () => {
      galTrack.replaceChildren();
      PHOTOS.forEach((p, i) => {
        p.img = safeImgSrc(p.src) || galArt(p.icon, i);
        const btn = document.createElement('button');
        btn.className = 'gal-slide';
        btn.type = 'button';
        btn.dataset.i = String(i);
        btn.dataset.icon = p.icon || 'car';
        btn.setAttribute('aria-label', 'Увеличить фото: ' + (p.title || 'Фото'));

        const img = document.createElement('img');
        img.src = p.img;
        img.alt = p.title || '';
        img.width = 800;
        img.height = 600;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.draggable = false;
        bindGalleryImgError(img, p, i);

        const zoom = document.createElement('span');
        zoom.className = 'gal-zoom';
        zoom.setAttribute('aria-hidden', 'true');
        const zSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        zSvg.setAttribute('viewBox', '0 0 24 24');
        const zC = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        zC.setAttribute('cx', '11'); zC.setAttribute('cy', '11'); zC.setAttribute('r', '6.5');
        const zP = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        zP.setAttribute('d', 'M16 16l4.5 4.5M11 8v6M8 11h6');
        zSvg.append(zC, zP);
        zoom.appendChild(zSvg);

        const cap = document.createElement('span');
        cap.className = 'gal-cap';
        cap.appendChild(document.createTextNode(p.title || ''));
        const small = document.createElement('small');
        small.textContent = p.text || '';
        cap.appendChild(small);

        btn.append(img, zoom, cap);
        galTrack.appendChild(btn);
      });
    };

    const buildDots = () => {
      galDots.replaceChildren();
      for (let i = 0; i <= maxIdx(); i++) {
        const b = document.createElement('button');
        b.className = 'gal-dot'; b.type = 'button';
        b.setAttribute('aria-label', 'Перейти к фото ' + (i + 1));
        b.addEventListener('click', () => { go(i); restart(); });
        galDots.appendChild(b);
      }
    };
    const render = () => {
      galTrack.style.setProperty('--i', String(idx));
      [...galDots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
    };
    const go = (i) => { const m = maxIdx(); idx = i > m ? 0 : i < 0 ? m : i; render(); };
    const anim = () => {
      galBar.style.transition = 'none'; galBar.style.transform = 'scaleX(0)';
      if (!playing || hold) return;
      void galBar.offsetWidth;
      galBar.style.transition = 'transform ' + DELAY + 'ms linear'; galBar.style.transform = 'scaleX(1)';
    };
    const restart = () => {
      clearTimeout(timer); anim();
      if (playing && !hold && PHOTOS.length > 0) timer = setTimeout(() => { go(idx + 1); restart(); }, DELAY);
    };
    const pause = () => { hold++; clearTimeout(timer); anim(); };
    const resume = () => { hold = Math.max(0, hold - 1); if (!hold) restart(); };

    rebuildGalleryFn = () => {
      const nextSig = galListSignature(PHOTOS);
      if (galTrack.children.length > 0 && nextSig === renderedGalSignature) {
        PHOTOS.forEach((p, i) => {
          p.img = safeImgSrc(p.src) || galArt(p.icon, i);
        });
        return;
      }
      renderedGalSignature = nextSig;
      idx = 0;
      populateGallerySlides();
      buildDots();
      render();
      restart();
    };

    $('#galNext')?.addEventListener('click', () => { go(idx + 1); restart(); });
    $('#galPrev')?.addEventListener('click', () => { go(idx - 1); restart(); });
    $('#galPlay')?.addEventListener('click', (e) => {
      playing = !playing;
      galRoot.classList.toggle('paused', !playing);
      e.currentTarget.setAttribute('aria-label', playing ? 'Пауза автопрокрутки' : 'Включить автопрокрутку');
      restart();
    });

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { playing = false; galRoot.classList.add('paused'); }

    let hov = false, foc = false, vis = true, pausedBy = false;
    const sync = () => {
      const want = hov || foc || !vis;
      if (want && !pausedBy) { pausedBy = true; pause(); }
      else if (!want && pausedBy) { pausedBy = false; resume(); }
    };
    galView.addEventListener('mouseenter', () => { hov = true; sync(); });
    galView.addEventListener('mouseleave', () => { hov = false; sync(); });
    galView.addEventListener('focusin', () => { foc = true; sync(); });
    galView.addEventListener('focusout', () => { foc = false; sync(); });
    if ('IntersectionObserver' in window)
      new IntersectionObserver((es) => { vis = es[0].isIntersecting; sync(); }, { threshold: .2 }).observe(galRoot);
    document.addEventListener('visibilitychange', () => { vis = !document.hidden; sync(); });

    let sx = 0, dx = 0, drag = false, moved = false;
    galView.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = true; moved = false; sx = e.clientX; dx = 0;
    });
    galView.addEventListener('pointermove', (e) => {
      if (!drag) return;
      dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 6) { moved = true; galTrack.classList.add('dragging'); pause(); try { galView.setPointerCapture(e.pointerId); } catch (_) {} }
      if (moved) galTrack.style.setProperty('--drag', dx + 'px');
    });
    const endDrag = () => {
      if (!drag) return; drag = false;
      if (!moved) return;
      galTrack.classList.remove('dragging'); galTrack.style.setProperty('--drag', '0px');
      if (dx < -50) go(idx + 1); else if (dx > 50) go(idx - 1); else render();
      resume();
      setTimeout(() => { moved = false; }, 0);
    };
    galView.addEventListener('pointerup', endDrag);
    galView.addEventListener('pointercancel', endDrag);

    const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbN = $('#lbN');
    let cur = 0, opener = null;
    const show = (i) => {
      const N = PHOTOS.length || 1;
      cur = ((i % N) + N) % N;
      const p = PHOTOS[cur];
      if (!p) return;
      if (lbImg) { lbImg.src = p.img || safeImgSrc(p.src) || galArt(p.icon, cur); lbImg.alt = p.title || ''; }
      if (lbCap) {
        const small = document.createElement('small');
        small.textContent = p.text || '';
        lbCap.replaceChildren(document.createTextNode(p.title || ''), small);
      }
      if (lbN) lbN.textContent = (cur + 1) + ' / ' + N;
    };
    const openLb = (i) => {
      if (!lb || !PHOTOS.length) return;
      opener = document.activeElement; show(i);
      lb.classList.add('show'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; pause();
      setTimeout(() => { const x = $('#lbX'); if (x) x.focus(); }, 30);
    };
    const closeLb = () => {
      if (!lb || !lb.classList.contains('show')) return;
      lb.classList.remove('show'); lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; resume();
      if (opener && typeof opener.focus === 'function') opener.focus();
    };
    galTrack.addEventListener('click', (e) => {
      const b = e.target.closest('.gal-slide');
      if (b && !moved) openLb(+b.dataset.i);
    });
    $('#lbX')?.addEventListener('click', closeLb);
    $('#lbPrev')?.addEventListener('click', () => show(cur - 1));
    $('#lbNext')?.addEventListener('click', () => show(cur + 1));
    lb?.addEventListener('mousedown', (e) => { if (e.target === lb) closeLb(); });
    addEventListener('keydown', (e) => {
      if (!lb || !lb.classList.contains('show')) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') {
        const f = [...lb.querySelectorAll('button')], a = document.activeElement;
        if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    let tx = 0;
    lb?.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
    lb?.addEventListener('touchend', (e) => {
      const d = e.changedTouches[0].clientX - tx;
      if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1));
    });

    let lastPv = pv();
    addEventListener('resize', () => { const n = pv(); if (n !== lastPv) { lastPv = n; buildDots(); go(Math.min(idx, maxIdx())); restart(); } });
    if (hydrateSsrGallery()) {
      buildDots();
      render();
      restart();
    } else {
      rebuildGalleryFn();
    }
  }

  /* ---------- отзывы ---------- */
  const RV_ICONS = {
    car:   '<path d="M-90 20h180M-80 20l12-34c3-8 9-12 17-12h62c8 0 14 4 19 11l17 21c10 2 15 7 15 14"/><circle cx="-50" cy="24" r="14"/><circle cx="52" cy="24" r="14"/>',
    lift:  '<path d="M-80 60h160M-60 60V-50M60 60V-50M-60 -50h120M-60 -20h120"/><path d="M-40 -20l8-22h64l8 22"/>',
    wrench:'<path d="M60 -50a30 30 0 0 1-38 38L-56 54a14 14 0 0 1-20-20l66-78A30 30 0 0 1 50 -50l-20 18 6 6z"/>',
    tire:  '<circle cx="0" cy="0" r="60"/><circle cx="0" cy="0" r="34"/><circle cx="0" cy="0" r="8"/><path d="M0 -34v-26M0 34v26M-34 0h-26M34 0h26"/>'
  };
  const rvArt = (icon, i) => {
    const c = [['#0a2f4d','#143d63'],['#07263d','#1b4a73'],['#0c3556','#07263d']][i % 3];
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient><radialGradient id="r"><stop offset="0" stop-color="#e01e1e" stop-opacity=".5"/><stop offset="1" stop-color="#e01e1e" stop-opacity="0"/></radialGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="720" cy="40" r="240" fill="url(#r)"/><g transform="translate(400 230) scale(1.6)" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' + (RV_ICONS[icon] || RV_ICONS.car) + '</g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  function createStarSvg() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M12 1.5l3.2 7 7.6.8-5.7 5.1 1.6 7.5L12 18l-6.7 3.9 1.6-7.5L1.2 9.3l7.6-.8z');
    svg.appendChild(path);
    return svg;
  }

  const rvView = $('#rvView'), rvTrack = $('#rvTrack'), rvDots = $('#rvDots'), rvRoot = $('#reviews');
  if (rvView && rvTrack && rvDots && rvRoot) {
    const DELAY = 6000;
    let idx = 0, hold = 0, timer = null, hov = false, foc = false, vis = true, pausedBy = false;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pv = () => +getComputedStyle(rvView).getPropertyValue('--pv') || 1;
    const maxIdx = () => Math.max(0, REVIEWS.length - pv());

    const measure = () => {
      [...rvTrack.children].forEach((c) => {
        const t = c.querySelector('.rv-t'), b = c.querySelector('.rv-tog');
        if (!t || !b) return;
        if (c.classList.contains('open')) { b.hidden = false; return; }
        b.hidden = t.scrollHeight <= t.clientHeight + 1;
      });
    };

    let renderedRevSignature = '';
    const revListSignature = (items) =>
      JSON.stringify(
        (Array.isArray(items) ? items : []).map((item) => ({
          name: (item && item.name) || '',
          car: (item && item.car) || '',
          from: (item && item.from) || '',
          src: safeImgSrc(item && item.src) || '',
          icon: (item && item.icon) || 'car',
          text: (item && item.text) || '',
        })),
      );

    const bindReviewImgError = (img, r, i) => {
      img.addEventListener('error', () => {
        const fallbackArt = rvArt(r.icon, i);
        if (img.src !== fallbackArt) {
          img.src = fallbackArt;
        }
      });
    };

    const bindReviewToggle = (art, tog) => {
      if (!tog) return;
      tog.addEventListener('click', () => {
        const o = art.classList.toggle('open');
        tog.textContent = o ? 'Свернуть' : 'Читать полностью';
        tog.setAttribute('aria-expanded', String(o));
      });
    };

    const hydrateSsrReviews = () => {
      const cards = [...rvTrack.children];
      if (!cards.length) return false;
      REVIEWS = cards.map((art, i) => {
        const img = art.querySelector('.rv-ph img');
        const srcSpan = art.querySelector('.rv-src');
        const nameEl = art.querySelector('.rv-name');
        const carEl = art.querySelector('.rv-car');
        const textEl = art.querySelector('.rv-t');
        const tog = art.querySelector('.rv-tog');
        const icon = art.dataset.icon || 'car';
        const rawSrc = img ? img.getAttribute('src') || '' : '';
        const isFallbackSvg = rawSrc.startsWith('data:image/svg+xml');
        const cleanSrc = isFallbackSvg ? '' : safeImgSrc(rawSrc);
        const entry = {
          name: nameEl ? nameEl.textContent || '' : '',
          car: carEl ? carEl.textContent || '' : '',
          from: srcSpan ? srcSpan.textContent || '' : '',
          src: cleanSrc,
          icon,
          text: textEl ? textEl.textContent || '' : '',
        };
        if (img) {
          if (cleanSrc && img.getAttribute('src') !== cleanSrc) {
            img.src = cleanSrc;
          }
          bindReviewImgError(img, entry, i);
        }
        bindReviewToggle(art, tog);
        return entry;
      });
      renderedRevSignature = revListSignature(REVIEWS);
      return true;
    };

    const populateReviews = () => {
      rvTrack.replaceChildren();
      REVIEWS.forEach((r, i) => {
        const art = document.createElement('article');
        art.className = 'rv-card';
        art.dataset.icon = r.icon || 'car';

        const ph = document.createElement('div');
        ph.className = 'rv-ph';
        const img = document.createElement('img');
        img.src = safeImgSrc(r.src) || rvArt(r.icon, i);
        img.alt = r.car || '';
        img.width = 800;
        img.height = 500;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.draggable = false;
        bindReviewImgError(img, r, i);
        const srcTag = document.createElement('span');
        srcTag.className = 'rv-src';
        srcTag.textContent = r.from || '';
        ph.append(img, srcTag);

        const body = document.createElement('div');
        body.className = 'rv-body';
        const top = document.createElement('div');
        top.className = 'rv-top';
        const nameEl = document.createElement('p');
        nameEl.className = 'rv-name';
        nameEl.textContent = r.name || '';
        const stars = document.createElement('div');
        stars.className = 'rv-stars';
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', 'Оценка 5 из 5');
        for (let s = 0; s < 5; s++) stars.appendChild(createStarSvg());
        top.append(nameEl, stars);

        const carP = document.createElement('p');
        carP.className = 'rv-car';
        carP.textContent = r.car || '';

        const textP = document.createElement('p');
        textP.className = 'rv-t';
        textP.id = 'rvt' + i;
        textP.textContent = r.text || '';

        const tog = document.createElement('button');
        tog.className = 'rv-tog';
        tog.type = 'button';
        tog.setAttribute('aria-expanded', 'false');
        tog.setAttribute('aria-controls', 'rvt' + i);
        tog.hidden = true;
        tog.textContent = 'Читать полностью';
        bindReviewToggle(art, tog);

        body.append(top, carP, textP, tog);
        art.append(ph, body);
        rvTrack.appendChild(art);
      });
    };

    const buildDots = () => {
      rvDots.replaceChildren();
      for (let i = 0; i <= maxIdx(); i++) {
        const b = document.createElement('button');
        b.className = 'rv-dot'; b.type = 'button';
        b.setAttribute('aria-label', 'Перейти к отзыву ' + (i + 1));
        b.addEventListener('click', () => { go(i); restart(); });
        rvDots.appendChild(b);
      }
    };
    const render = () => {
      rvTrack.style.setProperty('--i', String(idx));
      [...rvDots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
    };
    const go = (i) => { const m = maxIdx(); idx = i > m ? 0 : i < 0 ? m : i; render(); };
    const restart = () => { clearTimeout(timer); if (!reduce && !hold && REVIEWS.length > 0) timer = setTimeout(() => { go(idx + 1); restart(); }, DELAY); };
    const pause = () => { hold++; clearTimeout(timer); };
    const resume = () => { hold = Math.max(0, hold - 1); if (!hold) restart(); };
    const sync = () => { const want = hov || foc || !vis; if (want && !pausedBy) { pausedBy = true; pause(); } else if (!want && pausedBy) { pausedBy = false; resume(); } };

    rebuildReviewsFn = () => {
      const nextSig = revListSignature(REVIEWS);
      if (rvTrack.children.length > 0 && nextSig === renderedRevSignature) {
        measure();
        return;
      }
      renderedRevSignature = nextSig;
      idx = 0;
      populateReviews();
      buildDots();
      render();
      restart();
      measure();
    };

    rvView.addEventListener('mouseenter', () => { hov = true; sync(); });
    rvView.addEventListener('mouseleave', () => { hov = false; sync(); });
    rvView.addEventListener('focusin', () => { foc = true; sync(); });
    rvView.addEventListener('focusout', () => { foc = false; sync(); });
    if ('IntersectionObserver' in window)
      new IntersectionObserver((es) => { vis = es[0].isIntersecting; sync(); }, { threshold: .2 }).observe(rvRoot);
    document.addEventListener('visibilitychange', () => { vis = !document.hidden; sync(); });
    $('#rvNext')?.addEventListener('click', () => { go(idx + 1); restart(); });
    $('#rvPrev')?.addEventListener('click', () => { go(idx - 1); restart(); });

    let sx = 0, dx = 0, drag = false, moved = false;
    rvView.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button,a')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = true; moved = false; sx = e.clientX; dx = 0;
    });
    rvView.addEventListener('pointermove', (e) => {
      if (!drag) return;
      dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 6) { moved = true; rvTrack.classList.add('dragging'); pause(); try { rvView.setPointerCapture(e.pointerId); } catch (_) {} }
      if (moved) rvTrack.style.setProperty('--drag', dx + 'px');
    });
    const endDrag = () => {
      if (!drag) return; drag = false;
      if (!moved) return;
      rvTrack.classList.remove('dragging'); rvTrack.style.setProperty('--drag', '0px');
      if (dx < -50) go(idx + 1); else if (dx > 50) go(idx - 1); else render();
      resume(); moved = false;
    };
    rvView.addEventListener('pointerup', endDrag);
    rvView.addEventListener('pointercancel', endDrag);

    let lastPv = pv();
    addEventListener('resize', () => {
      const n = pv();
      if (n !== lastPv) { lastPv = n; buildDots(); go(Math.min(idx, maxIdx())); restart(); }
      measure();
    });
    if (hydrateSsrReviews()) {
      buildDots();
      render();
      restart();
      measure();
    } else {
      rebuildReviewsFn();
    }
    addEventListener('load', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  }

  /* ---------- видео-рилы (вертикальный слайдер) ---------- */
  const reelsRoot = $('#reels'), reelsView = $('#reelsView'), reelsTrack = $('#reelsTrack'), reelsDots = $('#reelsDots');
  if (reelsRoot && reelsView && reelsTrack && reelsDots) {
    let rIdx = 0;
    const rPv = () => +getComputedStyle(reelsView).getPropertyValue('--pv') || 1;
    const rMaxIdx = () => Math.max(0, REELS.length - rPv());

    let renderedReelsSignature = '';
    const reelsListSignature = (items) =>
      JSON.stringify(
        (Array.isArray(items) ? items : []).map((item) => ({
          src: safeVideoSrc(item && item.src) || '',
          poster: safeImgSrc(item && item.poster) || '',
          title: (item && item.title) || '',
          subtitle: (item && item.subtitle) || '',
        })),
      );

    const pauseAllReels = (exceptCard) => {
      [...reelsTrack.children].forEach((card) => {
        if (card === exceptCard) return;
        const vid = card.querySelector('video');
        if (vid && !vid.paused) vid.pause();
        card.classList.remove('playing');
        const pBtn = card.querySelector('.reels-play');
        if (pBtn) pBtn.setAttribute('aria-pressed', 'false');
      });
    };

    const toggleCardPlay = (card) => {
      const vid = card ? card.querySelector('video') : null;
      if (!card || !vid) return;
      const pBtn = card.querySelector('.reels-play');
      if (vid.paused) {
        pauseAllReels(card);
        const playPromise = vid.play();
        card.classList.add('playing');
        if (pBtn) pBtn.setAttribute('aria-pressed', 'true');
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            card.classList.remove('playing');
            if (pBtn) pBtn.setAttribute('aria-pressed', 'false');
          });
        }
      } else {
        vid.pause();
        card.classList.remove('playing');
        if (pBtn) pBtn.setAttribute('aria-pressed', 'false');
      }
    };

    const toggleCardMute = (card) => {
      const vid = card ? card.querySelector('video') : null;
      const mBtn = card ? card.querySelector('.reels-mute') : null;
      if (!card || !vid || !mBtn) return;
      vid.muted = !vid.muted;
      const unmuted = !vid.muted;
      card.classList.toggle('unmuted', unmuted);
      mBtn.setAttribute('aria-pressed', String(unmuted));
      mBtn.setAttribute('aria-label', unmuted ? 'Выключить звук' : 'Включить звук');
    };

    const bindReelVideoEvents = (card, vid) => {
      vid.addEventListener('play', () => {
        pauseAllReels(card);
        card.classList.add('playing');
        const pBtn = card.querySelector('.reels-play');
        if (pBtn) pBtn.setAttribute('aria-pressed', 'true');
      });
      vid.addEventListener('pause', () => {
        card.classList.remove('playing');
        const pBtn = card.querySelector('.reels-play');
        if (pBtn) pBtn.setAttribute('aria-pressed', 'false');
      });
    };

    const createIconSvg = (paths, filled) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      paths.forEach((d) => {
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', d);
        svg.appendChild(p);
      });
      if (filled) svg.setAttribute('aria-hidden', 'true');
      return svg;
    };

    const hydrateSsrReels = () => {
      const cards = [...reelsTrack.children];
      if (!cards.length) return false;
      REELS = cards.map((card, i) => {
        const vid = card.querySelector('video');
        const capStrong = card.querySelector('.reels-cap strong');
        const capSmall = card.querySelector('.reels-cap small');
        const rawSrc = vid ? (vid.dataset.src || vid.getAttribute('src') || '') : '';
        const cleanSrc = safeVideoSrc(rawSrc.replace(/#t=[^#]+$/, ''));
        const cleanPoster = vid ? safeImgSrc(vid.getAttribute('poster') || '') : '';
        card.dataset.i = String(i);
        if (vid) {
          vid.muted = true;
          bindReelVideoEvents(card, vid);
        }
        return {
          id: card.dataset.id || ('reel-' + (i + 1)),
          src: cleanSrc,
          poster: cleanPoster,
          title: capStrong ? capStrong.textContent || '' : '',
          subtitle: capSmall ? capSmall.textContent || '' : '',
        };
      });
      renderedReelsSignature = reelsListSignature(REELS);
      return true;
    };

    const populateReelsSlides = () => {
      reelsTrack.replaceChildren();
      REELS.forEach((r, i) => {
        const card = document.createElement('article');
        card.className = 'reels-card';
        card.dataset.i = String(i);
        if (r.id) card.dataset.id = r.id;

        const cleanSrc = safeVideoSrc(r.src);
        const cleanPoster = safeImgSrc(r.poster);
        const vid = document.createElement('video');
        vid.className = 'reels-vid';
        if (cleanSrc) {
          vid.src = withVideoThumb(cleanSrc, Boolean(cleanPoster));
          vid.dataset.src = cleanSrc;
        }
        if (cleanPoster) vid.poster = cleanPoster;
        vid.preload = 'metadata';
        vid.playsInline = true;
        vid.muted = true;
        vid.loop = true;
        vid.setAttribute('playsinline', '');
        vid.setAttribute('muted', '');
        if (r.title) vid.setAttribute('aria-label', r.title);
        bindReelVideoEvents(card, vid);

        const scrim = document.createElement('div');
        scrim.className = 'reels-scrim';
        scrim.setAttribute('aria-hidden', 'true');

        const topBtns = document.createElement('div');
        topBtns.className = 'reels-top-btns';

        const muteBtn = document.createElement('button');
        muteBtn.className = 'reels-ico-btn reels-mute';
        muteBtn.type = 'button';
        muteBtn.setAttribute('aria-pressed', 'false');
        muteBtn.setAttribute('aria-label', 'Включить звук');
        const svgMuted = createIconSvg(['M11 5L6 9H2v6h4l5 4V5z', 'M22 9l-6 6', 'M16 9l6 6']);
        svgMuted.setAttribute('class', 'i-muted');
        const svgSound = createIconSvg(['M11 5L6 9H2v6h4l5 4V5z', 'M15.5 8.5a5 5 0 0 1 0 7', 'M19 5a10 10 0 0 1 0 14']);
        svgSound.setAttribute('class', 'i-sound');
        muteBtn.append(svgMuted, svgSound);

        const expBtn = document.createElement('button');
        expBtn.className = 'reels-ico-btn reels-exp';
        expBtn.type = 'button';
        expBtn.setAttribute('aria-label', 'Открыть видео на весь экран');
        expBtn.appendChild(createIconSvg(['M15 3h6v6', 'M9 21H3v-6', 'M21 3l-7 7', 'M3 21l7-7']));
        topBtns.append(muteBtn, expBtn);

        const playBtn = document.createElement('button');
        playBtn.className = 'reels-play';
        playBtn.type = 'button';
        playBtn.setAttribute('aria-pressed', 'false');
        playBtn.setAttribute('aria-label', 'Воспроизвести видео: ' + (r.title || ('Видео ' + (i + 1))));
        const svgPlay = createIconSvg(['M8 5.5l11 6.5-11 6.5z']);
        svgPlay.setAttribute('class', 'i-play');
        const svgPause = createIconSvg(['M8 5v14', 'M16 5v14']);
        svgPause.setAttribute('class', 'i-pause');
        playBtn.append(svgPlay, svgPause);

        const cap = document.createElement('div');
        cap.className = 'reels-cap';
        const st = document.createElement('strong');
        st.textContent = r.title || '';
        const sm = document.createElement('small');
        sm.textContent = r.subtitle || '';
        cap.append(st, sm);

        card.append(vid, scrim, topBtns, playBtn, cap);
        reelsTrack.appendChild(card);
      });
    };

    const buildReelsDots = () => {
      reelsDots.replaceChildren();
      for (let i = 0; i <= rMaxIdx(); i++) {
        const b = document.createElement('button');
        b.className = 'reels-dot';
        b.type = 'button';
        b.setAttribute('aria-label', 'Перейти к видео ' + (i + 1));
        b.addEventListener('click', () => { rGo(i); });
        reelsDots.appendChild(b);
      }
    };

    const renderReels = () => {
      reelsTrack.style.setProperty('--i', String(rIdx));
      [...reelsDots.children].forEach((d, i) => d.classList.toggle('on', i === rIdx));
    };

    const rGo = (i) => {
      const m = rMaxIdx();
      rIdx = i > m ? 0 : i < 0 ? m : i;
      pauseAllReels();
      renderReels();
    };

    rebuildReelsFn = () => {
      const nextSig = reelsListSignature(REELS);
      if (reelsTrack.children.length > 0 && nextSig === renderedReelsSignature) {
        return;
      }
      renderedReelsSignature = nextSig;
      rIdx = 0;
      populateReelsSlides();
      buildReelsDots();
      renderReels();
      reelsRoot.hidden = REELS.length === 0;
    };

    $('#reelsNext')?.addEventListener('click', () => rGo(rIdx + 1));
    $('#reelsPrev')?.addEventListener('click', () => rGo(rIdx - 1));

    let rSx = 0, rDx = 0, rDrag = false, rMoved = false;
    reelsView.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.reels-top-btns')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      rDrag = true; rMoved = false; rSx = e.clientX; rDx = 0;
    });
    reelsView.addEventListener('pointermove', (e) => {
      if (!rDrag) return;
      rDx = e.clientX - rSx;
      if (!rMoved && Math.abs(rDx) > 8) {
        rMoved = true;
        reelsTrack.classList.add('dragging');
        try { reelsView.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (rMoved) reelsTrack.style.setProperty('--drag', rDx + 'px');
    });
    const endReelsDrag = () => {
      if (!rDrag) return;
      rDrag = false;
      if (!rMoved) return;
      reelsTrack.classList.remove('dragging');
      reelsTrack.style.setProperty('--drag', '0px');
      if (rDx < -50) rGo(rIdx + 1);
      else if (rDx > 50) rGo(rIdx - 1);
      else renderReels();
      setTimeout(() => { rMoved = false; }, 0);
    };
    reelsView.addEventListener('pointerup', endReelsDrag);
    reelsView.addEventListener('pointercancel', endReelsDrag);

    const vLb = $('#vLb'), vLbVid = $('#vLbVid'), vLbCap = $('#vLbCap'), vLbN = $('#vLbN');
    let vCur = 0, vOpener = null;
    const showReelModal = (i) => {
      const N = REELS.length || 1;
      vCur = ((i % N) + N) % N;
      const item = REELS[vCur];
      if (!item) return;
      if (vLbVid) {
        const cleanSrc = safeVideoSrc(item.src).replace(/#t=[^#]+$/, '');
        const cleanPoster = safeImgSrc(item.poster);
        vLbVid.pause();
        if (cleanSrc) {
          vLbVid.src = cleanSrc;
        } else {
          vLbVid.removeAttribute('src');
        }
        if (cleanPoster) vLbVid.poster = cleanPoster;
        else vLbVid.removeAttribute('poster');
        vLbVid.muted = false;
        vLbVid.load();
        if (cleanSrc) vLbVid.play().catch(() => {});
      }
      if (vLbCap) {
        const small = document.createElement('small');
        small.textContent = item.subtitle || '';
        vLbCap.replaceChildren(document.createTextNode(item.title || ''), small);
      }
      if (vLbN) vLbN.textContent = (vCur + 1) + ' / ' + N;
    };
    const openReelModal = (i) => {
      if (!vLb || !REELS.length) return;
      pauseAllReels();
      vOpener = document.activeElement;
      showReelModal(i);
      vLb.classList.add('show');
      vLb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(() => { const x = $('#vLbX'); if (x) x.focus(); }, 30);
    };
    const closeReelModal = () => {
      if (!vLb || !vLb.classList.contains('show')) return;
      vLb.classList.remove('show');
      vLb.setAttribute('aria-hidden', 'true');
      if (vLbVid) {
        vLbVid.pause();
        vLbVid.removeAttribute('src');
        vLbVid.load();
      }
      document.body.style.overflow = '';
      if (vOpener && typeof vOpener.focus === 'function') vOpener.focus();
    };

    reelsTrack.addEventListener('click', (e) => {
      if (rMoved) return;
      const muteBtn = e.target.closest('.reels-mute');
      if (muteBtn) {
        e.stopPropagation();
        toggleCardMute(muteBtn.closest('.reels-card'));
        return;
      }
      const expBtn = e.target.closest('.reels-exp');
      if (expBtn) {
        e.stopPropagation();
        const card = expBtn.closest('.reels-card');
        if (card) openReelModal(+card.dataset.i || 0);
        return;
      }
      const card = e.target.closest('.reels-card');
      if (card) {
        toggleCardPlay(card);
      }
    });

    $('#vLbX')?.addEventListener('click', closeReelModal);
    $('#vLbPrev')?.addEventListener('click', () => showReelModal(vCur - 1));
    $('#vLbNext')?.addEventListener('click', () => showReelModal(vCur + 1));
    vLb?.addEventListener('mousedown', (e) => { if (e.target === vLb) closeReelModal(); });
    addEventListener('keydown', (e) => {
      if (!vLb || !vLb.classList.contains('show')) return;
      if (e.key === 'Escape') closeReelModal();
      else if (e.key === 'ArrowLeft') showReelModal(vCur - 1);
      else if (e.key === 'ArrowRight') showReelModal(vCur + 1);
      else if (e.key === 'Tab') {
        const f = [...vLb.querySelectorAll('button')], a = document.activeElement;
        if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => {
        if (!es[0].isIntersecting) pauseAllReels();
      }, { threshold: .1 }).observe(reelsRoot);
    }

    let lastRPv = rPv();
    addEventListener('resize', () => {
      const n = rPv();
      if (n !== lastRPv) {
        lastRPv = n;
        buildReelsDots();
        rGo(Math.min(rIdx, rMaxIdx()));
      }
    });

    if (hydrateSsrReels()) {
      buildReelsDots();
      renderReels();
      reelsRoot.hidden = REELS.length === 0;
    } else {
      rebuildReelsFn();
    }
  }

  void initContentHydration();
})();