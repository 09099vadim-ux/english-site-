# Онлайн-разбор лексики

Запуск на Node.js 20+ командой `node server/lexicon/server.mjs` из корня проекта. Порт задаётся переменной PORT (по умолчанию 8788).

В окружении сервера задайте MODEL_BASE_URL (HTTPS до /v1 включительно), MODEL_NAME, MODEL_API_KEY и ALLOWED_ORIGINS (например, https://09099vadim-ux.github.io). Требуется API Chat Completions с JSON-ответами. Ключ остаётся на сервере.

Для опубликованного HTTPS-сервера перед подключением comparisons.js задайте `window.LexiconGeneratorConfig={endpoint:'https://ваш-домен/api/lexicon'}`. На GitHub Pages без этой настройки сравнение составляется локально. При недоступности сервера дополнительно раскрывается справка по всей группе.
