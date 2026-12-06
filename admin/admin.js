const CONTENT_PATH = 'site/data/content.json';
const SESSION_KEY = 'edgepress_github_session';

let currentSha = '';
let currentContent = null;
let sessionConfig = null;

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBase64Utf8(b64) {
  const clean = b64.replace(/\n/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function showStatus(message, isError) {
  const banner = document.getElementById('status-banner');
  if (!banner) return;
  banner.hidden = false;
  banner.textContent = message;
  banner.style.background = isError ? '#FEF2F2' : '#F0FDF4';
  banner.style.borderColor = isError ? '#FECACA' : '#BBF7D0';
  banner.style.color = isError ? '#B91C1C' : '#166534';
}

async function fetchRepoContent(cfg) {
  const url = 'https://api.github.com/repos/' +
    encodeURIComponent(cfg.owner) + '/' +
    encodeURIComponent(cfg.repo) + '/contents/' + CONTENT_PATH +
    '?ref=' + encodeURIComponent(cfg.branch);

  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + cfg.token
    }
  });

  if (!response.ok) {
    throw new Error('Ошибка GitHub API (' + response.status + '). Проверьте токен и путь ' + CONTENT_PATH);
  }

  const payload = await response.json();
  currentSha = payload.sha;
  const decoded = decodeBase64Utf8(payload.content);
  return JSON.parse(decoded);
}

async function commitRepoContent(cfg, contentObj) {
  const url = 'https://api.github.com/repos/' +
    encodeURIComponent(cfg.owner) + '/' +
    encodeURIComponent(cfg.repo) + '/contents/' + CONTENT_PATH;

  contentObj.updatedAt = new Date().toISOString();
  const body = {
    message: 'Обновление контента через админ-панель',
    content: encodeBase64Utf8(JSON.stringify(contentObj, null, 2)),
    sha: currentSha,
    branch: cfg.branch
  };

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + cfg.token,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error('Не удалось сохранить изменения (' + response.status + ')');
  }

  const result = await response.json();
  currentSha = result.content.sha;
}

function renderServicesEditor() {
  const list = document.getElementById('services-list');
  if (!list || !currentContent) return;
  list.replaceChildren();

  currentContent.services.forEach((service, index) => {
    const row = document.createElement('div');
    row.className = 'service-row';

    const top = document.createElement('div');
    top.className = 'service-row-top';

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.value = service.title || '';
    titleInput.placeholder = 'Название услуги';
    titleInput.addEventListener('input', (e) => {
      currentContent.services[index].title = e.target.value;
    });

    const catInput = document.createElement('input');
    catInput.type = 'text';
    catInput.value = service.category || '';
    catInput.placeholder = 'Категория';
    catInput.addEventListener('input', (e) => {
      currentContent.services[index].category = e.target.value;
    });

    const priceInput = document.createElement('input');
    priceInput.type = 'text';
    priceInput.value = service.priceLabel || '';
    priceInput.placeholder = 'Стоимость';
    priceInput.addEventListener('input', (e) => {
      currentContent.services[index].priceLabel = e.target.value;
    });

    top.append(titleInput, catInput, priceInput);

    const summaryInput = document.createElement('textarea');
    summaryInput.rows = 2;
    summaryInput.value = service.summary || '';
    summaryInput.placeholder = 'Описание услуги';
    summaryInput.addEventListener('input', (e) => {
      currentContent.services[index].summary = e.target.value;
    });

    const footer = document.createElement('div');
    footer.className = 'service-row-footer';

    const checkWrap = document.createElement('label');
    checkWrap.className = 'checkbox-label';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = service.published !== false;
    check.addEventListener('change', (e) => {
      currentContent.services[index].published = e.target.checked;
    });
    const checkText = document.createElement('span');
    checkText.textContent = 'Показывать на сайте';
    checkWrap.append(check, checkText);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-danger';
    delBtn.textContent = 'Удалить';
    delBtn.addEventListener('click', () => {
      currentContent.services.splice(index, 1);
      renderServicesEditor();
    });

    footer.append(checkWrap, delBtn);
    row.append(top, summaryInput, footer);
    list.appendChild(row);
  });
}

