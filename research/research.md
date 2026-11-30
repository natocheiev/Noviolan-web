# Noviolan — дослідження (зведення кроків 03–06)

Зібрано з `research/notes/`: [03-competitors](notes/03-competitors.md), [04-matrix](notes/04-matrix.md), [05-benchmark](notes/05-benchmark.md), [06-patterns](notes/06-patterns.md). Дата збору матеріалу — 2026-11-30.

## Походження даних

| Джерело | Що звідти взято |
|---|---|
| 🌐 **Публічні сторінки** | **Усе в цьому документі.** Скріни зроблено через Playwright (`research/screens/`), тексти взято через web fetch і з тексту сторінок. Посилання стоять біля кожного факту. |
| 👤 **Власний акаунт замовника** | **Нічого.** Теки `research/screens/own/` немає, скрінів акаунта не надавали. |

Кабінети, закриті логіном, не відкривали. Позначка **«дані не підтверджені»** означає, що джерела немає або дані не вдалося перевірити.

---

## 1. КОНКУРЕНТИ

Пʼять компаній зі списку кроку 03, усі три групи ([04-matrix](notes/04-matrix.md#кого-взяв-і-чому)):
- **Bryhel** — головний референс, обраний замовником. Насправді це B2B-виробник косметики під чужі марки ([03](notes/03-competitors.md#-головний-референс-bryhel-обрав-замовник)).
- **Junglück** — ХАРД.
- **Eucerin Hyaluron-Filler** — ХАРД.
- **ELASTEN** — СОФТ.
- **The Ordinary** — АСПІРАЦІЙНІ.

### Матриця (з кроку 04, скорочено)

| Вісь | Bryhel | Junglück | Eucerin Hyaluron-Filler | ELASTEN | The Ordinary |
|---|---|---|---|---|---|
| **1. Перший екран** | «A leading cosmetic manufacturer for the world's greatest beauty brands.», кнопка «Start now» ([bryhel.com](https://bryhel.com/), web fetch). **Скріна немає:** сервер відповідає 502 на Playwright. | Розпродаж із таймером «Nur noch heute…», «Jetzt sparen» ([скрін](screens/junglueck-home--fold-clean.png)). Сторінка крему: 4,40/5 (15 відгуків), 39,90 €, «IN DEN WARENKORB» ([скрін](screens/junglueck-product-longevity-creme--fold.png)) | «Mildert ausgeprägte Falten sichtbar…», кнопки немає ([скрін](screens/eucerin-hyaluron-filler-series--fold-clean.png)) | «Das Original. Dein Moment. Jeden Tag.», «In klinischen Studien untersucht.», «ELASTEN® entdecken» ([скрін](screens/elasten-home--fold.png)) | Сезонна акція «Wählen Sie Ihr kostenloses Festtagsgeschenk.» ([скрін](screens/theordinary-home--fold.png)) |
| **2. Ключова задача «зрозуміти якості крему й купити»** | Не застосовна: це B2B-заявка через /contact/ ([bryhel.com/services](https://bryhel.com/services/), web fetch) | Власний магазин: розмір → разова покупка або підписка (35,91 €) → кошик ([повний скрін](screens/junglueck-product-longevity-creme--full.jpg)) | Продукт → «Online bestellen» / «Apotheke finden». Ціни на сайті немає ([повний скрін](screens/eucerin-hyaluron-filler-tagespflege--full.jpg)) | Пакети: тиждень 29,50 €, місяць 99,00 €, 3 місяці 297,00 €, підписка −20 % ([повний скрін](screens/elasten-product--full.jpg)) | Категорія «Anzeichen der Hautalterung» (28 продуктів) → продукт 21,00 €, 4,4 (1259 відгуків) → кошик ([скрін](screens/theordinary-multi-peptide-ha--fold-clean.png), [категорія](screens/theordinary-signs-of-aging--full.jpg)) |
| **3. Омолодження: чи видно одразу** | ❌ ([bryhel.com](https://bryhel.com/), web fetch) | ❌ на головній ([скрін](screens/junglueck-home--fold-clean.png)). ✅ на сторінці крему: «mindert Falten…». Дослідження: 20 учасників, 4 тижні, самооцінка ([повний скрін](screens/junglueck-product-longevity-creme--full.jpg)) | ✅ у заголовку ([скрін](screens/eucerin-hyaluron-filler-series--fold-clean.png)). Дослідження: 100 учасників, 4 тижні ([сторінка](https://www.eucerin.de/produkte/hyaluron-filler-3x-effect/tagespflege-normale-haut-bis-mischhaut-lsf-15), web fetch) | ❌ на першому екрані ([скрін](screens/elasten-home--fold.png)). ✅ на сторінці продукту з посиланнями на публікації ([повний скрін](screens/elasten-product--full.jpg), [дослідження](https://www.elasten.de/pages/wissenschaftsstudien)) | ❌ на головній. ✅ у категорії й на продукті: «Ein Peptide-Serum für die reifere Haut» ([скрін](screens/theordinary-multi-peptide-ha--fold-clean.png)) |
| **4. Як задача завершується** | Заявка. Поля форми — **дані не підтверджені** | Оформлення на Shopify. Klarna, PayPal та ін. Доставка безкоштовна від 60 €, 30 днів на повернення ([junglueck.de](https://www.junglueck.de/), web fetch) | На сайті бренду не завершується: вікно згоди на сторонній сервіс Commerce Connector. Згоду не надавали, тож **доступ обмежений** ([скрін](screens/eucerin-hyaluron-filler-tagespflege--online-bestellen.png)) | Оформлення на Shopify. Klarna, PayPal. Безкоштовна доставка в DE ([elasten.de](https://www.elasten.de/), web fetch). Умови повернення — **дані не підтверджені** | «365 Tage Rücksendungen» ([повний скрін](screens/theordinary-multi-peptide-ha--full.jpg)). Гостьове оформлення — **дані не підтверджені** |
| **5. Мова інтерфейсу** | EN і FR, німецької немає ([bryhel.com](https://bryhel.com/), web fetch) | DE, «du» ([скрін](screens/junglueck-home--fold-clean.png)) | DE, «Du» ([скрін](screens/eucerin-hyaluron-filler-series--fold-clean.png)) | DE / EN / VI, «du» ([скрін](screens/elasten-home--fold.png)) | DE на «Sie», змішана з EN: «Is this product right for you?», «Ask Our AI» ([скрін](screens/theordinary-multi-peptide-ha--fold-clean.png)) |

Повна версія з усіма джерелами — у [04-matrix](notes/04-matrix.md#матриця).

### Три спільні патерни ринку
1. **Омолодження обіцяють обережно і «через дослідження»:** «mildert … sichtbar», «glatter», плюс самооцінка учасників (Junglück — 20 осіб, Eucerin — 100 осіб). Джерела: [повний скрін Junglück](screens/junglueck-product-longevity-creme--full.jpg), [сторінка Eucerin](https://www.eucerin.de/produkte/hyaluron-filler-3x-effect/tagespflege-normale-haut-bis-mischhaut-lsf-15), [повний скрін ELASTEN](screens/elasten-product--full.jpg).
2. **Перший екран головної продає привід купити зараз, а не результат:** розпродаж ([Junglück](screens/junglueck-home--fold-clean.png)), подарунок ([The Ordinary](screens/theordinary-home--fold.png)), «ритуал» ([ELASTEN](screens/elasten-home--fold.png)). Виняток — Eucerin ([скрін](screens/eucerin-hyaluron-filler-series--fold-clean.png)).
3. **Ризик покупки знімають однаковим набором:** безкоштовна доставка, повернення 30–365 днів, підписка зі знижкою 10–20 %, Klarna і PayPal. Джерела: [junglueck.de](https://www.junglueck.de/) (web fetch), [скрін ELASTEN](screens/elasten-product--full.jpg), [скрін The Ordinary](screens/theordinary-multi-peptide-ha--full.jpg).

### Три відмінності
1. **Де завершується покупка:**
   - власний кошик — Junglück ([скрін](screens/junglueck-product-longevity-creme--fold.png)), ELASTEN ([скрін](screens/elasten-product--full.jpg)), The Ordinary ([скрін](screens/theordinary-multi-peptide-ha--fold-clean.png));
   - сторонній віджет за згодою на cookies — Eucerin ([скрін](screens/eucerin-hyaluron-filler-tagespflege--online-bestellen.png));
   - B2B-заявка — Bryhel ([bryhel.com](https://bryhel.com/), web fetch).
2. **Чим підкріплюють довіру:**
   - клінічна риторика, 100 учасників — Eucerin ([сторінка](https://www.eucerin.de/produkte/hyaluron-filler-3x-effect/tagespflege-normale-haut-bis-mischhaut-lsf-15));
   - публікації і лабораторний контроль — ELASTEN ([дослідження](https://www.elasten.de/pages/wissenschaftsstudien));
   - масові відгуки, 1259 штук — The Ordinary ([скрін](screens/theordinary-multi-peptide-ha--fold-clean.png));
   - мале дослідження і Dermatest — Junglück ([повний скрін](screens/junglueck-product-longevity-creme--full.jpg)).
3. **Ціна і формат:** 21 € за сироватку ([The Ordinary](screens/theordinary-multi-peptide-ha--fold-clean.png)), 39,90 € за крем ([Junglück](screens/junglueck-product-longevity-creme--fold.png)), 99 € за місячний курс ([ELASTEN](screens/elasten-product--full.jpg)). Ціни Eucerin на сайті бренду — **дані не підтверджені**.

---

## 2. БЕНЧМАРК

**Вимір:** «Омолодження: чи видно одразу» (вісь 3 матриці). Людина не бачить, *який* результат отримає, *коли* і *чим це доведено* ([05-benchmark](notes/05-benchmark.md#вимір-омолодження-чи-видно-одразу-вісь-3-матриці)).

**Оцінка за 8 критеріями, максимум 40** ([05-benchmark](notes/05-benchmark.md#3-оцінка)):

| Продукт | Сума |
|---|---|
| Invisalign | 32 |
| SkinCeuticals P-TIOX | 31 |
| Noom | 27 |
| CurrentBody LED | 20 |
| Olay Skin Advisor | 19 |

Hims з бенчмарку випав: сайт повертає 403 і web fetch, і Playwright, тож дані про нього **не підтверджені**.

### Топ-3 механізми для MVP

1. **Шкала результату по часу з цифрами для всієї групи (SkinCeuticals).**
   - Етапи «Ab der ersten Anwendung» → «In 4 Wochen» → «In 12 Wochen».
   - «До −33 %» стосується найкращих 29 % учасників, а **по всій групі (77 учасників, 12 тижнів) −21 %**.
   - Джерела: [скрін](screens/bench-skinceuticals-de-p-tiox-cream--fold.png), [повний скрін](screens/bench-skinceuticals-de-p-tiox-cream--full.jpg), [сторінка](https://www.skinceuticals.de/p-tiox-anti-wrinkle-cream/S134.html).
   - *Обґрунтування:* закриває саме те, чого ринок не показує (результат, строк, доказ), і дає цифру з умовами, яка законна в межах HWG і UWG.
2. **Чесні межі поруч з обіцянкою (Noom, Invisalign).**
   - Noom на першому екрані: «Die Ergebnisse variieren…» і «0,5–1 kg pro Woche» ([скрін](screens/bench-noom-home--fold.png)).
   - Invisalign: «Behandlungszeiten können … variieren», розкрито склеєні фото «до/після» і рекламну співпрацю з інфлюенсерами ([повний скрін](screens/bench-invisalign-de-home--full.jpg)).
   - *Обґрунтування:* скептичний німецький покупець довіряє обмеженій обіцянці більше, ніж гучній. Тест-контекст для цього висновку взято з кроку 03 ([03](notes/03-competitors.md)).
3. **Підписані реальні «до/після» плюс легкий підбір без email (Invisalign, Olay).**
   - Invisalign: «Tatsächliche Patientenergebnisse…», симуляція SmileView ([скрін](screens/bench-invisalign-de-smileview--fold-clean.png)).
   - Olay: AI-аналіз шкіри → рутина ([скрін](screens/bench-olay-skin-advisor--fold.png)).
   - Як проходять квіз Olay і Noom і чи вимагають email — **дані не підтверджені** (квізи не проходили).
   - *Обґрунтування:* візуальний доказ і «прогноз для мене» тримаються на тих самих реальних даних, без вигаданих обіцянок.

### Механізм, що не спрацює
**Симуляція «подивись на себе молодшою»** (SmileView, AI-селфі).
- У Invisalign симуляція спирається на лікувальний план ([скрін](screens/bench-invisalign-de-smileview--fold-clean.png)).
- У крему ефект — близько −21 % по групі за 12 тижнів ([повний скрін SkinCeuticals](screens/bench-skinceuticals-de-p-tiox-cream--full.jpg)). «Омолоджене» селфі неминуче перебільшить ефект: це ризик оманливої реклами за UWG і порушення правдивості косметичних тверджень (Регламент ЄС 655/2013, див. розділ 7 [CLAUDE.md](../CLAUDE.md)).
- До того ж фото обличчя — це біометричні дані за DSGVO, ст. 9.

---

## 3. ПАТЕРНИ

**Ключова задача:** переконати звичайного покупця в Німеччині, що крем Noviolan дасть видиме омолодження, і довести його до покупки на одній сторінці. Задачу сформульовано з брифу ([CLAUDE.md](../CLAUDE.md), розділи 2–3).

**Обраний патерн: №2 «спочатку результат» (outcome / proof-first)** ([06-patterns](notes/06-patterns.md#-найкраще-лягає-2-спочатку-результат)). Сторінка будується навколо виміряного результату з умовами, а пропозиція йде після доказу.

**Чому саме він:**
1. **Закриває найслабший вимір ринку:** вісь 3 матриці і бенчмарк вище ([04-matrix](notes/04-matrix.md#три-спільні-патерни-ринку), [05-benchmark](notes/05-benchmark.md#три-механізми-для-mvp-noviolan)).
2. **Відповідає скептичній аудиторії і юридичним рамкам:** розділи 3 і 7 [CLAUDE.md](../CLAUDE.md). Висновки Öko-Test наведено в [03](notes/03-competitors.md#джерела).
3. **Найпростіший для MVP на десктопі:** лягає на чернетку структури з розділу 5 [CLAUDE.md](../CLAUDE.md) і не залежить від відгуків, квізу чи пробників.

**Умова:** потрібні реальні дані досліджень Noviolan. Зараз вони **не підтверджені**: у брифі «Докази» позначені ❓, а на місці цифр стоїть `[TBD]` ([CLAUDE.md](../CLAUDE.md), розділи 1 і 8).

**Інші патерни** ([06-patterns](notes/06-patterns.md#вибір-під-наш-контекст-claudemd)):
- Другий, за умови: **квіз** — якщо буде кілька варіантів крему або мобільний трафік із соцмереж.
- Не підходить: **соціальний доказ** — продукт новий, а відгуки вигадувати заборонено.

---

## 4. ВИСНОВКИ: прогалини → гіпотези

Кожна гіпотеза записана у форматі: *якщо зробимо X, то побачимо Y, бо Z*. Метрики перевірки — з цільової дії, яку ще треба визначити (бриф, розділ 2: ❓).

| # | Прогалина | Гіпотеза | Звідки випливає |
|---|---|---|---|
| H1 | Обіцянку омолодження сховано: перший екран продає знижку або ритуал | **Якщо** на першому екрані показати конкретний результат зі строком і умовами (зона, % по групі, тижні), **то** частка відвідувачів, які доходять до блоку ціни, буде вищою, ніж із першим екраном-акцією, **бо** людина одразу бачить, навіщо гортати далі | §1 Конкуренти, патерн 2; §2 Бенчмарк, механізм 1 |
| H2 | Докази — самооцінка без умов (20–100 учасників, «95 % відчули») | **Якщо** під кожною цифрою дати умови дослідження і результат усієї групи (а не лише «до X %»), **то** довіра до блоку результатів зросте: менше відмов на ньому, менше запитань про ефективність, **бо** скептичний покупець перевіряє умови | §1 Конкуренти, відмінність 2; §2 Бенчмарк, механізм 1 |
| H3 | Майже ніхто в косметиці не називає межі (CurrentBody 1/5, Olay 2/5 за критерієм чесних меж) | **Якщо** поруч з обіцянкою додати рядок «результати різняться, крем не замінює ін'єкції», **то** конверсія не впаде, а зросте, **бо** обмежена обіцянка для цієї аудиторії звучить правдивіше | §2 Бенчмарк, механізм 2 |
| H4 | Прогнозу «що буде саме в мене» в косметиці майже немає (K7 = 2 у SkinCeuticals і CurrentBody) | **Якщо** додати квіз на 3 питання з персональною версією шкали, **то** конверсія зросте **лише** за умови кількох варіантів крему або мобільного трафіку, а інакше впаде через зайвий крок | §2 Бенчмарк, механізм 3; §3 Патерни, другий патерн |
| H5 | Покупка в частини ринку обривається на сайті бренду (Eucerin: сторонній віджет за згодою на cookies) | **Якщо** завершувати покупку у власному кошику, з гарантією повернення поруч із кнопкою, **то** частка завершених покупок буде вищою, ніж при переході до ритейлера, **бо** немає розриву й додаткової згоди | §1 Конкуренти, відмінність 1 і патерн 3; §3 Патерни (модуль №5) |
| H6 | Мова і тон неоднорідні: The Ordinary змішує DE і EN, у Bryhel німецької немає | **Якщо** зробити сторінку повністю німецькою з одним послідовним звертанням, **то** довіра буде вищою, **бо** змішана мова виглядає як неякісна локалізація. Вибір між «du» і «Sie» — **дані не підтверджені**, ринок ділиться: DTC на «du», The Ordinary на «Sie» | §1 Конкуренти, матриця, вісь 5 |

**Перед тестуванням гіпотез треба закрити відкриті питання** ([04-matrix](notes/04-matrix.md#три-відкриті-питання-до-pm)):
- цільова дія на лендінгу;
- реальні дані досліджень Noviolan;
- роль Bryhel.
