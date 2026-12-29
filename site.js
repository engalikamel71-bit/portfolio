/* site.js - draws the pages from content.js. You should not need to edit this. */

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
  function cover(p) { return p.cover || p.images[0].src; }

  /* ---------- header ---------- */

  function header(current) {
    var frag = document.createDocumentFragment();

    var top = h("div", "topbar");
    var tw = h("div", "wrap");
    tw.appendChild(h("span", null, "Selected work \u00b7 " + S.years));
    tw.appendChild(h("span", null, S.place));
    top.appendChild(tw);
    frag.appendChild(top);

    var head = h("header", "site-head");
    var w = h("div", "wrap");
    var mark = a("index.html", "wordmark", "Ali Kamel Rageb");

    var nav = h("nav", "nav-main");
    nav.appendChild(a("index.html#work", null, "Work"));
    nav.appendChild(a("index.html#about", null, "About"));
    nav.appendChild(a("index.html#contact", null, "Contact"));

    var side = h("nav", "nav-side");
    side.appendChild(a("mailto:" + S.email, null, "Email"));
    side.appendChild(a("tel:" + S.phone, null, "Phone"));
    var li = a(S.linkedin, null, "LinkedIn");
    li.target = "_blank";
    li.rel = "noopener";
    side.appendChild(li);
    var cv = a("ali-kamel-cv.pdf", "btn", "CV");
    cv.target = "_blank";
    cv.rel = "noopener";
    side.appendChild(cv);

    w.appendChild(mark);
    w.appendChild(nav);
    w.appendChild(side);
    head.appendChild(w);
    frag.appendChild(head);
    return frag;
  }

  function footer() {
    var f = h("footer", "site-foot");
    var w = h("div", "wrap");
    w.appendChild(h("p", "foot-name", S.name));
    var line = h("p", "foot-line");
    line.appendChild(a("mailto:" + S.email, null, S.email));
    line.appendChild(document.createTextNode(" \u00b7 "));
    line.appendChild(a("tel:" + S.phone, null, S.phone));
    line.appendChild(document.createTextNode(" \u00b7 "));
    var li = a(S.linkedin, null, "LinkedIn");
    li.target = "_blank";
    li.rel = "noopener";
    line.appendChild(li);
    w.appendChild(line);
    f.appendChild(w);
    return f;
  }

  function mount(node) {
    var main = document.getElementById("page");
    main.innerHTML = "";
    main.appendChild(node);
  }

  /* ---------- hero ---------- */

  function buildHero() {
    var featured = [];
    (S.featured || []).forEach(function (slug) {
      S.projects.forEach(function (p) {
        if (p.slug === slug && featured.indexOf(p) < 0) featured.push(p);
      });
    });
    S.projects.forEach(function (p) { if (featured.indexOf(p) < 0) featured.push(p); });

    var hero = h("section", "hero");
    var track = h("div", "hero-track");
    hero.id = "hero";

    featured.forEach(function (p) {
      var tile = a(p.slug + ".html", "tile");
      var img = h("img");
      img.src = p.hero || cover(p);
      img.alt = p.title;
      if (p.heroPos) img.style.objectPosition = p.heroPos;
      tile.appendChild(img);
      var text = h("div", "tile-text");
      text.appendChild(h("span", "tile-kicker", p.kicker || ""));
      text.appendChild(h("span", "tile-title", p.title));
      tile.appendChild(text);
      track.appendChild(tile);
    });
    hero.appendChild(track);

    var prev = h("button", "hero-arrow prev", "\u2039");
    var next = h("button", "hero-arrow next", "\u203a");
    prev.type = "button";
    next.type = "button";
    prev.setAttribute("aria-label", "Previous projects");
    next.setAttribute("aria-label", "Next projects");
    hero.appendChild(prev);
    hero.appendChild(next);

    var index = 0;
    function visible() {
      var w = window.innerWidth;
      if (w <= 700) return 1;
      if (w <= 980) return 2;
      return 4;
    }
    function maxIndex() { return Math.max(0, featured.length - visible()); }
    function draw() {
      if (index > maxIndex()) index = maxIndex();
      track.style.transform = "translateX(" + (-(100 / visible()) * index) + "%)";
      prev.disabled = index <= 0;
      next.disabled = index >= maxIndex();
    }
    prev.addEventListener("click", function () { if (index > 0) { index--; draw(); } });
    next.addEventListener("click", function () { if (index < maxIndex()) { index++; draw(); } });
    window.addEventListener("resize", draw);
    draw();
    return hero;
  }

  /* ---------- home ---------- */

  function buildHome() {
    var frag = document.createDocumentFragment();
    frag.appendChild(buildHero());

    var shell = h("div", "wrap shell");

    /* main column */
    var main = h("div", "main");

    var tabs = h("div", "tabs");
    var types = [];
    (S.groupOrder || []).forEach(function (t) {
      if (types.indexOf(t) < 0) types.push(t);
    });
    S.projects.forEach(function (p) {
      var t = p.group || p.kicker || "Work";
      if (types.indexOf(t) < 0) types.push(t);
    });

    var list = h("div", "list");

    function card(p, i) {
      var c = a(p.slug + ".html", "card");
      var img = h("img");
      img.src = cover(p);
      img.alt = p.title;
      img.loading = "lazy";
      c.appendChild(img);
      var text = h("div", "card-text");
      text.appendChild(h("span", "card-kicker", pad(i + 1) + " \u00b7 " + (p.kicker || "")));
      text.appendChild(h("span", "card-title", p.title));
      c.appendChild(text);
      return c;
    }

    function render(type) {
      list.innerHTML = "";
      var shown = 0;
      if (type === "all") {
        types.forEach(function (t) {
          var group = S.projects.filter(function (p) { return (p.group || p.kicker) === t; });
          if (!group.length) return;
          list.appendChild(h("h3", "group-head", t));
          var grid = h("div", "cards");
          group.forEach(function (p) {
            var i = S.projects.indexOf(p);
            grid.appendChild(card(p, i));
          });
          list.appendChild(grid);
          shown += group.length;
        });
      } else {
        var grid2 = h("div", "cards");
        S.projects.forEach(function (p, i) {
          if ((p.group || p.kicker) === type) { grid2.appendChild(card(p, i)); shown++; }
        });
        list.appendChild(grid2);
      }
      if (!shown) list.appendChild(h("p", null, "Nothing in this section yet."));
    }

    function tab(label, value) {
      var b = h("button", "tab" + (value === "all" ? " is-active" : ""), label);
      b.type = "button";
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(tabs.children, function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        render(value);
      });
      return b;
    }

    tabs.appendChild(tab("All", "all"));
    types.forEach(function (t) { tabs.appendChild(tab(t, t)); });
    main.appendChild(tabs);
    main.appendChild(list);
    render("all");

    shell.appendChild(main);

    /* sidebar */
    var side = h("aside", "side");
    side.id = "contact";

    var box = h("div", "box");
    box.appendChild(h("h3", "box-title", "Get in touch"));
    var rows = h("dl", "rows");
    function row(label, value, href, ext) {
      var d = h("div");
      d.appendChild(h("dt", null, label));
      var dd = h("dd");
      if (href) {
        var link = a(href, null, value);
        if (ext) { link.target = "_blank"; link.rel = "noopener"; }
        dd.appendChild(link);
      } else {
        dd.appendChild(document.createTextNode(value));
      }
      d.appendChild(dd);
      rows.appendChild(d);
    }
    row("Phone", S.phone, "tel:" + S.phone);
    row("Email", S.email, "mailto:" + S.email);
    row("LinkedIn", "ali-kamel-rageb", S.linkedin, true);
    row("Based", S.place);
    box.appendChild(rows);
    var cvBtn = a("ali-kamel-cv.pdf", "btn", "Download CV (PDF)");
    cvBtn.target = "_blank";
    cvBtn.rel = "noopener";
    box.appendChild(cvBtn);
    side.appendChild(box);

    var promoProject = S.projects[10] || S.projects[0];
    var promo = a(promoProject.slug + ".html", "promo");
    var pimg = h("img");
    pimg.src = cover(promoProject);
    pimg.alt = promoProject.title;
    pimg.loading = "lazy";
    promo.appendChild(pimg);
    var pb = h("div", "promo-body");
    pb.appendChild(h("span", "promo-title", promoProject.title));
    pb.appendChild(h("span", "promo-meta", [promoProject.kicker, promoProject.place].filter(Boolean).join(" \u00b7 ")));
    promo.appendChild(pb);
    side.appendChild(promo);

    shell.appendChild(side);
    frag.appendChild(shell);

    /* about */
    var about = h("section", "about");
    about.id = "about";
    var aw = h("div", "wrap");
    var ag = h("div", "about-grid");
    var left = h("div");
    left.appendChild(h("h2", null, "About"));
    S.lead.forEach(function (line) { left.appendChild(h("p", null, line)); });
    ag.appendChild(left);

    var right = h("div");
    right.appendChild(h("p", "bg-title", "Education"));
    var dl = h("dl", "edu");
    S.education.forEach(function (e) {
      dl.appendChild(h("dt", null, e.years));
      var dd = h("dd");
      dd.appendChild(document.createTextNode(e.course));
      if (e.note) dd.appendChild(h("span", "edu-note", e.note));
      dl.appendChild(dd);
    });
    right.appendChild(dl);
    right.appendChild(h("p", "bg-title", "Software"));
    var ul = h("ul", "software");
    S.software.forEach(function (s) { ul.appendChild(h("li", null, s)); });
    right.appendChild(ul);
    ag.appendChild(right);

    aw.appendChild(ag);
    about.appendChild(aw);
    frag.appendChild(about);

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

    var head = h("section", "wrap proj-head");
    head.appendChild(a("index.html#work", "crumb", "\u2190 All work"));
    head.appendChild(h("p", "eyebrow", "Project " + pad(idx + 1) + " \u00b7 " + (p.kicker || "")));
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
        var d = h("div", "spec-row");
        d.appendChild(h("dt", null, r[0]));
        d.appendChild(h("dd", null, r[1]));
        dl.appendChild(d);
      });
      sec.appendChild(dl);
      frag.appendChild(sec);
    }

    var body = h("section", "wrap");
    var prose = h("div", "prose");
    prose.appendChild(h("h2", "section-label", "The project"));
    p.summary.forEach(function (t) { prose.appendChild(h("p", null, t)); });
    body.appendChild(prose);

    if (p.produced && p.produced.length) {
      var prod = h("div", "prose");
      prod.appendChild(h("h2", "section-label", "What I produced"));
      var ul = h("ul", "produced");
      p.produced.forEach(function (t) { ul.appendChild(h("li", null, t)); });
      prod.appendChild(ul);
      body.appendChild(prod);
    }
    frag.appendChild(body);

    var figs = h("section", "wrap figures");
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

    var pager = h("nav", "wrap pager");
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
  document.body.insertBefore(header(page), document.body.firstChild);

  if (page === "project") buildProject();
  else buildHome();
})();
