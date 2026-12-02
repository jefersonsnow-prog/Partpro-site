/* Habillage fêtes de fin d'année : bandeau, flocons légers, bonnet sur le logo.
   Tout s'éteint automatiquement le 7 janvier 2027, sans rien toucher.
   Réglages possibles sur la balise <script> :
   data-msg, data-cta, data-href, data-bg, data-accent, data-logo (sélecteur du logo) */
(function () {
  var FIN = new Date(2027, 0, 7, 0, 0, 0); // 7 janvier 2027, 0 h (heure locale)
  if (new Date() >= FIN) return;

  var me = document.currentScript || document.querySelector('script[src*="fetes.js"]');
  var d = (me && me.dataset) || {};
  var MSG = d.msg || "Joyeuses fêtes de la part de l'équipe PartPro";
  var CTA = d.cta || "Un projet pour 2027 ? On a le bon pro";
  var HREF = d.href || "/#projet";
  var BG = d.bg || "linear-gradient(90deg,#5c0b16,#8e1424 50%,#5c0b16)";
  var ACCENT = d.accent || "#F2B33D";
  var LOGO = d.logo || ".logo";
  var KEY = "fetes-bandeau-ferme";

  function ferme() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function memorise() { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} }

  var css = ""
    + ".fx-bar{position:fixed;left:0;right:0;top:0;z-index:1000;display:flex;align-items:center;justify-content:center;gap:10px;"
    + "min-height:34px;padding:6px 44px 6px 14px;background:" + BG + ";color:#fff;font-family:inherit;font-size:.86rem;font-weight:500;line-height:1.3;text-align:center;"
    + "box-shadow:0 1px 0 rgba(255,255,255,.08)}"
    + ".fx-bar a.fx-cta{color:" + ACCENT + ";font-weight:700;text-decoration:none;white-space:nowrap}"
    + ".fx-bar a.fx-cta:hover{text-decoration:underline}"
    + ".fx-bar .fx-x{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;"
    + "background:transparent;color:rgba(255,255,255,.8);font-size:18px;line-height:1;cursor:pointer}"
    + ".fx-bar .fx-x:hover{background:rgba(255,255,255,.12);color:#fff}"
    + "@media (max-width:640px){.fx-bar{font-size:.8rem}.fx-bar .fx-msg-long{display:none}}"
    + ".fx-logo{position:relative}"
    + ".fx-hat{position:absolute;left:-.42em;top:-.5em;width:.95em;height:.95em;transform:rotate(-22deg);pointer-events:none}"
    + ".fx-snow{position:absolute;left:0;top:0;width:100%;height:100vh;pointer-events:none;z-index:39}";

  function go() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    /* 1. Bandeau */
    if (!ferme()) bandeau();

    /* 2. Bonnet sur le logo (le premier logo de l'en-tête) */
    var logo = document.querySelector("header " + LOGO) || document.querySelector(LOGO);
    if (logo) {
      logo.classList.add("fx-logo");
      logo.insertAdjacentHTML("afterbegin",
        '<svg class="fx-hat" viewBox="0 0 40 40" aria-hidden="true">'
        + '<path d="M6 30 C9 17 17 7 29 6 C33 6 35 9 33 12 C29 11 26 14 27 19 L31 30 Z" fill="#C8102E"/>'
        + '<path d="M6 30 C9 17 17 7 29 6 C26 9 22 15 21 30 Z" fill="#A00C24"/>'
        + '<rect x="3" y="28" width="31" height="7" rx="3.5" fill="#fff"/>'
        + '<circle cx="33.5" cy="11" r="4" fill="#fff"/></svg>');
    }

    /* 3. Flocons (seulement en haut de page, jamais si l'utilisateur limite les animations) */
    var calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calme) neige();
  }

  function decaleEnTetes(h) {
    document.body.style.paddingTop = h ? h + "px" : "";
    var tops = document.querySelectorAll("header, .top, [data-fx-fixed]");
    for (var i = 0; i < tops.length; i++) {
      var cs = getComputedStyle(tops[i]);
      if ((cs.position === "fixed" || cs.position === "sticky") && (tops[i].dataset.fxTop || parseFloat(cs.top) === 0)) {
        tops[i].dataset.fxTop = "1";
        tops[i].style.top = h ? h + "px" : "";
      }
    }
  }

  function bandeau() {
    var bar = document.createElement("div");
    bar.className = "fx-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Message de fin d'année");
    bar.innerHTML = '<span>🎄 <span class="fx-msg-long">' + MSG + ' · </span></span>'
      + '<a class="fx-cta" href="' + HREF + '">' + CTA + ' →</a>'
      + '<button class="fx-x" type="button" aria-label="Fermer le message">×</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    var cale = function () { decaleEnTetes(bar.offsetHeight); };
    cale();
    window.addEventListener("resize", cale);
    bar.querySelector(".fx-x").addEventListener("click", function () {
      memorise();
      window.removeEventListener("resize", cale);
      bar.remove();
      decaleEnTetes(0);
    });
  }

  function neige() {
    var c = document.createElement("canvas");
    c.className = "fx-snow";
    c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    var ctx = c.getContext("2d");
    if (!ctx) return;
    var W, H, dpr, flocons = [], actif = true, raf = 0;

    function taille() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = W < 700 ? 18 : 35;
      while (flocons.length < n) flocons.push(nouveau(true));
      flocons.length = n;
    }
    function nouveau(partout) {
      return { x: Math.random() * W, y: partout ? Math.random() * H : -6,
        r: 0.8 + Math.random() * 2, v: 0.25 + Math.random() * 0.6,
        o: 0.35 + Math.random() * 0.5, p: Math.random() * 6.28 };
    }
    function tour() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flocons.length; i++) {
        var f = flocons[i];
        f.y += f.v; f.p += 0.01; f.x += Math.sin(f.p) * 0.3;
        if (f.y > H + 6) flocons[i] = f = nouveau(false);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fillStyle = "rgba(255,255,255," + f.o + ")";
        ctx.fill();
      }
      raf = actif ? requestAnimationFrame(tour) : 0;
    }
    function etat() {
      var visible = !document.hidden && window.scrollY < H;
      if (visible && !actif) { actif = true; if (!raf) raf = requestAnimationFrame(tour); }
      else if (!visible) actif = false;
    }
    taille();
    window.addEventListener("resize", taille);
    window.addEventListener("scroll", etat, { passive: true });
    document.addEventListener("visibilitychange", etat);
    raf = requestAnimationFrame(tour);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
