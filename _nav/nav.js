/*
 * Навігатор репо: бокове меню зліва, однакове на кожній HTML-сторінці.
 *
 * Підключення (шлях і data-root — відносно сторінки, вказують на корінь репо):
 *   <script src="../_nav/nav.js" data-root="../"></script>
 *
 * Скрипт сам підтягує _nav/nav.css і _nav/tree.js, тому працює
 * і з диска (file://), і на GitHub Pages, з будь-якої глибини тек.
 */
(function () {
  var script = document.currentScript;
  var root = (script && script.getAttribute("data-root")) || "./";
  if (root.slice(-1) !== "/") root += "/";

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = root + "_nav/nav.css";
  document.head.appendChild(css);

  var treeScript = document.createElement("script");
  treeScript.src = root + "_nav/tree.js";
  treeScript.onload = function () { ready(build); };
  treeScript.onerror = function () {
    console.error("[nav] Не вдалося завантажити " + treeScript.src + " — перевір data-root.");
  };
  document.head.appendChild(treeScript);

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  // Порівнюємо адреси без hash/query і без кінцевого index.html.
  function normalize(url) {
    var u = new URL(url, location.href);
    return (u.origin + u.pathname).replace(/index\.html$/, "");
  }
  var here = normalize(location.href);

  function renderList(nodes, level) {
    var ul = document.createElement("ul");
    ul.className = "repo-nav__list repo-nav__list--l" + level;
    nodes.forEach(function (node) {
      var li = document.createElement("li");
      li.className = "repo-nav__item";

      if (node.branch) {
        li.classList.add("repo-nav__branch");
        var label = document.createElement("div");
        label.className = "repo-nav__branch-label";
        label.textContent = node.branch;
        li.appendChild(label);
      } else {
        var a = document.createElement("a");
        a.className = "repo-nav__link";
        a.href = root + node.href;
        a.textContent = node.title;
        if (normalize(a.href) === here) {
          a.classList.add("is-current");
          a.setAttribute("aria-current", "page");
        }
        li.appendChild(a);
      }

      if (node.children && node.children.length) {
        li.appendChild(renderList(node.children, level + 1));
      }
      ul.appendChild(li);
    });
    return ul;
  }

  function build() {
    var tree = window.NAV_TREE || [];
    var nav = document.createElement("nav");
    nav.className = "repo-nav";
    nav.setAttribute("aria-label", "Навігатор репо");

    var head = document.createElement("a");
    head.className = "repo-nav__title";
    head.href = root + "index.html";
    head.textContent = "Noviolan · repo";
    nav.appendChild(head);

    nav.appendChild(renderList(tree, 0));
    document.body.insertBefore(nav, document.body.firstChild);
    document.documentElement.classList.add("has-repo-nav");
  }
})();
