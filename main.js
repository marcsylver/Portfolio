const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const paras = t => esc(t).split(/\n\s*\n/).map(x => `<p>${x}</p>`).join("");
const table = rows => {
  if (!Array.isArray(rows) || !rows.length) return "";
  const [head, ...rest] = rows;
  const tr = (r, tag) => `<tr>${[].concat(r).map(c => `<${tag}>${esc(c)}</${tag}>`).join("")}</tr>`;
  return `<div class="tablewrap"><table><thead>${tr(head, "th")}</thead><tbody>${rest.map(r => tr(r, "td")).join("")}</tbody></table></div>`;
};
// A note block is a paragraph (string), a bullet list (array of strings) or a table ({ table: [...] })
const block = b => (Array.isArray(b) ? `<ul>${b.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : b && b.table ? table(b.table) : paras(b));
const PH = "images/placeholder.svg";
const live = PROJECTS.filter(p => !p.draft);
const ytId = u => { const m = String(u || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : null; };
const norm = im => {
  if (typeof im === "string") im = ytId(im) ? { video: im } : { src: im };
  const id = ytId(im.video);
  return id ? { ...im, id, src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` } : im;
};
const imgsOf = p => (p.images && p.images.length ? p.images.map(norm) : [{ src: PH }]);
const href = p => `project.html?p=${encodeURIComponent(p.slug)}`;
const img = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${PH}'">`;

function home() {
  document.title = `${SITE.name} | Portfolio`;
  $("#name").textContent = SITE.name;
  $("#tagline").textContent = SITE.tagline;
  if (SITE.intro) $("#tagline").insertAdjacentHTML("afterend", `<p class="intro">${esc(SITE.intro)}</p>`);
  $("#links").innerHTML = SITE.links.map(l => `<a href="${esc(l.url)}" rel="noopener">${esc(l.label)}</a>`).join("");
  if (!live.length) { $("#featured-sec").remove(); $("#all").parentElement.remove(); return; }

  const card = p => {
    const c = imgsOf(p)[0];
    return `<a class="card" href="${href(p)}">
    <div class="thumb${c.id ? " isv" : ""}">${img(c.src, p.title)}</div>
    <div class="meta"><h3>${esc(p.title)}</h3><span class="date">${esc(p.date)}</span></div>
    <p>${esc(p.summary)}</p></a>`;
  };
  const feat = live.filter(p => p.featured);
  if (feat.length) $("#featured").innerHTML = feat.map(card).join("");
  else $("#featured-sec").remove();

  // "All projects": show the first `listLimit` rows, then a button reveals the rest (0 = show everything)
  const limit = SITE.listLimit ?? 6;
  const row = (p, hide) => `<a class="row${hide ? " more" : ""}" href="${href(p)}"><b>${esc(p.title)}</b><span class="t">${esc((p.tools || []).join(", "))}</span><span class="d">${esc(p.date)}</span></a>`;
  const groups = {};
  live.forEach(p => { const c = p.category || ""; (groups[c] = groups[c] || []).push(p); });
  let n = 0;
  $("#all").innerHTML = Object.entries(groups)
    .map(([c, ps]) => {
      const head = c ? `<h3 class="cat${limit > 0 && n >= limit ? " more" : ""}">${esc(c)}</h3>` : "";
      return head + ps.map(p => row(p, limit > 0 && n++ >= limit)).join("");
    })
    .join("");
  if (limit > 0 && live.length > limit) {
    const box = $("#all"), total = live.length;
    box.classList.add("collapsed");
    box.insertAdjacentHTML("afterend", `<button class="btn showall" id="showall" aria-expanded="false">Show all ${total} projects</button>`);
    $("#showall").onclick = e => {
      const collapsed = box.classList.toggle("collapsed");
      e.target.textContent = collapsed ? `Show all ${total} projects` : "Show fewer";
      e.target.setAttribute("aria-expanded", String(!collapsed));
    };
  }
}

function project() {
  const root = $("#project");
  const slug = new URLSearchParams(location.search).get("p");
  const i = live.findIndex(x => x.slug === slug);
  if (i < 0) {
    root.innerHTML = `<p class="back">Project not found. <a href="index.html">See all projects</a></p>`;
    return;
  }
  const p = live[i], list = imgsOf(p);
  document.title = `${p.title} | ${SITE.name}`;
  const cell = (k, v) => (v ? `<div><small>${k}</small>${esc(v)}</div>` : "");
  const prev = live[i - 1], next = live[i + 1];

  root.innerHTML = `
    <a class="back" href="index.html">All projects</a>
    <h1 class="ph">${esc(p.title)}</h1>
    <div class="pgrid">
      <div>
        <button class="stage" id="stage" aria-label="Enlarge image"><img id="main" alt=""></button>
        <div class="stage vid" id="vid" hidden></div>
        <p class="cap" id="cap"></p>
        ${list.length > 1 ? `<div class="thumbs">${list.map((im, k) => `<button data-k="${k}" class="${im.id ? "isv" : ""}" aria-label="Show ${im.id ? "video" : "image"} ${k + 1}">${img(im.src, "")}</button>`).join("")}</div>` : ""}
      </div>
      <aside>
        <div class="tb">${cell("Date", p.date)}${cell("Tools", (p.tools || []).join(", "))}</div>
        <p class="lede">${esc(p.summary)}</p>
        <div class="btns">${(p.links || []).map(l => `<a class="btn" href="${esc(l.url)}" rel="noopener">${esc(l.label)}</a>`).join("")}</div>
        ${(p.notes || []).length ? `<details open><summary>Project notes</summary>${p.notes.map(([h, ...bs]) => `<h3>${esc(h)}</h3>${bs.map(block).join("")}`).join("")}</details>` : ""}
      </aside>
    </div>
    <nav class="pn">${prev ? `<a href="${href(prev)}">Previous: ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="${href(next)}">Next: ${esc(next.title)}</a>` : ""}</nav>
    <dialog id="lb"><img id="lbimg" alt=""><p id="lbcap"></p></dialog>`;

  const main = $("#main"), lb = $("#lb");
  let cur = 0;
  const show = k => {
    cur = (k + list.length) % list.length;
    const im = list[cur], isV = !!im.id;
    $("#stage").hidden = isV;
    $("#vid").hidden = !isV;
    $("#vid").innerHTML = isV
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${im.id}?rel=0" title="${esc(im.caption || p.title)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
      : "";
    if (!isV) {
      main.onerror = () => { main.onerror = null; main.src = PH; };
      main.src = im.src;
      main.alt = im.caption || p.title;
      $("#lbimg").src = main.src;
      $("#lbcap").textContent = im.caption || "";
    }
    $("#cap").textContent = im.caption || "";
    $("#cap").hidden = !im.caption;
    document.querySelectorAll(".thumbs button").forEach((b, n) => b.classList.toggle("on", n === cur));
  };
  const step = d => {
    let k = cur;
    do { k = (k + d + list.length) % list.length; } while (list[k].id && k !== cur);
    show(k);
  };
  document.querySelectorAll(".thumbs button").forEach(b => (b.onclick = () => show(+b.dataset.k)));
  $("#stage").onclick = () => lb.showModal();
  lb.onclick = () => lb.close();
  document.addEventListener("keydown", e => {
    if (!lb.open) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  show(0);
}

if (document.body.dataset.page === "home") home(); else project();
$("#foot").innerHTML = `<span>${esc(SITE.name)}</span>` + (SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : "");
