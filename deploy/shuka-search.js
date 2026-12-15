// Shuka · search, shared by every v6 screen.
// Click the top bar search or press ⌘K (Ctrl K) or "/" to search programs, productions, people, money owed, pages and actions.
// Arrow keys move, Enter opens, Esc closes. Review links: ?find=1 (open), ?find=nid (results), ?find=zzz (nothing found).
(() => {
  if (!document.querySelector('.topbar .search')) return;
  const CSS = `
  .topbar .search{cursor:text;transition:box-shadow .15s}
  .topbar .search:hover{box-shadow:0 0 0 1px var(--sel),var(--shadow)}
  .ss-scrim{position:fixed;inset:0;background:rgba(22,22,30,.30);backdrop-filter:blur(5px);display:none;justify-content:center;align-items:flex-start;padding:12vh 16px 16px;z-index:62}
  .ss-scrim.show{display:flex}
  .ss{width:640px;max-width:100%;max-height:72vh;display:flex;flex-direction:column;background:var(--card-solid);border-radius:26px;box-shadow:0 40px 90px -30px rgba(20,20,50,.5);overflow:hidden}
  .ss-in{display:flex;align-items:center;gap:12px;height:64px;padding:0 20px;border-bottom:1px solid var(--line)}
  .ss-in i{font-size:21px;color:var(--text-2)}
  .ss-in input{flex:1;min-width:0;border:0;outline:0;background:none;font:500 17px 'Figtree',sans-serif;color:var(--ink)}
  .ss-in input::placeholder{color:var(--text-3)}
  .ss-in kbd{font:600 11.5px 'Figtree',sans-serif;color:var(--text-3);padding:4px 8px;border-radius:8px;background:var(--sunk)}
  .ss-chips{display:flex;gap:6px;padding:12px 16px 4px;flex-wrap:wrap}
  .ss-chips button{height:32px;padding:0 12px;border:0;border-radius:99px;background:var(--sunk);font:500 13px 'Figtree',sans-serif;color:var(--text-2);cursor:pointer}
  .ss-chips button.on{background:var(--ink);color:#fff}
  .ss-res{overflow:auto;padding:6px 10px 10px}
  .ss-g{font-size:11.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--text-3);padding:14px 12px 6px}
  .ss-it{display:flex;align-items:center;gap:14px;width:100%;padding:10px 12px;border:0;border-radius:14px;background:none;text-align:left;font:inherit;cursor:pointer;text-decoration:none;color:inherit}
  .ss-it.on{background:var(--sunk);box-shadow:0 0 0 1px var(--sel)}
  .ss-it .ic{width:38px;height:38px;border-radius:12px;flex:none;display:grid;place-items:center;background:var(--sunk);color:var(--text-2);font-size:18px;object-fit:cover}
  .ss-it.on .ic{background:#fff}
  .ss-it img.ic{border-radius:50%}
  .ss-it .tx{flex:1;min-width:0}
  .ss-it b{display:block;font-size:14.5px;font-weight:600;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ss-it span.s{display:block;font-size:12.5px;color:var(--text-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ss-it mark{background:rgba(181,122,232,.22);color:inherit;border-radius:3px;padding:0 1px}
  .ss-it .badge{flex:none}
  .ss-it .go{font-size:17px;color:var(--text-3);opacity:0}
  .ss-it.on .go{opacity:1}
  .ss-none{padding:40px 24px 30px;text-align:center;color:var(--text-2);font-size:14px;line-height:1.5}
  .ss-none .ic0{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;margin:0 auto 12px;background:var(--sunk);font-size:24px;color:var(--text-3)}
  .ss-none b{display:block;color:var(--ink);font-size:16px;margin-bottom:2px}
  .ss-ft{display:flex;align-items:center;gap:16px;padding:12px 20px;border-top:1px solid var(--line);font-size:12.5px;color:var(--text-3)}
  .ss-ft kbd{font:600 11px 'Figtree',sans-serif;padding:2px 6px;border-radius:6px;background:var(--sunk);color:var(--text-2);margin-right:4px}
  .ss-ft .r{margin-left:auto}
  .ss-in .ss-back{display:none}
  @media (max-width:767px){.ss-scrim{padding:0;align-items:stretch;backdrop-filter:none}
    .ss{width:100%;max-width:none;max-height:none;height:100vh;height:100dvh;border-radius:0;box-shadow:none}
    .ss-in{height:60px;padding:0 14px 0 10px;gap:8px;flex:none}
    .ss-in > i,.ss-in kbd,.ss-ft,.ss-it .go{display:none}
    .ss-in .ss-back{display:grid;place-items:center;flex:none;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:var(--sunk);color:var(--ink);font-size:19px;cursor:pointer}
    .ss-in .ss-back i{font-size:19px;color:var(--ink)}
    .ss-in input{font-size:16px;height:40px}
    .ss-chips{padding:12px 14px 4px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;flex:none}.ss-chips::-webkit-scrollbar{display:none}.ss-chips button{flex:none}
    .ss-it.on{background:none;box-shadow:none}.ss-it.on .ic{background:var(--sunk)}.ss-it:active{background:var(--sunk)}
    .ss-res{flex:1;padding:6px 6px calc(16px + env(safe-area-inset-bottom))}}
  `;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  // Everything searchable. Figures from CLIENT-DATA.md.
  const W = 'program-workspace-v6.html?p=';
  const D = [
    ['Programs','calendar-event','CR · Bengaluru','Chidambara Rahasyam · Sat 3 Jan 2026 · SHK-CR-BLR-260103-01',W+'cr-blr',['In progress','b-pos']],
    ['Programs','calendar-event','SH · Chennai','Sundara Hanuman · Sun 24 Jan 2027 · Narada Gana Sabha',W+'sh-maa',['Planning','b-grey']],
    ['Programs','calendar-event','CR · Malaysia','Chidambara Rahasyam · 31 Jan – 1 Feb 2026 · grant funded',W+'cr-malaysia',['Settled','b-grey']],
    ['Productions','masks-theater','Chidambara Rahasyam','Production CR · 2 programs · 12 usual roles','production-v6.html?p=CR'],
    ['Productions','masks-theater','Sundara Hanuman','Production SH · 1 program · 7 usual roles','production-v6.html?p=SH'],
    ['People','@vinay','Vinay Varanasi','Team · storyteller · owed ₹16,800','person-v6.html?id=vinay'],
    ['People','@chandana','Chandana','Team · Shivakamasundari dancer · owed ₹11,600','person-v6.html?id=chandana'],
    ['People','@sindhuri','Sindhuri B Y','Team · accounts · Admin','person-v6.html?id=sindhuri'],
    ['People','user','Nidhaga Karunad','Nataraja dancer · ₹40,000 to pay','person-v6.html?id=nidhaga'],
    ['People','user','Pathangi Brothers','Vocalists · ₹20,000 to pay','person-v6.html?id=pathangi'],
    ['People','user','Samarth S','Vyaghrapada · ₹15,000 to pay','person-v6.html?id=samarth'],
    ['People','user','Janardhan','Violin · likely for SH Chennai','person-v6.html?id=janardhan'],
    ['People','user','Adamya Ramanand','Mridangam','person-v6.html?id=adamya'],
    ['People','user','Sharath','Patanjali and Nattuvangam','person-v6.html?id=sharath'],
    ['People','user','Akash and Subramanya','Bhattru for rahasyam','person-v6.html?id=akash'],
    ['People','user','Archana and Samanvi','Vocalists · SH Chennai','person-v6.html?id=archana'],
    ['People','user','Chandana Priya','Sita dancer · SH Chennai','person-v6.html?id=chandana-priya'],
    ['Money','arrow-down-left','Tikkl · ₹2,00,000 to receive','Ticket money for CR Bengaluru · late','finances-v6.html',['Late','b-neg']],
    ['Money','receipt','Shree Lights · ₹34,000 bill','Lighting equipment · CR Bengaluru · late','finances-v6.html',['Late','b-neg']],
    ['Money','receipt','Kiran Photography · ₹15,000 bill','Photographer · CR Bengaluru','finances-v6.html'],
    ['Money','arrow-back-up','Pay back Vinay · ₹16,800','Generator and rehearsal lunch','person-v6.html?id=vinay&s=reimb'],
    ['Money','arrow-back-up','Pay back Chandana · ₹11,600','Bills she paid from her pocket','person-v6.html?id=chandana'],
    ['Money','building-bank','Shuka fund · ₹2,30,000','₹4,62,400 after CR Bengaluru settles','finances-v6.html'],
    ['Pages','layout-dashboard','Dashboard','','today-v6.html'],
    ['Pages','calendar-event','Programs','','programs-v6.html'],
    ['Pages','masks-theater','Productions','','productions-v6.html'],
    ['Pages','users','Artists and team','','people-v6.html'],
    ['Pages','chart-pie','Finances','','finances-v6.html'],
    ['Pages','receipt','Bills to sort','5 waiting','bills-v6.html'],
    ['Pages','bell','Notifications','9 new','notifications-v6.html'],
    ['Pages','database','Data and backup','1 change not backed up','data-backup-v6.html'],
    ['Pages','settings','Settings','','settings-v6.html'],
    ['Actions','cash','Record money','Money in, a payment or a fund entry','#rm'],
    ['Actions','calendar-plus','New program','Start from a production','new-program-v6.html'],
    ['Actions','device-mobile','Add a bill from your phone','Snap it, details later','capture-v6.html'],
    ['Actions','user-plus','Add a person','To Artists and team','#person'],
    ['Actions','wallet','Give Shuka money to someone','For show-day cash','finances-v6.html?sa=hold'],
    ['Actions','cloud-upload','Back up now','1 change not backed up','data-backup-v6.html'],
  ];
  const GROUPS = ['Programs','Productions','People','Money','Pages','Actions'];
  const RECENT = ['CR · Bengaluru','Tikkl · ₹2,00,000 to receive','Vinay Varanasi','Bills to sort'];

  const scrim = document.createElement('div'); scrim.className = 'ss-scrim';
  scrim.innerHTML = `<div class="ss" role="dialog" aria-label="Search"><div class="ss-in"><button class="ss-back" id="ssBack" aria-label="Back"><i class="ti ti-arrow-left"></i></button><i class="ti ti-search"></i><input id="ssQ" placeholder="Search programs, people, bills…" autocomplete="off" aria-controls="ssRes"><kbd>Esc</kbd></div>
    <div class="ss-chips" id="ssF"></div><div class="ss-res" id="ssRes" role="listbox"></div>
    <div class="ss-ft"><span><kbd>↑</kbd><kbd>↓</kbd>move</span><span><kbd>Enter</kbd>open</span><span class="r hide-s">Searches everything in Shuka</span></div></div>`;
  document.body.appendChild(scrim);
  const inp = scrim.querySelector('#ssQ'), res = scrim.querySelector('#ssRes'), fl = scrim.querySelector('#ssF');
  let filter = 'All', items = [], at = 0;

  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const hl = (s, q) => { if (!q) return esc(s); const i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
  const icon = d => d[1][0] === '@' ? `<img class="ic" src="photos/people/${d[1].slice(1)}.jpg" alt="">` : `<span class="ic"><i class="ti ti-${d[1]}"></i></span>`;
  const row = (d, q, i) => `<a class="ss-it ${i === at ? 'on' : ''}" role="option" data-i="${i}" href="${d[4][0] === '#' ? '#' : d[4]}">${icon(d)}<span class="tx"><b>${hl(d[2], q)}</b>${d[3] ? `<span class="s">${hl(d[3], q)}</span>` : ''}</span>${d[5] ? `<span class="badge ${d[5][1]}">${d[5][0]}</span>` : ''}<i class="ti ti-corner-down-left go"></i></a>`;

  function draw() {
    const q = inp.value.trim().toLowerCase();
    const counts = {};
    const hits = q ? D.filter(d => (d[2] + ' ' + d[3] + ' ' + d[0]).toLowerCase().includes(q)) : [];
    hits.forEach(d => counts[d[0]] = (counts[d[0]] || 0) + 1);
    fl.innerHTML = q ? ['All', ...GROUPS.filter(g => counts[g])].map(g => `<button class="${g === filter ? 'on' : ''}" data-f="${g}">${g}${g === 'All' ? '' : ' · ' + counts[g]}</button>`).join('') : '';
    if (!q) {
      items = [...RECENT.map(t => D.find(d => d[2] === t)), ...D.filter(d => d[0] === 'Actions').slice(0, 4)];
      res.innerHTML = '<div class="ss-g">Recent</div>' + items.slice(0, 4).map((d, i) => row(d, '', i)).join('') + '<div class="ss-g">Quick actions</div>' + items.slice(4).map((d, i) => row(d, '', i + 4)).join('');
    } else {
      if (filter !== 'All' && !counts[filter]) filter = 'All';
      items = hits.filter(d => filter === 'All' || d[0] === filter);
      if (!items.length) {
        res.innerHTML = `<div class="ss-none"><span class="ic0"><i class="ti ti-search-off"></i></span><b>Nothing called “${esc(inp.value.trim())}”</b>Check the spelling, or search for a program, person, amount or bill.</div>`;
        items = [['Actions','user-plus',`Add “${inp.value.trim()}” as a new person`,'To Artists and team','#person']];
        res.innerHTML += '<div class="ss-g">Or</div>' + row(items[0], '', 0);
      } else {
        let h = '', i = 0;
        GROUPS.forEach(g => { const gi = items.filter(d => d[0] === g); if (!gi.length) return; h += `<div class="ss-g">${g}</div>` + gi.map(d => row(d, q, i++)).join(''); });
        items = GROUPS.flatMap(g => items.filter(d => d[0] === g));
        res.innerHTML = h;
      }
    }
    if (at >= items.length) at = 0;
    res.querySelectorAll('.ss-it').forEach(a => { a.onmousemove = () => { if (at !== +a.dataset.i) { at = +a.dataset.i; mark(); } }; a.onclick = e => { e.preventDefault(); go(+a.dataset.i); }; });
    fl.querySelectorAll('button').forEach(b => b.onclick = () => { filter = b.dataset.f; at = 0; draw(); inp.focus(); });
  }
  function mark() { res.querySelectorAll('.ss-it').forEach(a => a.classList.toggle('on', +a.dataset.i === at)); const o = res.querySelector('.ss-it.on'); if (o) o.scrollIntoView({block:'nearest'}); }
  function go(i) {
    const d = items[i]; if (!d) return;
    const t = d[4];
    if (t === '#rm') { close(); if (window.openRM) return openRM('choose'); return location.href = 'today-v6.html?rm=choose'; }
    if (t === '#person') { close(); const n = d[2].match(/“(.+)”/); if (window.SA) return SA.open('person', {}, n ? {pName:n[1]} : null); return location.href = 'people-v6.html?new=1'; }
    location.href = t;
  }
  function open(q) { scrim.classList.add('show'); inp.value = q || ''; filter = 'All'; at = 0; draw(); setTimeout(() => inp.focus(), 0);
    document.querySelectorAll('.np.show,.np.open').forEach(n => n.classList.remove('show', 'open')); }
  function close() { scrim.classList.remove('show'); }
  scrim.querySelector('#ssBack').onclick = close;
  inp.addEventListener('input', () => { at = 0; draw(); });
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); at = Math.min(items.length - 1, at + 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); at = Math.max(0, at - 1); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); go(at); }
  });
  scrim.addEventListener('click', e => { if (e.target === scrim) close(); });
  document.querySelectorAll('.topbar .search').forEach(s => { s.setAttribute('role', 'button'); s.setAttribute('tabindex', '0'); s.addEventListener('click', () => open()); s.addEventListener('keydown', e => { if (e.key === 'Enter') open(); }); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && scrim.classList.contains('show')) return close();
    const typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '');
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); open(); }
  });
  const f = new URLSearchParams(location.search).get('find');
  if (f) open(f === '1' ? '' : f);
})();
