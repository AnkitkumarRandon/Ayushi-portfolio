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

  /* ---------- the printed yardage: her own motifs, stamped off-register ---------- */
  function printYardage() {
    const field = $("#field");
    const stamps = ["cow", "dancer", "krishna", "krishna-calf"].map((n) => `url(assets/img/stamps/${n}.webp)`);
    const W = field.offsetWidth, H = field.offsetHeight;
    const step = W < 700 ? 96 : 128;           // spacing of the repeat
    const size = Math.round(step * 0.62);      // size of one stamp
    const jitter = () => (Math.random() - 0.5) * 6;
    let html = "";
    for (let r = 0, y = 0; y < H; r++, y += step * 0.72) {
      const shift = r % 2 ? step / 2 : 0;      // half-drop repeat
      for (let c = 0, x = shift; x < W; c++, x += step) {
        const m = stamps[(r + c) % stamps.length];
        const red = (r * 3 + c) % 7 === 0 ? " red" : "";
        const d = (r * 0.08 + (x / W) * 0.55).toFixed(2);
        const o = (0.84 + Math.random() * 0.16).toFixed(2);
        html += `<span class="stamp${red}" style="-webkit-mask-image:${m};mask-image:${m};width:${size}px;height:${size}px;left:${(x + jitter()).toFixed(1)}px;top:${(y + jitter()).toFixed(1)}px;rotate:${jitter().toFixed(1)}deg;--d:${d}s;--o:${o}"></span>`;
        html += `<span class="dot" style="left:${x + size + (step - size) / 2 - 7}px;top:${y + size / 2 - 7}px;--d:${(+d + 0.3).toFixed(2)}s"></span>`;
      }
    }
    field.innerHTML = html;
  }

  /* ---------- home (built once) ---------- */
  function renderHome() {
    $("#rows").innerHTML = visible
      .map((s) => {
        const imgs = s.cover.map((src) => bySrc.get("assets/img/" + src)).filter(Boolean);
        const sum = imgs.reduce((a, im) => a + ratio(im), 0);
        const h = `min(320px, calc((100cqw - ${(imgs.length - 1) * 0.75}rem) / ${sum.toFixed(3)}))`;
        return `<li><a href="${sectionUrl(s)}">
          <div><h3>${esc(s.title)}</h3><p>${esc(s.intro)}</p><span class="count">${esc(s.summary)} · ${plural(allImages(s).length, "image")}</span></div>
          <div class="thumbs">${imgs.map((im) => imgTag(im, ` style="height:${h}"`)).join("")}</div></a></li>`;
      })
      .join("");

    // about: only the fields that are filled in
    const rows = [["Role", D.role], ["Studied", D.studied], ["Based in", D.basedIn], ["Tools", D.tools], ["Open to", D.openTo]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)
      .join("");
    $("#about-body").innerHTML =
      `<h2>About</h2>` +
      (D.bio ? `<p>${esc(D.bio)}</p>` : `<p>${esc(D.lede)}</p>`) +
      `<dl>${rows}</dl>` +
      (D.cv ? `<a class="cv" href="${esc(D.cv)}" target="_blank" rel="noopener">Open CV (PDF)</a>` : "");

    const links = [["Instagram", D.instagram], ["LinkedIn", D.linkedin], ["Behance", D.behance]].filter(([, v]) => v);
    $("#contact").innerHTML =
      `<h2>Contact</h2>` +
      (D.email
        ? `<a class="mail" href="mailto:${esc(D.email)}">${esc(D.email)}</a>`
        : `<p class="soon">Email and social links are on their way.</p>`) +
      (links.length ? `<div class="links">${links.map(([k, v]) => `<a href="${esc(v)}" rel="noopener" target="_blank">${k}</a>`).join("")}</div>` : "");
    $("#copy").textContent = `© ${new Date().getFullYear()} ${D.name}`;
  }

  /* ---------- section view ---------- */
  let viewerImages = [];

  function renderSection(sec) {
    document.title = `${sec.title}, ${D.name}`;
    const images = allImages(sec);
    viewerImages = images;

    $("#sections").innerHTML = visible
      .map((s) => `<a href="${sectionUrl(s)}"${s === sec ? ' aria-current="page"' : ""}>${esc(s.title)}</a>`)
      .join("");

    let html = `<section class="page-head"><a class="crumb" href="#work">All work</a>
      <h1>${esc(sec.title)}</h1><p>${esc(sec.intro)}</p></section>`;

    if (!images.length) {
      html += `<section class="empty"><p>Work for this section is being prepared. Everything else is ready to look through.</p></section>`;
    }

    let k = 0;
    sec.projects.forEach((p) => {
      if (!p.images.length) return;
      html += `<section class="project">
        <header><div><h2>${esc(p.title)}</h2>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}</div>
        <div>${p.text ? `<p class="text">${esc(p.text)}</p>` : ""}${p.facts ? `<dl class="facts">${p.facts.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>` : ""}</div></header>
        <div class="gallery${p.large ? " large" : ""}">${p.images
          .map((im) => `<figure style="--r:${ratio(im).toFixed(4)}"><button type="button" data-i="${k++}" aria-label="Open ${esc(im.caption)} full screen">${imgTag(im)}</button><figcaption>${esc(im.caption)}</figcaption></figure>`)
          .join("")}</div></section>`;
    });

    const vi = visible.indexOf(sec);
    const next = visible.length ? visible[(vi + 1) % visible.length] : null;
    if (next && next !== sec) {
      html += `<a class="next" href="${sectionUrl(next)}"><span>Next</span><b>${esc(next.title)}</b></a>`;
    }
    $("#page").innerHTML = html;
  }

  /* ---------- routing on the # part of the address ---------- */
  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const sec = S.sections.find((s) => s.slug === hash);
    $("#home").hidden = !!sec;
    $("#page").hidden = !sec;
    $("#sections").hidden = !sec;
    if (sec) {
      renderSection(sec);
      window.scrollTo(0, 0);
      return;
    }
    document.title = homeTitle;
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

  printYardage();
  renderHome();
  setupViewer();
  route();
  window.addEventListener("hashchange", route);
})();