function populateEditor(data) {
  currentContent = structuredClone(data);
  const fields = [
    'brandName', 'tagline', 'heroTitle', 'heroDescription',
    'heroCtaText', 'accentTheme', 'aboutHeading', 'aboutText',
    'phone', 'hours', 'address',
    'contactEmail', 'contactTelegram', 'city', 'footerNote'
  ];

  fields.forEach((key) => {
    const el = document.getElementById('ed-' + key);
    if (el) el.value = currentContent[key] || '';
  });

  renderServicesEditor();
}

function readEditorFields() {
  const fields = [
    'brandName', 'tagline', 'heroTitle', 'heroDescription',
    'heroCtaText', 'accentTheme', 'aboutHeading', 'aboutText',
    'phone', 'hours', 'address',
    'contactEmail', 'contactTelegram', 'city', 'footerNote'
  ];

  fields.forEach((key) => {
    const el = document.getElementById('ed-' + key);
    if (el && currentContent) {
      currentContent[key] = el.value.trim();
    }
  });
  if (currentContent && currentContent.heroTitle) {
    if (!Array.isArray(currentContent.heroLines) || currentContent.heroLines.length === 0) {
      currentContent.heroLines = [currentContent.heroTitle];
    } else {
      currentContent.heroLines[0] = currentContent.heroTitle;
    }
  }
}

function setLoggedInState(isLoggedIn) {
  document.getElementById('auth-section').hidden = isLoggedIn;
  document.getElementById('editor-section').hidden = !isLoggedIn;
  document.getElementById('logout-btn').hidden = !isLoggedIn;
}

document.addEventListener('DOMContentLoaded', async () => {
  const authForm = document.getElementById('auth-form');
  const authError = document.getElementById('auth-error');

  if (window.__PREVIEW_CONTENT__) {
    setLoggedInState(true);
    populateEditor(window.__PREVIEW_CONTENT__);
  }

  const savedRaw = sessionStorage.getItem(SESSION_KEY);
  if (savedRaw && !window.__PREVIEW_CONTENT__) {
    try {
      sessionConfig = JSON.parse(savedRaw);
      const data = await fetchRepoContent(sessionConfig);
      setLoggedInState(true);
      populateEditor(data);
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      authError.textContent = '';

      const cfg = {
        owner: document.getElementById('cfg-owner').value.trim(),
        repo: document.getElementById('cfg-repo').value.trim(),
        branch: document.getElementById('cfg-branch').value.trim() || 'main',
        token: document.getElementById('cfg-token').value.trim()
      };

      try {
        const data = await fetchRepoContent(cfg);
        sessionConfig = cfg;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(cfg));
        setLoggedInState(true);
        populateEditor(data);
      } catch (err) {
        authError.textContent = err.message;
      }
    });
  }

  document.getElementById('add-service-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.services.push({
      id: 'srv-' + Date.now(),
      title: 'Новая услуга',
      category: 'Направление',
      summary: 'Краткое описание услуги для посетителей сайта.',
      priceLabel: 'по запросу',
      published: true
    });
    renderServicesEditor();
  });

  document.getElementById('reload-btn')?.addEventListener('click', async () => {
    if (!sessionConfig) {
      showStatus('В локальном превью данные синхронизированы со студией.', false);
      return;
    }
    try {
      const data = await fetchRepoContent(sessionConfig);
      populateEditor(data);
      showStatus('Данные успешно обновлены из GitHub.', false);
    } catch (err) {
      showStatus(err.message, true);
    }
  });

  document.getElementById('publish-btn')?.addEventListener('click', async () => {
    readEditorFields();
    if (!sessionConfig) {
      showStatus('Режим превью: в боевой версии этот клик создаёт коммит в GitHub и запускает деплой Cloudflare Pages.', false);
      return;
    }
    try {
      await commitRepoContent(sessionConfig, currentContent);
      showStatus('Изменения отправлены в GitHub. Cloudflare Pages обновит публичный сайт в течение ~15 секунд.', false);
    } catch (err) {
      showStatus(err.message, true);
    }
  });

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    sessionConfig = null;
    setLoggedInState(false);
  });
});
