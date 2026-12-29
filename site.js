/* site.js — draws the pages from content.js. You should not need to edit this. */

(function () {
  var S = window.SITE;

  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function a(href, cls, text) {
    var n = h("a", cls, text);
    n.href = href;
    return n;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- header ---------- */

  function header(current) {
    var bar = h("header", "topbar");
    var wrap = h("div", "wrap");
    var mark = a("index.html", "mark", S.name);
    var nav = h("nav", "nav");
    nav.appendChild(a("index.html#work", "nav-link", "Work"));
    if (current === "project") nav.appendChild(a("index.html", "nav-link", "All projects"));
    nav.appendChild(a("mailto:" + S.email, "nav-link", "Email"));
    nav.appendChild(a("tel:" + S.phone, "nav-link", "Phone"));
    var li = a(S.linkedin, "nav-link", "LinkedIn");
    li.target = "_blank";
    li.rel = "noopener";
    nav.appendChild(li);
    wrap.appendChild(mark);
    wrap.appendChild(nav);
    bar.appendChild(wrap);
    return bar;
  }

  function footer() {
    var f = h("footer", "site-foot");
    var wrap = h("div", "wrap");
    wrap.appendChild(h("p", "foot-name", S.name));
    var line = h("p", "foot-line");
    line.appendChild(a("mailto:" + S.email, null, S.email));
    line.appendChild(document.createTextNode("  \u00b7  "));
    line.appendChild(a("tel:" + S.phone, null, S.phone));
    line.appendChild(document.createTextNode("  \u00b7  "));
    line.appendChild(a(S.linkedin, null, "LinkedIn"));
    wrap.appendChild(line);
    f.appendChild(wrap);
    return f;
  }

  function mount(node) {
    var main = document.getElementById("page");
    main.innerHTML = "";
    main.appendChild(node);
  }

  /* ---------- home ---------- */

  function buildHome() {
    var frag = document.createDocumentFragment();

    var hero = h("section", "hero wrap");
    hero.appendChild(h("p", "eyebrow", "Selected work \u00b7 " + S.years));
    hero.appendChild(h("h1", "hero-name", S.name));
    hero.appendChild(h("p", "hero-role", S.title));

    var lead = h("div", "lead");
    S.lead.forEach(function (line) { lead.appendChild(h("p", null, line)); });
    hero.appendChild(lead);

    var contact = h("ul", "contact");
    var items = [
      { label: S.phone, href: "tel:" + S.phone },
      { label: S.email, href: "mailto:" + S.email },
      { label: S.linkedinLabel, href: S.linkedin, ext: true },
      { label: S.place }
    ];
    items.forEach(function (it) {
      var li = h("li");
      if (it.href) {
        var link = a(it.href, null, it.label);
        if (it.ext) { link.target = "_blank"; link.rel = "noopener"; }
        li.appendChild(link);
      } else {
        li.appendChild(document.createTextNode(it.label));
      }
      contact.appendChild(li);
    });
    hero.appendChild(contact);
    frag.appendChild(hero);

    var work = h("section", "work wrap");
    work.id = "work";
    work.appendChild(h("h2", "section-label", "Projects"));
    var grid = h("div", "grid");
    S.projects.forEach(function (p, i) {
      var card = a(p.slug + ".html", "card");
      var thumb = h("div", "thumb");
      var img = h("img");
      img.src = p.cover || p.images[0].src;
      img.alt = p.title;
      img.loading = "lazy";
      thumb.appendChild(img);
      card.appendChild(thumb);

      var body = h("div", "card-body");
      var top = h("div", "card-top");
      top.appendChild(h("span", "num", pad(i + 1)));
      top.appendChild(h("span", "kicker", p.kicker));
      body.appendChild(top);
      body.appendChild(h("h3", "card-title", p.title));

      var meta = [];
      if (p.place || p.location) meta.push(p.place || p.location);
      if (p.year) meta.push(p.year);
      if (meta.length) body.appendChild(h("p", "meta", meta.join(" \u00b7 ")));

      card.appendChild(body);
      grid.appendChild(card);
    });
    work.appendChild(grid);
    frag.appendChild(work);

    var bg = h("section", "background wrap");
    bg.appendChild(h("h2", "section-label", "Background"));

    var cols = h("div", "bg-cols");

    var edu = h("div", "bg-col");
    edu.appendChild(h("h3", "bg-title", "Education"));
    var dl = h("dl", "edu");
    S.education.forEach(function (e) {
      dl.appendChild(h("dt", null, e.years));
      var dd = h("dd");
      dd.appendChild(h("span", "edu-course", e.course));
      if (e.note) dd.appendChild(h("span", "edu-note", e.note));
      dl.appendChild(dd);
    });
    edu.appendChild(dl);
    cols.appendChild(edu);

    var soft = h("div", "bg-col");
    soft.appendChild(h("h3", "bg-title", "Software"));
    var ul = h("ul", "software");
    S.software.forEach(function (s) { ul.appendChild(h("li", null, s)); });
    soft.appendChild(ul);
    cols.appendChild(soft);

    bg.appendChild(cols);
    frag.appendChild(bg);

    frag.appendChild(footer());
    mount(frag);
  }

  /* ---------- project ---------- */

  function buildProject() {
    var slug = document.body.getAttribute("data-project");
    var idx = -1;
    S.projects.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    if (idx < 0) return;
    var p = S.projects[idx];
    var prev = S.projects[idx - 1];
    var next = S.projects[idx + 1];

    document.title = p.title + " \u2014 " + S.name;

    var frag = document.createDocumentFragment();

    var head = h("section", "proj-head wrap");
    head.appendChild(a("index.html", "back", "\u2190 All projects"));
    head.appendChild(h("p", "eyebrow", "Project " + pad(idx + 1) + " \u00b7 " + p.kicker));
    head.appendChild(h("h1", "proj-title", p.title));
    frag.appendChild(head);

    var specs = [
      ["Location", p.location],
      ["Year", p.year],
      ["Office", p.office],
      ["Role", p.role],
      ["Type", p.type],
      ["Grade", p.grade],
      ["Credits", p.credits]
    ].filter(function (r) { return r[1]; });

    if (specs.length) {
      var sec = h("section", "wrap");
      var dl = h("dl", "specs");
      specs.forEach(function (r) {
        var row = h("div", "spec-row");
        row.appendChild(h("dt", null, r[0]));
        row.appendChild(h("dd", null, r[1]));
        dl.appendChild(row);
      });
      sec.appendChild(dl);
      frag.appendChild(sec);
    }

    var bodySec = h("section", "wrap");
    var body = h("div", "prose");
    body.appendChild(h("h2", "section-label", "The project"));
    p.summary.forEach(function (t) { body.appendChild(h("p", null, t)); });
    bodySec.appendChild(body);
    frag.appendChild(bodySec);

    if (p.produced && p.produced.length) {
      var prodSec = h("section", "wrap");
      var prod = h("div", "prose");
      prod.appendChild(h("h2", "section-label", "What I produced"));
      var ul = h("ul", "produced");
      p.produced.forEach(function (t) { ul.appendChild(h("li", null, t)); });
      prod.appendChild(ul);
      prodSec.appendChild(prod);
      frag.appendChild(prodSec);
    }

    var figs = h("section", "figures wrap");
    var groups = [];
    p.images.forEach(function (im) {
      var name = im.group || "";
      var g = null;
      groups.forEach(function (x) { if (x.name === name) g = x; });
      if (!g) { g = { name: name, items: [] }; groups.push(g); }
      g.items.push(im);
    });
    var showHeadings = groups.length > 1;
    groups.forEach(function (g) {
      var wide = g.items.length === 1 || g.name === "Elevations" || g.name === "Sections";
      var box = h("div", wide ? "fig-group is-wide" : "fig-group");
      if (showHeadings && g.name) box.appendChild(h("h2", "group-label", g.name));
      var row = h("div", "fig-grid");
      g.items.forEach(function (im) {
        var fig = h("figure");
        var link = a(im.src, "fig-link");
        link.target = "_blank";
        link.rel = "noopener";
        var img = h("img");
        img.src = im.src;
        img.alt = p.title + " \u2014 " + im.caption;
        img.loading = "lazy";
        link.appendChild(img);
        fig.appendChild(link);
        fig.appendChild(h("figcaption", null, im.caption));
        row.appendChild(fig);
      });
      box.appendChild(row);
      figs.appendChild(box);
    });
    frag.appendChild(figs);

    var pager = h("nav", "pager wrap");
    if (prev) {
      var lp = a(prev.slug + ".html", "pager-link");
      lp.appendChild(h("span", "pager-label", "Previous"));
      lp.appendChild(h("span", "pager-title", prev.title));
      pager.appendChild(lp);
    } else {
      pager.appendChild(h("span", "pager-link is-empty"));
    }
    if (next) {
      var ln = a(next.slug + ".html", "pager-link pager-next");
      ln.appendChild(h("span", "pager-label", "Next"));
      ln.appendChild(h("span", "pager-title", next.title));
      pager.appendChild(ln);
    }
    frag.appendChild(pager);

    frag.appendChild(footer());
    mount(frag);
  }

  /* ---------- run ---------- */

  var page = document.body.getAttribute("data-page");
  var top = header(page);
  document.body.insertBefore(top, document.body.firstChild);

  if (page === "project") buildProject();
  else buildHome();
})();
