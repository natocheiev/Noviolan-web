/*
 * Дерево сторінок репо — єдине джерело для навігатора (_nav/nav.js).
 *
 * Шляхи (href) — від кореня репо, без "./" на початку.
 * Вузли:
 *   сторінка: { title: "Назва", href: "path/page.html", children: [ ...вкладені сторінки ] }
 *   гілка:    { branch: "Назва гілки", children: [ ...сторінки ] }
 *
 * Правило: у дереві лише сторінки, які вже існують.
 * Гілка з'являється разом зі своєю першою сторінкою.
 */
window.NAV_TREE = [
  { title: "Старт", href: "index.html" },
  { branch: "Ресерч", children: [
    { title: "Дослідження", href: "research/research.html" },
    { title: "Bryhel: user flow", href: "research/bryhel-flow.html" }
  ]},
  { branch: "Лендінг", children: [
    { title: "Прототип (3 версії)", href: "landing/index.html" }
  ]}
];
