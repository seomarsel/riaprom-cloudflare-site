# Сайт и отдельная админ-панель для Cloudflare Pages + GitHub

Репозиторий содержит два независимых статических приложения на чистом HTML, CSS и JS:

- `/site` — публичный сайт (адрес: `https://riaprom.pages.dev`)
- `/admin` — отдельная админ-панель (адрес: `https://riaprom-admin.pages.dev`)

## Как всё работает бесплатно

1. Загрузите файлы из этого архива в репозиторий GitHub: `seomarsel/riaprom-cloudflare-site`.
2. В панели Cloudflare перейдите в **Workers & Pages -> Create -> Pages -> Connect to Git**.
3. **Проект №1 (Публичный сайт):**
   - Project name: `riaprom`
   - Production branch: `main`
   - Build command: *(оставьте пустым)*
   - Build output directory: `site`
4. **Проект №2 (Отдельная админка):**
   - Создайте ещё один Pages-проект из того же репозитория GitHub.
   - Project name: `riaprom-admin`
   - Production branch: `main`
   - Build command: *(оставьте пустым)*
   - Build output directory: `admin`
5. **Отправка заявок в Telegram и MAX:**
   - В настройках проекта `riaprom` в Cloudflare Pages (**Settings -> Variables and Secrets**) добавьте переменные `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` (для Telegram) и/или `MAX_BOT_TOKEN` и `MAX_CHAT_ID` / `MAX_USER_ID` (для MAX).
   - Файл `site/_worker.js` принимает `POST /api/lead` и безопасно пересылает телефоны с форм в подключённые мессенджеры без раскрытия токенов в браузере.
6. **Защита админки:**
   - В GitHub создайте Fine-grained Personal Access Token (Settings -> Developer settings -> Personal access tokens) с правом `Contents: Read and Write` только для репозитория `riaprom-cloudflare-site`.
   - Дополнительно включите бесплатный **Cloudflare Zero Trust -> Access** для домена `riaprom-admin.pages.dev`, чтобы вход открывался только по вашему email.
7. **Обновление сайта:**
   - Откройте `https://riaprom-admin.pages.dev`, введите токен, отредактируйте тексты или карточки услуг и нажмите «Сохранить и опубликовать».
   - Админка обновит `site/data/content.json` в GitHub, после чего Cloudflare автоматически пересоберёт и обновит `https://riaprom.pages.dev`.
