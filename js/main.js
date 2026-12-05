/* ==========================================================================
   Portfolio - main.js  (plain JavaScript, no build step)
   1 CONFIG  2 Translations  3 Helpers  4 Language  5 Theme  6 Navigation
   7 Sidebar  8 Typewriter  9 Clock + counters  10 Projects (filter + modal)
   11 Card spotlight  12 Copy email  13 Map  14 Contact form  15 Boot
   ========================================================================== */
(function () {
  'use strict';

  /* 1. CONFIG: edit these values ------------------------------------------ */
  var CONFIG = {
    // Get a free access key at https://web3forms.com and paste it here.
    // Leave it empty and the form opens the visitor's email app instead.
    web3formsKey: '',
    toEmail: 'mmahdihosseini.ir@gmail.com',
    mapQuery: 'Tehran, Iran',
    timeZone: 'Asia/Tehran',      // used for the "local time" next to your location
    defaultLang: 'en',            // 'en' or 'fa'
    cv: {                         // the CV file that matches each language
      en: 'assets/cv/mohammad-mahdi-hosseini-cv.pdf',
      fa: 'assets/cv/mohammad-mahdi-hosseini-cv-fa.pdf'
    }
  };

  /* 2. Translations (English text lives in index.html) ---------------------- */
  var FA = {
    'meta.title': 'محمدمهدی حسینی | توسعه‌دهنده Flutter و مهندس هوش مصنوعی',
    'skip': 'پرش به محتوا',
    'name': 'محمدمهدی حسینی',
    'btn.show': 'نمایش اطلاعات تماس', 'btn.hide': 'بستن',
    'c.email': 'ایمیل', 'c.location': 'موقعیت', 'c.telegram': 'تلگرام', 'c.github': 'گیت‌هاب', 'loc': 'تهران، ایران',
    'cta.cv': 'دانلود رزومه', 'cta.hire': 'تماس با من',
    'nav.about': 'درباره من', 'nav.resume': 'رزومه', 'nav.portfolio': 'نمونه‌کارها', 'nav.blog': 'وبلاگ', 'nav.contact': 'تماس',

    'about.title': 'درباره من',
    'hero.status': 'آماده‌ی همکاری تمام‌وقت و پروژه‌ای',
    'about.p1': 'مهندس نرم‌افزار با بیش از ۳ سال تجربه در ساخت محصولات موبایل که حالا روی عرضه‌ی قابلیت‌های مبتنی بر هوش مصنوعی تمرکز دارد. برای اپلیکیشن‌های چندپلتفرمی با Flutter و Dart کار می‌کنم و مدل‌های یادگیری عمیق را با Python آموزش می‌دهم و مستقر می‌کنم. به معماری تمیز، مدیریت state و اپ‌هایی اهمیت می‌دهم که روی گوشی‌های میان‌رده هم روان بمانند. بیشتر از همه به پژوهش و کاوش در پروژه‌های هوش مصنوعی و یادگیری چیزهای تازه در این حوزه علاقه دارم.',
    'about.p2': 'برای موقعیت‌های تمام‌وقت و چند پروژه‌ی فریلنسی منتخب آماده‌ام. اگر ایده‌ای دارید که به یک اپ موبایل یا یک پژوهش یا پروژه‌ی هوش مصنوعی نیاز دارد، برای کمک آماده‌ام؛ پس حرف بزنیم.',
    'stat1': 'سال تجربه', 'stat2': 'پروژه‌ی انجام‌شده', 'stat3': 'گواهینامه', 'stat4': 'مدارک',
    'doing.title': 'کارهایی که انجام می‌دهم',
    'svc1.t': 'اپلیکیشن موبایل', 'svc1.d': 'اپلیکیشن‌های چندپلتفرمی و اندروید با Flutter، با تمرکز بر کارایی و جزئیات.',
    'svc2.t': 'هوش مصنوعی و یادگیری عمیق', 'svc2.d': 'دستیارهای مبتنی بر LLM، بینایی ماشین و قابلیت‌های پیشنهاددهی، از آموزش تا استقرار.',
    'svc3.t': 'بک‌اند و اتوماسیون', 'svc3.d': 'بک‌اند با Firebase و PocketBase، و خودکارسازی ثبت‌نام، پرداخت و کارهای روزمره.',
    'skills.title': 'مهارت‌ها', 'skills.g1': 'موبایل', 'skills.g2': 'هوش مصنوعی', 'skills.g3': 'ابزارها',
    'certs.title': 'گواهینامه‌ها',
    'cert1.t': 'یادگیری عمیق', 'cert2.t': 'Flutter و Dart پیشرفته', 'cert3.t': 'یادگیری ماشین', 'cert4.t': 'تحلیل داده',
    'cert.mft': 'آکادمی MFT Plus', 'cert.self': 'خودآموخته',

    'res.title': 'رزومه', 'res.cv': 'دانلود رزومه', 'exp.title': 'تجربه‌ی کاری', 'edu.title': 'تحصیلات',
    'exp1.t': 'توسعه‌دهنده هوش مصنوعی', 'exp1.c': 'MFT Plus',
    'exp1.b1': 'تحلیل و آماده‌سازی داده در حوزه‌های مختلف برای آموزش مدل‌ها.',
    'exp1.b2': 'طراحی اپلیکیشن موبایل برای پروژه‌ی تشخیص قرص (در نمونه‌کارها ببینید).',
    'exp1.b3': 'یادگیری و به‌کارگیری یادگیری ماشین و یادگیری عمیق در پروژه‌های واقعی.',
    'exp2.t': 'توسعه‌دهنده اپ اندروید و وب', 'exp2.c': 'آکادمی وحید ایزدفر',
    'exp2.b1': 'ساخت اپ‌های اندروید و وب برای آکادمی.',
    'exp2.b2': 'خودکارسازی ثبت‌نام و پرداخت.',
    'exp2.b3': 'تطبیق ساختار آکادمی با پلتفرم و ساخت بک‌اند با PocketBase.',
    'exp3.t': 'مدرس پایتون', 'exp3.c': 'دبیرستان توحید',
    'exp3.b1': 'آموزش مبانی و مباحث پیشرفته‌ی Python به دانش‌آموزان دبیرستان.',
    // 'edu1.d': 'کارشناسی ارشد هوش مصنوعی', 'edu1.s': 'مؤسسه‌ی فناوری MFT Plus',
    'edu2.d': 'کاردانی نرم‌افزار کامپیوتر', 'edu2.s': 'دانشگاه بهشتی کرج',
    'edu3.d': 'دیپلم شبکه و نرم‌افزار', 'edu3.s': 'دبیرستان توحید',

    'port.title': 'نمونه‌کارها', 'view': 'مشاهده‌ی جزئیات',
    'f.all': 'همه', 'cat.apps': 'اپلیکیشن‌ها', 'cat.ai': 'هوش مصنوعی', 'cat.web': 'وب',
    'pg.prev': 'قبلی', 'pg.next': 'بعدی',
    'p1.t': 'اپلیکیشن‌های چت', 'p1.d': 'اپلیکیشن پیام‌رسان بلادرنگ با گفت‌وگوی خصوصی و گروهی، اشتراک رسانه و اعلان پوش. با Flutter و Firebase روی ساختار تمیز feature-first ساخته شده است.',
    'p2.t': 'اپلیکیشن تشخیص قرص', 'p2.d': 'اپلیکیشن موبایلی که قرص‌ها را از دوربین تشخیص می‌دهد و هر کدام را برچسب می‌زند. در دوره‌ی هوش مصنوعی MFT Plus ساخته شد: یک مدل یادگیری ماشین مبتنی بر Cascade Classifier پشت رابط Flutter.',
    'p3.t': 'اپلیکیشن یادداشت', 'p3.d': 'اپلیکیشن سریع یادداشت‌برداری با پشتیبانی آفلاین و آنلاین، همراه با جست‌وجو و چک‌لیست. تمرکز روی رابط ساده و انیمیشن‌های روان.',
    'p4.t': 'ModelLab', 'p4.d': 'پلتفرم وب زیبا و ساده برای تست و ارزیابی مدل‌های Torch و TensorFlow شما، ساخته‌شده با Streamlit. متن‌باز است و کاملاً قابل سفارشی‌سازی.',
    'p5.t': 'پلتفرم آکادمی وحید ایزدفر', 'p5.d': 'پلتفرم اندروید و وب برای آکادمی، با ثبت‌نام و پرداخت خودکار روی بک‌اند PocketBase.',
    'modal.stack': 'فناوری‌ها', 'modal.close': 'بستن', 'modal.open': 'باز کردن پروژه', 'modal.github': 'بیشتر در گیت‌هاب',

    'blog.title': 'وبلاگ', 'blog.tag': 'وبلاگ',
    'post1.t': 'Flutter یا Kotlin Multiplatform؟ چطور در ۲۰۲۶ انتخاب می‌کنم',
    'post1.d': 'راهنمای عملی انتخاب استک چندپلتفرمی بر اساس اندازه‌ی تیم، نیاز عملکردی و نگهداری بلندمدت.',
    'post2.t': 'اجرای مدل‌های زبانی کوچک روی گوشی',
    'post2.d': 'چه چیزی جواب می‌دهد، چه چیزی نه، و وقتی استنتاج را از ابر به اپ Flutter می‌آورید چه هزینه‌ای دارد.',

    'contact.title': 'تماس',
    'contact.lead': 'موقعیت شغلی یا پروژه‌ای در ذهن دارید؟ پیام بگذارید یا مستقیم با من تماس بگیرید. معمولاً ظرف یک روز پاسخ می‌دهم.',
    'copy.email': 'کپی ایمیل',
    'form.title': 'ارسال پیام', 'form.send': 'ارسال پیام', 'form.note': 'بدون اسپم. پیام شما مستقیم به ایمیل من می‌رسد.',
    'lb.name': 'نام و نام خانوادگی', 'lb.email': 'آدرس ایمیل', 'lb.subject': 'موضوع', 'lb.message': 'پیام',
    'ph.name': 'نام شما', 'ph.email': 'you@company.com', 'ph.subject': 'فرصت شغلی', 'ph.message': 'درباره‌ی موقعیت یا پروژه بنویسید…',
    'map.title': 'موقعیت', 'map.open': 'باز کردن در Google Maps', 'map.load': 'بارگذاری نقشه‌ی تعاملی',
    'toast.ok': 'پیام ارسال شد. ممنون!',
    'toast.mailto': 'در حال باز کردن برنامه‌ی ایمیل…',
    'toast.err': 'ارسال پیام انجام نشد. دوباره تلاش کنید یا مستقیم ایمیل بزنید.',
    'toast.invalid': 'لطفاً همه‌ی فیلدها را درست پر کنید.',
    'toast.copied': 'ایمیل کپی شد',
    'theme.toLight': 'تغییر به تم روشن', 'theme.toDark': 'تغییر به تم تاریک',
    // 'foot.built': 'ساخته‌شده با HTML، CSS و JS ساده',

    'roles': ['توسعه‌دهنده Flutter', 'مهندس هوش مصنوعی', 'توسعه‌دهنده اندروید'],
    'dur.y': 'سال', 'dur.m': 'ماه', 'dur.and': ' و ', 'present': 'اکنون'
  };
  var EN_EXTRA = {
    'btn.hide': 'Hide Contacts',
    'copy.email': 'Copy email',
    'modal.close': 'Close',
    'toast.ok': 'Message sent. Thank you!',
    'toast.mailto': 'Opening your email app…',
    'toast.err': "Couldn't send the message. Please try again or email me directly.",
    'toast.invalid': 'Please fill in every field correctly.',
    'toast.copied': 'Email copied',
    'theme.toLight': 'Switch to light theme', 'theme.toDark': 'Switch to dark theme',
    'roles': ['Flutter Developer', 'AI Engineer', 'Android Developer'],
    'dur.y': 'yr', 'dur.m': 'mo', 'dur.and': ' ', 'present': 'Present'
  };
  var EN = {};   // filled from the HTML on first run

  /* 3. Helpers ------------------------------------------------------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = CONFIG.defaultLang;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function t(key) { return (lang === 'fa' ? FA[key] : (EN[key] !== undefined ? EN[key] : EN_EXTRA[key])); }
  function nf(n) { return lang === 'fa' ? Number(n).toLocaleString('fa-IR', { useGrouping: false }) : String(n); }
  // Persian uses the Jalali (Shamsi) calendar, English the Gregorian one
  function loc() { return lang === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US'; }
  function mkDate(str) {
    var p = str.split('-').map(Number);
    return new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 15, 12));   // a month without a day = mid-month, so the Jalali month is the one most of it falls in
  }
  function fmtDate(str, kind) {
    var o = kind === 'day' ? { month: lang === 'fa' ? 'long' : 'short', day: lang === 'fa' ? 'numeric' : '2-digit', year: 'numeric' }
                           : { month: lang === 'fa' ? 'long' : 'short', year: 'numeric' };
    o.timeZone = 'UTC';
    var f = new Intl.DateTimeFormat(loc(), o);
    if (lang !== 'fa') return f.format(mkDate(str));
    // Persian reads "day month year" / "month year"; put the parts in that order ourselves
    var pt = {}; f.formatToParts(mkDate(str)).forEach(function (x) { pt[x.type] = x.value; });
    return [pt.day, pt.month, pt.year].filter(Boolean).join(' ');
  }
  function fmtYear(y) {   // a bare year ("2025"): in Persian it becomes the Jalali year that mid-year falls in
    return new Intl.DateTimeFormat(loc(), { year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(Number(y), 6, 1, 12))).replace(/[^\d\u06F0-\u06F9]/g, '');
  }
  function monthsBetween(a, b) {   // inclusive of both months
    var x = mkDate(a), y = b === 'present' ? new Date() : mkDate(b);
    return (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + (y.getUTCMonth() - x.getUTCMonth()) + 1;
  }

  /* 4. Language ------------------------------------------------------------- */
  function captureEnglish() {
    $$('[data-i18n]').forEach(function (el) { var k = el.dataset.i18n; if (EN[k] === undefined) EN[k] = el.textContent.trim(); });
    $$('[data-i18n-ph]').forEach(function (el) { var k = el.dataset.i18nPh; if (EN[k] === undefined) EN[k] = el.getAttribute('placeholder'); });
    $$('[data-i18n-aria]').forEach(function (el) { var k = el.dataset.i18nAria; if (EN[k] === undefined) EN[k] = el.getAttribute('aria-label'); });
    EN['meta.title'] = document.title;
    EN['btn.show'] = EN['btn.show'] || 'Show Contacts';
  }
  function formatDynamic() {
    $$('[data-date]').forEach(function (el) { el.textContent = fmtDate(el.dataset.date, el.dataset.fmt); });
    $$('.timeline-period').forEach(function (el) {
      var s = el.dataset.start, e = el.dataset.end;
      var a = s.length === 4 ? fmtYear(s) : fmtDate(s), b = e === 'present' ? t('present') : (e.length === 4 ? fmtYear(e) : fmtDate(e));
      el.textContent = a + ' — ' + b;
    });
    $$('.timeline-dur').forEach(function (el) {
      var m = monthsBetween(el.dataset.durStart, el.dataset.durEnd), y = Math.floor(m / 12), r = m % 12, out = [];
      if (y) out.push(nf(y) + ' ' + t('dur.y'));
      if (r) out.push(nf(r) + ' ' + t('dur.m'));
      el.textContent = out.join(t('dur.and'));
    });
    $$('[data-year]').forEach(function (el) { el.textContent = new Intl.DateTimeFormat(loc(), { year: 'numeric' }).format(new Date()).replace(/[^\d\u06F0-\u06F9]/g, ''); });
  }
  function updateCvLinks() {
    var file = CONFIG.cv[lang] || CONFIG.cv.en;
    $$('[data-cv]').forEach(function (a) {
      a.href = file;
      a.setAttribute('download', file.split('/').pop());
    });
  }
  function setLang(next) {
    lang = next;
    var html = document.documentElement;
    html.lang = lang; html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.dataset.i18n);
      if (v !== undefined) el.textContent = v;
    });
    $$('[data-i18n-ph]').forEach(function (el) { var v = t(el.dataset.i18nPh); if (v !== undefined) el.setAttribute('placeholder', v); });
    $$('[data-i18n-aria]').forEach(function (el) { var v = t(el.dataset.i18nAria); if (v !== undefined) { el.setAttribute('aria-label', v); el.title = v; } });
    $$('[data-lang-opt]').forEach(function (el) { el.classList.toggle('is-on', el.dataset.langOpt === lang); });
    document.title = t('meta.title');
    var sb = $('[data-sidebar]'), btnLabel = $('[data-sidebar-btn] span');
    if (btnLabel) btnLabel.textContent = t(sb && sb.classList.contains('active') ? 'btn.hide' : 'btn.show');
    var sw = $('[data-lang-btn]');
    if (sw) { sw.dataset.lang = lang; sw.setAttribute('aria-checked', lang === 'fa' ? 'true' : 'false'); }
    updateThemeLabel();
    updateCvLinks();
    formatDynamic();
    renderStats(1);
    updateClock();
    startTypewriter();
    store('lang', lang);
    document.dispatchEvent(new Event('langchange'));
  }
  function initLang() {
    captureEnglish();
    var saved = store('lang');
    setLang(saved === 'fa' || saved === 'en' ? saved : CONFIG.defaultLang);
    var btn = $('[data-lang-btn]');
    if (btn) btn.addEventListener('click', function () { setLang(lang === 'fa' ? 'en' : 'fa'); });
  }

  /* 5. Theme (dark / light) ------------------------------------------------- */
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function updateThemeLabel() {
    var b = $('[data-theme-btn]'); if (!b) return;
    var label = t(currentTheme() === 'light' ? 'theme.toDark' : 'theme.toLight');
    b.setAttribute('aria-label', label); b.title = label;
  }
  function applyTheme(next, persist) {
    document.documentElement.setAttribute('data-theme', next);
    var m = $('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'light' ? '#f2f0e9' : '#060a0f');
    if (persist) store('theme', next);
    updateThemeLabel();
  }
  function initTheme() {
    var b = $('[data-theme-btn]'); if (!b) return;
    applyTheme(currentTheme(), false);
    b.addEventListener('click', function () {
      var next = currentTheme() === 'light' ? 'dark' : 'light';
      if (document.startViewTransition && !reduceMotion) document.startViewTransition(function () { applyTheme(next, true); });
      else applyTheme(next, true);
    });
  }

  /* 6. Navigation (tabs + hash) --------------------------------------------- */
  // The list of pages comes from the HTML, so removing/adding a page (e.g. the Blog) needs no change here.
  var PAGES = [];
  function showPage(name, push) {
    if (PAGES.indexOf(name) < 0) name = 'about';
    $$('.article').forEach(function (a) { a.classList.toggle('active', a.dataset.page === name); });
    $$('[data-nav]').forEach(function (b) {
      var on = b.dataset.nav === name;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (push && location.hash !== '#' + name) { try { history.pushState(null, '', '#' + name); } catch (e) { location.hash = name; } }
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (name === 'about') animateStats();
  }
  function initNav() {
    PAGES = $$('.article').map(function (a) { return a.dataset.page; });
    $$('[data-nav]').forEach(function (b) { b.addEventListener('click', function () { showPage(b.dataset.nav, true); }); });
    $$('[data-goto]').forEach(function (b) { b.addEventListener('click', function () { showPage(b.dataset.goto, true); }); });
    var fromHash = function () { showPage((location.hash || '').replace('#', ''), false); };
    window.addEventListener('popstate', fromHash);
    window.addEventListener('hashchange', fromHash);
    if (location.hash) fromHash();
    $$('.navbar-list li').forEach(function (li, i) { li.style.setProperty('--n', i); });
    $$('[data-stagger]').forEach(function (list) { Array.prototype.forEach.call(list.children, function (c, i) { c.style.setProperty('--i', i); }); });
  }

  /* 7. Sidebar toggle (mobile) ------------------------------------------------ */
  function initSidebar() {
    var sb = $('[data-sidebar]'), btn = $('[data-sidebar-btn]');
    if (!sb || !btn) return;
    btn.addEventListener('click', function () {
      var open = sb.classList.toggle('active');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      $('span', btn).textContent = t(open ? 'btn.hide' : 'btn.show');
    });
  }

  /* 8. Typewriter in the title pill -------------------------------------------- */
  var twTimer = null;
  function startTypewriter() {
    var el = $('#role-text'); if (!el) return;
    clearTimeout(twTimer);
    var roles = t('roles'), ri = 0, ci = 0, del = false;
    if (reduceMotion) { el.textContent = roles[0]; return; }
    (function tick() {
      var word = Array.from(roles[ri]), delay;
      if (!del) {
        ci++; el.textContent = word.slice(0, ci).join('');
        if (ci === word.length) { del = true; delay = 1800; } else delay = 85;
      } else {
        ci--; el.textContent = word.slice(0, ci).join('');
        if (ci === 0) { del = false; ri = (ri + 1) % roles.length; delay = 350; } else delay = 38;
      }
      twTimer = setTimeout(tick, delay);
    })();
  }

  /* 9. Local time + animated counters --------------------------------------------- */
  function updateClock() {
    var els = $$('[data-clock]'); if (!els.length) return;
    var txt = '';
    try { txt = new Intl.DateTimeFormat(loc(), { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: CONFIG.timeZone }).format(new Date()); } catch (e) {}
    els.forEach(function (el) { el.textContent = txt; el.title = CONFIG.timeZone; });
  }
  var statRaf = 0;
  function renderStats(p) {
    $$('.stat-num[data-count]').forEach(function (el) {
      var v = Math.round(Number(el.dataset.count) * p);
      el.textContent = nf(v) + (p >= 1 ? (el.dataset.suffix || '') : '');
    });
  }
  function animateStats() {
    cancelAnimationFrame(statRaf);
    if (reduceMotion) { renderStats(1); return; }
    var t0 = performance.now(), dur = 1100;
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      renderStats(e);
      if (p < 1) statRaf = requestAnimationFrame(step);
    })(t0);
  }

  /* 10. Projects: filter + pagination + details modal ----------------------------------- */
  function initProjects() {
    var items = $$('.project-item'), btns = $$('.filter-btn'), pg = $('[data-pagination]');
    if (!items.length) return;
    var prev = $('[data-pg="prev"]'), next = $('[data-pg="next"]'), count = $('[data-pg-count]');
    var PER = 9, page = 1, filter = 'all';
    function render(animate) {
      var list = items.filter(function (it) { return filter === 'all' || it.dataset.category === filter; });
      var pages = Math.max(1, Math.ceil(list.length / PER));
      page = Math.min(page, pages);
      items.forEach(function (it) { it.hidden = true; it.classList.remove('pop'); });
      list.slice((page - 1) * PER, page * PER).forEach(function (it, i) {
        it.hidden = false;
        if (animate) { it.style.setProperty('--i', i); void it.offsetWidth; it.classList.add('pop'); }
      });
      pg.hidden = pages <= 1;
      prev.disabled = page <= 1; next.disabled = page >= pages;
      count.textContent = nf(page) + ' / ' + nf(pages);
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.dataset.filter; page = 1;
        btns.forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        render(true);
      });
    });
    prev.addEventListener('click', function () { page--; render(true); });
    next.addEventListener('click', function () { page++; render(true); });
    document.addEventListener('langchange', function () { render(false); });
    render(false);
  }

  function initModal() {
    var dlg = $('[data-modal]'); if (!dlg) return;
    var img = $('[data-modal-img]', dlg), cat = $('[data-modal-cat]', dlg), ttl = $('[data-modal-title]', dlg),
        desc = $('[data-modal-desc]', dlg), tags = $('[data-modal-tags]', dlg), link = $('[data-modal-link]', dlg);
    function open(card) {
      img.src = $('img', card).getAttribute('src');
      cat.textContent = $('.project-category', card).textContent;
      ttl.textContent = $('.project-title', card).textContent;
      desc.textContent = $('.project-desc', card).textContent;
      tags.innerHTML = $('.tags', card).innerHTML;
      var url = card.getAttribute('data-link');          // optional: add data-link="https://..." to a project card
      link.hidden = !url; if (url) link.href = url;
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    }
    function close() { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); }
    $$('[data-project]').forEach(function (c) {
      c.addEventListener('click', function (e) { e.preventDefault(); open(c); });
    });
    $$('[data-modal-close]', dlg).forEach(function (b) { b.addEventListener('click', close); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });   // click on the backdrop
  }

  /* 11. Card spotlight (follows the cursor) ------------------------------------------------- */
  function initSpotlight() {
    if (!window.matchMedia || !window.matchMedia('(hover:hover)').matches) return;
    var raf = 0, ev = null;
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.glow-card');
      if (!card) return;
      ev = { card: card, x: e.clientX, y: e.clientY };
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = ev.card.getBoundingClientRect();
        ev.card.style.setProperty('--mx', (ev.x - r.left) + 'px');
        ev.card.style.setProperty('--my', (ev.y - r.top) + 'px');
      });
    }, { passive: true });
  }

  /* 12. Copy email ----------------------------------------------------------------------------- */
  var toastTimer = null;
  function toast(key, isErr) {
    var el = $('[data-toast]'); if (!el) return;
    $('[data-toast-text]', el).textContent = t(key);
    el.classList.toggle('is-error', !!isErr);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); }
      document.body.removeChild(ta);
    });
  }
  function initCopy() {
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        copyText(b.dataset.copy).then(function () {
          toast('toast.copied');
          b.classList.add('done'); setTimeout(function () { b.classList.remove('done'); }, 1600);
        }).catch(function () { location.href = 'mailto:' + b.dataset.copy; });
      });
    });
  }

  /* 13. Map (loads Google Maps only after a click) ------------------------------------------------ */
  function initMap() {
    var box = $('[data-mapbox]'), btn = $('[data-map-load]');
    if (!box || !btn) return;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.mapQuery) + '&z=11&output=embed';
      f.loading = 'lazy'; f.title = 'Map'; f.referrerPolicy = 'no-referrer-when-downgrade';
      box.appendChild(f); box.classList.add('is-live');
    });
  }

  /* 14. Contact form ---------------------------------------------------------------------------------- */
  function initForm() {
    var form = $('[data-form]'), btn = $('[data-form-btn]');
    if (!form || !btn) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');                 // shows red borders on the empty / wrong fields
        var bad = $(':invalid', form); if (bad) bad.focus();
        toast('toast.invalid', true);
        return;
      }
      var d = new FormData(form);
      if (d.get('botcheck')) return;                         // bots fill the hidden field
      if (CONFIG.web3formsKey) {
        btn.disabled = true;
        d.append('access_key', CONFIG.web3formsKey);
        fetch('https://api.web3forms.com/submit', { method: 'POST', body: d })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j.success) { toast('toast.ok'); form.reset(); form.classList.remove('was-validated'); } else { toast('toast.err', true); } })
          .catch(function () { toast('toast.err', true); })
          .then(function () { btn.disabled = false; });
      } else {
        var body = d.get('message') + '\n\n' + d.get('name') + ' <' + d.get('email') + '>';
        location.href = 'mailto:' + CONFIG.toEmail + '?subject=' + encodeURIComponent(d.get('subject')) + '&body=' + encodeURIComponent(body);
        toast('toast.mailto');
      }
    });
  }

  /* 15. Boot -------------------------------------------------------------------------------------------- */
  function boot() {
    initLang();
    initTheme();
    initNav();
    initSidebar();
    initProjects();
    initModal();
    initSpotlight();
    initCopy();
    initMap();
    initForm();
    setInterval(updateClock, 30000);
    var active = $('.article.active');
    if (active && active.dataset.page === 'about') animateStats();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
