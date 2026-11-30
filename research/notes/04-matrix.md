# 04 — Матриця конкурентів

Конкурентів беру зі списку кроку 03 (`research/notes/03-competitors.md`), нового пошуку не було. Матеріал зібрано 2026-11-30.

## Кого взяв і чому

| # | Компанія | Група | Чому саме вона |
|---|---|---|---|
| 1 | **Bryhel** | ★ Головний референс (обрав замовник) | Замовник назвав його головним. У матриці він є контрастом: B2B-сайт, де «купити» означає залишити заявку. |
| 2 | **Junglück** | ХАРД | Найближча до нас модель: німецький DTC-бренд, anti-aging крем, власний кошик. |
| 3 | **Eucerin Hyaluron-Filler** | ХАРД | Лідер anti-aging у німецьких аптеках. Протилежна модель: власного кошика немає, продаж через аптеки й ритейлерів. |
| 4 | **ELASTEN** | СОФТ | Інший продукт (питний колаген), але та сама задача «шкіра молодша». Сильний акцент на дослідженнях, курс і підписка. |
| 5 | **The Ordinary** | АСПІРАЦІЙНІ | Еталон ясності: назва продукту дорівнює активному інгредієнту, низька ціна, тисячі відгуків, конструктор рутини. |

**Застосунки.** Офіційних застосунків цих брендів в App Store і Google Play пошук не знайшов. У Junglück умови знижки згадують «App», але саму сторінку застосунку не знайдено [J4][A1]. **Демо-відео** на розібраних сторінках не знайдено.
**Скріни власного акаунта.** Теки `research/screens/own/` немає, тож цей пункт пропущено.
**Кабінети.** У кабінети не заходив. Особистий кабінет на сторінках вище ніде не потрібен, щоб подивитися продукт і ціну.

## Матриця

Осі сформульовано під задачу Noviolan з брифу (`CLAUDE.md`): лендінг, який **показує якості крему і продає його** покупцю в Німеччині, що хоче **омолодження**.

