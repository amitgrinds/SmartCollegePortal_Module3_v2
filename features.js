/* Progressive enhancements: existing content remains readable without JavaScript. */
(function () {
  const make = (tag, text, cls) => { const el = document.createElement(tag); if (text) el.textContent = text; if (cls) el.className = cls; return el; };
  const status = () => { const p = make('p'); p.setAttribute('role', 'status'); return p; };
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem('scp.' + key)) ?? fallback; } catch { return fallback; } };
  const save = (key, value, output) => { try { localStorage.setItem('scp.' + key, JSON.stringify(value)); return true; } catch { if (output) output.textContent = 'Browser storage is unavailable. Changes last only on this page.'; return false; } };
  function select(label, options, parent) { const wrap = make('label', label); const input = make('select'); for (const [value, text] of options) { const opt = make('option', text); opt.value = value; input.append(opt); } wrap.append(input); parent.append(wrap); return input; }
  function query(label, parent) { const wrap = make('label', label); const input = make('input'); input.type = 'search'; wrap.append(input); parent.append(wrap); return input; }
  function section(id, title) { const s = make('section'); s.id = id; s.append(make('h2', title)); document.querySelector('main').append(s); return s; }

  // Theme preference is shared by all pages on the same browser origin.
  const themeBar = make('div', null, 'feature-toolbar theme-toolbar');
  const theme = select('Appearance', [['light','Light'],['dark','Dark']], themeBar);
  const themeStatus = status(); themeBar.append(themeStatus);
  document.querySelector('main').prepend(themeBar);
  theme.value = read('theme', 'light') === 'dark' ? 'dark' : 'light';
  const applyTheme = () => { document.documentElement.dataset.theme = theme.value; };
  applyTheme(); theme.addEventListener('change', () => { applyTheme(); save('theme', theme.value, themeStatus); });

  const noticeTable = document.querySelector('#announcements table');
  if (noticeTable) {
    const body = noticeTable.tBodies[0]; const rows = [...body.rows];
    const controls = make('div', null, 'feature-toolbar');
    const search = query('Search notices', controls);
    const category = select('Category', [['','All categories'], ...[...new Set(rows.map(r => r.cells[2].textContent.trim()))].map(x => [x,x])], controls);
    const order = select('Order', [['new','Newest first'],['old','Oldest first']], controls);
    const onlySaved = select('Show', [['all','All notices'],['saved','Saved notices']], controls);
    const count = status(); noticeTable.parentElement.before(controls, count);
    const rawSaved = read('notices', []); const saved = new Set(Array.isArray(rawSaved) ? rawSaved.filter(x => typeof x === 'string') : []);
    noticeTable.tHead.rows[0].append(make('th','Bookmark'));
    rows.forEach(row => {
      const id = row.cells[1].textContent.trim(); const button = make('button'); button.type = 'button';
      const update = () => { button.textContent = saved.has(id) ? 'Saved' : 'Save'; button.setAttribute('aria-pressed', String(saved.has(id))); button.setAttribute('aria-label', (saved.has(id) ? 'Unsave ' : 'Save ') + row.cells[3].textContent.trim()); };
      const cell = make('td'); cell.append(button); row.append(cell); update();
      button.addEventListener('click', () => { saved.has(id) ? saved.delete(id) : saved.add(id); update(); render(); save('notices', [...saved], count); });
    });
    function render() {
      let visible = 0;
      const sorted = [...rows].sort((a,b) => (Date.parse(a.cells[0].textContent) - Date.parse(b.cells[0].textContent)) * (order.value === 'new' ? -1 : 1));
      sorted.forEach(row => { row.hidden = !(row.textContent.toLowerCase().includes(search.value.trim().toLowerCase()) && (!category.value || row.cells[2].textContent.trim() === category.value) && (onlySaved.value !== 'saved' || saved.has(row.cells[1].textContent.trim()))); if (!row.hidden) visible++; body.append(row); });
      count.textContent = visible ? `${visible} matching notices` : 'No matching notices. Change your filters.';
    }
    controls.addEventListener('input', render); render();
  }

  if (location.pathname.endsWith('academics.html')) {
    const table = [...document.querySelectorAll('table')].find(t => t.caption?.textContent.includes('Weekly Academic Schedule'));
    if (table) {
      table.closest('section').id = 'interactive-timetable';
      const controls = make('div', null, 'feature-toolbar');
      const branch = select('Branch', [['CSE','CSE - existing sample'],['ECE','ECE - sample unavailable']], controls);
      const day = select('Day', [['','All days'], ...['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(x => [x,x])], controls);
      const todayButton = make('button', 'Today'); todayButton.type = 'button'; controls.append(todayButton);
      const output = status(); table.parentElement.before(controls, output);
      const today = new Intl.DateTimeFormat('en-US',{weekday:'long',timeZone:'Asia/Kolkata'}).format(new Date());
      const rows = [...table.tBodies[0].rows];
      function render() { let visible = 0; rows.forEach(row => { const name = row.cells[0].textContent.trim(); row.hidden = branch.value !== 'CSE' || (day.value && name !== day.value); row.classList.toggle('today-row', name === today); if (!row.hidden) visible++; }); output.textContent = branch.value !== 'CSE' ? 'No ECE sample timetable has been supplied.' : `${visible} matching day(s). Today is ${today} (India time). Highlighted rows show today. This is a sample timetable.`; }
      controls.addEventListener('change', render); todayButton.addEventListener('click', () => { day.value = today; render(); }); render();
    }
  }

  if (location.pathname.endsWith('admissions.html')) {
    const s = section('document-checklist','Admission Document Checklist');
    s.append(make('p','Planning checklist only. Confirm required documents with your institution; no documents are uploaded here.'));
    const docs = ['Class 10 marksheet','Class 12 marksheet','Entrance examination result','Identity proof','Photographs','Transfer / migration certificate','Category certificate (if applicable)'];
    const raw = read('documents', []); const saved = new Set(Array.isArray(raw) ? raw : []); const boxes = [];
    const progress = make('progress'); progress.max = docs.length; progress.setAttribute('aria-label','Documents prepared');
    const output = status(); const storageStatus = status();
    docs.forEach((name,i) => { const label = make('label', null, 'checklist-item'); const box = make('input'); box.type = 'checkbox'; box.value = String(i); box.checked = saved.has(box.value); label.append(box, document.createTextNode(name)); s.append(label); boxes.push(box); box.addEventListener('change', () => { update(); save('documents', boxes.filter(b => b.checked).map(b => b.value), storageStatus); }); });
    function update() { const n = boxes.filter(b => b.checked).length; progress.value = n; output.textContent = `${n} of ${docs.length} documents prepared`; }
    const reset = make('button','Reset checklist'); reset.type = 'button'; reset.addEventListener('click', () => { boxes.forEach(b => b.checked = false); update(); save('documents', [], storageStatus); }); s.append(progress, output, storageStatus, reset); update();
  }

  const gallery = document.querySelector('#gallery .gallery');
  if (gallery) {
    const images = [...gallery.querySelectorAll('img')]; const dialog = make('dialog', null, 'gallery-dialog');
    const title = make('h2','Campus gallery'); title.id = 'gallery-dialog-title'; dialog.setAttribute('aria-labelledby',title.id);
    const preview = make('img'); const caption = make('p'); const toolbar = make('div', null, 'feature-toolbar');
    const previous = make('button','Previous'), next = make('button','Next'), close = make('button','Close'); toolbar.append(previous,next,close); dialog.append(title,preview,caption,toolbar); document.body.append(dialog);
    let index = 0, opener;
    function show() { preview.src = images[index].src; preview.alt = images[index].alt; caption.textContent = `${index + 1} / ${images.length} - ${images[index].alt}`; }
    images.forEach((img,i) => { const button = make('button', null, 'gallery-open'); button.type = 'button'; button.setAttribute('aria-label','Enlarge ' + img.alt); img.before(button); button.append(img); button.addEventListener('click', () => { index=i; opener=button; show(); dialog.showModal(); close.focus(); }); });
    previous.addEventListener('click', () => { index=(index+images.length-1)%images.length; show(); }); next.addEventListener('click', () => { index=(index+1)%images.length; show(); }); close.addEventListener('click', () => dialog.close()); dialog.addEventListener('close', () => opener?.focus()); dialog.addEventListener('keydown', e => { if(e.key === 'ArrowLeft') { e.preventDefault(); previous.click(); } if(e.key === 'ArrowRight') { e.preventDefault(); next.click(); } });
  }

  if (location.pathname.endsWith('placements.html')) {
    const s = section('opportunities','Explore Sample Opportunities'); s.append(make('p','Fictional examples for practicing filters, not active vacancies or employer offers.'));
    const controls = make('div',null,'feature-toolbar'); const search = query('Search opportunities',controls);
    const type = select('Type',[['','All types'],['Internship','Internship'],['Job','Job']],controls);
    const branch = select('Eligible branch',[['','All branches'],['CSE','CSE'],['IT','IT'],['ECE','ECE'],['ME','ME'],['MBA','MBA']],controls);
    const output = status(), list = make('div',null,'features-grid'); s.append(controls,output,list);
    const items = [ ['Frontend developer','Internship',['CSE','IT'],'HTML, CSS and JavaScript practice'], ['Embedded systems trainee','Internship',['ECE'],'Basic electronics and C programming'], ['Graduate software engineer','Job',['CSE','IT','ECE'],'Programming and problem solving'], ['Mechanical design trainee','Job',['ME'],'CAD fundamentals'], ['Business analyst trainee','Internship',['MBA'],'Spreadsheet and presentation skills'] ];
    function render() { const filtered = items.filter(item => (!type.value || item[1] === type.value) && (!branch.value || item[2].includes(branch.value)) && item.join(' ').toLowerCase().includes(search.value.trim().toLowerCase())); list.replaceChildren(); filtered.forEach(item => { const card=make('article',null,'feature-card'); card.append(make('h3',item[0]),make('p',`${item[1]} | ${item[2].join(', ')}`),make('p',item[3])); list.append(card); }); output.textContent = filtered.length ? `${filtered.length} matching sample opportunities` : 'No matches. Try different filters.'; }
    controls.addEventListener('input',render); render();
  }

  if (location.pathname.endsWith('student-services.html')) {
    const table = document.querySelector('main section table');
    if(table) { const controls=make('div',null,'feature-toolbar'); const search=query('Search services',controls); const output=status(); table.parentElement.before(controls,output); const rows=[...table.tBodies[0].rows]; function render(){ let n=0; rows.forEach(row => { row.hidden=!row.textContent.toLowerCase().includes(search.value.trim().toLowerCase()); if(!row.hidden)n++; }); output.textContent=n ? `${n} matching services` : 'No services match your search.'; } search.addEventListener('input',render); render(); }
  }
})();
