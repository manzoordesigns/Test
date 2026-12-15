// Shuka · profile menu, shared by every v6 screen.
// Opens from Sindhuri's name in the top bar (and from Sign out in the side rail).
// Review links: ?me=1 opens the menu, ?me=out opens the sign-out check.
(() => {
  const CSS = `
  .user.pm-on{cursor:pointer;user-select:none;transition:box-shadow .15s}
  .user.pm-on:hover{box-shadow:var(--shadow),0 0 0 1px var(--sel)}
  .user.pm-on.open{box-shadow:var(--shadow),0 0 0 1px var(--sel)}
  .user .pm-chev{font-size:16px;color:var(--text-3);margin-left:2px;transition:transform .2s}
  .user.open .pm-chev{transform:rotate(180deg)}
  .pmw{position:relative}
  .pm{position:absolute;top:66px;right:0;width:350px;max-height:calc(100vh - 110px);overflow:auto;display:none;flex-direction:column;background:var(--card-solid);border-radius:26px;box-shadow:0 0 0 1px var(--line),0 40px 80px -30px rgba(20,20,50,.45);z-index:41}
  .pm.show{display:flex}
  .pm .ph{display:flex;align-items:center;gap:14px;padding:22px 22px 16px}
  .pm .ph img{width:56px;height:56px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 3px #fff,0 0 0 4px var(--line)}
  .pm .ph b{display:block;font-size:17px;font-weight:700;color:var(--ink)}
  .pm .ph span{display:block;font-size:13px;color:var(--text-2);margin-top:1px}
  .pm .ph .role{display:inline-flex;align-items:center;gap:4px;margin-top:6px;font-size:11.5px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(181,122,232,.12);color:#8A4FC7}
  .pm .stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 22px 14px}
  .pm .stats a{display:block;padding:12px 14px;border-radius:16px;background:var(--sunk);text-decoration:none;transition:box-shadow .15s}
  .pm .stats a:hover{box-shadow:0 0 0 1px var(--sel)}
  .pm .stats small{display:block;font-size:12px;color:var(--text-2)}
  .pm .stats b{display:block;font-size:18px;font-weight:700;color:var(--ink);margin-top:2px}
  .pm .stats em{display:block;font-style:normal;font-size:12px;margin-top:1px;color:var(--text-3)}
  .pm .stats em.neg{color:var(--neg)}
  .pm .menu{padding:6px 12px;border-top:1px solid var(--line)}
  .pm .menu a,.pm .menu button{display:flex;align-items:center;gap:12px;width:100%;height:46px;padding:0 10px;border:0;border-radius:14px;background:none;font:500 14.5px 'Figtree',sans-serif;color:var(--ink);text-decoration:none;cursor:pointer;text-align:left}
  .pm .menu a:hover,.pm .menu button:hover{background:var(--sunk)}
  .pm .menu i{font-size:19px;color:var(--text-2);width:22px;text-align:center}
  .pm .menu .hint{margin-left:auto;font-size:12px;font-weight:600;color:var(--text-3)}
  .pm .menu .hint.neg{color:var(--neg)}
  .pm .menu .out,.pm .menu .out i{color:var(--neg)}
  .pm .pf{padding:12px 22px 16px;border-top:1px solid var(--line);font-size:12px;color:var(--text-3);display:flex;align-items:center;gap:6px}
  .pm .so{padding:26px 24px 8px;text-align:center}
  .pm .so .ic{width:56px;height:56px;border-radius:50%;margin:0 auto 12px;display:grid;place-items:center;font-size:26px;color:var(--neg);background:rgba(214,69,69,.08)}
  .pm .so h3{font-size:19px;font-weight:700;color:var(--ink)}
  .pm .so p{font-size:14px;color:var(--text-2);margin-top:6px;line-height:1.45}
  .pm .warn{display:flex;gap:10px;margin:14px 22px 4px;padding:12px 14px;border-radius:14px;background:rgba(214,158,46,.12);font-size:13px;color:#8A5A12;text-align:left}
  .pm .warn i{font-size:18px;flex:none}
  .pm .sf{display:flex;gap:10px;padding:16px 22px 22px}
  .pm .sf .btn{flex:1;justify-content:center;text-decoration:none}
  @media (max-width:767px){.pm{position:fixed;top:8px;left:8px;right:8px;width:auto;max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);z-index:90}}
  `;
  const user = document.querySelector('.topbar .user');
  if (!user) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  const w = document.createElement('div'); w.className = 'pmw';
  user.replaceWith(w); w.appendChild(user);
  const pm = document.createElement('div'); pm.className = 'pm'; pm.setAttribute('role', 'dialog'); pm.setAttribute('aria-label', 'Your account'); w.appendChild(pm);
  user.classList.add('pm-on'); user.setAttribute('role', 'button'); user.setAttribute('tabindex', '0'); user.setAttribute('aria-haspopup', 'true'); user.setAttribute('aria-expanded', 'false');
  user.insertAdjacentHTML('beforeend', '<i class="ti ti-chevron-down pm-chev"></i>');

  const V = {
    menu: () => `
      <div class="ph"><img src="photos/people/sindhuri.jpg" alt=""><div><b>Sindhuri B Y</b><span>Team · accounts</span><span class="role"><i class="ti ti-shield-check"></i>Admin</span></div></div>
      <div class="stats">
        <a href="program-workspace-v6.html?p=sh-maa&s=tasks"><small>My tasks</small><b>6 open</b><em class="neg">2 late</em></a>
        <a href="data-backup-v6.html"><small>Last backup</small><b>28 Nov</b><em>1 change not backed up</em></a>
      </div>
      <div class="menu">
        <a href="person-v6.html?id=sindhuri"><i class="ti ti-user-circle"></i>My profile</a>
        <a href="program-workspace-v6.html?p=sh-maa&s=tasks"><i class="ti ti-checklist"></i>My tasks<span class="hint neg">2 late</span></a>
        <a href="notifications-v6.html"><i class="ti ti-bell"></i>Notifications<span class="hint">9 new</span></a>
      </div>
      <div class="menu">
        <a href="settings-v6.html"><i class="ti ti-settings"></i>Settings</a>
        <a href="settings-v6.html?s=team"><i class="ti ti-user-shield"></i>Team access</a>
        <a href="data-backup-v6.html"><i class="ti ti-database"></i>Data and backup<span class="hint">1 change</span></a>
        <a href="settings-v6.html?s=help"><i class="ti ti-help-circle"></i>Help and about</a>
      </div>
      <div class="menu"><button class="out" data-pm="out"><i class="ti ti-logout"></i>Sign out</button></div>
      <div class="pf"><i class="ti ti-device-laptop"></i>Signed in on this browser · Shuka data is kept here</div>`,
    out: () => `
      <div class="so"><span class="ic"><i class="ti ti-logout"></i></span><h3>Sign out of Shuka?</h3><p>Your data stays in this browser. You can sign back in any time.</p></div>
      <div class="warn"><i class="ti ti-alert-triangle"></i><span><b>1 change isn’t in a backup yet.</b> Your last backup was on 28 Nov. Back up first so nothing is lost if this browser is cleared.</span></div>
      <div class="sf"><a class="btn" href="data-backup-v6.html"><i class="ti ti-database"></i>Back up first</a><button class="btn dark" data-pm="bye"><i class="ti ti-logout"></i>Sign out</button></div>
      <div style="text-align:center;padding:0 0 18px"><button class="btn sm" data-pm="menu" style="background:none;box-shadow:none;color:var(--text-2)">Cancel</button></div>`,
  };
  const show = v => {
    if (!V[v]) v = 'menu';
    pm.innerHTML = V[v](); pm.classList.add('show'); user.classList.add('open'); user.setAttribute('aria-expanded', 'true');
    pm.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => b.dataset.pm === 'bye' ? (location.href = 'signin-v6.html?st=out') : show(b.dataset.pm));
  };
  const close = () => { pm.classList.remove('show'); user.classList.remove('open'); user.setAttribute('aria-expanded', 'false'); };
  const toggle = () => pm.classList.contains('show') ? close() : show('menu');
  user.addEventListener('click', toggle);
  user.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  // Close on any click outside (capture, so it works even when other panels stop the click)
  document.addEventListener('click', e => { if (!e.composedPath().includes(w)) close(); }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  // Opening the bell panel closes this menu; opening this menu closes the bell panel
  user.addEventListener('click', () => { const np = document.getElementById('np'), b = document.getElementById('bell'); if (np) np.classList.remove('show'); if (b) { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); } });
  // Sign out in the side rail opens the same check
  document.querySelectorAll('a[data-tip="Sign out"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); scrollTo({top: 0, behavior: 'smooth'}); show('out'); }));

  const q = new URLSearchParams(location.search).get('me');
  if (q) show(q === 'out' ? 'out' : 'menu');
})();