| Вісь | Bryhel | Junglück | Eucerin Hyaluron-Filler | ELASTEN | The Ordinary |
|---|---|---|---|---|---|
| **1. Перший екран: що видно** | Заголовок «A leading cosmetic manufacturer for the world's greatest beauty brands.», кнопка «Start now», нижче смуга логотипів медіа [B1]. Скрін не знято: сервер віддає 502 автоматизованому браузеру. | Головна: розпродаж «Nur noch heute: Letzte Chance auf die besten Deals», таймер, «Jetzt sparen», шкала знижок −15…−30 %. Банер cookies перекриває екран [J1]. Сторінка крему: назва, 4,40/5 (15 відгуків), 39,90 €, «IN DEN WARENKORB», «30 Tage Geld-zurück-Garantie» [J2]. | Сторінка серії: банер іншої серії (DermoPure), фото жінки з продуктами, заголовок «Mildert ausgeprägte Falten sichtbar, wirkt antioxidativ und schützt vor Hyaluronsäure-Abbau.», кнопки немає [E1]. Банер cookies на весь екран [E2]. | «Das Original. Dein Moment. Jeden Tag.», підзаголовок «Ein kleines Ritual für dich. In klinischen Studien untersucht.», кнопка «ELASTEN® entdecken». Верхня смуга: безкоштовна доставка в DE, доставка за ~2 дні, «94% Kundenzufriedenheit». Логотипи Vogue, Bazaar та ін. [L1] | Сезонна акція «Wählen Sie Ihr kostenloses Festtagsgeschenk.», кнопка «Entdecken Sie unseren Geschenk-Guide». У меню виділена кнопка «Regimen Zusammenstellung». Банер cookies внизу [O1]. |
| **2. Ключова задача «зрозуміти якості крему й купити»: як проходить** | Не застосовна: споживчого продукту немає. Шлях «Start now» / «Say Hello» → сторінка /contact/, тобто B2B-заявка [B1][B2]. | Власний магазин на Shopify: продукт → обсяг 50/10 мл → разова покупка або підписка (35,91 €, −10 %) → кошик → «ZUR KASSE» [J2][J3]. Склад і результати дослідження на тій самій сторінці [J3]. Альтернативний вхід — підбір через «Hautanalyse» [J4]. | Серія → картка продукту (4,7, 75 відгуків, властивості, інгредієнти) → «Online bestellen» або «Apotheke finden» [E2][E4]. **Ціни на сайті бренду немає** [E4]. | Головна → «Jetzt bestellen» → продукт → пакет: тиждень 29,50 €, місяць 99,00 €, 3 місяці 297,00 €, підписка −20 % (79,20 €) → кошик [L2]. Вхід в акаунт необовʼязковий («Einloggen, um schneller zur Kasse zu gehen») [L3]. | Меню «Anzeichen der Hautalterung» (28 продуктів) → продукт (4,4, 1259 відгуків, 21,00 €) → «In Den Warenkorb» [O2][O4]. Альтернатива — конструктор рутини (просить імʼя та email) [O5]. |
| **3. Омолодження: чи видно одразу** | ❌ Ні, у продуктів немає обіцянок [B1]. | Головна: ❌, перший екран про знижки [J1]. Сторінка крему: ✅ «mindert Falten und schenkt ein sichtbar glatteres Hautbild», «schützt vor vorzeitiger Hautalterung» [J2][J3]. Дослідження: 20 учасників, 4 тижні, самооцінка («95 % … glatter») [J3]. | ✅ Одразу, у заголовку: «Mildert ausgeprägte Falten sichtbar» і «Anti-Age Serie für hohe Anti-Falten Wirkung» [E1]. Дослідження: 100 учасників, 4 тижні, напр. «100 % … Die Haut fühlt sich verjüngt an» [E4]. | ❌ Не на першому екрані: там «ритуал» і «клінічні дослідження» без обіцянки [L1]. На сторінці продукту: «frischeres Aussehen … Haut glatter und straffer» з посиланнями на дослідження (Bolke 2019, Dähnhardt 2024) [L2][L4]. | ❌ Не на головній [O1]. ✅ На сторінці категорії та продукту: «Anzeichen der Hautalterung», «Ein Peptide-Serum für die reifere Haut», фото «до/після» в галереї [O2][O4]. |
| **4. Як задача завершується** | Контакт або заявка на /contact/. Поля форми не перевіряв. Цін немає [B1][B2]. | Кошик → оформлення на Shopify [J3]. Оплата: Klarna, PayPal, Apple/Google Pay, картки та ін. Доставка безкоштовна від 60 € плюс 2 проби. 30 днів на повернення навіть відкритого продукту [J4]. | На сайті бренду **не завершується**. «Online bestellen» відкриває вікно згоди на передачу даних сторонньому сервісу Commerce Connector, а без згоди список магазинів не показується. **Доступ обмежений згодою на сторонні cookies, згоду не надавав** [E3]. «Apotheke finden» веде на apothekenshop.eucerin.de [E4]. | Кошик → «Sicher zur Kasse» на Shopify [L3]. Оплата: Klarna, PayPal, Apple/Google Pay, картки. Безкоштовна доставка в DE [L1][L3]. Умови повернення — лише посилання у футері [L3]. | Кошик → оформлення. «365 Tage Rücksendungen» на сторінці продукту [O3]. Безкоштовна доставка лише як акція до 30.11 [O1]. Гостьове оформлення не перевірене: кошик не відкривав. |
| **5. Мова інтерфейсу** | Англійська, є французька версія (/fr/). Німецької немає [B1][B2]. | Тільки німецька, звертання на «du» [J1][J2]. | Німецька, звертання на «Du». Є перемикач «Sprache und Land wählen» [E1][E4]. | Німецька, звертання на «du». Перемикач мов DE / EN / Tiếng Việt і країн (DE, AT, NL, US та ін.) [L1][L3]. | Німецька, звертання на «Sie», але **змішана з англійською**: «Is this product right for you?», «Ask Our AI», формат «€21.00 EUR», англійський заголовок вкладки [O2][O1]. |

## Джерела

Скріни лежать у `research/screens/`. Суфікси назв файлів:
- `--fold`: перший екран 1440×900 таким, яким його бачить новий відвідувач, з банером cookies
- `--fold-clean`: той самий екран після відмови від необовʼязкових cookies, якщо банер вдалося закрити
- `--full`: уся сторінка

Знято через Playwright (Chromium) 2026-11-30, локаль de-DE.

