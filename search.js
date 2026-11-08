/* Smart College Information Portal - site-wide search for the static HTML pages. */
(function () {
  let compactFrame = null;
  window.addEventListener('scroll', () => {
    if (compactFrame) return;
    compactFrame = window.requestAnimationFrame(() => {
      document.body.classList.toggle('nav-compact', window.scrollY > 45);
      compactFrame = null;
    });
  }, { passive: true });

  const input = document.getElementById('site-search-input');
  const button = document.querySelector('.site-search-button');
  const results = document.getElementById('site-search-results');
  if (!input || !results) return;

  const pages = [
    ['Home', 'index.html', 'Smart College Information Portal, programs, placements, recruiters, campus and portal navigation'],
    ['Academics & CSE', 'academics.html', 'academic programs, departments, faculty, examination, curriculum, CSE Computer Science Engineering syllabus, subjects and courses'],
    ['CSE Core Syllabus', 'academics.html#cse-core', 'Computer Science and Engineering syllabus syyllbus curriculum data structures algorithms DBMS operating systems computer networks programming'],
    ['CSE AI / ML', 'academics.html#cse-ai', 'Computer Science Engineering Artificial Intelligence Machine Learning program and curriculum'],
    ['CSE Data Science', 'academics.html#cse-ds', 'Computer Science Engineering Data Science program, analytics and curriculum'],
    ['Admissions', 'admissions.html', 'admission process eligibility application payment prospectus B.Tech MBA MCA'],
    ['Campus Facilities', 'campus-life.html', 'labs library computer center hostel sports auditorium cafeteria transport campus facilities'],
    ['Training & Placements', 'placements.html', 'placements recruiters training career guidance placement record packages'],
    ['Notices & Events', 'notices.html', 'announcements examination schedule events campus fest notices'],
    ['Student Services', 'student-services.html', 'student corner digital portals grievance anti-ragging scholarships welfare'],
    ['About Us', 'about.html', 'college profile research innovation IQAC publications dean strategy'],
    ['Contact Us', 'contact.html', 'contact address phone email helplines enquiry']
  ];

  const normalise = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const escapeHtml = (value) => value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

  function currentPageSections() {
    return [...document.querySelectorAll('main section')].map((section) => {
      const heading = section.querySelector('h2, h3');
      if (!heading) return null;
      const title = heading.textContent.trim();
      const text = section.textContent.replace(/\s+/g, ' ').trim();
      const target = section.id ? `${location.pathname.split('/').pop()}#${section.id}` : location.pathname.split('/').pop();
      return [title, target, text];
    }).filter(Boolean);
  }

  function closeResults() {
    results.classList.remove('is-visible');
    input.setAttribute('aria-expanded', 'false');
  }

  function render(query) {
    const cleaned = normalise(query);
    if (!cleaned) { closeResults(); results.innerHTML = ''; return; }
    const terms = cleaned.split(' ');
    const allPages = [...pages, ...currentPageSections()];
    const matches = allPages.map(([title, href, description]) => {
      const haystack = normalise(`${title} ${description}`);
      const score = terms.reduce((total, term) => total + (haystack.includes(term) ? (title.toLowerCase().includes(term) ? 3 : 1) : 0), 0);
      return { title, href, description, score };
    }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).filter((item, index, list) => list.findIndex((other) => other.href === item.href) === index).slice(0, 7);

    results.innerHTML = matches.length ? matches.map((item) => `<a class="search-result" href="${item.href}" role="option"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.description)}</span></a>`).join('') : '<div class="search-empty">No matching portal content found.</div>';
    results.classList.add('is-visible');
    input.setAttribute('aria-expanded', 'true');
  }

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { input.value = ''; closeResults(); }
    if (event.key === 'Enter') {
      const first = results.querySelector('.search-result');
      if (first) window.location.href = first.href;
    }
  });
  button?.addEventListener('click', () => { input.focus(); render(input.value); });
  document.addEventListener('click', (event) => { if (!event.target.closest('.site-search')) closeResults(); });
})();
