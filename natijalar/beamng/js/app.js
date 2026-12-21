(function () {
  "use strict";

  /* ===== SOZLAMALAR ===== */
  var PAGE = document.body.getAttribute("data-page") || "beamng";
  var ENDPOINT = "lead.php";          // arizani qabul qiladigan manzil (amoCRM'ga uzatadi)
  var LIVE_HOST = "natijalar.uz";     // boshqa manzilda sahifa sinov rejimida ishlaydi
  var DONE_TEXT = "Oybek YouTuber qabul bo‘limi sizga qo‘ng‘iroq qilib, BeamNG.drive uchun kompyuter talablari va kurs narxini tushuntiradi.";
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
  /* ====================== */

  var isLive = location.hostname.replace(/^www\./, "") === LIVE_HOST;
  var tarif = "";
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* telefon maskasi: +998 90 123 45 67 */
  function digits(v) {
    var d = String(v).replace(/\D/g, "");
    if (d.indexOf("998") === 0) d = d.slice(3);
    return d.slice(0, 9);
  }
  function mask(d) {
    var s = "+998";
    if (d.length) s += " " + d.slice(0, 2);
    if (d.length > 2) s += " " + d.slice(2, 5);
    if (d.length > 5) s += " " + d.slice(5, 7);
    if (d.length > 7) s += " " + d.slice(7, 9);
    return s;
  }

  function utm() {
    var out = {}, q = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach(function (k) {
      if (q.get(k)) out[k] = q.get(k).slice(0, 200);
    });
    return out;
  }

  function send(payload) {
    if (!isLive) {                       // sinov rejimi: hech qayerga yuborilmaydi
      return new Promise(function (ok) { setTimeout(function () { ok({ ok: true }); }, 900); });
    }
    return fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || !j.ok) throw new Error("rad etildi");
      return j;
    });
  }

  function showDone(form, repeat) {
    var box = form.parentNode.querySelector(".done");
    box.innerHTML =
      '<div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
      "<h3>" + (repeat ? "Arizangiz avval qabul qilingan." : "Arizangizni oldik!") + "</h3>" +
      "<p>" + DONE_TEXT + "</p>" +
      '<button class="btn dark" type="button"><span>Sahifaga qaytish</span>' + ARROW + "</button>";
    form.hidden = true;
    box.classList.add("on");
    box.querySelector("button").addEventListener("click", function () {
      box.classList.remove("on");
      form.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    dockUpdate();
  }

  var forms = [].slice.call(document.querySelectorAll("form.f"));
  forms.forEach(function (form) {
    var input = form.querySelector('input[name="phone"]');
    var trap = form.querySelector('input[name="website"]');
    var btn = form.querySelector(".btn");
    var label = btn.querySelector("span");
    var msg = form.querySelector(".f-msg");

    input.addEventListener("focus", function () { if (!input.value) input.value = "+998 "; dockUpdate(); });
    input.addEventListener("blur", function () { if (digits(input.value) === "") input.value = ""; setTimeout(dockUpdate, 150); });
    input.addEventListener("input", function () {
      input.value = mask(digits(input.value));
      form.classList.remove("bad");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (btn.disabled) return;
      var d = digits(input.value);
      form.classList.remove("bad", "fail");
      if (d.length !== 9) {
        msg.textContent = "Raqamni tekshiring. +998 dan keyin 9 ta raqam bo‘lishi kerak.";
        form.classList.add("bad");
        input.focus();
        return;
      }
      if (trap.value) { showDone(form, false); return; }          // bot
      var phone = "+998" + d;
      if (store.get("lead:" + PAGE) === phone) { showDone(form, true); return; }

      btn.disabled = true;
      label.textContent = "Yuborilmoqda…";
      send({ phone: phone, page: PAGE, tarif: tarif, utm: utm(), ref: document.referrer.slice(0, 200) })
        .then(function () {
          store.set("lead:" + PAGE, phone);
          showDone(form, false);
          label.textContent = "Kurs narxini bilish";
          btn.disabled = false;
        })
        .catch(function () {
          msg.textContent = "Arizani saqlay olmadik. Raqamingizni qayta kiritmasdan yana urinib ko‘ring.";
          form.classList.add("fail");
          label.textContent = "Qayta yuborish";
          btn.disabled = false;
        });
    });
  });

  /* "Tarifni so'rash" — pastki formaga olib boradi va tarifni eslab qoladi */
  var bottom = document.getElementById("form-bottom");
  function goForm() {
    var target = bottom.hidden ? bottom.parentNode : bottom;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    if (!bottom.hidden) setTimeout(function () { bottom.querySelector('input[name="phone"]').focus({ preventScroll: true }); }, 500);
  }
  [].forEach.call(document.querySelectorAll("[data-tarif]"), function (b) {
    b.addEventListener("click", function () { tarif = b.getAttribute("data-tarif"); goForm(); });
  });

  /* telefonda pastki tugma: forma ekrandan chiqqach ko'rinadi */
  var dock = document.getElementById("dock");
  var policy = document.getElementById("policy");
  var seen = {};
  function dockUpdate() {
    var anyForm = false, k;
    for (k in seen) if (seen[k]) anyForm = true;
    var typing = document.activeElement && document.activeElement.tagName === "INPUT";
    var sent = !!document.querySelector(".done.on");
    dock.classList.toggle("on", !anyForm && !typing && !sent && !policy.open);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (it) { seen[it.target.id] = it.isIntersecting; });
      dockUpdate();
    }, { threshold: 0.15 });
    forms.forEach(function (f) { seen[f.id] = true; io.observe(f); });
  }
  dock.querySelector("button").addEventListener("click", goForm);

  /* maxfiylik siyosati oynasi */
  [].forEach.call(document.querySelectorAll("[data-policy]"), function (b) {
    b.addEventListener("click", function () { policy.showModal(); dockUpdate(); });
  });
  policy.addEventListener("click", function (e) {
    if (e.target === policy || e.target.hasAttribute("data-close")) policy.close();
  });
  policy.addEventListener("close", dockUpdate);

  /* ovoz to'lqini bezagi */
  var wave = document.getElementById("wave");
  if (wave) {
    var n = 64, i, h, bar;
    for (i = 0; i < n; i++) {
      h = 22 + Math.abs(Math.sin(i * 1.7) * 38 + Math.sin(i * 0.37) * 34) + (i % 5 === 0 ? 8 : 0);
      bar = document.createElement("i");
      if (i < 26) bar.className = "r";
      bar.style.height = Math.min(100, Math.round(h)) + "%";
      wave.appendChild(bar);
    }
  }
})();
