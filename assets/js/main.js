(function () {
  const P = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const media = (item) =>
    item.src
      ? `<img src="${esc(item.src)}" alt="${esc(item.caption)}" loading="lazy">`
      : `<div class="ph"><span>${esc(item.caption)}</span></div>`;

  /* ---------- home: work index with hover preview ---------- */
  const index = $("#work-index");
  if (index) {
    index.innerHTML = P.categories
      .map(
        (c) => `<li><a href="category.html?c=${c.slug}" data-slug="${c.slug}">
          <span class="t">${esc(c.title)}</span>
          <span class="b">${esc(c.blurb)}</span>
          <span class="n">${c.items.length} pieces</span>
        </a></li>`
      )
      .join("");

    const peek = document.createElement("div");
    peek.className = "peek";
    peek.setAttribute("aria-hidden", "true");
    document.body.appendChild(peek);

    index.addEventListener("pointerover", (e) => {
      const a = e.target.closest("a[data-slug]");
      if (!a) return;
      const cat = P.categories.find((c) => c.slug === a.dataset.slug);
      peek.innerHTML = media(cat.items[0]);
      peek.classList.add("on");
    });
    index.addEventListener("pointermove", (e) => {
      peek.style.left = e.clientX + 140 + "px";
      peek.style.top = e.clientY + "px";
    });
    index.addEventListener("pointerleave", () => peek.classList.remove("on"));
  }

  /* ---------- category page ---------- */
  const gallery = $("#gallery");
  if (gallery) {
    const slug = new URLSearchParams(location.search).get("c") || P.categories[0].slug;
    const cat = P.categories.find((c) => c.slug === slug) || P.categories[0];
    document.title = `${cat.title}, ${P.title}`;
    $("#cat-title").textContent = cat.title;
    $("#cat-blurb").textContent = cat.blurb;

    gallery.innerHTML = cat.items
      .map(
        (item, i) => `<figure class="item ${item.size || ""}">
          ${
            item.project
              ? `<a href="project.html" style="flex:1;display:block;min-height:0">${media(item)}</a>`
              : `<button type="button" data-i="${i}" aria-label="Open ${esc(item.caption)}">${media(item)}</button>`
          }
          <figcaption>${esc(item.caption)}</figcaption>
        </figure>`
      )
      .join("");

    $("#other").innerHTML = P.categories
      .filter((c) => c !== cat)
      .map((c) => `<a href="category.html?c=${c.slug}">${esc(c.title)}</a>`)
      .join("");

    const box = $("#lightbox");
    gallery.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      const item = cat.items[+b.dataset.i];
      $("#lb-media").innerHTML = media(item);
      $("#lb-cap").textContent = item.caption;
      box.showModal();
    });
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest(".close")) box.close();
    });
  }

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
