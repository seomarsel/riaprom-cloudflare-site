const BOT_TOKEN_RE = /^\d{5,20}:[A-Za-z0-9_-]{16,120}$/;
const CHAT_ID_RE = /^(?:-?\d{5,20}|@[A-Za-z][A-Za-z0-9_]{4,31})$/;
const MAX_API_BASE = 'https://platform-api.max.ru';
const MAX_BOT_TOKEN_RE = /^[A-Za-z0-9._:+=\/-]{16,512}$/;
const MAX_ID_RE = /^-?\d{1,25}$/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const GITHUB_CONTENT_URL = "https://raw.githubusercontent.com/seomarsel/riaprom-cloudflare-site/main/site/data/content.json";

async function loadLiveWorkerContent(env, origin) {
  if (GITHUB_CONTENT_URL) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const ghRes = await fetch(GITHUB_CONTENT_URL, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
        cf: { cacheTtl: 60, cacheEverything: true },
      });
      if (ghRes && ghRes.ok) {
        const parsed = await ghRes.json();
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    finally {
      clearTimeout(timer);
    }
  }
  try {
    const dataReq = new Request(new URL('/data/content.json', origin).toString());
    const dataRes = await env.ASSETS.fetch(dataReq);
    if (dataRes && dataRes.ok) {
      const parsed = await dataRes.json();
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (_) {}
  return null;
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

function cleanText(raw, maxLen) {
  if (typeof raw !== 'string') return '';
  return raw.replace(CONTROL_RE, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function cleanPageUrl(raw) {
  const val = cleanText(raw, 280);
  if (!val || val.startsWith('about:')) return '';
  try {
    const parsed = new URL(val);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.toString().slice(0, 280);
  } catch (_) {
    return '';
  }
}

function normalizeBotToken(raw) {
  if (typeof raw !== 'string') return '';
  let clean = raw.trim().replace(/^['"]+|['"]+$/g, '').trim();
  if (/^bot\d{5,20}:/i.test(clean)) {
    clean = clean.slice(3);
  }
  return clean;
}

function parseChatIds(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  const seen = new Set();
  const list = [];
  const unquoted = raw.trim().replace(/^['"]+|['"]+$/g, '');
  for (const part of unquoted.split(/[\s,;]+/)) {
    const item = part.trim().replace(/^['"]+|['"]+$/g, '');
    if (item && CHAT_ID_RE.test(item) && !seen.has(item)) {
      seen.add(item);
      list.push(item);
    }
  }
  return list;
}

function normalizeMaxBotToken(raw) {
  if (typeof raw !== 'string') return '';
  let clean = raw.trim().replace(/^['"]+|['"]+$/g, '').trim();
  if (/^bearer\s+/i.test(clean)) {
    clean = clean.replace(/^bearer\s+/i, '').trim();
  }
  return clean;
}

function parseMaxTargets(chatRaw, userRaw) {
  const targets = [];
  const seen = new Set();
  const pushTokens = (raw, defaultKind) => {
    if (typeof raw !== 'string' || !raw.trim()) return;
    const unquoted = raw.trim().replace(/^['"]+|['"]+$/g, '');
    for (const part of unquoted.split(/[\s,;]+/)) {
      const token = part.trim().replace(/^['"]+|['"]+$/g, '');
      if (!token) continue;
      let kind = defaultKind;
      let id = token;
      const prefixed = /^(chat|user):(-?\d{1,25})$/i.exec(token);
      if (prefixed) {
        kind = prefixed[1].toLowerCase() === 'user' ? 'user' : 'chat';
        id = prefixed[2];
      }
      if (!MAX_ID_RE.test(id)) continue;
      const key = kind + ':' + id;
      if (!seen.has(key)) {
        seen.add(key);
        targets.push({ kind, id });
      }
    }
  };
  pushTokens(chatRaw, 'chat');
  pushTokens(userRaw, 'user');
  return targets;
}

function formatLeadText(lead) {
  const lines = [
    'Новая заявка с сайта Автоцентр РиаПром',
    'Телефон: ' + lead.phone,
    'Форма: ' + lead.source,
  ];
  if (lead.service) lines.push('Услуга: ' + lead.service);
  if (lead.pageTitle) lines.push('Страница: ' + lead.pageTitle);
  if (lead.pageUrl) lines.push('Ссылка: ' + lead.pageUrl);
  try {
    const formatted = new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Asia/Yekaterinburg',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    lines.push('Время (Уфа): ' + formatted);
  } catch (_) {
    lines.push('Время: ' + new Date().toISOString());
  }
  return lines.join('\n');
}

function resolveWorkerCanonicalHref(raw, fallbackPath) {
  const fallback = fallbackPath.startsWith('/') ? fallbackPath : '/' + fallbackPath;
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  if (!trimmed) return fallback;
  if (/[\u0000-\u001f\u007f<>"'`]/.test(trimmed)) return fallback;
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('https://') || lower.startsWith('http://')) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
    } catch (_) {
      return fallback;
    }
    return fallback;
  }
  if (trimmed.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return fallback;
  const withSlash = trimmed.startsWith('/') ? trimmed : '/' + trimmed;
  if (withSlash.indexOf('..') !== -1) return fallback;
  return withSlash;
}

function escapeAttrHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectDynamicCanonical(html, finalHref) {
  const tag = '<link rel="canonical" id="seo-canonical" href="' + escapeAttrHtml(finalHref) + '">';
  const re = /<link\s+[^>]*id=["']seo-canonical["'][^>]*>/i;
  if (re.test(html)) {
    return html.replace(re, tag);
  }
  return html.replace(/<\/head>/i, tag + '\n</head>');
}

function injectDynamicAnalytics(html, liveContent) {
  let next = String(html || '');
  next = next.replace(/<!--\s*custom-head-start\s*-->[\s\S]*?<!--\s*custom-head-end\s*-->\n?/gi, '');
  next = next.replace(/<!--\s*ym-metrika-head-start\s*-->[\s\S]*?<!--\s*ym-metrika-head-end\s*-->\n?/gi, '');
  next = next.replace(/<!--\s*ym-metrika-body-start\s*-->[\s\S]*?<!--\s*ym-metrika-body-end\s*-->\n?/gi, '');
  next = next.replace(/<!--\s*ga4-head-start\s*-->[\s\S]*?<!--\s*ga4-head-end\s*-->\n?/gi, '');
  if (!liveContent || typeof liveContent !== 'object') return next;

  const rawHeadCode = typeof liveContent.customHeadCode === 'string'
    ? liveContent.customHeadCode.replace(/\r\n?/g, '\n').trim()
    : '';
  if (rawHeadCode) {
    const headBlock = '<!-- custom-head-start -->\n' + rawHeadCode + '\n<!-- custom-head-end -->\n';
    next = next.replace(/<\/head>/i, () => headBlock + '</head>');
  }

  const rawCode = typeof liveContent.metrikaCode === 'string'
    ? liveContent.metrikaCode.replace(/\r\n?/g, '\n').trim()
    : '';
  if (rawCode) {
    const bodyBlock = '<!-- ym-metrika-body-start -->\n' + rawCode + '\n<!-- ym-metrika-body-end -->\n';
    next = next.replace(/<\/body>/i, () => bodyBlock + '</body>');
  }
  return next;
}

function escapeXmlWorker(raw) {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeHttpOriginWorker(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin.replace(/\/+$/, '');
    }
  } catch (_) {}
  return null;
}

function resolveWorkerSitemapOrigin(liveContent, fallbackOrigin) {
  const robots = typeof (liveContent && liveContent.robotsTxt) === 'string' ? liveContent.robotsTxt : '';
  const m = /^Sitemap:\s*(\S+)/im.exec(robots);
  if (m && m[1]) {
    const fromRobots = normalizeHttpOriginWorker(m[1]);
    if (fromRobots) return fromRobots;
  }
  const fromCan = normalizeHttpOriginWorker(liveContent && liveContent.seoCanonical);
  if (fromCan) return fromCan;
  return normalizeHttpOriginWorker(fallbackOrigin) || 'https://riaprom.ru';
}

function safeWorkerSitemapImgUrl(raw, origin) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  if (/[\u0000-\u001f\u007f<>"'`]/.test(trimmed)) return null;
  if (trimmed.indexOf('..') !== -1) return null;
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('https://') || lower.startsWith('http://')) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
      if (/\.svg(?:$|\?)/i.test(parsed.pathname)) return null;
      return parsed.toString();
    } catch (_) {
      return null;
    }
  }
  if (trimmed.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return null;
  if (/\.svg(?:$|\?)/i.test(trimmed)) return null;
  const cleanRel = trimmed.replace(/^(?:\.\/)+/, '').replace(/^\/+/, '');
  if (!cleanRel) return null;
  return origin + '/' + cleanRel;
}

function buildWorkerSitemapXml(liveContent, fallbackOrigin) {
  if (!liveContent || typeof liveContent !== 'object') return null;
  const origin = resolveWorkerSitemapOrigin(liveContent, fallbackOrigin);
  let lastmod = null;
  if (liveContent.updatedAt) {
    const ts = Date.parse(String(liveContent.updatedAt));
    if (Number.isFinite(ts)) lastmod = new Date(ts).toISOString().slice(0, 10);
  }
  const ensureSlash = (p) => {
    const clean = p.startsWith('/') ? p : '/' + p;
    if (clean === '/' || clean.endsWith('/')) return clean;
    const lastSeg = clean.split('/').pop() || '';
    if (/\.[a-z0-9]{1,10}$/i.test(lastSeg)) return clean;
    return clean + '/';
  };
  const resolveLoc = (rawCan, defaultPath) => {
    const expected = origin + ensureSlash(defaultPath);
    const trimmed = String(rawCan || '').trim();
    if (!trimmed) return expected;
    if (/[\u0000-\u001f\u007f<>"'`]/.test(trimmed)) return expected;
    const lower = trimmed.toLowerCase();
    if (lower.startsWith('https://') || lower.startsWith('http://')) {
      try {
        const parsed = new URL(trimmed);
        if ((parsed.protocol !== 'https:' && parsed.protocol !== 'http:') || parsed.origin !== origin || parsed.search) return null;
        return origin + ensureSlash(parsed.pathname);
      } catch (_) {
        return null;
      }
    }
    if (trimmed.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(trimmed) || trimmed.indexOf('..') !== -1 || trimmed.indexOf('?') !== -1) return null;
    return origin + ensureSlash(trimmed);
  };
  const galleryImages = [];
  const seenImg = new Set();
  if (Array.isArray(liveContent.galleryItems)) {
    for (const g of liveContent.galleryItems) {
      const loc = safeWorkerSitemapImgUrl(g && g.src, origin);
      if (loc && !seenImg.has(loc)) {
        seenImg.add(loc);
        galleryImages.push({ loc, title: String((g && g.title) || '').trim() });
      }
    }
  }
  const seenLoc = new Set();
  const entries = [];
  let imageCount = 0;
  const pushEntry = (rawCan, defaultPath, changefreq, priority, images) => {
    const loc = resolveLoc(rawCan, defaultPath);
    if (!loc || seenLoc.has(loc)) return;
    const expected = origin + ensureSlash(defaultPath);
    if (rawCan && String(rawCan).trim() && loc !== expected) return;
    seenLoc.add(loc);
    const imgs = Array.isArray(images) ? images : [];
    imageCount += imgs.length;
    entries.push({ loc, lastmod, changefreq, priority: priority.toFixed(1), images: imgs });
  };
  pushEntry(liveContent.seoCanonical, '/', 'weekly', 1.0, galleryImages);
  if (Array.isArray(liveContent.customPages)) {
    for (const pg of liveContent.customPages) {
      if (!pg || pg.published === false) continue;
      const slug = String(pg.slug || '').trim().toLowerCase().replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9_-]/g, '');
      if (!slug) continue;
      let freq = 'monthly';
      let prio = 0.7;
      let imgs = [];
      if (slug === 'uslugi' || slug === 'sistemy-avtomobilya' || pg.template === 'category') {
        freq = 'weekly';
        prio = 0.9;
      } else if (slug === 'politika') {
        freq = 'yearly';
        prio = 0.3;
      } else if (slug === 'raboty') {
        imgs = galleryImages;
      }
      pushEntry(pg.seoCanonical, '/' + slug + '/', freq, prio, imgs);
    }
  }
  if (Array.isArray(liveContent.servicePages)) {
    for (const sp of liveContent.servicePages) {
      if (!sp || sp.published === false) continue;
      const slug = String(sp.slug || '').trim().replace(/^\/+|\/+$/g, '');
      if (!slug || slug.indexOf('..') !== -1 || /[^a-zA-Z0-9_-]/.test(slug)) continue;
      pushEntry(sp.seoCanonical, '/services/' + slug + '/', 'monthly', 0.8, []);
    }
  }
  if (entries.length === 0) return null;
  const ns = imageCount > 0
    ? 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset ' + ns + '>'];
  for (const e of entries) {
    lines.push('  <url>');
    lines.push('    <loc>' + escapeXmlWorker(e.loc) + '</loc>');
    if (e.lastmod) lines.push('    <lastmod>' + escapeXmlWorker(e.lastmod) + '</lastmod>');
    lines.push('    <changefreq>' + e.changefreq + '</changefreq>');
    lines.push('    <priority>' + e.priority + '</priority>');
    for (const img of e.images) {
      lines.push('    <image:image>');
      lines.push('      <image:loc>' + escapeXmlWorker(img.loc) + '</image:loc>');
      if (img.title) lines.push('      <image:title>' + escapeXmlWorker(img.title) + '</image:title>');
      lines.push('    </image:image>');
    }
    lines.push('  </url>');
  }
  lines.push('</urlset>');
  return lines.join('\n') + '\n';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/telegram/status') {
      const botToken = normalizeBotToken(env.TELEGRAM_BOT_TOKEN);
      const chatIds = parseChatIds(env.TELEGRAM_CHAT_ID);
      const hasBotToken = BOT_TOKEN_RE.test(botToken);
      const hasChatId = chatIds.length > 0;
      return jsonResponse({
        configured: hasBotToken && hasChatId,
        hasBotToken,
        hasChatId,
        botTokenPresent: typeof env.TELEGRAM_BOT_TOKEN === 'string' && env.TELEGRAM_BOT_TOKEN.trim().length > 0,
        chatIdPresent: typeof env.TELEGRAM_CHAT_ID === 'string' && env.TELEGRAM_CHAT_ID.trim().length > 0,
      });
    }

    if (url.pathname === '/api/max/status') {
      const maxToken = normalizeMaxBotToken(env.MAX_BOT_TOKEN);
      const maxTargets = parseMaxTargets(env.MAX_CHAT_ID, env.MAX_USER_ID);
      const hasBotToken = MAX_BOT_TOKEN_RE.test(maxToken);
      const hasChatId = maxTargets.length > 0;
      const chatIdPresent =
        (typeof env.MAX_CHAT_ID === 'string' && env.MAX_CHAT_ID.trim().length > 0) ||
        (typeof env.MAX_USER_ID === 'string' && env.MAX_USER_ID.trim().length > 0);
      return jsonResponse({
        configured: hasBotToken && hasChatId,
        hasBotToken,
        hasChatId,
        botTokenPresent: typeof env.MAX_BOT_TOKEN === 'string' && env.MAX_BOT_TOKEN.trim().length > 0,
        chatIdPresent,
      });
    }

    if (url.pathname === '/api/lead') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            Allow: 'POST, OPTIONS',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
          },
        });
      }
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
      }

      const rawText = await request.text();
      if (rawText.length > 16384) {
        return jsonResponse({ ok: false, error: 'Слишком большой размер запроса.' }, 413);
      }

      let body = null;
      try {
        body = JSON.parse(rawText);
      } catch (_) {
        return jsonResponse({ ok: false, error: 'Некорректный JSON в заявке.' }, 400);
      }
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return jsonResponse({ ok: false, error: 'Некорректный формат данных заявки.' }, 400);
      }

      const phone = cleanText(body.phone, 40);
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return jsonResponse({ ok: false, error: 'Укажите корректный номер телефона полностью.' }, 400);
      }

      const botToken = normalizeBotToken(env.TELEGRAM_BOT_TOKEN);
      const chatIds = parseChatIds(env.TELEGRAM_CHAT_ID);
      const hasTelegram = BOT_TOKEN_RE.test(botToken) && chatIds.length > 0;

      const maxToken = normalizeMaxBotToken(env.MAX_BOT_TOKEN);
      const maxTargets = parseMaxTargets(env.MAX_CHAT_ID, env.MAX_USER_ID);
      const hasMax = MAX_BOT_TOKEN_RE.test(maxToken) && maxTargets.length > 0;

      if (!hasTelegram && !hasMax) {
        return jsonResponse(
          {
            ok: false,
            configured: false,
            error:
              'Отправка заявок ещё не настроена на сервере (нужны TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID или MAX_BOT_TOKEN и MAX_CHAT_ID/MAX_USER_ID).',
          },
          503,
        );
      }

      const rawSource = cleanText(body.source, 60).toLowerCase();
      const source =
        rawSource === 'calc'
          ? 'Расчёт стоимости'
          : rawSource === 'call' || !rawSource
            ? 'Обратный звонок'
            : cleanText(body.source, 60);

      const text = formatLeadText({
        phone,
        source,
        service: cleanText(body.service, 140),
        pageTitle: cleanText(body.pageTitle, 160),
        pageUrl: cleanPageUrl(body.pageUrl),
      });

      let telegramSent = 0;
      if (hasTelegram) {
        try {
          for (const chatId of chatIds) {
            const tgRes = await fetch('https://api.telegram.org/bot' + botToken + '/sendMessage', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                text,
                disable_web_page_preview: true,
              }),
            });
            if (tgRes && tgRes.ok) {
              telegramSent += 1;
            }
          }
        } catch (_) {}
      }

      let maxSent = 0;
      if (hasMax) {
        try {
          for (const target of maxTargets) {
            const param = target.kind === 'user' ? 'user_id' : 'chat_id';
            const maxUrl = MAX_API_BASE + '/messages?' + param + '=' + encodeURIComponent(target.id);
            const maxRes = await fetch(maxUrl, {
              method: 'POST',
              headers: {
                Authorization: maxToken,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ text }),
            });
            if (maxRes && maxRes.ok) {
              maxSent += 1;
            }
          }
        } catch (_) {}
      }

      const sentCount = telegramSent + maxSent;
      const channels = {
        telegram: {
          configured: hasTelegram,
          sent: telegramSent,
          ok: hasTelegram && telegramSent === chatIds.length,
        },
        max: {
          configured: hasMax,
          sent: maxSent,
          ok: hasMax && maxSent === maxTargets.length,
        },
      };

      if (sentCount > 0) {
        return jsonResponse({ ok: true, sentCount, channels });
      }

      const targetLabel =
        hasTelegram && hasMax ? 'Telegram и MAX' : hasMax ? 'MAX' : 'Telegram';
      return jsonResponse(
        {
          ok: false,
          channels,
          error: 'Не удалось доставить заявку в ' + targetLabel + '. Позвоните нам по телефону на сайте.',
        },
        502,
      );
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && !url.pathname.startsWith('/api/')) {
      if (/^\/services(?:\/index\.html?)?\/?$/i.test(url.pathname) || /^\/services\.html?$/i.test(url.pathname)) {
        return Response.redirect(url.origin + '/uslugi/' + url.search, 301);
      }
      if (/^\/index\.html?$/i.test(url.pathname)) {
        return Response.redirect(url.origin + '/' + url.search, 301);
      }
      const nestedIndex = /^\/(.+?)\/index\.html?$/i.exec(url.pathname);
      if (nestedIndex) {
        return Response.redirect(url.origin + '/' + nestedIndex[1] + '/' + url.search, 301);
      }
      const htmlExt = /^\/(.+?)\.html?$/i.exec(url.pathname);
      if (htmlExt) {
        return Response.redirect(url.origin + '/' + htmlExt[1] + '/' + url.search, 301);
      }
      if (url.pathname !== '/' && !url.pathname.endsWith('/')) {
        const lastSeg = url.pathname.split('/').pop() || '';
        if (!/\.[a-z0-9]{1,10}$/i.test(lastSeg)) {
          return Response.redirect(url.origin + url.pathname + '/' + url.search, 301);
        }
      }
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname === '/robots.txt') {
      try {
        const liveContent = await loadLiveWorkerContent(env, url.origin);
        if (liveContent && typeof liveContent.robotsTxt === 'string') {
          const cleaned = liveContent.robotsTxt.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').trim();
          if (cleaned) {
            const body = cleaned + '\n';
            return new Response(request.method === 'HEAD' ? null : body, {
              status: 200,
              headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'public, max-age=300, must-revalidate',
                'X-Content-Type-Options': 'nosniff',
              },
            });
          }
        }
      } catch (_) {}
      return env.ASSETS.fetch(request);
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname === '/sitemap.xml') {
      try {
        const liveContent = await loadLiveWorkerContent(env, url.origin);
        if (liveContent) {
          const xml = buildWorkerSitemapXml(liveContent, url.origin);
          if (xml) {
            return new Response(request.method === 'HEAD' ? null : xml, {
              status: 200,
              headers: {
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control': 'public, max-age=3600, must-revalidate',
                'X-Content-Type-Options': 'nosniff',
              },
            });
          }
        }
      } catch (_) {}
      return env.ASSETS.fetch(request);
    }

    const assetRes = await env.ASSETS.fetch(request);
    if (request.method !== 'GET' || assetRes.status !== 200) {
      return assetRes;
    }
    const ct = (assetRes.headers.get('content-type') || '').toLowerCase();
    if (!ct.includes('text/html')) {
      return assetRes;
    }

    try {
      const cleanPath = url.pathname.replace(/\/+$/, '') || '/';
      let overrideCanonical = '';
      let fallbackCanonical = cleanPath === '/' || cleanPath === '/index.html'
        ? '/'
        : (cleanPath.replace(/\.html$/i, '') + '/');

      let liveContentRef = null;
      try {
        const liveContent = await loadLiveWorkerContent(env, url.origin);
        if (liveContent && typeof liveContent === 'object') {
          liveContentRef = liveContent;
          if (cleanPath === '/' || cleanPath === '/index.html') {
            overrideCanonical = typeof liveContent.seoCanonical === 'string' ? liveContent.seoCanonical : '';
            fallbackCanonical = '/';
          } else if (cleanPath.startsWith('/services/')) {
            const svcSlug = cleanPath.slice('/services/'.length).replace(/\.html$/i, '');
            fallbackCanonical = '/services/' + svcSlug + '/';
            if (Array.isArray(liveContent.servicePages)) {
              const foundSvc = liveContent.servicePages.find((sp) => sp && sp.slug === svcSlug);
              if (foundSvc && typeof foundSvc.seoCanonical === 'string') {
                overrideCanonical = foundSvc.seoCanonical;
              }
            }
          } else {
            const pageSlug = cleanPath.slice(1).replace(/\.html$/i, '');
            fallbackCanonical = '/' + pageSlug + '/';
            if (Array.isArray(liveContent.customPages)) {
              const foundPage = liveContent.customPages.find((pg) => pg && pg.slug === pageSlug);
              if (foundPage && typeof foundPage.seoCanonical === 'string') {
                overrideCanonical = foundPage.seoCanonical;
              }
            }
          }
        }
      } catch (_) {}

      const resolved = resolveWorkerCanonicalHref(overrideCanonical, fallbackCanonical);
      const finalHref = resolved.startsWith('/') ? (url.origin + resolved) : resolved;
      const htmlText = await assetRes.text();
      let updatedHtml = injectDynamicCanonical(htmlText, finalHref);
      if (liveContentRef) {
        updatedHtml = injectDynamicAnalytics(updatedHtml, liveContentRef);
      }
      const nextHeaders = new Headers(assetRes.headers);
      nextHeaders.delete('content-length');
      nextHeaders.delete('content-encoding');
      nextHeaders.delete('etag');
      return new Response(updatedHtml, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers: nextHeaders,
      });
    } catch (_) {
      return assetRes;
    }
  },
};
