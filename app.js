(() => {
  const S = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = () => innerWidth <= 760;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- links de contato ---------- */
  const numero = (S.whatsapp?.numero || "").replace(/\D/g, "");
  const insta = S.instagram || "anylorymodafeminina";
  const linkInsta = `https://www.instagram.com/${insta}/`;
  const linkDirect = `https://ig.me/m/${insta}`;
  const linkWhats = (txt) => `https://wa.me/${numero}?text=${encodeURIComponent(txt)}`;

  $$(".js-whats").forEach((a) => {
    a.href = numero ? linkWhats(S.whatsapp.mensagem || "Oi!") : linkDirect;
    a.target = "_blank"; a.rel = "noopener";
  });
  $$(".js-insta").forEach((a) => (a.href = linkInsta));
  if (S.endereco) {
    $(".js-rua").textContent = S.endereco.rua; $(".js-cidade").textContent = S.endereco.cidade; $(".js-cep").textContent = S.endereco.cep;
  }
  $(".js-ano").textContent = `© ${new Date().getFullYear()}`;
  if (!numero) $(".js-form-rotulo").textContent = "Copiar e enviar pelo Direct";

  /* ---------- abertura ---------- */
  document.body.classList.add("carregando");
  const inicio = performance.now();
  const liberar = () => {
    const espera = reduzido ? 0 : Math.max(0, 2500 - (performance.now() - inicio));
    setTimeout(() => { document.body.classList.add("pronto"); document.body.classList.remove("carregando"); }, espera);
  };
  Promise.all([document.fonts?.ready, new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r)))]).then(liberar);
  setTimeout(liberar, 5000); // nunca prende a página

  /* ---------- rolagem ---------- */
  const topo = $(".topo");
  const progresso = $(".progresso");
  const flutuante = $(".flutuante");
  const cine = $(".cine");
  const palco = $(".cine__palco");
  const momentos = $$(".momento");
  const arcoImgs = $$(".arco__img");
  const trilho = $(".trilho");
  const faixa = $(".trilho__faixa");
  const parallax = $$(".parallax");
  let etapa = 0;

  function medirTrilho() {
    if (celular()) { trilho.style.height = ""; return; }
    const extra = faixa.scrollWidth - innerWidth;
    trilho.style.height = `${innerHeight + Math.max(0, extra)}px`;
  }

  function quadro() {
    const y = scrollY, vh = innerHeight;
    const total = document.documentElement.scrollHeight - vh;
    progresso.style.setProperty("--rolagem", total > 0 ? y / total : 0);
    topo.classList.toggle("is-solido", y > 40);

    // abertura
    const c = cine.getBoundingClientRect();
    const p = clamp(-c.top / (c.height - vh));
    palco.style.setProperty("--p", p.toFixed(4));
    palco.style.setProperty("--fan", clamp((p - 0.2) / 0.25).toFixed(4));
    palco.style.setProperty("--zoom", clamp((p - 0.62) / 0.3).toFixed(4));
    const e = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
    if (e !== etapa) {
      etapa = e;
      momentos.forEach((m, i) => m.classList.toggle("is-on", i === e));
      arcoImgs.forEach((m, i) => m.classList.toggle("is-on", i === e));
    }
    const f = $(".form").getBoundingClientRect();
    const formNaTela = f.top < vh && f.bottom > 0;
    flutuante.classList.toggle("is-on", c.bottom < vh * 0.6 && !formNaTela);

    // lookbook horizontal
    if (!celular()) {
      const t = trilho.getBoundingClientRect();
      const extra = faixa.scrollWidth - innerWidth;
      const q = clamp(-t.top / (t.height - vh || 1));
      faixa.style.transform = `translate3d(${-q * Math.max(0, extra)}px,0,0)`;
    }

    // profundidade suave
    if (!reduzido) parallax.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const meio = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0,${(meio * parseFloat(el.dataset.vel || 0)).toFixed(1)}px,0)`;
    });
  }

  let pedido = false;
  const agendar = () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; quadro(); }); } };
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", () => { medirTrilho(); agendar(); });
  addEventListener("load", () => { medirTrilho(); agendar(); });
  medirTrilho(); quadro();

  /* ---------- entradas ---------- */
  const io = new IntersectionObserver((itens) => itens.forEach((it) => {
    if (it.isIntersecting) { it.target.classList.add("is-visivel"); io.unobserve(it.target); }
  }), { threshold: 0.18 });
  $$(".revela").forEach((el) => io.observe(el));

  /* ---------- cursor ---------- */
  const cursor = $(".cursor");
  if (matchMedia("(pointer: fine)").matches && !reduzido) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener("pointermove", (ev) => { tx = ev.clientX; ty = ev.clientY; cursor.classList.add("is-on"); });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-on"));
    document.addEventListener("pointerover", (ev) => cursor.classList.toggle("is-link", !!ev.target.closest("a, button, label, .look")));
    (function segue() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(segue); })();
  }

  /* ---------- lupa no bordado ---------- */
  $$("[data-lupa]").forEach((fig) => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const img = $("img", fig), lente = $(".lupa__lente", fig), Z = 2.4;
    lente.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    fig.addEventListener("pointerenter", () => { fig.classList.add("is-ativa"); cursor.classList.remove("is-on"); });
    fig.addEventListener("pointerleave", () => fig.classList.remove("is-ativa"));
    fig.addEventListener("pointermove", (ev) => {
      const r = fig.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      // a imagem usa object-fit: cover; calcula a área visível real
      const esc = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
      const w = img.naturalWidth * esc, h = img.naturalHeight * esc, ox = (r.width - w) / 2, oy = (r.height - h) / 2;
      lente.style.left = `${x}px`; lente.style.top = `${y}px`;
      lente.style.backgroundSize = `${w * Z}px ${h * Z}px`;
      lente.style.backgroundPosition = `${-((x - ox) * Z - 95)}px ${-((y - oy) * Z - 95)}px`;
    });
  });

  /* ---------- tons ---------- */
  const secTons = $(".tons"), vitrine = $$(".tons__vitrine img"), nomeTom = $(".tons__nome");
  let vis = 0;
  $$(".tom").forEach((b) => b.addEventListener("click", () => {
    $$(".tom").forEach((o) => { o.classList.toggle("is-on", o === b); o.setAttribute("aria-checked", o === b); });
    const prox = vitrine[1 - vis];
    prox.src = `assets/img/${b.dataset.img}.webp`;
    prox.alt = `Look no tom ${b.dataset.nome.toLowerCase()}`;
    const trocar = () => { vitrine[vis].classList.remove("is-on"); vitrine[vis].alt = ""; prox.classList.add("is-on"); vis = 1 - vis; };
    prox.decode ? prox.decode().then(trocar, trocar) : trocar();
    secTons.style.setProperty("--tom", b.dataset.cor);
    nomeTom.textContent = b.dataset.nome;
  }));
  // pré-carrega os tons depois que a página assenta
  addEventListener("load", () => setTimeout(() => $$(".tom").forEach((b) => { const i = new Image(); i.src = `assets/img/${b.dataset.img}.webp`; }), 1500));

  /* ---------- formulário → WhatsApp (ou Direct) ---------- */
  const form = $(".form"), erro = $(".form__erro");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const d = new FormData(form);
    const nome = (d.get("nome") || "").trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    const procura = d.getAll("procura");
    const linhas = [
      `Oi! Sou a ${nome} e vim pelo site 💕`,
      procura.length ? `Procuro: ${procura.join(", ")}` : null,
      d.get("tamanho") ? `Tamanho: ${d.get("tamanho")}` : null,
      `Prefiro: ${d.get("entrega")}`,
      (d.get("obs") || "").trim() ? `Detalhe: ${d.get("obs").trim()}` : null,
    ].filter(Boolean);
    const texto = linhas.join("\n");
    if (numero) { open(linkWhats(texto), "_blank", "noopener"); return; }
    try { await navigator.clipboard.writeText(texto); } catch (_) {}
    $(".js-form-rotulo").textContent = "Mensagem copiada! Cole no Direct";
    open(linkDirect, "_blank", "noopener");
  });
})();
