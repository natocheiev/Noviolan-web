# Noviolan — лендінг крему

HTML-прототип продаючого лендінгу крему **Noviolan Age Expert** для ринку Угорщини (тексти угорською за ТЗ замовника, стилістика bryhel.com).

## Структура

```
index.html   — уся сторінка, всі блоки в одному файлі
main.css     — усі стилі
index.js     — усі скрипти
img/         — усі картинки, відео та шрифт
README.md, .gitignore
```

## Як відкрити

Статичний сайт без збірки. Локально:

```
python3 -m http.server 8000
```

і відкрити http://localhost:8000/

- `?v=1|2|3` — версія палітри (1 — палітра bryhel.com, 2 — фон #E7BDB7, 3 — #E7BDB7 + #222652)
- `?intro=0` — без інтро-анімації

## Публікація

- GitHub Pages: https://natocheiev.github.io/Noviolan-web/landing/
- Vercel (прев'ю): https://noviolan-landing.vercel.app

## Важливо

Ціни, відгуки й фото — дані для прототипу; перед запуском їх має підтвердити замовник (див. `CLAUDE.md` у корені репо).
