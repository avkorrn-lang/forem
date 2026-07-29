# Аудит проекта FORM (сайт архитектурного бюро)
**Дата:** 29.07.2026

---

## 1. Статус файлов

| Файл | Состояние |
|------|-----------|
| `src/` (исходники TypeScript/React) | **Исправлены** — Hero с архитектурным фото, «Скролл» удалён, все изображения из Unsplash |
| `docs/index.html` (то, что на GitHub Pages) | **СЛОМАН** — билд из предыдущей сессии, содержит picsum.photos и другие ошибки |
| `index.html` (корневой) | Только для разработки |

## 2. Найденные проблемы в ДЕПЛОЕ (docs/index.html)

### ❌ Проблема 1: Hero — не архитектурное фото
- Файл: `docs/index.html`
- **Текущее:** Используется `https://picsum.photos/seed/hero_form/2200/1400` — случайное изображение
- **Должно быть:** Фото современного архитектурного здания (как в исходниках — `images.unsplash.com/photo-1600585154340...`)

### ❌ Проблема 2: Все изображения проектов — picsum.photos
- Файл: `docs/index.html`
- 6 проектов: `picsum.photos/seed/berega_main`, `shpil_main`, `arthouse_main`, `campus_main`, `azura_main`, `loft7_main`
- Галереи проектов тоже picsum.photos
- **Должно быть:** Архитектурные фото из Unsplash (как в `src/data/content.ts`)

### ❌ Проблема 3: Изображения команды — picsum.photos
- Файл: `docs/index.html`
- Фото команды: `picsum.photos/seed/team_ilya`, `team_anna`, `team_dima`, `team_lena` — случайные лица
- **Должно быть:** Реальные фото из Unsplash с crop=face (как в `src/data/content.ts`)

### ❌ Проблема 4: Изображения отзывов — picsum.photos
- `picsum.photos/seed/test_elena`, `test_max`, `test_irina`

### ❌ Проблема 5: Изображения услуг — picsum.photos
- `picsum.photos/seed/serv_conc`, `serv_proj`, `serv_land`, `serv_inter`

### ❌ Проблема 6: Изображение Philosophy — picsum.photos
- `picsum.photos/seed/philosophy_bg/1800/1200`

### ❌ Проблема 7: Изображение About — picsum.photos
- `picsum.photos/seed/about_form/800/1000`

### ❌ Проблема 8: Присутствует «Скролл» надпись
- Файл: `docs/index.html` (строка ~в районе Hero)
- Текст "Скролл" + анимированная стрелка вниз — лишний элемент, отсутствует в исходниках

### ❌ Проблема 9: Hero-анимация использует другой подход
- В билде — `AA` (ScrollTimeline-like), в исходниках — `useScroll` от framer-motion
- Это может вызвать несоответствие поведения

### ❌ Проблема 10: Hero-кнопка скролла вниз
- Присутствует дополнительная кнопка со стрелкой вниз и "Скролл" в билде — в исходниках удалена

### ❌ Проблема 11: Навигация использует не те идентификаторы секций?
- В `src/App.tsx` компоненты: Philosophy, Projects, About, Services, Process, Team, Testimonials, Contact
- В билде порядок и названия совпадают — всё ОК

## 3. Корневая причина

Исходный код (`src/`) был исправлен предыдущей моделью, но **билд не был пересобран**. Файл `docs/index.html` содержит старый билд с:
- picsum.photos вместо Unsplash
- "Скролл" надписью
- Другими ошибками

**Решение:** Пересобрать проект и скопировать новый билд в `docs/`.

---

## 4. План исправлений

### Шаг 1: Собрать проект
- `npm run build` → создаст свежий `dist/`

### Шаг 2: Скопировать билд в docs/
- `xcopy dist\* docs\ /E /Y`

### Шаг 3: Проверить результат
- Убедиться, что docs/index.html обновлён
- Открыть через браузер для визуальной проверки

### Шаг 4: Обновить progress.md
- Записать что сделано

### Шаг 5: Локальный коммит
- `git add docs/`
- `git commit -m "build: rebuild after fixing images and Hero"`

---