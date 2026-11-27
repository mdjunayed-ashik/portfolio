(function () {
  var S = window.SITE, P = S.person, C = S.contact, doc = document, root = doc.documentElement;
  root.classList.add('js');
  var $ = function (s) { return doc.querySelector(s); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var I = {
    office: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    research: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    python: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    marketing: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
    assistant: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    canva: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    volunteer: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    team: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    data: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    freelance: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    code: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    up: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.2" y1="4.2" x2="5.6" y2="5.6"/><line x1="18.4" y1="18.4" x2="19.8" y2="19.8"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.2" y1="19.8" x2="5.6" y2="18.4"/><line x1="18.4" y1="5.6" x2="19.8" y2="4.2"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
  };
  I.report = I.office; I.social = I.globe;
  var ic = function (n, s) { s = s || 22; return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || I.globe) + '</svg>'; };
  var ul = function (a) { return a && a.length ? '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; };
  var chips = function (a) { return a && a.length ? '<div class="chips">' + a.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div>' : ''; };
  var title = function (t, lead) { return '<h2 class="h2 disp rv">' + esc(t) + '</h2>' + (lead ? '<p class="lead rv">' + esc(lead) + '</p>' : ''); };
  var empty = function (t) { return '<div class="empty">' + esc(t) + '</div>'; };
  var thumb = function (img, alt, t) { return '<div class="thumb">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(alt) + '" loading="lazy">' : '<span>' + esc((t || '').split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('')) + '</span>') + '</div>'; };

  /* head + hero */
  doc.title = P.fullName + ' | ' + P.department.split(' ').map(function (w) { return w[0]; }).join('') + ', ' + P.university;
  $('#h-greet').textContent = P.greeting; $('#h-n1').textContent = P.nameLine1; $('#h-n2').textContent = P.nameLine2;
  $('#h-dept').textContent = P.department; $('#h-uni').textContent = P.university; $('#h-tag').textContent = P.tagline;
  $('#h-word').textContent = P.bigWord; $('#h-img').alt = P.photoAlt; $('#h-cv').href = P.cv;

  $('#brand').innerHTML = esc(P.brand.split(' ').slice(0, -1).join(' ')) + ' <span class="red">' + esc(P.brand.split(' ').slice(-1)[0]) + '</span>';
  var roles = P.roles || [], rb = $('#h-role'), rp = $('.roles');
  if (!roles.length) rp.hidden = true; else {
    $('#h-rolep').textContent = (P.rolePrefix || '') + ' '; rp.setAttribute('aria-label', (P.rolePrefix || '') + ' ' + roles.join(', '));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { rb.textContent = roles.join(' | '); $('.caret').hidden = true; }
    else { var ri = 0, ci = 0, dl = false; (function tick() { var w = roles[ri], d = dl ? 35 : 70; ci += dl ? -1 : 1; rb.textContent = w.slice(0, ci); if (!dl && ci === w.length) { dl = true; d = 1400; } else if (dl && ci === 0) { dl = false; ri = (ri + 1) % roles.length; d = 350; } setTimeout(tick, d); })(); }
  }

  /* nav + footer */
  var links = S.nav.map(function (n) { return '<a href="#' + n[0] + '">' + esc(n[1]) + '</a>'; }).join('');
  $('#menu').innerHTML = links;
  var soc = '<div class="socials">' + C.socials.map(function (s) { return '<a class="so" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '">' + ic(s.icon, 20) + '</a>'; }).join('') + '</div>';
  $('#footer').innerHTML = '<div class="ft"><div><p class="disp" style="font-size:1.6rem">' + esc(P.nameLine1 + ' ' + P.nameLine2) + '</p><p class="note">' + esc(P.tagline) + '</p></div><nav aria-label="Footer">' + links + '</nav>' + soc + '</div><div class="copy"><span>&copy; ' + new Date().getFullYear() + ' ' + esc(P.fullName) + '. All rights reserved.</span><span>' + esc(S.footer.credit) + '</span></div>';

  /* highlights: numbers + featured research */
  var cnt = { '@certificates': S.achievements.items.length, '@research': S.research.length, '@languages': S.about.languages.length };
  var feat = S.research.filter(function (r) { return r.featured; })[0];
  $('#hl-box').innerHTML = '<div class="stats rv">' + (S.stats || []).map(function (s) { return '<div class="stat"><b>' + esc(cnt[s.value] !== undefined ? cnt[s.value] : s.value) + '</b><span>' + esc(s.label) + '</span></div>'; }).join('') + '</div>' +
    (feat ? '<article class="card feat rv"><div><h4 style="margin:0">Featured research</h4><h3 style="margin-top:6px">' + esc(feat.title) + '</h3><p>' + esc(feat.conference) + '</p>' + (feat.status ? '<p class="red" style="font-weight:700">' + esc(feat.status) + '</p>' : '') + '</div><div class="row"><a class="btn sm" href="#research">See research</a>' + (feat.certificate ? '<button class="btn sm ghost" data-img="' + esc(feat.certificate) + '" data-title="' + esc(feat.title) + '">View certificate</button>' : '') + '</div></article>' : '');

  /* about */
  var A = S.about;
  $('#about-box').innerHTML = title(A.title) + '<div class="about"><div class="rv">' + A.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div class="side rv"><div class="card"><h3>Main interests</h3>' + chips(A.highlights) + '</div><div class="card"><h3>Career goal</h3><p style="color:var(--mu);font-size:.95rem">' + esc(A.careerGoal) + '</p></div><div class="card"><h3>Languages</h3>' + ul(A.languages.map(function (l) { return l[0] + ': ' + l[1]; })) + '</div></div></div>';

  /* skills */
  var cards = function (a) { return '<div class="grid">' + a.map(function (s) { return '<div class="card sk rv"><span class="ibox">' + ic(s.icon) + '</span><b>' + esc(s.title) + '</b></div>'; }).join('') + '</div>'; };
  $('#skills-box').innerHTML = title('My Skills') + cards(S.skills) + '<h3 class="sub rv">My Interests</h3>' + cards(S.interests);

  /* projects */
  $('#projects-box').innerHTML = title('My Projects') + '<div class="pgrid">' + (S.projects.length ? S.projects.map(function (p, i) {
    return '<article class="card pc rv">' + thumb(p.image, p.title + ' screenshot', p.title) + '<div class="pb"><h3>' + esc(p.title) + '</h3><p>' + esc(p.description) + '</p>' + chips(p.tech) + '<div class="row"><button class="btn sm" data-proj="' + i + '">View details</button>' + (p.github ? '<a class="btn sm ghost" target="_blank" rel="noopener" href="' + esc(p.github) + '">GitHub</a>' : '') + (p.demo ? '<a class="btn sm ghost" target="_blank" rel="noopener" href="' + esc(p.demo) + '">Live demo</a>' : '') + '</div></div></article>';
  }).join('') : empty('Projects coming soon.')) + '</div>';

  /* research */
  $('#research-box').innerHTML = title('Research & Publications') + (S.research.length ? S.research.map(function (r) {
    var rows = [['Topic', r.topic], ['Authors', r.authors], ['Conference', r.conference], ['My contribution', r.contribution], ['Status', r.status]].filter(function (x) { return x[1]; }).map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('');
    return '<article class="pub rv"><div class="yr">' + esc(r.year) + '</div><div><h3>' + esc(r.title) + '</h3><dl>' + rows + (r.link ? '<dt>Paper / DOI</dt><dd><a href="' + esc(r.link) + '" target="_blank" rel="noopener">Open paper</a></dd>' : '') + '</dl></div></article>';
  }).join('') : empty('Research and publications coming soon.'));

  /* experience */
  var blk = function (t, a, c) { return a && a.length ? '<h4>' + t + '</h4>' + (c ? chips(a) : ul(a)) : ''; };
  $('#exp-box').innerHTML = title('Experience & Leadership') + '<div class="tl">' + S.experience.map(function (e) {
    return '<article class="tl-item rv"><div class="card"><div class="tl-head"><h3>' + esc(e.role) + '</h3>' + (e.duration ? '<span class="dur">' + esc(e.duration) + '</span>' : '') + '</div><p class="org">' + esc(e.organization) + '</p>' + blk('Responsibilities', e.responsibilities) + blk('Tasks performed', e.tasks) + blk('Skills gained', e.skills, 1) + blk('Key learning outcomes', e.outcomes) + '</div></article>';
  }).join('') + '</div><h3 class="sub rv">Leadership & Extracurricular Activities</h3><div class="grid">' + (S.leadership.length ? S.leadership.map(function (l) {
    return '<div class="card lead-item rv"><h3>' + esc(l.name) + '</h3><p>' + esc([l.role, l.period].filter(Boolean).join(' | ')) + '</p><p>' + esc(l.description) + '</p></div>';
  }).join('') : empty('Leadership and extracurricular activities will appear here.')) + '</div>';

  /* achievements */
  var AC = S.achievements, cur = 'All';
  var achBox = $('#ach-box');
  achBox.innerHTML = title('Achievements & Certifications') + '<div class="filters" id="filters"></div><div class="grid" id="certs"></div>';
  function drawCerts() {
    $('#filters').innerHTML = ['All'].concat(AC.categories).map(function (c) { return '<button class="fl" aria-pressed="' + (c === cur) + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
    var items = AC.items.map(function (x, i) { x._i = i; return x; }).filter(function (x) { return cur === 'All' || x.category === cur; });
    $('#certs').innerHTML = items.length ? items.map(function (x) {
      return '<article class="card cert"><button data-cert="' + x._i + '" aria-label="Open ' + esc(x.title) + '">' + thumb(x.image, x.title, x.title) + '</button><div class="pb"><h3>' + esc(x.title) + '</h3><p>' + esc([x.issuer, x.date].filter(Boolean).join(' | ')) + '</p>' + (x.link ? '<div class="row"><a class="btn sm ghost" href="' + esc(x.link) + '" target="_blank" rel="noopener">Verify</a></div>' : '') + '</div></article>';
    }).join('') : empty(cur === 'All' ? 'Certificates and achievements coming soon.' : 'Nothing in ' + cur + ' yet.');
  }
  drawCerts();

  /* education */
  $('#edu-box').innerHTML = title('Education') + '<div class="edu">' + S.education.map(function (e) {
    return '<article class="card rv' + (e.main ? ' main' : '') + '"><div class="when">' + esc(e.period) + '</div><div><h3>' + esc(e.degree) + '</h3><p>' + esc(e.institution) + '</p>' + ul(e.lines) + '</div></article>';
  }).join('') + '</div>';

  /* contact */
  $('#contact-box').innerHTML = '<div class="contact"><div class="rv"><h2 class="big disp">' + esc(C.headline) + '</h2><a class="cl" href="mailto:' + esc(C.email) + '"><span class="ibox">' + ic('mail') + '</span>' + esc(C.email) + '</a><a class="cl" href="tel:' + esc(C.phone) + '"><span class="ibox">' + ic('phone') + '</span>' + esc(C.phone) + '</a><div class="cl"><span class="ibox">' + ic('pin') + '</span>' + esc(C.location) + '</div>' + soc + '</div>' +
    '<form class="card rv" id="form"><label for="f-n">Your name</label><input id="f-n" required autocomplete="name"><label for="f-e">Your email</label><input id="f-e" type="email" required autocomplete="email"><label for="f-m">Message</label><textarea id="f-m" rows="5" required></textarea><button class="btn" type="submit">Open in my email app</button><p class="note">This site has no server, so the button opens your email app with the message ready to send.</p></form></div>';
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var b = 'From: ' + $('#f-n').value + ' (' + $('#f-e').value + ')\n\n' + $('#f-m').value;
    location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Portfolio message from ' + $('#f-n').value) + '&body=' + encodeURIComponent(b);
  });

  /* modal */
  var modal = $('#modal'), body = $('#modal-body');
  function openModal(h) { body.innerHTML = h; if (modal.showModal) modal.showModal(); else modal.setAttribute('open', ''); }
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
  $('#modal-x').addEventListener('click', function () { modal.close(); });
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-proj],[data-cert],[data-cat],[data-img]'); if (!t) return;
    if (t.dataset.img) { openModal('<h3>' + esc(t.dataset.title) + '</h3><img src="' + esc(t.dataset.img) + '" alt="Certificate of presentation">'); return; }
    if (t.dataset.cat) { cur = t.dataset.cat; drawCerts(); return; }
    if (t.dataset.proj) { var p = S.projects[t.dataset.proj]; openModal('<h3>' + esc(p.title) + '</h3><p>' + esc(p.details || p.description) + '</p>' + chips(p.tech)); return; }
    var c = AC.items[t.dataset.cert]; openModal('<h3>' + esc(c.title) + '</h3><p>' + esc([c.issuer, c.date].filter(Boolean).join(' | ')) + '</p>' + (c.image ? '<img src="' + esc(c.image) + '" alt="' + esc('Certificate: ' + c.title) + '">' : ''));
  });

  /* theme */
  var th = $('#theme'), saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  function setTheme(t) { root.dataset.theme = t; th.innerHTML = ic(t === 'dark' ? 'sun' : 'moon', 18); th.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); try { localStorage.setItem('theme', t); } catch (e) {} }
  setTheme(saved === 'light' ? 'light' : 'dark');
  th.addEventListener('click', function () { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); });

  /* mobile menu */
  var burger = $('#burger'), menu = $('#menu');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* back to top, scroll spy, reveal */
  var top = $('#totop'); top.innerHTML = ic('up', 20);
  top.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  addEventListener('scroll', function () { top.classList.toggle('show', scrollY > 700); }, { passive: true });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) menu.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); }); }); }, { rootMargin: '-45% 0px -50% 0px' });
    doc.querySelectorAll('main section').forEach(function (s) { spy.observe(s); });
    var rv = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }); }, { threshold: .12 });
    doc.querySelectorAll('.rv').forEach(function (n) { rv.observe(n); });
  } else doc.querySelectorAll('.rv').forEach(function (n) { n.classList.add('in'); });
})();
