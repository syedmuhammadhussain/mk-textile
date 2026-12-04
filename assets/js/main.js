/* MK Textile Service — site behaviour (no dependencies) */
(function () {
  'use strict';

  /* Business details. The enquiry form posts to its own action attribute
     (send.php on our hosting); data-fallback is FormSubmit, used only when
     send.php cannot be reached. Both are set in build.mjs. */
  var CONFIG = {
    whatsapp: '923202308768',
    whatsappDisplay: '+92 320 2308768',
    email: 'info@mktextileservice.com',
    maxFile: 10 * 1024 * 1024, // attachments, 10 MB in total (send.php checks the same)
    maxFiles: 5,
    whatsappMessage: 'Hello MK Textile Service, I would like to enquire about your inspection services.'
  };

  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  // Google Analytics 4 event (the tag is in every page head); silently skipped if blocked.
  var track = function (name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  };

  /* Header shadow once the page scrolls */
  var header = $('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile menu */
  var toggle = $('.nav-toggle');
  function setNav(open) {
    root.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setNav(!root.classList.contains('nav-open')); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1180) setNav(false); });
  }

  /* Dropdown (click / touch; hover and focus are handled in CSS) */
  $$('.sub-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var li = btn.closest('.has-sub');
      var open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  doc.addEventListener('click', function (e) {
    $$('.has-sub.is-open').forEach(function (li) {
      if (!li.contains(e.target) && window.innerWidth >= 1180) {
        li.classList.remove('is-open');
        var b = $('.sub-toggle', li);
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
    var lang = $('.lang');
    if (lang && lang.open && !lang.contains(e.target)) lang.open = false;
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setNav(false);
    $$('.has-sub.is-open').forEach(function (li) { li.classList.remove('is-open'); });
    var lang = $('.lang');
    if (lang) lang.open = false;
  });

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var translated = /googtrans=\/[^/;]+\/(?!en\b)[^;]+/.test(doc.cookie);

  /* Split headings into words that rise out of a mask. Skipped when the page
     is machine-translated (Google Translate needs whole text nodes). */
  function splitWords(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 1) { if (n.tagName !== 'svg' && !n.classList.contains('w')) walk(n); return; }
        if (n.nodeType !== 3 || !n.nodeValue.trim()) return;
        var frag = doc.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(part)); return; }
          var w = doc.createElement('span'); w.className = 'w';
          var wi = doc.createElement('span'); wi.className = 'wi'; wi.style.setProperty('--i', i++);
          wi.textContent = part; w.appendChild(wi); frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      });
    })(el);
    el.classList.add('is-split');
  }
  if (!still && !translated) {
    $$('.hero h1, .page-hero h1, .reveal h2, h2.reveal').forEach(function (h) {
      if (!h.closest('.hero-highlights')) splitWords(h);
    });
  }

  /* Auto-stagger sibling reveals that have no delay of their own */
  $$('.reveal').forEach(function (el) {
    var p = el.parentElement;
    if (!p || p.dataset.staggered) return;
    p.dataset.staggered = '1';
    var kids = Array.prototype.filter.call(p.children, function (c) { return c.classList.contains('reveal'); });
    if (kids.length < 2) return;
    kids.forEach(function (c, n) { if (!c.style.getPropertyValue('--d')) c.style.setProperty('--d', Math.min(n * 90, 450) + 'ms'); });
  });

  /* Preloader: 0-100 count, then the curtain lifts and html.is-loaded starts
     the hero entrance. Full count on the first page of a visit, quick after. */
  (function preloader() {
    var pl = $('#preload');
    var markLoaded = function () { root.classList.add('is-loaded'); doc.dispatchEvent(new CustomEvent('mk:ready')); };
    if (!pl) { markLoaded(); return; }
    var seen = false;
    try { seen = sessionStorage.getItem('mk-seen') === '1'; sessionStorage.setItem('mk-seen', '1'); } catch (e) {}
    var dur = still ? 150 : (seen ? 380 : 1250);
    if (seen) pl.classList.add('pl-quick');
    var num = $('[data-pl-num]', pl), ring = $('.pl-prog', pl), t0 = performance.now(), domReady = false, timeDone = false, ended = false;
    function frame(t) {
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3), v = Math.round(e * 100);
      if (num) num.textContent = v;
      if (ring) ring.style.strokeDashoffset = 100 - v;
      if (p < 1) requestAnimationFrame(frame); else { timeDone = true; end(); }
    }
    function end() {
      if (ended || !domReady || !timeDone) return;
      ended = true;
      pl.classList.add('done');
      doc.body.classList.remove('lock');
      setTimeout(markLoaded, still ? 0 : 280);
      setTimeout(function () { if (pl.parentNode) pl.parentNode.removeChild(pl); }, 1500);
    }
    requestAnimationFrame(frame);
    /* rAF pauses in background tabs; a timer guarantees the curtain still lifts */
    setTimeout(function () { if (num) num.textContent = 100; if (ring) ring.style.strokeDashoffset = 0; timeDone = true; end(); }, dur + 60);
    if (doc.readyState !== 'loading') domReady = true;
    else doc.addEventListener('DOMContentLoaded', function () { domReady = true; end(); });
  })();
  function onReady(fn) { if (root.classList.contains('is-loaded')) fn(); else doc.addEventListener('mk:ready', fn, { once: true }); }

  /* Page transitions: a curtain rises before leaving for another page */
  if (!still) {
    doc.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download') || a.hasAttribute('data-whatsapp')) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same page / hash link
      e.preventDefault();
      setNav(false);
      root.classList.add('leaving');
      setTimeout(function () { location.href = url.href; }, 560);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) { root.classList.remove('leaving'); root.classList.add('is-loaded'); } });
  }

  /* Scroll progress bar + back-to-top ring */
  var prog = $('#progress'), totop = $('.totop'), ttRing = totop && $('.tt-prog', totop), raf = false;
  function onScrollFx() {
    raf = false;
    var max = doc.documentElement.scrollHeight - window.innerHeight, p = max > 0 ? window.scrollY / max : 0;
    if (prog) prog.style.transform = 'scaleX(' + p + ')';
    if (totop) { totop.classList.toggle('is-on', window.scrollY > 600); ttRing.style.setProperty('--p', 100 - p * 100); }
  }
  window.addEventListener('scroll', function () { if (!raf) { raf = true; requestAnimationFrame(onScrollFx); } }, { passive: true });
  onScrollFx();
  if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); });

  /* Count-up numbers */
  $$('[data-count]').forEach(function (el) {
    var end = parseFloat(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || '';
    if (still) return;
    el.textContent = '0' + suf;
    var run = function () {
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min((t - t0) / 1800, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if (!('IntersectionObserver' in window)) { onReady(run); return; }
    var cio = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      cio.disconnect();
      onReady(function () { setTimeout(run, 250); });
    }, { threshold: .4 });
    cio.observe(el);
  });

  if (finePointer && !still) {
    /* Spotlight that follows the pointer across the hero */
    $$('.hero, .page-hero').forEach(function (h) {
      var s = doc.createElement('span'); s.className = 'spot'; s.setAttribute('aria-hidden', 'true'); h.insertBefore(s, h.firstChild);
      h.addEventListener('pointermove', function (e) {
        var r = h.getBoundingClientRect();
        h.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        h.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    /* 3D tilt + glare on cards */
    $$('.card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.add('is-tilting');
        c.style.transform = 'perspective(900px) rotateX(' + ((.5 - y) * 8).toFixed(2) + 'deg) rotateY(' + ((x - .5) * 10).toFixed(2) + 'deg) translateY(-6px)';
        c.style.setProperty('--gx', (x * 100) + '%');
        c.style.setProperty('--gy', (y * 100) + '%');
      });
      c.addEventListener('pointerleave', function () { c.classList.remove('is-tilting'); c.style.transform = ''; });
    });

    /* Magnetic buttons */
    $$('.hero .btn, .page-hero .btn, .cta-band .btn, .nav-cta, .form-foot .btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * .25).toFixed(1) + 'px');
        b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * .35).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.removeProperty('--tx'); b.style.removeProperty('--ty'); });
    });
  }

  /* Hero watermark photos: crossfade when there are several, drift on scroll */
  $$('.hero-photo').forEach(function (box) {
    var imgs = $$('img', box);
    if (!still && imgs.length > 1) {
      onReady(function () {
        var n = 0;
        setInterval(function () {
          if (doc.hidden) return;
          imgs[n].classList.remove('on');
          n = (n + 1) % imgs.length;
          imgs[n].classList.add('on');
        }, 5500);
      });
    }
    if (!still) {
      var heroEl = box.parentElement, pr = false;
      window.addEventListener('scroll', function () {
        if (pr) return;
        pr = true;
        requestAnimationFrame(function () {
          pr = false;
          var y = window.scrollY;
          if (y < heroEl.offsetHeight + 200) box.style.transform = 'translate3d(0,' + (y * 0.3).toFixed(1) + 'px,0)';
        });
      }, { passive: true });
    }
  });

  /* Reveal on scroll */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    onReady(function () { reveals.forEach(function (el) { io.observe(el); }); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* WhatsApp links: direct chat with a prefilled message. */
  if (CONFIG.whatsapp) {
    var wa = 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(CONFIG.whatsappMessage);
    $$('[data-whatsapp]').forEach(function (a) {
      a.href = wa;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  // Contact clicks in GA: WhatsApp, email and LinkedIn links anywhere on the site.
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var method = a.hasAttribute('data-whatsapp') ? 'whatsapp' : /^mailto:/i.test(a.href) ? 'email' : /linkedin\.com/i.test(a.href) ? 'linkedin' : '';
    if (method) track('contact_click', { method: method, transport_type: 'beacon' });
  });

  /* Language menu. English is the source; other languages are translated in
     the browser by Google Translate, which reads the googtrans cookie on load. */
  var readLang = function () {
    var m = doc.cookie.match(/(?:^|;\s*)googtrans=\/[^/;]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : 'en';
  };
  var setLangCookie = function (value) {
    var host = location.hostname;
    var v = 'googtrans=' + (value || '') + (value ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT') + '; path=/';
    doc.cookie = v;
    if (host.indexOf('.') > -1 && !/^[\d.]+$/.test(host)) {
      doc.cookie = v + '; domain=' + host;
      doc.cookie = v + '; domain=.' + host.replace(/^www\./, '');
    }
  };
  var currentLang = readLang();
  var langMenu = $('.lang');
  if (langMenu) {
    var currentBtn = $('[data-lang="' + currentLang + '"]', langMenu) || $('[data-lang="en"]', langMenu);
    $('[data-lang-current]', langMenu).textContent = currentBtn.getAttribute('data-short');
    currentBtn.setAttribute('aria-current', 'true');
    $$('[data-lang]', langMenu).forEach(function (b) {
      b.addEventListener('click', function () {
        var code = b.getAttribute('data-lang');
        langMenu.open = false;
        if (code === currentLang) return;
        setLangCookie(code === 'en' ? '' : '/en/' + code);
        window.location.reload();
      });
    });
  }
  /* Arabic reads right to left */
  if (currentLang === 'ar') { root.setAttribute('dir', 'rtl'); root.setAttribute('lang', 'ar'); root.classList.add('rtl'); }
  /* Inter has no Arabic or Chinese letters. Load a matching Google Font only
     when one of those languages is chosen, and switch on the script rules in
     style.css (no letter-spacing or capitals, taller lines). */
  var scriptFonts = {
    ar: ['lang-ar', 'IBM+Plex+Sans+Arabic:wght@400;500;600;700'],
    'zh-CN': ['lang-zh', 'Noto+Sans+SC:wght@400;500;700']
  };
  if (scriptFonts[currentLang]) {
    root.classList.add(scriptFonts[currentLang][0]);
    if (currentLang === 'zh-CN') root.setAttribute('lang', 'zh-CN');
    var fl = doc.createElement('link');
    fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=' + scriptFonts[currentLang][1] + '&display=swap';
    doc.head.appendChild(fl);
  }
  if (currentLang !== 'en') {
    window.mkTranslateInit = function () {
      /* global google */
      new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'mk-translate');
    };
    var holder = doc.createElement('div');
    holder.id = 'mk-translate';
    holder.hidden = true;
    doc.body.appendChild(holder);
    var gt = doc.createElement('script');
    gt.src = 'https://translate.google.com/translate_a/element.js?cb=mkTranslateInit';
    gt.async = true;
    doc.body.appendChild(gt);
  }

  /* Footer year */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var params = new URLSearchParams(window.location.search);

  /* Common enquiry form, sent in the background to send.php (files included);
     FormSubmit is the backup when send.php cannot be reached. Each enquiry gets a reference (MK-YYMMDD-XXXX) that
     goes into the email to MK, the acknowledgement to the customer and the
     confirmation on screen. A repeat of the same enquiry within 10 minutes is
     stopped so a double click or a refresh cannot send it twice. */
  var form = $('#enquiry-form');
  if (form) {
    var service = form.elements['Service required'];
    var status = $('.form-status', form);
    var btn = $('button[type="submit"]', form);

    /* Multi-selects (Service required, Product type): a button opens a list of
       checkboxes; the ticked values travel in one hidden field, joined by ", ".
       The checkboxes have no name, so only the hidden field is sent. */
    var multis = $$('[data-ms]', form).map(function (ms) {
      var trigger = $('.ms-trigger', ms);
      var panel = $('.ms-panel', ms);
      var label = $('[data-ms-label]', ms);
      var count = $('[data-ms-count]', ms);
      var hidden = $('[data-ms-value]', ms);
      var boxes = $$('input[type="checkbox"]', ms);
      var sync = function () {
        var picked = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
        hidden.value = picked.join(', ');
        label.textContent = picked.length ? picked.join(', ') : ms.getAttribute('data-placeholder');
        label.classList.toggle('is-empty', !picked.length);
        count.hidden = picked.length < 2;
        count.textContent = picked.length;
        if (picked.length) {
          ms.closest('.field').classList.remove('is-invalid');
          trigger.setAttribute('aria-invalid', 'false');
        }
      };
      var setOpen = function (open, focusTrigger) {
        if (open) multis.forEach(function (m) { if (m.ms !== ms) m.setOpen(false); });
        panel.hidden = !open;
        ms.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
        if (open) (boxes.filter(function (b) { return b.checked; })[0] || boxes[0]).focus();
        else if (focusTrigger) trigger.focus();
      };
      trigger.addEventListener('click', function () { setOpen(panel.hidden); });
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); }
      });
      boxes.forEach(function (b) { b.addEventListener('change', sync); });
      panel.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); setOpen(false, true); return; }
        if (e.key === 'Enter' && e.target.type === 'checkbox') { e.preventDefault(); e.target.click(); return; }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        var i = boxes.indexOf(doc.activeElement);
        var next = boxes[Math.max(0, Math.min(boxes.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))];
        if (next) next.focus();
      });
      $('[data-ms-done]', ms).addEventListener('click', function () { setOpen(false, true); });
      $('[data-ms-clear]', ms).addEventListener('click', function () {
        boxes.forEach(function (b) { b.checked = false; });
        sync();
        boxes[0].focus();
      });
      // Close when a click or the focus leaves the dropdown.
      doc.addEventListener('pointerdown', function (e) { if (!panel.hidden && !ms.contains(e.target)) setOpen(false); });
      ms.addEventListener('focusout', function (e) { if (!panel.hidden && e.relatedTarget && !ms.contains(e.relatedTarget)) setOpen(false); });
      return { ms: ms, sync: sync, setOpen: setOpen };
    });
    form.addEventListener('reset', function () { setTimeout(function () { multis.forEach(function (m) { m.sync(); }); }, 0); });

    // A service page's "Request a quotation" link preselects that service (?service=key).
    var preKey = (params.get('service') || '').replace(/[^a-z0-9-]/g, '');
    var preset = preKey && $('#f-service-list input[data-key="' + preKey + '"]', form);
    if (preset) preset.checked = true;
    multis.forEach(function (m) { m.sync(); });

    var makeRef = function () {
      var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
      var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
      var rnd = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(4)) : [0, 0, 0, 0].map(function () { return Math.floor(Math.random() * 256); });
      for (var i = 0; i < 4; i++) r += chars[rnd[i] % chars.length];
      return 'MK-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + r;
    };
    var fingerprint = function () {
      return [form.elements['email'].value, service.value, form.elements['Factory / inspection city'].value, form.elements['Style / order reference'].value, form.elements['Requirements / instructions'].value]
        .join('|').toLowerCase().replace(/\s+/g, ' ').trim();
    };
    var store = {
      get: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
      set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    };

    var say = function (kind, text) {
      status.className = 'form-status is-' + kind;
      status.textContent = text;
      status.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    /* Attachments: upload files OR share a link, one at a time (two tabs).
       Files: drag and drop or browse, up to 5, each removable, 10 MB in total
       (send.php's limit). The picker only collects files; on sending, each
       file travels in its own field. Browsers without DataTransfer keep the
       plain multiple-file input. */
    var up = $('[data-uploader]', form);
    var picker = $('#f-file', form);
    var drop = $('[data-drop]', up);
    var dropTitle = $('[data-drop-title]', up);
    var list = $('[data-file-list]', up);
    var meter = $('[data-file-meter]', up);
    var fileErr = $('[data-file-error]', up);
    var switchBtn = $('[data-att-switch]', up);
    var link = form.elements['File link'];
    var linkErr = $('[data-link-error]', up);
    var linkPane = $('[data-att-pane="link"]', up);
    var mode = 'file';
    var files = [];
    var ACCEPT = /\.(pdf|docx?|xlsx?|csv|jpe?g|png|webp|zip)$/i;
    var canMove = (function () { try { return !!new DataTransfer(); } catch (e) { return false; } })();

    var humanSize = function (n) {
      return n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1024 / 1024).toFixed(1) + ' MB';
    };
    var extOf = function (name) {
      return name.indexOf('.') > -1 ? name.split('.').pop().slice(0, 4).toUpperCase() : 'FILE';
    };
    var total = function () { return files.reduce(function (n, f) { return n + f.size; }, 0); };
    var showNote = function (text) {
      fileErr.textContent = text;
      fileErr.hidden = !text;
    };
    var fileOk = function () {
      var over = total() > CONFIG.maxFile;
      switchBtn.hidden = !over;
      picker.setAttribute('aria-invalid', String(over));
      if (over) showNote('These files add up to ' + humanSize(total()) + ', over the 10 MB limit. Remove a file, or share a link instead.');
      else if (fileErr.getAttribute('data-kind') !== 'skip') showNote('');
      return !over;
    };

    var removeFile;
    var render = function () {
      list.innerHTML = '';
      var overAll = total() > CONFIG.maxFile;
      files.forEach(function (f, i) {
        var bad = f.size > CONFIG.maxFile;
        var li = doc.createElement('li');
        li.className = 'att-file' + (bad ? ' is-bad' : overAll ? ' is-warn' : '');
        li.innerHTML = '<span class="att-type" translate="no"></span><span class="att-meta"><b translate="no"></b><span></span></span>' +
          '<button type="button" class="att-remove"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>';
        li.querySelector('.att-type').textContent = extOf(f.name);
        li.querySelector('b').textContent = f.name;
        li.querySelector('.att-meta span').textContent = humanSize(f.size) + (bad ? ' \u00b7 over 10 MB on its own' : overAll ? ' \u00b7 waiting: the total is over 10 MB' : ' \u00b7 ready to send');
        var rm = li.querySelector('.att-remove');
        rm.setAttribute('aria-label', 'Remove ' + f.name);
        rm.title = 'Remove';
        rm.addEventListener('click', function () { removeFile(i); });
        list.appendChild(li);
      });
      var used = total(), pct = Math.min(100, Math.round(used / CONFIG.maxFile * 100));
      list.hidden = meter.hidden = !files.length;
      meter.classList.toggle('is-over', used > CONFIG.maxFile);
      meter.classList.toggle('is-warn', used <= CONFIG.maxFile && pct >= 80);
      $('i', meter).style.width = pct + '%';
      $('[data-file-meter-text]', meter).textContent = files.length + (files.length === 1 ? ' file' : ' files') + ' \u00b7 ' + humanSize(used) + ' of 10 MB';
      drop.classList.toggle('has-files', files.length > 0);
      drop.classList.toggle('is-full', files.length >= CONFIG.maxFiles);
      dropTitle.textContent = !files.length ? 'Drop your files here' : files.length >= CONFIG.maxFiles ? 'Maximum of ' + CONFIG.maxFiles + ' files reached' : 'Drop more files here';
      fileOk();
    };

    var addFiles = function (incoming) {
      var skipped = [];
      Array.prototype.forEach.call(incoming || [], function (f) {
        if (!ACCEPT.test(f.name)) { skipped.push(f.name + ' (file type not accepted)'); return; }
        if (files.some(function (x) { return x.name === f.name && x.size === f.size && x.lastModified === f.lastModified; })) return;
        if (files.length >= CONFIG.maxFiles) { skipped.push(f.name + ' (up to ' + CONFIG.maxFiles + ' files)'); return; }
        files.push(f);
      });
      fileErr.setAttribute('data-kind', skipped.length ? 'skip' : '');
      showNote(skipped.length ? 'Not added: ' + skipped.join(', ') + '.' : '');
      render();
    };

    removeFile = function (i) {
      files.splice(i, 1);
      fileErr.setAttribute('data-kind', '');
      showNote('');
      render();
      var next = list.querySelectorAll('.att-remove')[Math.min(i, files.length - 1)];
      (next || picker).focus();
    };
    var clearFiles = function () {
      files = [];
      picker.value = '';
      fileErr.setAttribute('data-kind', '');
      showNote('');
      render();
    };

    /* File link: optional, must be a full web address. */
    var linkOk = function () {
      if (mode !== 'link') return true;
      var v = link.value.trim();
      var ok = !v || /^https?:\/\/[^\s\/]+\.[^\s]+$/i.test(v);
      linkPane.classList.toggle('is-invalid', !ok);
      linkErr.hidden = ok;
      link.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    link.addEventListener('blur', function () {
      var v = link.value.trim();
      link.value = v && !/^[a-z]+:\/\//i.test(v) ? 'https://' + v : v;
      if (link.value) linkOk();
    });
    link.addEventListener('input', function () { if (linkPane.classList.contains('is-invalid')) linkOk(); });

    /* Tabs: whichever side is hidden does not travel with the enquiry. */
    var tabs = $$('.att-tab', up);
    var setMode = function (next, focusTab) {
      mode = next;
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-att') === next;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focusTab) t.focus();
      });
      $$('.att-pane', up).forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-att-pane') === next); });
      if (next === 'link') clearFiles();
      else { link.value = ''; linkPane.classList.remove('is-invalid'); linkErr.hidden = true; link.setAttribute('aria-invalid', 'false'); }
    };
    tabs.forEach(function (t, i) {
      t.tabIndex = t.classList.contains('is-on') ? 0 : -1;
      t.addEventListener('click', function () { if (t.getAttribute('data-att') !== mode) setMode(t.getAttribute('data-att')); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        setMode(tabs[(i + 1) % tabs.length].getAttribute('data-att'), true);
      });
    });
    switchBtn.addEventListener('click', function () { setMode('link'); link.focus(); });

    if (canMove) {
      picker.removeAttribute('name'); // the files travel in their own fields when sending
      picker.addEventListener('change', function () { addFiles(picker.files); picker.value = ''; });
      drop.addEventListener('pointermove', function (e) {
        var r = drop.getBoundingClientRect();
        drop.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        drop.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
      ['dragenter', 'dragover'].forEach(function (ev) {
        drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('is-drag'); });
      });
      ['dragleave', 'dragend', 'drop'].forEach(function (ev) {
        drop.addEventListener(ev, function (e) { if (e.type !== 'dragleave' || !drop.contains(e.relatedTarget)) drop.classList.remove('is-drag'); });
      });
      drop.addEventListener('drop', function (e) { e.preventDefault(); addFiles(e.dataTransfer && e.dataTransfer.files); });
      // A file dropped next to the box should not open in the browser and leave the form.
      ['dragover', 'drop'].forEach(function (ev) {
        window.addEventListener(ev, function (e) {
          if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') > -1 && !drop.contains(e.target)) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'none';
          }
        });
      });
    } else {
      up.classList.add('no-move');
      picker.addEventListener('change', function () {
        files = Array.prototype.slice.call(picker.files);
        render();
        $$('.att-remove', list).forEach(function (b) { b.hidden = true; });
      });
    }

    var validate = function () {
      var firstBad = null;
      $$('[required]', form).forEach(function (input) {
        var field = input.closest('.field');
        var ok = input.value.trim() !== '' && input.checkValidity();
        field.classList.toggle('is-invalid', !ok);
        input.setAttribute('aria-invalid', String(!ok));
        if (input.type === 'hidden') { // multi-select: mark and focus its button
          var trig = $('.ms-trigger', field);
          if (trig) trig.setAttribute('aria-invalid', String(!ok));
          if (!ok && !firstBad) firstBad = trig;
          return;
        }
        if (!ok && !firstBad) firstBad = input;
      });
      if (!linkOk() && !firstBad) firstBad = link;
      if (!fileOk() && !firstBad) firstBad = list.querySelector('.att-file.is-bad .att-remove') || switchBtn;
      if (firstBad) firstBad.focus();
      return !firstBad;
    };
    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field.is-invalid');
      if (field && e.target.type !== 'file' && e.target.value.trim() !== '' && e.target.checkValidity()) {
        field.classList.remove('is-invalid');
        e.target.setAttribute('aria-invalid', 'false');
      }
    });

    var sending = false;
    // Submit button shows a spinner and "Sending..." until the request is finished.
    var btnLabel = btn.innerHTML;
    var action = form.getAttribute('action');
    var busy = function (on) {
      btn.disabled = on;
      btn.classList.toggle('is-loading', on);
      btn.setAttribute('aria-busy', on ? 'true' : 'false');
      btn.innerHTML = on ? '<span class="btn-spinner" aria-hidden="true"></span>Sending...' : btnLabel;
    };
    // Coming back from the thank-you page restores this page from cache: unlock the button.
    window.addEventListener('pageshow', function () {
      sending = false;
      busy(false);
      form.setAttribute('action', action);
      $$('[data-sent-file]', form).forEach(function (el) { el.parentNode.removeChild(el); });
      $$('input:disabled, select:disabled, textarea:disabled', form).forEach(function (el) { el.disabled = false; });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      status.className = 'form-status';
      if (form.elements['_honey'].value) { say('success', 'Thank you. Your enquiry has been sent.'); return; } // bots only
      if (!validate()) { say('error', 'Please complete the highlighted fields.'); return; }

      var fp = fingerprint(), last = store.get('mk-last-enquiry');
      if (last && last.fp === fp && Date.now() - last.t < 10 * 60 * 1000) {
        say('info', 'This enquiry has already been sent (reference ' + last.ref + '). We will reply by email.');
        return;
      }

      var ref = makeRef();
      var name = form.elements['Full name'].value.trim();
      form.elements['Enquiry reference'].value = ref;
      form.elements['_subject'].value = 'Enquiry ' + ref + ': ' + service.value + ' - ' + name;
      form.elements['_autoresponse'].value = 'Dear ' + name + ',\n\nThank you for your enquiry to MK Textile Service.\n\nEnquiry reference: ' + ref + '\nService required: ' + service.value + '\n\nWe will review your requirements and reply with a quotation. This is an acknowledgement only; the inspection is booked after you confirm our quotation.\n\nMK Textile Service\n' + CONFIG.email + '\nWhatsApp: ' + CONFIG.whatsappDisplay + '\nmktextileservice.com';
      form.elements['_next'].value = window.location.origin + '/thank-you.html?ref=' + encodeURIComponent(ref);

      sending = true;
      busy(true);
      var done = function () { store.set('mk-last-enquiry', { fp: fp, ref: ref, t: Date.now() }); };
      var lead = function (method, confirmed) {
        track('generate_lead', { form: 'enquiry', service: service.value.slice(0, 100), method: method, confirmed: confirmed, transport_type: 'beacon' });
      };

      var method = files.length ? 'form_with_files' : 'form';
      var refused = function (msg) { var e = new Error(msg); e.refused = true; return e; };
      var unreachable = function () { var e = new Error('send.php unreachable'); e.fallback = true; return e; };
      var slow, limit;
      var finish = function () { clearTimeout(slow); clearTimeout(limit); sending = false; busy(false); };

      // Fields as FormData: empty optional fields stay out of the email, each file travels in its own field.
      var data = new FormData();
      new FormData(form).forEach(function (v, k) {
        if (k === 'attachment' || k === '_honey' || k === '_next' || k === '_autoresponse' || k === '_template' || k === '_captcha' || v === '') return;
        data.append(k, v);
      });
      files.forEach(function (f, i) { data.append('Attachment ' + (i + 1), f, f.name); });

      // 1. send.php on our own hosting: answers in a second or two (plus upload time for files).
      var viaServer = function () {
        say('info', files.length ? (files.length > 1 ? 'Sending your enquiry and ' + files.length + ' files...' : 'Sending your enquiry and file...') : 'Sending your enquiry...');
        slow = setTimeout(function () {
          say('info', files.length ? 'Still uploading your files. Please keep this page open.' : 'Still sending your enquiry. Please keep this page open.');
        }, 8000);
        var ctrl = window.AbortController ? new AbortController() : null;
        limit = setTimeout(function () { if (ctrl) ctrl.abort(); }, files.length ? 120000 : 30000);
        return fetch(action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: data,
          signal: ctrl ? ctrl.signal : undefined
        }).then(function (res) {
          return res.json().catch(function () { return null; }).then(function (out) {
            // Anything that is not send.php's own answer (hosting error page, bot check,
            // file missing) means the email was not sent: use the backup service.
            if (!out || out.mk !== 1) throw unreachable();
            if (out.success === true) return;
            if (out.refused) throw refused(out.message || 'Refused');
            if (out.sent === false) throw unreachable();
            throw new Error('Unconfirmed: HTTP ' + res.status);
          });
        });
      };

      // 2. Backup: FormSubmit (slow). Files need a normal form post there, which leaves the page.
      var viaBackup = function () {
        clearTimeout(slow); clearTimeout(limit);
        var backup = form.getAttribute('data-fallback');
        if (files.length) {
          if (canMove) {
            files.forEach(function (f, i) {
              var dt = new DataTransfer();
              dt.items.add(f);
              var input = doc.createElement('input');
              input.type = 'file';
              input.name = 'Attachment ' + (i + 1);
              input.hidden = true;
              input.setAttribute('data-sent-file', '');
              input.files = dt.files;
              form.appendChild(input);
            });
          }
          done();
          lead(method, 'pending');
          $$('input, select, textarea', form).forEach(function (el) {
            if (el.name && el.type !== 'file' && el.name !== '_honey' && el.value === '') el.disabled = true;
          });
          form.setAttribute('action', backup);
          form.submit();
          return new Promise(function () {}); // the page is leaving
        }
        var payload = {};
        new FormData(form).forEach(function (v, k) {
          if (k === 'attachment' || k === '_honey' || k === '_next' || v === '') return;
          payload[k] = v;
        });
        slow = setTimeout(function () {
          say('info', 'Still sending your enquiry. This can take up to a minute; please keep this page open.');
        }, 6000);
        var ctrl = window.AbortController ? new AbortController() : null;
        limit = setTimeout(function () { if (ctrl) ctrl.abort(); }, 60000);
        return fetch(backup.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload),
          signal: ctrl ? ctrl.signal : undefined
        }).then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (out) {
            if (res.ok && String(out.success) === 'true') return;
            if (res.status >= 400 && res.status < 500) throw refused(out.message || 'HTTP ' + res.status);
            if (res.ok && String(out.success) === 'false') throw refused(out.message || 'Refused');
            throw new Error('Unconfirmed: HTTP ' + res.status);
          });
        });
      };

      // Only a clear refusal counts as "not sent"; a timeout or dropped connection after the
      // request left is "not confirmed", because the email has most likely arrived.
      viaServer().catch(function (err) {
        if (err && err.fallback) return viaBackup();
        throw err;
      }).then(function () {
        done();
        lead(method, 'yes');
        form.reset();
        setMode('file');
        clearFiles();
        multis.forEach(function (m) { m.sync(); });
        say('success', 'Thank you. Your enquiry has been sent. Your reference is ' + ref + '. An acknowledgement has been sent to your email address, and we will reply with a quotation. This is not a booking confirmation.');
      }).catch(function (err) {
        if (err && err.refused) {
          say('error', (err.message && err.message.length > 20 ? err.message + ' ' : 'Sorry, your enquiry could not be sent. ') + 'If the problem continues, email us at ' + CONFIG.email + '.');
          return;
        }
        done(); // it may well have arrived: block an identical resend for 10 minutes
        lead(method, 'unconfirmed');
        say('info', 'We could not confirm that your enquiry (reference ' + ref + ') was delivered, but it has most likely reached us. Please check your inbox for our acknowledgement email before sending it again. If nothing arrives within 10 minutes, email us at ' + CONFIG.email + ' or message us on WhatsApp at ' + CONFIG.whatsappDisplay + '.');
      }).then(finish);
    });
  }

  /* Thank-you page: show the enquiry reference passed back in the URL */
  var refOut = $('[data-ref]');
  if (refOut) {
    var refVal = (params.get('ref') || '').replace(/[^A-Z0-9-]/g, '');
    if (refVal) { refOut.textContent = refVal; $('[data-ref-line]').hidden = false; }
  }
})();
