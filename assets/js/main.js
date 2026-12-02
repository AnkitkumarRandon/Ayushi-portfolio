(function () {
  const S = window.SITE;
  const D = S.designer;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ratio = (im) => im.w / im.h;

  const allImages = (sec) => sec.projects.flatMap((p) => p.images);
  const visible = S.sections.filter((s) => allImages(s).length > 0);
  const bySrc = new Map();
  S.sections.forEach((s) => allImages(s).forEach((im) => bySrc.set(im.src, im)));
  const sectionUrl = (s) => "#" + s.slug;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const homeTitle = document.title;

  const imgTag = (im, extra = "") =>
    `<img src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"${extra}>`;

  /* ---------- rail: one button per section ---------- */
  function renderRail(current) {
    $("#rail").innerHTML = visible
      .map((s) => `<a href="${sectionUrl(s)}"${s === current ? ' aria-current="page"' : ""}>${esc(s.code)}<span class="tip">${esc(s.title)}</span></a>`)
      .join("");
  }

  /* ---------- home (built once) ---------- */
  function renderHome() {
    // about panel: only the fields that are filled in
    const rows = [["Role", D.role], ["Studied", D.studied], ["Based in", D.basedIn], ["Tools", D.tools], ["Open to", D.openTo]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)
      .join("");
    $("#about").innerHTML =
      `<h2>About</h2>` +
      (D.bio ? `<p class="bio">${esc(D.bio)}</p>` : "") +
      `<dl>${rows}</dl>` +
      (D.cv ? `<a class="act" href="${esc(D.cv)}" target="_blank" rel="noopener">Open CV (PDF)</a>` : "");

    // a half-width board left alone in its row spans the full width
    const sizes = visible.map((s) => (s.coverLayout === "stack" || s.wide ? "f" : "h"));
    let run = 0;
    sizes.forEach((sz, i) => {
      if (sz === "h") run++;
      const runEnds = sz === "h" && (i === sizes.length - 1 || sizes[i + 1] === "f");
      if (runEnds && run % 2 === 1) sizes[i] = "f";
      if (sz === "f" || runEnds) run = 0;
    });

    $("#grid").innerHTML = visible
      .map((s, i) => {
        const imgs = s.cover.map((src) => bySrc.get("assets/img/" + src)).filter(Boolean);
        let art;
        if (s.coverLayout === "stack") {
          art = `<div class="art stack">${imgs.map((im) => imgTag(im)).join("")}</div>`;
        } else {
          const sum = imgs.reduce((a, im) => a + ratio(im), 0);
          const maxH = sizes[i] === "f" ? 380 : 330;
          const h = `min(${maxH}px, calc((100cqw - ${(imgs.length - 1) * 0.75}rem) / ${sum.toFixed(3)}))`;
          art = `<div class="art">${imgs.map((im) => imgTag(im, ` style="height:${h}"`)).join("")}</div>`;
        }
        return `<div class="ab ${sizes[i]}"><span class="label">${i + 2}&nbsp; ${esc(s.title)}</span>
          <a class="sheet card" href="${sectionUrl(s)}">${art}<h3>${esc(s.title)}</h3>
          <div class="meta"><span>${esc(s.summary)}</span><span>${plural(allImages(s).length, "image")}</span></div></a></div>`;
      })
      .join("");

    $("#contact-label").innerHTML = `${visible.length + 2}&nbsp; Contact`;
    const links = [["Instagram", D.instagram], ["LinkedIn", D.linkedin], ["Behance", D.behance]].filter(([, v]) => v);
    $("#contact-main").innerHTML =
      `<h2>Let's work together</h2>` +
      (D.email
        ? `<a class="mail" href="mailto:${esc(D.email)}">${esc(D.email)}</a>`
        : `<p class="soon">Email and social links are on their way.</p>`);
    $("#contact-side").innerHTML =
      (links.length ? `<ul>${links.map(([k, v]) => `<li><a href="${esc(v)}" rel="noopener" target="_blank"><span>${k}</span><span>Open profile</span></a></li>`).join("")}</ul>` : "") +
      `<small>© ${new Date().getFullYear()} ${esc(D.name)}</small>`;
  }

  /* ---------- section view ---------- */
  let viewerImages = [];

  function renderSection(sec) {
    document.title = `${sec.title}, ${D.name}`;
    $("#file-where").textContent = `/ ${sec.title}`;
    const images = allImages(sec);
    viewerImages = images;

    let html = `<section class="ab page-head"><span class="label">${esc(sec.code)}&nbsp; ${esc(sec.title)}</span><div class="sheet">
      <a class="crumb" href="#work">All artboards</a>
      <h1>${esc(sec.title)}</h1><p>${esc(sec.intro)}</p></div></section>`;

    if (!images.length) {
      html += `<section class="ab empty"><span class="label">Coming soon</span><div class="sheet">
        <p>Work for this section is being prepared. The other artboards are ready to look through.</p></div></section>`;
    }

    let k = 0;
    sec.projects.forEach((p, pi) => {
      if (!p.images.length) return;
      html += `<section class="ab project"><span class="label">${pi + 1}&nbsp; ${esc(p.title)}</span><div class="sheet">
        <header><div><h2>${esc(p.title)}</h2>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}</div>
        <div>${p.text ? `<p class="text">${esc(p.text)}</p>` : ""}${p.facts ? `<dl class="facts">${p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : ""}</div></header>
        <div class="gallery${p.large ? " large" : ""}">${p.images
          .map((im) => `<figure style="--r:${ratio(im).toFixed(4)}"><button type="button" data-i="${k++}" aria-label="Open ${esc(im.caption)} full screen">${imgTag(im)}</button><figcaption>${esc(im.caption)}</figcaption></figure>`)
          .join("")}</div></div></section>`;
    });

    const vi = visible.indexOf(sec);
    const next = visible.length ? visible[(vi + 1) % visible.length] : null;
    if (next && next !== sec) {
      html += `<a class="sheet next" href="${sectionUrl(next)}"><span>Next artboard</span><b>${esc(next.title)}</b></a>`;
    }
    $("#page").innerHTML = html;
  }

  /* ---------- routing on the # part of the address ---------- */
  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const sec = S.sections.find((s) => s.slug === hash);
    $("#home").hidden = !!sec;
    $("#page").hidden = !sec;
    renderRail(sec || null);
    if (sec) {
      renderSection(sec);
      window.scrollTo(0, 0);
      return;
    }
    document.title = homeTitle;
    $("#file-where").textContent = "@ 100% (RGB/Preview)";
    const target = hash && document.getElementById(hash);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  /* ---------- full-screen viewer ---------- */
  function setupViewer() {
    const dlg = $("#viewer");
    const imgEl = $("img", dlg);
    let i = 0;
    const show = (n) => {
      const list = viewerImages;
      i = (n + list.length) % list.length;
      const im = list[i];
      imgEl.src = im.src;
      imgEl.alt = im.alt;
      imgEl.width = im.w;
      imgEl.height = im.h;
      $(".cap b", dlg).textContent = im.caption;
      $(".cap span", dlg).textContent = `${i + 1} of ${list.length}`;
      [1, -1].forEach((d) => { const pre = new Image(); pre.src = list[(i + d + list.length) % list.length].src; });
    };

    $("#page").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      show(+b.dataset.i);
      dlg.showModal();
    });
    $(".prev", dlg).addEventListener("click", () => show(i - 1));
    $(".next-img", dlg).addEventListener("click", () => show(i + 1));
    $(".close", dlg).addEventListener("click", () => dlg.close());
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
    let x0 = null;
    dlg.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    dlg.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50 && e.pointerType !== "mouse") show(dx < 0 ? i + 1 : i - 1);
    });
  }

  renderHome();
  setupViewer();
  route();
  // the name's selection animation plays once, not each time Home is shown again
  setTimeout(() => $("#home").classList.add("seen"), 2500);
  window.addEventListener("hashchange", route);
})();
