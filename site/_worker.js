const BOT_TOKEN_RE = /^\d{5,20}:[A-Za-z0-9_-]{16,120}$/;
const CHAT_ID_RE = /^(?:-?\d{5,20}|@[A-Za-z][A-Za-z0-9_]{4,31})$/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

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
      if (!BOT_TOKEN_RE.test(botToken) || chatIds.length === 0) {
        return jsonResponse(
          {
            ok: false,
            configured: false,
            error: 'Отправка заявок в Telegram ещё не настроена на сервере (нужны TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID).',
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

      try {
        let sentCount = 0;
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
          if (!tgRes.ok) {
            return jsonResponse(
              { ok: false, error: 'Не удалось доставить заявку в Telegram. Позвоните нам по телефону на сайте.' },
              502,
            );
          }
          sentCount += 1;
        }
        return jsonResponse({ ok: true, sentCount });
      } catch (_) {
        return jsonResponse(
          { ok: false, error: 'Ошибка соединения с Telegram. Позвоните нам по телефону на сайте.' },
          502,
        );
      }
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
        const dataReq = new Request(new URL('/data/content.json', url.origin).toString());
        const dataRes = await env.ASSETS.fetch(dataReq);
        if (dataRes && dataRes.ok) {
          const liveContent = await dataRes.json();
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

      try {
        const dataReq = new Request(new URL('/data/content.json', url.origin).toString());
        const dataRes = await env.ASSETS.fetch(dataReq);
        if (dataRes && dataRes.ok) {
          const liveContent = await dataRes.json();
          if (liveContent && typeof liveContent === 'object') {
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
        }
      } catch (_) {}

      const resolved = resolveWorkerCanonicalHref(overrideCanonical, fallbackCanonical);
      const finalHref = resolved.startsWith('/') ? (url.origin + resolved) : resolved;
      const htmlText = await assetRes.text();
      const updatedHtml = injectDynamicCanonical(htmlText, finalHref);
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
