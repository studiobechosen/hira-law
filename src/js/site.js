// Hira Law: small vanilla JS. Progressive enhancement only; the page reads fine without it.
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- mobile menu ----
  var btn = d.querySelector('.menu-btn'), nav = d.getElementById('site-nav');
  if (btn && nav) {
    var wide = window.matchMedia('(min-width: 960px)');
    var setOpen = function (open, returnFocus) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
      if (!open && returnFocus) btn.focus();
    };
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') setOpen(false, true);
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    d.addEventListener('click', function (e) {
      if (btn.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-header')) setOpen(false);
    });
    var onWide = function () { if (wide.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
  }

  // ---- slow, smooth scrolling (Lenis); native scrolling when reduced motion is on ----
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.5, wheelMultiplier: 0.8, touchMultiplier: 1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    var raf = function (time) { lenis.raf(time); window.requestAnimationFrame(raf); };
    window.requestAnimationFrame(raf);
  }

  // ---- word-by-word heading entrance (ease-out, staggered) ----
  var heads = d.querySelectorAll('.hero h1, main h2, .cta-title, .page-head h1');
  if (!reduce) {
    root.classList.add('js');
    heads.forEach(function (h) {
      var k = 0;
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var frag = d.createDocumentFragment();
            c.nodeValue.split(/(\s+)/).forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(d.createTextNode(' ')); return; }
              var w = d.createElement('span'); w.className = 'w';
              var i = d.createElement('span'); i.className = 'wi'; i.textContent = t;
              i.style.setProperty('--d', Math.min(k++, 14) * 55 + 'ms');
              w.appendChild(i); frag.appendChild(w);
            });
            node.replaceChild(frag, c);
          } else if (c.nodeType === 1) walk(c);
        });
      };
      walk(h); h.classList.add('hsplit');
    });
  }

  // ---- reveal on scroll and swoosh draw (once) ----
  d.querySelectorAll('.reveal-group').forEach(function (g) { Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', i % 4); }); });
  var targets = d.querySelectorAll('.reveal, .reveal-group, .hsplit');
  var swooshes = d.querySelectorAll('.swoosh:not(.swoosh--static)');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    targets.forEach(function (t) { io.observe(t); });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-drawn'); so.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    swooshes.forEach(function (s) { so.observe(s); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-in'); });
    swooshes.forEach(function (s) { s.classList.add('is-drawn'); });
  }


  // ---- footer wordmark fills the container edge to edge ----
  var fmk = d.querySelector('.footer-mark'), fmt = d.querySelector('.footer-mark-t');
  if (fmk && fmt) {
    var fit = function () {
      fmt.style.fontSize = '100px';
      var w = fmt.getBoundingClientRect().width;
      if (w) fmt.style.fontSize = (100 * fmk.clientWidth / (w - 14)) + 'px';
    };
    fit();
    window.addEventListener('resize', fit);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fit);
  }

  // ---- menu links stagger index ----
  d.querySelectorAll('#site-nav li').forEach(function (li, i) { li.style.setProperty('--n', i); });

  // ---- FAQ: animate height on open and close ----
  d.querySelectorAll('.faq-item').forEach(function (it) {
    var sum = it.querySelector('summary'), box = it.querySelector('.faq-a');
    if (!sum || !box || reduce) return;
    var run = null;
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (run) run.cancel();
      var opening = !it.open;
      if (opening) {
        d.querySelectorAll('.faq-item[open]').forEach(function (o) { if (o !== it) o.querySelector('summary').click(); });
        it.open = true;
        var h = box.offsetHeight;
        run = box.animate([{ height: '0px' }, { height: h + 'px' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
        run.onfinish = function () { run = null; };
      } else {
        var h0 = box.offsetHeight;
        run = box.animate([{ height: h0 + 'px' }, { height: '0px' }], { duration: 380, easing: 'cubic-bezier(.65,0,.35,1)' });
        run.onfinish = function () { it.open = false; run = null; };
      }
    });
  });

  // ---- eased smooth scroll for in-page links ----
  if (!reduce) {
    d.addEventListener('click', function (e) {
      var a = e.target.closest('a[href*="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      var u = new URL(a.href, location.href);
      if (u.pathname !== location.pathname || !u.hash || u.hash === '#') return;
      var t = d.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (!t) return;
      e.preventDefault();
      var off = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      if (lenis) { lenis.scrollTo(t, { offset: -off, duration: 1.8 }); history.pushState(null, '', u.hash); return; }
      var from = window.pageYOffset, to = Math.max(0, t.getBoundingClientRect().top + from - off);
      var dur = Math.min(1400, 600 + Math.abs(to - from) * 0.25), t0 = null;
      root.style.scrollBehavior = 'auto';
      var step = function (now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / dur), k = 1 - Math.pow(1 - p, 4);
        window.scrollTo(0, from + (to - from) * k);
        if (p < 1) window.requestAnimationFrame(step);
        else { root.style.scrollBehavior = ''; history.pushState(null, '', u.hash); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
      };
      window.requestAnimationFrame(step);
    });
  }

  // ---- process ruler: marker follows the scroll, steps light up as it passes ----
  var scale = d.querySelector('[data-scale]');
  if (scale && !reduce) {
    var mark = scale.querySelector('.scale-mark'), steps = scale.querySelectorAll('.scale-step'), n = steps.length, tick = false;
    var upd = function () {
      tick = false;
      var r = scale.getBoundingClientRect(), vh = window.innerHeight, p;
      var pin = scale.closest('.how-pin');
      if (pin && window.innerWidth >= 768) {
        var pr = pin.getBoundingClientRect(), span = pr.height - vh;
        p = span > 0 ? -pr.top / span : 0;
        p = (p - 0.06) / 0.8;
      } else {
        p = (vh * 0.8 - r.top) / (vh * 0.2 + r.height);
      }
      p = Math.max(0, Math.min(1, p));
      mark.style.left = (p * 100) + '%';
      steps.forEach(function (s, i) { s.classList.toggle('is-on', p >= i / (n - 1) - 0.04); });
    };
    var req = function () { if (!tick) { tick = true; window.requestAnimationFrame(upd); } };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    upd();
  }

  // ---- client-care tabs follow the stacked cards ----
  var ctabs = d.querySelectorAll('.ctab'), ccards = d.querySelectorAll('.ccard');
  if (ctabs.length && ccards.length) {
    var tick2 = false;
    var act = function () {
      tick2 = false;
      var cut = window.innerHeight * 0.5, idx = 0;
      ccards.forEach(function (c, i) { if (c.getBoundingClientRect().top <= cut) idx = i; });
      ctabs.forEach(function (t, i) { t.classList.toggle('is-active', i === idx); });
    };
    window.addEventListener('scroll', function () { if (!tick2) { tick2 = true; window.requestAnimationFrame(act); } }, { passive: true });
    act();
  }

  // ---- situation cards preselect the topic in the form ----
  var topic = d.getElementById('f-topic');
  d.querySelectorAll('[data-topic]').forEach(function (a) {
    a.addEventListener('click', function () { if (topic) topic.value = a.getAttribute('data-topic'); });
  });

  // ---- enquiry form (concept: validates, sends nothing, goes to /thank-you/) ----
  var form = d.getElementById('enquiry-form');
  if (form) {
    var summary = d.getElementById('error-summary');
    var submit = d.getElementById('submit-btn');
    var alertIcon = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-alert"/></svg>';
    var clear = function () {
      form.querySelectorAll('.err').forEach(function (n) { n.remove(); });
      form.querySelectorAll('.has-error').forEach(function (n) { n.classList.remove('has-error'); });
      form.querySelectorAll('[aria-invalid]').forEach(function (n) { n.removeAttribute('aria-invalid'); });
    };
    var message = function (el) {
      if (el.type === 'checkbox') return el.checked ? '' : el.getAttribute('data-error');
      var v = el.value.trim();
      if (el.required && !v) return el.getAttribute('data-error');
      if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return el.getAttribute('data-error-type') || el.getAttribute('data-error');
      return '';
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clear();
      var errors = [];
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (el.name === 'website') return;
        var m = message(el);
        if (!m) return;
        errors.push({ el: el, m: m });
        var field = el.closest('.field');
        field.classList.add('has-error');
        el.setAttribute('aria-invalid', 'true');
        var p = d.createElement('p');
        p.className = 'err'; p.id = el.id + '-err';
        p.innerHTML = alertIcon + '<span></span>';
        p.lastChild.textContent = m;
        var ref = field.querySelector('.help:last-of-type') || el;
        (el.type === 'checkbox' ? field : field).appendChild(p);
        var ids = (el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
        if (ids.indexOf(p.id) < 0) ids.push(p.id);
        el.setAttribute('aria-describedby', ids.join(' '));
      });
      var list = summary.querySelector('ul');
      list.innerHTML = '';
      if (errors.length) {
        errors.forEach(function (x) {
          var li = d.createElement('li'), a = d.createElement('a');
          a.href = '#' + x.el.id; a.textContent = x.m;
          a.addEventListener('click', function (ev) { ev.preventDefault(); x.el.focus(); });
          li.appendChild(a); list.appendChild(li);
        });
        summary.hidden = false;
        summary.focus();
        summary.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
        return;
      }
      summary.hidden = true;
      submit.disabled = true;
      submit.textContent = 'Sending your message...';
      // Honeypot filled: behave the same but do nothing. Concept: nothing is ever sent anywhere.
      window.setTimeout(function () { window.location.assign('/thank-you/'); }, 700);
    });
    // Clear a field's error as soon as it is corrected
    form.addEventListener('input', function (e) {
      var f = e.target.closest('.field');
      if (f && f.classList.contains('has-error') && !message(e.target)) {
        f.classList.remove('has-error'); e.target.removeAttribute('aria-invalid');
        var er = f.querySelector('.err'); if (er) er.remove();
      }
    });
    // Keep the sticky bar out of the way while typing (small screens)
    form.addEventListener('focusin', function (e) { if (e.target.matches('input, select, textarea')) d.body.classList.add('bar-hidden'); });
    form.addEventListener('focusout', function () { d.body.classList.remove('bar-hidden'); });
  }
})();
