(function () {
  "use strict";

  var data = window.PORTFOLIO;
  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- Render: skills ---------- */
  var skills = $("#skills");
  data.skills.forEach(function (s) {
    var li = document.createElement("li");
    li.textContent = s;
    skills.appendChild(li);
  });

  /* ---------- Render: projects ---------- */
  var grid = $("#projects");
  data.projects.forEach(function (p) {
    var card = document.createElement("article");
    card.className = "card";

    var h3 = document.createElement("h3");
    h3.textContent = p.name;

    var desc = document.createElement("p");
    desc.textContent = p.description;

    var tech = document.createElement("ul");
    tech.className = "chips chips-sm";
    p.tech.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      tech.appendChild(li);
    });

    var links = document.createElement("div");
    links.className = "card-links";
    links.appendChild(makeLink("Code", p.repo, "btn btn-sm btn-ghost"));
    if (p.demo) links.appendChild(makeLink("Live site", p.demo, "btn btn-sm btn-primary"));

    card.append(h3, desc, tech, links);
    grid.appendChild(card);
  });

  function makeLink(text, href, cls) {
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    a.className = cls;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", text + " (opens in a new tab)");
    return a;
  }

  $("#githubAll").href = "https://github.com/" + data.githubUser + "?tab=repositories";

  /* ---------- Render: contact ---------- */
  var contact = $("#contactList");
  data.contact.forEach(function (c) {
    var li = document.createElement("li");
    var label = document.createElement("span");
    label.textContent = c.label;
    var a = document.createElement("a");
    a.href = c.href;
    a.textContent = c.value;
    if (c.href.indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; }
    li.append(label, a);
    contact.appendChild(li);
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var toggle = $("#navToggle");
  var links = $("#navLinks");
  function setNav(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () {
    setNav(!links.classList.contains("open"));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  /* ---------- Theme (claro/oscuro) ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage no disponible */ }
  if (saved) root.setAttribute("data-theme", saved);

  $("#themeToggle").addEventListener("click", function () {
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignorar */ }
  });

  /* ---------- Reveal on scroll ---------- */
  var targets = document.querySelectorAll(".section, .card");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
  }
})();
