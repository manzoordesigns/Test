// Shuka · bell notifications panel, shared by every v6 screen.
// Same items as notifications-v6.html. Review links: ?n=1 opens it, ?n=you opens the Needs you tab.
const SHUKA_NP_CSS = `
  /* Notifications panel */
  .bellw{position:relative}
  button.circle{border:0;cursor:pointer;font:inherit}
  .bell.on{background:var(--ink);color:#fff}
  .bell .cnt{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:var(--grad);color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center;border:2px solid #fff}
  .bell .cnt:empty{display:none}
  .np{position:absolute;top:58px;right:-8px;width:440px;max-height:calc(100vh - 110px);display:none;flex-direction:column;background:var(--card-solid);border-radius:26px;box-shadow:0 0 0 1px var(--line),0 40px 80px -30px rgba(20,20,50,.45);z-index:40;overflow:hidden}
  .np.show{display:flex}
  .np .nh{display:flex;align-items:center;gap:10px;padding:20px 22px 12px}
  .np .nh h3{font-size:18px;font-weight:700;color:var(--ink)}
  .np .nh .un{font-size:12px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(233,112,158,.12);color:#C2457A}
  .np .nh button{margin-left:auto;border:0;background:none;font:500 13.5px 'Figtree',sans-serif;color:var(--text-2);cursor:pointer;display:flex;align-items:center;gap:5px}
  .np .nh button:hover{color:var(--ink)}
  .np .ntabs{display:flex;gap:4px;margin:0 22px 6px;padding:4px;border-radius:14px;background:var(--sunk)}
  .np .ntabs button{flex:1;height:36px;border:0;border-radius:10px;background:none;font:500 13.5px 'Figtree',sans-serif;color:var(--text-2);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
  .np .ntabs button.on{background:var(--card-solid);color:var(--ink);box-shadow:0 0 0 1px var(--sel)}
  .np .ntabs .n{min-width:18px;height:18px;padding:0 5px;border-radius:99px;background:var(--line);font-size:11px;font-weight:700;color:var(--text-2);display:grid;place-items:center}
  .np .ntabs .n.neg{background:rgba(214,69,69,.12);color:var(--neg)}
  .np .nl{overflow:auto;padding:2px 22px 10px}
  .np .nd{font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--text-3);padding:18px 0 4px}
  .np .ni{position:relative;display:flex;gap:14px;padding:16px 4px 16px 16px;border-bottom:1px solid var(--line);cursor:pointer;transition:background .15s}
  .np .ni:last-child,.np .ni:has(+ .nd){border-bottom:0}
  .np .ni:hover{background:linear-gradient(90deg,rgba(181,122,232,.06),transparent)}
  .np .ni .ic,.np .ni .av{width:38px;height:38px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:18px;background:var(--card-solid);box-shadow:0 0 0 1px var(--line);color:var(--ink);object-fit:cover}
  .np .ni .ic.neg{color:var(--neg);background:rgba(214,69,69,.08);box-shadow:none}
  .np .ni .ic.warn{color:#B7791F;background:rgba(214,158,46,.12);box-shadow:none}
  .np .ni .ic.pos{color:var(--pos);background:rgba(46,160,90,.1);box-shadow:none}
  .np .ni .ic.info{color:#6A5BD8;background:rgba(125,156,240,.14);box-shadow:none}
  .np .ni .bd{flex:1;min-width:0}
  .np .ni .t{font-size:14px;line-height:1.4;color:var(--text);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .np .ni .t b{color:var(--ink);font-weight:600}
  .np .ni .m{display:flex;align-items:center;gap:10px;margin-top:9px;font-size:12.5px;color:var(--text-3);flex-wrap:wrap}
  .np .ni .m .btn{height:30px;padding:0 12px;font-size:12.5px}
  .np .ni .dot{position:absolute;left:2px;top:32px;width:7px;height:7px;border-radius:50%;background:var(--g1)}
  .np .ni.read .dot{display:none}.np .ni.read .t{color:var(--text-2)}
  .np .nf{display:flex;align-items:center;gap:10px;padding:14px 22px;border-top:1px solid var(--line)}
  .np .nf a{font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;display:flex;align-items:center;gap:6px}
  .np .nf a.set{margin-left:auto;font-weight:500;color:var(--text-2);width:36px;height:36px;border-radius:50%;justify-content:center;background:var(--sunk);font-size:17px}
  .np .empty{padding:40px 24px;text-align:center;color:var(--text-2);font-size:14px}
  .np .empty i{display:block;font-size:30px;color:var(--pos);margin-bottom:8px}
  .np .nh .nback{display:none}
  @media (max-width:767px){.np .nh .un{display:none}.np .nh #nAll{white-space:nowrap}.np .nh .nback{display:grid;place-items:center;flex:none;width:40px;height:40px;margin:0 4px 0 -10px;padding:0;border:0;border-radius:50%;background:var(--sunk);color:var(--ink);font-size:19px;cursor:pointer}.np{position:fixed;top:8px;left:8px;right:8px;width:auto;max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);z-index:90}}
`;
// ---- Notifications panel (same items as notifications-v6.html) ----
(() => {
  const $ = id => document.getElementById(id);
  // Put the bell button and panel in place of the plain bell link (every screen except Notifications itself)
  if (/notifications-v6\.html$/.test(location.pathname)) return;
  const st = document.createElement('style'); st.textContent = SHUKA_NP_CSS; document.head.appendChild(st);
  if (!document.getElementById('bell')) {
    const a = document.querySelector('a.circle[href="notifications-v6.html"]'); if (!a) return;
    const w = document.createElement('div'); w.className = 'bellw';
    w.innerHTML = '<button class="circle bell" id="bell" aria-label="Notifications" aria-expanded="false"><i class="ti ti-bell"></i><span class="cnt" id="bellN"></span></button><div class="np" id="np" role="dialog" aria-label="Notifications"></div>';
    a.replaceWith(w);
  }

  const P = n => `<img class="av" src="photos/people/${n}.jpg" alt="">`;
  const I = (i, c) => `<span class="ic ${c||''}"><i class="ti ti-${i}"></i></span>`;
  // day, unread, needsYou, icon, text, meta/time, action [label, kind, target]
  const N = [
    ['Today',1,1,I('alert-circle','neg'),'<b>Book lighting and sound</b> is 5 days late. It was due on Wed 25 Nov.','SH · Chennai · your task',['Open task','link','program-workspace-v6.html?p=sh-maa&s=tasks']],
    ['Today',1,1,I('arrow-down-left','neg'),'<b>Tikkl still owes ₹2,00,000</b>, due on 10 Jan. Bengaluru can’t be settled until this is in.','CR · Bengaluru',['Record received','rm','in']],
    ['Today',1,1,I('bulb','neg'),'<b>Shree Lights bill ₹34,000 is late</b> (bill of 5 Jan).','CR · Bengaluru · bill',['Pay','rm','pay','bill']],
    ['Today',1,1,I('user-dollar','warn'),'<b>Pay 3 artists ₹75,000</b>: Nidhaga, Pathangi Brothers and Samarth.','CR · Bengaluru · artist fees',['Pay','rm','pay','fee']],
    ['Today',1,1,I('arrow-back-up','warn'),'<b>Pay back ₹28,400</b> to Vinay ₹16,800 and Chandana ₹11,600.','CR · Bengaluru · pay back',['Pay back','rm','pay','back']],
    ['Today',1,1,I('alert-circle','neg'),'<b>Collect all bills after the show</b> is late. The videographer has not sent a bill.','CR · Bengaluru · your task',null],
    ['Today',1,0,P('vinay'),'<b>Vinay</b> has agreed <b>4 of 7 artist fees</b> for Chennai. Violin, Angada dancer and Nadaswaram are open.','SH · Chennai · artists',null],
    ['Today',1,0,I('calendar-event','info'),'<b>Coming up:</b> Vinay sends the stage plan to the sabha on Fri 4 Dec.','SH · Chennai · 55 days to the show',null],
    ['Last week',1,1,I('photo','warn'),'A <b>bill photo</b> was dropped for Bengaluru. It needs an amount and a cost line.','Sat 28 Nov',['Sort bill','link','bills-v6.html']],
    ['Last week',0,0,I('database'),'<b>Backup made.</b> All Shuka data was saved.','Sat 28 Nov',null],
    ['Earlier',0,0,P('sindhuri'),'<b>You</b> paid <b>Vinay</b> a <b>₹20,000 advance</b> for Chennai, with a UPI screenshot.','Fri 20 Nov',null],
    ['Earlier',0,0,P('vinay'),'<b>Vinay</b> confirmed <b>Narada Gana Sabha</b> for Sun 24 Jan 2027.','Thu 12 Nov',null],
    ['Earlier',0,0,I('lock','pos'),'<b>Malaysia is fully settled.</b> ₹2,30,000 went into the Shuka fund.','Sun 1 Feb',null],
  ];
  let tab = 'all';
  const fit = n => tab === 'all' || (tab === 'you' ? n[2] : !n[2]);
  function draw() {
    const un = N.filter(n => n[1]).length, you = N.filter(n => n[2] && n[1]).length;
    $('bellN').textContent = un || '';
    $('bell').setAttribute('aria-label', `Notifications, ${un} unread`);
    const rows = N.filter(fit), days = [...new Set(rows.map(n => n[0]))];
    $('np').innerHTML = `<div class="nh"><button class="nback" id="nBack" aria-label="Back"><i class="ti ti-arrow-left"></i></button><h3>Notifications</h3>${un ? `<span class="un">${un} new</span>` : ''}<button id="nAll"><i class="ti ti-checks"></i>Mark all read</button></div>
      <div class="ntabs">${[['all','All',un,''],['you','Needs you',you,'neg'],['upd','Updates',N.filter(n=>!n[2]&&n[1]).length,'']].map(([k,t,c,cl]) => `<button data-nt="${k}" class="${k===tab?'on':''}">${t}${c?`<span class="n ${cl}">${c}</span>`:''}</button>`).join('')}</div>
      <div class="nl">${rows.length ? days.map(d => `<div class="nd">${d}</div>` + rows.filter(n => n[0] === d).map(n => {
        const a = n[6]; const act = a ? (a[1] === 'link' ? `<a class="btn sm ${n[1]?"dark":""}" href="${a[2]}" style="text-decoration:none">${a[0]}</a>` : `<button class="btn sm ${n[1]?'dark':''}" data-a="${a[2]}" data-t="${a[3]||''}">${a[0]}</button>`) : '';
        return `<div class="ni ${n[1]?'':'read'}" data-i="${N.indexOf(n)}"><span class="dot"></span>${n[3]}<div class="bd"><div class="t">${n[4]}</div><div class="m">${act}<span>${n[5]}</span></div></div></div>`; }).join('')).join('')
        : '<div class="empty"><i class="ti ti-circle-check"></i>You’re all caught up.</div>'}</div>
      <div class="nf"><a href="notifications-v6.html${tab === 'you' ? '?t=action' : ''}">${tab === 'you' ? 'See all that need you' : 'See all notifications'}<i class="ti ti-arrow-right"></i></a><a class="set" href="settings-v6.html" aria-label="Notification settings" title="Notification settings"><i class="ti ti-settings"></i></a></div>`;
    $('nAll').onclick = () => { N.forEach(n => n[1] = 0); draw(); };
    $('nBack').onclick = () => close();
    $('np').querySelectorAll('[data-nt]').forEach(b => b.onclick = () => { tab = b.dataset.nt; draw(); });
    $('np').querySelectorAll('.ni').forEach(r => r.onclick = e => {
      const i = +r.dataset.i, b = e.target.closest('[data-a]');
      N[i][1] = 0;
      if (b) { close(); if (window.openRM) window.openRM(b.dataset.a, b.dataset.t || undefined); else location.href = `today-v6.html?rm=${b.dataset.a}${b.dataset.t ? '&t=' + b.dataset.t : ''}`; return; }
      if (!e.target.closest('a')) draw();
    });
  }
  const place = () => { const tb = document.querySelector('.topbar'), w = document.querySelector('.bellw');
    if (!tb || !w || innerWidth <= 767) { $('np').style.right = ''; return; }
    $('np').style.right = -(tb.getBoundingClientRect().right - w.getBoundingClientRect().right) + 'px'; };
  addEventListener('resize', () => { if ($('np').classList.contains('show')) place(); });
  const open = () => { draw(); place(); $('np').classList.add('show'); $('bell').classList.add('on'); $('bell').setAttribute('aria-expanded','true'); };
  const close = () => { $('np').classList.remove('show'); $('bell').classList.remove('on'); $('bell').setAttribute('aria-expanded','false'); };
  $('bell').onclick = e => { e.stopPropagation(); $('np').classList.contains('show') ? close() : open(); };
  $('np').addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', e => { if (!e.target.closest('.bellw')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  draw();
  const q = new URLSearchParams(location.search);
  if (q.get('n')) { tab = q.get('n') === 'you' ? 'you' : 'all'; open(); }
})();
