# QDEX Agency

Статический сайт агентства. Файлы сайта находятся в `public/`.

## Dokploy

Создайте **Application** с источником **GitHub**. Выберите этот репозиторий и ветку `main`. Укажите корень репозитория как **Build Path**, выберите **Dockerfile** как **Build Type**. Путь к Dockerfile — `./Dockerfile`. В **Domains** задайте домен и порт контейнера `80`.

После подключения Dokploy может развёртывать изменения из `main`.

## Интерактивный бассейн

Демо доступно на `/pool/`. Для локальной разработки с Node.js 22 или новее выполните `npm ci`, затем `npm run dev` и откройте URL из вывода Vite. Команда `npm run build` проверяет типы и пересобирает `public/pool/`. Коммитьте исходники и обновлённую сборку вместе. Dokploy отдаёт готовую страницу через Nginx.

React-компонент расположен в `components/ui/lazy-float-pool.tsx`, стили демо — в `pool/styles.css`. Путь `@/components/ui` совпадает с обычным расположением UI-компонентов shadcn. При добавлении компонентов через CLI используйте `npx shadcn@latest init` из корня проекта и укажите `pool/styles.css` как файл Tailwind, `@/components/ui` как alias для UI. React, TypeScript и Tailwind уже входят в зависимости проекта.
