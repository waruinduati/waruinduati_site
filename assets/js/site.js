(function () {
  "use strict";

  // Draft content (marked data-draft) is hidden by default in CSS.
  // It only shows away from the live domain, so placeholders never reach visitors.
  if (!/(^|\.)waruinduati\.com$/.test(location.hostname)) {
    document.documentElement.classList.add("show-drafts");
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The About statement fills in word by word as it scrolls into view.
  // Without scripting, or when reduced motion is set, it simply shows in full.
  var fillEls = document.querySelectorAll("[data-fill]");
  if (fillEls.length && !reduceMotion && window.requestAnimationFrame) {
    document.documentElement.classList.add("js-fill");
    var groups = Array.prototype.map.call(fillEls, function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.textContent = "";
      var spans = words.map(function (w, i) {
        var s = document.createElement("span");
        s.className = "w";
        s.textContent = w;
        el.appendChild(s);
        if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
        return s;
      });
      return { el: el, spans: spans, shown: -1 };
    });
    var pendingFill = false;
    var updateFill = function () {
      pendingFill = false;
      var vh = window.innerHeight;
      var start = vh * 0.9, end = vh * 0.5; // begins as the top enters, complete once the last line passes mid-screen
      groups.forEach(function (g) {
        var r = g.el.getBoundingClientRect();
        var p = (start - r.top) / ((start - end) + r.height);
        p = Math.max(0, Math.min(1, p));
        var n = Math.round(p * g.spans.length);
        if (n === g.shown) return;
        g.spans.forEach(function (s, i) { s.classList.toggle("on", i < n); });
        g.shown = n;
      });
    };
    var queueFill = function () {
      if (pendingFill) return;
      pendingFill = true;
      window.requestAnimationFrame(updateFill);
    };
    window.addEventListener("scroll", queueFill, { passive: true });
    window.addEventListener("resize", queueFill);
    updateFill();
  }

  // Year in the footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var list = document.getElementById("nav-list");
  if (toggle && list) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
      list.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    list.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Portfolio preview: swipe or scroll sideways, or use the buttons.
  var track = document.getElementById("viewer-track");
  if (track) {
    var slides = Array.prototype.slice.call(track.children);
    var countEl = document.getElementById("viewer-count");
    var labelEl = document.getElementById("viewer-label");
    var prevBtn = document.querySelector('.viewer-btn[data-dir="-1"]');
    var nextBtn = document.querySelector('.viewer-btn[data-dir="1"]');
    var reduce = reduceMotion;
    var index = 0, ticking = false;

    var nearest = function () {
      var x = track.scrollLeft, best = 0, bestDist = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft - x);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      // At the far end the last slides may never reach the left edge
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) best = slides.length - 1;
      return best;
    };
    var render = function () {
      index = nearest();
      countEl.textContent = (index + 1) + " of " + slides.length;
      labelEl.textContent = slides[index].getAttribute("data-label") || "";
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === slides.length - 1;
    };
    var go = function (i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft, behavior: reduce ? "auto" : "smooth" });
    };
    [prevBtn, nextBtn].forEach(function (b) {
      b.addEventListener("click", function () { go(index + Number(b.getAttribute("data-dir"))); });
    });
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { render(); ticking = false; });
    }, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
    });
    render();
  }

  // Contact form: validate, then send in the background so visitors stay on the page.
  // Messages are delivered by FormSubmit to consult@waruinduati.com.
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = form.querySelector(".form-status");
  var button = form.querySelector('button[type="submit"]');
  var fallback = 'Your message didn’t send. Please try again, or email <a href="mailto:consult@waruinduati.com">consult@waruinduati.com</a>.';

  var checks = [
    { id: "f-name", test: function (v) { return v.trim().length > 0; } },
    { id: "f-email", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
    { id: "f-message", test: function (v) { return v.trim().length > 0; } }
  ];

  function validate() {
    var firstBad = null;
    checks.forEach(function (c) {
      var field = document.getElementById(c.id);
      var error = document.getElementById(c.id + "-error");
      var ok = c.test(field.value);
      field.setAttribute("aria-invalid", ok ? "false" : "true");
      if (error) {
        error.hidden = ok;
        if (ok) field.removeAttribute("aria-describedby");
        else field.setAttribute("aria-describedby", error.id);
      }
      if (!ok && !firstBad) firstBad = field;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    if (!validate()) return;

    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = value; });

    button.disabled = true;
    button.textContent = "Sending…";

    fetch("https://formsubmit.co/ajax/consult@waruinduati.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) { return res.json().then(function (body) { return { ok: res.ok, body: body }; }); })
      .then(function (r) {
        if (r.ok && String(r.body.success) === "true") {
          form.reset();
          status.textContent = "Thank you. Your message is on its way, and I’ll be in touch soon.";
        } else {
          status.innerHTML = fallback;
        }
      })
      .catch(function () { status.innerHTML = fallback; })
      .then(function () {
        button.disabled = false;
        button.textContent = "Send message";
      });
  });
})();