| Код | Джерело |
|---|---|
| B1 | Web fetch https://bryhel.com/ (див. також крок 03). Скріна немає: сервер відповідає 502 на Playwright, хоча curl отримує 200. |
| B2 | Web fetch https://bryhel.com/products/, https://bryhel.com/services/ |
| J1 | `junglueck-home--fold.png`, `junglueck-home--fold-clean.png`, `junglueck-home--full.jpg`: https://www.junglueck.de/ |
| J2 | `junglueck-product-longevity-creme--fold.png`, `…--fold-clean.png`: https://junglueck.de/products/exosome-longevity-creme |
| J3 | Текст тієї ж сторінки (Playwright) і `junglueck-product-longevity-creme--full.jpg`: ціни, підписка, виноска про дослідження |
| J4 | Web fetch https://www.junglueck.de/: способи оплати у футері, гарантія, «Hautanalyse», знижки з «App» |
| E1 | `eucerin-hyaluron-filler-series--fold-clean.png`, `…--full.jpg`: https://www.eucerin.de/produkte/hyaluron-filler |
| E2 | `eucerin-hyaluron-filler-tagespflege--fold.png`, `…--fold-clean.png`, `…--full.jpg`: https://www.eucerin.de/produkte/hyaluron-filler-3x-effect/tagespflege-normale-haut-bis-mischhaut-lsf-15 |
| E3 | `eucerin-hyaluron-filler-tagespflege--online-bestellen.png`: вікно згоди Commerce Connector після натискання «Online bestellen» |
| E4 | Web fetch і текст тієї ж сторінки продукту: дослідження на 100 учасниках, відгуки, посилання на apothekenshop.eucerin.de |
| L1 | `elasten-home--fold.png`, `elasten-home--full.jpg`: https://www.elasten.de/ |
| L2 | `elasten-product--fold.png`, `elasten-product--full.jpg` і текст сторінки: https://www.elasten.de/products/elasten-trinkampullen |
| L3 | Web fetch https://www.elasten.de/: способи оплати, вибір мови й країни, кошик, вхід в акаунт |
| L4 | Web fetch https://www.elasten.de/pages/wissenschaftsstudien |
| O1 | `theordinary-home--fold.png`, `theordinary-home--full.jpg`: https://theordinary.com/de-de/ |
| O2 | `theordinary-multi-peptide-ha--fold-clean.png`, `…--full.jpg`: https://theordinary.com/de-de/multi-peptide-ha-serum-100613.html |
| O3 | Текст тієї ж сторінки (Playwright): ціна, «365 Tage Rücksendungen» |
| O4 | `theordinary-signs-of-aging--fold-clean.png`, `…--full.jpg`: https://theordinary.com/de-de/category/skincare/shop-by-concern/signs-of-aging |
| O5 | Web fetch https://theordinary.com/de-de/regimen-builder.html |
| A1 | Web search застосунків брендів в App Store і Google Play: офіційних не знайдено |

**Обмеження збору:**
- Bryhel без скріна.
- У The Ordinary банер cookies вдалося закрити не на всіх скрінах.
- Кошик і оформлення не відкривав ні на одному сайті, тому гостьове оформлення ніде не підтверджене.
- Вікно згоди Eucerin не приймав.
- Дані досліджень — у формулюванні самих брендів, незалежно не перевірені.

---

## Три спільні патерни ринку
1. **Омолодження обіцяють обережно і «через дослідження».** Ніхто не пише «омолоджує». Пишуть «mildert … sichtbar», «Erscheinungsbild», «glatter / straffer» і додають дослідження з самооцінкою учасників: Junglück — 20 осіб, 4 тижні; Eucerin — 100 осіб, 4 тижні; ELASTEN посилається на публікації [J3][E4][L2]. Ринок сам дотримується меж HWG і UWG із брифу.
2. **Перший екран головної продає не обіцянку, а привід купити зараз:** розпродаж із таймером (Junglück), подарунок (The Ordinary), «ритуал» (ELASTEN). Обіцянка омолодження з'являється на кроці 2, на сторінці продукту або категорії [J1][O1][L1]. Виняток — Eucerin з обіцянкою в заголовку [E1].
3. **Ризик покупки знімають однаковим набором:** безкоштовна доставка (поріг або акція), повернення 30–365 днів, підписка зі знижкою 10–20 %, Klarna і PayPal серед способів оплати [J4][L2][L3][O3].

## Три відмінності
1. **Де завершується покупка.** Власний кошик (Junglück, ELASTEN, The Ordinary), або перенаправлення до аптек і ритейлерів через сторонній віджет, закритий згодою на cookies (Eucerin), або B2B-заявка (Bryhel) [J3][L3][E3][B1].
2. **Чим підкріплюють довіру.** Аптечна і клінічна риторика: «klinisch bewiesen», 100 учасників (Eucerin). Наукові публікації, лабораторний контроль і експерт-дерматолог (ELASTEN). Масові відгуки й прозорість складу: 1259 відгуків (The Ordinary). Мале дослідження і печатка Dermatest (Junglück) [E4][L4][O2][J3].
3. **Ціна і формат.** Сироватка за 21 € (The Ordinary), крем за 39,90 € (Junglück), курс за 99 € на місяць (ELASTEN). У Eucerin ціни на сайті бренду немає взагалі. Разовий товар проти курсу з підпискою [O2][J2][L2][E4]. Окремо відрізняється тон: «du» у DTC-брендів, «Du» в Eucerin, «Sie» в The Ordinary, а Bryhel без німецької.

## Три відкриті питання до PM
1. **Цільова дія:** власний кошик із підпискою (модель Junglück і ELASTEN), перенаправлення в магазин чи заявка з телефоном? Від цього залежить вісь 4 і вся нижня частина лендінгу.
2. **Докази омолодження для Noviolan:** чи є дослідження (кількість учасників, тижні, самооцінка чи вимірювання приладом), Dermatest, сертифікати? Без них обіцянка Noviolan буде слабшою, ніж у всіх чотирьох споживчих конкурентів.
3. **Що на першому екрані і яка роль Bryhel:** прямо обіцяти омолодження (як Eucerin) чи продавати привід купити (знижка або ритуал, як Junglück і ELASTEN)? І чи Bryhel є виробником Noviolan, тобто джерелом доказів і стандартів якості, чи лише еталоном стилю?
