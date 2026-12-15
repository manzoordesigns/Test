// Shuka · everyday actions, shared by every v6 screen.
// One place for the forms people use most: record money (in / payment / fund entry), add a task,
// add a bill or cost, fill an artist role (and add a new person on the way), cancel or delete a program,
// give Shuka money to a team member and record it coming back, plus row menus with delete and undo.
// Prototype only: saving changes what you see on this page; nothing is stored.
// Review links: ?rm=choose|in|pay|fund|done  ?sa=task|cost|assign|person|cancel|del|hold|handback
(() => {
  const CSS = `
  .sa-scrim{position:fixed;inset:0;background:rgba(22,22,30,.38);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;z-index:60;padding:16px}
  .sa-scrim.show{display:flex}
  .sa-modal{width:580px;max-width:100%;max-height:calc(100vh - 32px);overflow:auto;background:var(--card-solid);border-radius:28px;box-shadow:0 40px 90px -30px rgba(20,20,50,.5)}
  .sa-mh{display:flex;align-items:flex-start;gap:12px;padding:24px 26px 4px}
  .sa-mh h2{font-size:22px;font-weight:700;color:var(--ink)}
  .sa-mh p{font-size:14px;color:var(--text-2);margin-top:2px}
  .sa-x,.sa-bk{width:40px;height:40px;border-radius:50%;border:0;background:var(--sunk);font-size:18px;cursor:pointer;display:grid;place-items:center;flex:none;color:var(--ink)}
  .sa-x{margin-left:auto}
  .sa-mb{padding:18px 26px;display:flex;flex-direction:column;gap:14px}
  .sa-mf{display:flex;align-items:center;gap:10px;padding:18px 26px 24px;border-top:1px solid var(--line)}
  .sa-mf .sa-note{flex:1;min-width:0;font-size:12.5px;color:var(--text-3)}
  .sa-mf .btn.red{background:var(--neg)!important;color:#fff!important}.sa-mf .btn.red i{color:#fff!important}
  .sa-mf .btn.link{background:none;box-shadow:none;color:var(--text-2);padding:0 8px}
  .sa-g2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
  .sa-sel{display:flex;align-items:center;gap:10px;height:50px;padding:0 16px;border-radius:16px;background:var(--card-solid);box-shadow:0 0 0 1px var(--line);font:500 15px 'Figtree',sans-serif;color:var(--ink);white-space:nowrap;overflow:hidden}
  .sa-sel i{font-size:19px;color:var(--text-3)}.sa-sel .chev{margin-left:auto}
  .sa-sel small{color:var(--text-3);font-weight:400;font-size:13px;overflow:hidden;text-overflow:ellipsis}
  .sa-native{position:relative}
  .sa-native select{appearance:none;-webkit-appearance:none;width:100%;height:50px;padding:0 44px 0 46px;border:0;border-radius:16px;background:var(--card-solid);box-shadow:0 0 0 1px var(--line);font:500 15px 'Figtree',sans-serif;color:var(--ink);cursor:pointer;outline:0}
  .sa-native select:focus{box-shadow:0 0 0 2px var(--g2)}
  .sa-native > i{position:absolute;top:15px;font-size:19px;color:var(--text-3);pointer-events:none}
  .sa-native > i:first-child{left:16px}.sa-native > i.chev{right:16px}
  .sa-kind{display:flex;align-items:center;gap:16px;width:100%;text-align:left;padding:16px 18px;border-radius:20px;border:0;background:var(--card-solid);box-shadow:0 0 0 1px var(--line);cursor:pointer;font:inherit;color:inherit;transition:box-shadow .15s}
  .sa-kind:hover{box-shadow:0 0 0 1px var(--sel),0 10px 24px -16px rgba(20,20,50,.35)}
  .sa-kind .ki{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;font-size:22px;flex:none;color:#fff;background:var(--grad)}
  .sa-kind .kb{flex:1;min-width:0}
  .sa-kind b{display:block;font-size:16px;font-weight:600;color:var(--ink)}
  .sa-kind span{display:block;font-size:13.5px;color:var(--text-2);margin-top:2px}
  .sa-kind em{display:block;font-style:normal;font-size:12.5px;color:var(--text-3);margin-top:4px}
  .sa-kind > .ti-chevron-right{font-size:20px;color:var(--text-3)}
  .sa-seg{display:flex;gap:4px;padding:4px;border-radius:16px;background:var(--sunk)}
  .sa-seg button{flex:1;min-width:0;height:40px;border:0;border-radius:12px;background:none;font:500 14px 'Figtree',sans-serif;color:var(--text-2);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}
  .sa-seg button.on{background:var(--card-solid);color:var(--ink);box-shadow:0 0 0 1px var(--sel)}
  .sa-drop{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;border:1.5px dashed var(--line);color:var(--text-2);font-size:13.5px;cursor:pointer}
  .sa-drop i{font-size:22px;color:var(--text-3)}.sa-drop b{color:var(--ink);font-weight:600}
  .sa-drop .alt{margin-left:auto;font-size:12.5px;font-weight:600;color:var(--ink);white-space:nowrap}
  .sa-chg{display:flex;flex-direction:column;gap:6px;padding:14px 16px;border-radius:16px;background:linear-gradient(90deg,rgba(233,112,158,.08),rgba(181,122,232,.08),rgba(125,156,240,.08))}
  .sa-chg small{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--text-3)}
  .sa-chg .ln{display:flex;align-items:center;gap:10px;font-size:15px;color:var(--text-2)}
  .sa-chg .ln b{color:var(--ink);font-weight:600}.sa-chg .ln s{color:var(--text-3)}
  .sa-chg .to{margin-left:auto;display:flex;align-items:center;gap:8px;white-space:nowrap}
  .sa-hint{font-size:12.5px;color:var(--text-3);margin-top:-6px;line-height:1.45}
  .sa-hint.neg{color:var(--neg)}.sa-hint.warn{color:#9A6A12}.sa-hint.pos{color:var(--pos)}
  .sa-err .input,.sa-err .sa-native select{box-shadow:0 0 0 1.5px var(--neg)}
  .sa-meter{padding:12px 14px;border-radius:16px;background:var(--sunk);display:flex;flex-direction:column;gap:8px}
  .sa-meter .top{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-2)}
  .sa-meter .top b{color:var(--ink);font-weight:600}.sa-meter .top .badge{margin-left:auto}
  .sa-meter .bar{position:relative;height:8px;border-radius:99px;background:#fff;overflow:visible}
  .sa-meter .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#E9709E,#B57AE8 55%,#7D9CF0)}
  .sa-meter .bar em{position:absolute;top:0;bottom:0;border-radius:0 99px 99px 0;background:repeating-linear-gradient(135deg,var(--neg) 0 4px,#F3A0A0 4px 8px)}
  .sa-meter .bar u{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--ink);border-radius:2px}
  .sa-done{display:flex;flex-direction:column;align-items:center;text-align:center;padding:34px 26px 8px;gap:8px}
  .sa-done .ok{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;font-size:34px;color:#fff;background:var(--grad);box-shadow:0 18px 40px -16px rgba(181,122,232,.8);margin-bottom:6px}
  .sa-done .ok.red{background:var(--neg);box-shadow:none}
  .sa-done .ok.grey{background:var(--sunk);color:var(--text-2);box-shadow:none}
  .sa-done h2{font-size:22px;font-weight:700;color:var(--ink)}
  .sa-done p{font-size:14.5px;color:var(--text-2);max-width:420px;line-height:1.45}
  .sa-role{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:var(--sunk)}
  .sa-role .ri{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--grad);color:#fff;font-size:19px;flex:none}
  .sa-role b{display:block;color:var(--ink);font-weight:600}.sa-role span{font-size:13px;color:var(--text-2)}
  .sa-role .badge{margin-left:auto}
  .sa-people{display:flex;flex-direction:column;border-radius:18px;box-shadow:0 0 0 1px var(--line);overflow:hidden;max-height:260px;overflow-y:auto}
  .sa-pp{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:0;border-bottom:1px solid var(--line);background:var(--card-solid);font:inherit;text-align:left;cursor:pointer}
  .sa-pp:last-child{border-bottom:0}
  .sa-pp:hover{background:var(--sunk)}
  .sa-pp.on{background:rgba(181,122,232,.08)}
  .sa-pp .av{width:38px;height:38px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:13px;font-weight:700;color:#fff;background:var(--grad);object-fit:cover}
  .sa-pp .pb{flex:1;min-width:0}.sa-pp b{display:block;font-size:14.5px;font-weight:600;color:var(--ink)}
  .sa-pp span{display:block;font-size:12.5px;color:var(--text-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sa-pp .rd{width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--line);flex:none}
  .sa-pp.on .rd{box-shadow:inset 0 0 0 6px var(--ink)}
  .sa-pp.add{color:var(--ink);font-weight:600;font-size:14.5px}
  .sa-pp.add .av{background:var(--sunk);color:var(--ink);font-size:19px}
  .sa-list{display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none}
  .sa-list li{display:flex;gap:10px;font-size:14px;color:var(--text);line-height:1.45}
  .sa-list li i{font-size:18px;color:var(--text-3);flex:none;margin-top:1px}
  .sa-list li i.neg{color:var(--neg)}.sa-list li i.pos{color:var(--pos)}
  .sa-alert{display:flex;gap:10px;padding:12px 14px;border-radius:14px;background:var(--warn-t);font-size:13.5px;color:#7A5410;line-height:1.45}
  .sa-alert.neg{background:var(--neg-t);color:#9B2C2C}
  .sa-alert i{font-size:18px;flex:none;margin-top:1px}
  .sa-swr{display:flex;align-items:center;gap:12px;font-size:14px;color:var(--text)}
  .sa-swr span{flex:1}.sa-swr small{display:block;font-size:12.5px;color:var(--text-3)}
  .sa-toasts{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);display:flex;flex-direction:column;gap:10px;z-index:70;pointer-events:none}
  .sa-toast{display:flex;align-items:center;gap:14px;min-width:320px;max-width:calc(100vw - 32px);padding:12px 12px 12px 18px;border-radius:18px;background:var(--ink);color:#fff;font-size:14px;box-shadow:0 20px 40px -18px rgba(20,20,50,.6);pointer-events:auto;animation:saIn .25s ease}
  .sa-toast i.lead{font-size:18px;color:#C9B5F5}
  .sa-toast span{flex:1}
  .sa-toast button{height:34px;padding:0 14px;border:0;border-radius:99px;background:rgba(255,255,255,.14);color:#fff;font:600 13px 'Figtree',sans-serif;cursor:pointer}
  .sa-toast button:hover{background:rgba(255,255,255,.24)}
  .sa-toast .t{position:absolute;left:18px;right:18px;bottom:5px;height:2px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}
  .sa-toast{position:relative}
  .sa-toast .t i{display:block;height:100%;background:#C9B5F5;animation:saT 10s linear forwards}
  @keyframes saIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @keyframes saT{from{width:100%}to{width:0}}
  .sa-gone{opacity:.0;transition:opacity .25s}
  .sa-menu{position:absolute;z-index:55;min-width:210px;padding:6px;border-radius:18px;background:var(--card-solid);box-shadow:0 0 0 1px var(--line),0 24px 48px -20px rgba(20,20,50,.45)}
  .sa-menu button,.sa-menu a{display:flex;align-items:center;gap:10px;width:100%;height:42px;padding:0 12px;border:0;border-radius:12px;background:none;font:500 14px 'Figtree',sans-serif;color:var(--ink);cursor:pointer;text-decoration:none;text-align:left;white-space:nowrap}
  .sa-menu button:hover,.sa-menu a:hover{background:var(--sunk)}
  .sa-menu i{font-size:18px;color:var(--text-2)}
  .sa-menu .red,.sa-menu .red i{color:var(--neg)}
  .sa-menu hr{border:0;border-top:1px solid var(--line);margin:4px 6px}
  .sa-more{cursor:pointer}
  .sa-dots{width:48px;padding:0;justify-content:center}
  .sa-cancelled .cover{filter:grayscale(.85)}
  .chip.sa-chipon{box-shadow:0 0 0 1px var(--sel),var(--shadow);color:var(--ink);font-weight:600}
  .sa-covers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  .sa-cv{position:relative;height:92px;border:0;border-radius:16px;cursor:pointer;background:center/cover no-repeat var(--sunk);box-shadow:0 0 0 1px var(--line);font:600 12.5px 'Figtree',sans-serif;color:#fff;text-align:left;padding:0;overflow:hidden}
  .sa-cv span{position:absolute;left:10px;bottom:8px;z-index:1;text-shadow:0 1px 6px rgba(0,0,0,.5)}
  .sa-cvi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .sa-cv.grad{background:#16161E}
  .sa-cv.grad span{color:#fff;text-shadow:none}
  .cover .cvbrand{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .cover[data-cv]:not([data-cv=""]) .cvbrand{display:none}
  @media (max-width:767px){.cover .cvbrand{transform:translate(24px,12px) scale(.78);transform-origin:100% 50%}}
  .sa-cv.on{box-shadow:0 0 0 2px var(--ink)}
  .sa-cv.on::after{content:'';position:absolute;top:8px;right:8px;width:22px;height:22px;border-radius:50%;background:var(--ink) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M5 12l5 5L20 7'/%3E%3C/svg%3E") center/14px no-repeat}
  .sa-cv.up{background:none;border:1.5px dashed var(--line);box-shadow:none;color:var(--text-2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center}
  .sa-cv.up i{font-size:22px;color:var(--text-3)}.sa-cv.up span{position:static;text-shadow:none}
  tr.sa-new{background:rgba(181,122,232,.06)}
  .sa-off{display:flex;align-items:center;gap:12px;margin:0 0 18px;padding:12px 14px 12px 18px;border-radius:18px;background:var(--warn-t);color:#7A5410;font-size:14px}
  .sa-off i{font-size:20px}.sa-off span{flex:1;min-width:0}.sa-off b{color:#5E3F08}
  .sa-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:72px 24px;border-radius:28px;background:var(--card);box-shadow:var(--shadow);margin-bottom:20px}
  .sa-empty .ic0{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font-size:34px;color:#fff;background:var(--grad);box-shadow:0 18px 40px -18px rgba(181,122,232,.8);margin-bottom:6px}
  .sa-empty .ic0.grey{background:var(--sunk);color:var(--text-2);box-shadow:none}
  .sa-empty h2{font-size:22px;font-weight:700;color:var(--ink)}
  .sa-empty p{max-width:460px;font-size:15px;color:var(--text-2);line-height:1.5}
  .sa-empty .bt{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px}
  .sa-empty .bt a{text-decoration:none}
  .sa-setup{display:flex;flex-direction:column;border-radius:24px;background:var(--card);box-shadow:var(--shadow);overflow:hidden;margin-bottom:20px}
  .sa-setup .hd{padding:24px 26px 14px}.sa-setup .hd h2{font-size:20px;font-weight:700;color:var(--ink)}.sa-setup .hd p{font-size:14px;color:var(--text-2);margin-top:2px}
  .sa-setup .hd .bar{height:6px;border-radius:99px;background:var(--sunk);margin-top:14px;overflow:hidden}.sa-setup .hd .bar i{display:block;height:100%;width:6%;background:var(--grad)}
  .sa-step{display:flex;align-items:center;gap:16px;padding:16px 26px;border-top:1px solid var(--line)}
  .sa-step .n{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:700;font-size:14px;background:var(--sunk);color:var(--text-2)}
  .sa-step .tx{flex:1;min-width:0}.sa-step b{display:block;font-size:15px;color:var(--ink);font-weight:600}.sa-step span{font-size:13px;color:var(--text-2)}
  .sa-step a{text-decoration:none}
  @media (max-width:767px){.sa-covers{grid-template-columns:repeat(2,minmax(0,1fr))}.sa-step{flex-wrap:wrap}.sa-step .btn{margin-left:52px}}
  @media (max-width:767px){.sa-g2{grid-template-columns:minmax(0,1fr)}.sa-mh,.sa-mb,.sa-mf{padding-left:18px;padding-right:18px}.sa-mf{flex-wrap:wrap}.sa-mf .sa-note{flex-basis:100%}.sa-seg button{font-size:13px}.sa-toast{min-width:0}
    /* Pop-up forms slide up from the bottom; the buttons stay in reach */
    .sa-scrim{align-items:flex-end;padding:0}
    .sa-modal{width:100%;max-height:92vh;max-height:92dvh;border-radius:28px 28px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:saUp .24s ease}
    .sa-modal > *{flex:none}
    .sa-modal > .sa-mb{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch}
    .sa-mh{padding-top:18px}.sa-mh h2{font-size:20px}
    .sa-mf{padding-top:12px;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px));background:var(--card-solid)}
    .sa-mf .btn{flex:1 1 0;min-width:0;justify-content:center}
    .sa-seg{max-width:100%;overflow-x:auto;scrollbar-width:none}.sa-seg button{flex:none}
    /* Menus open as a sheet at the bottom */
    .sa-menu{position:fixed!important;top:auto!important;left:8px!important;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));padding:8px;border-radius:24px;z-index:85;box-shadow:0 0 0 100vmax rgba(22,22,30,.38);animation:saUp .2s ease}
    .sa-menu button,.sa-menu a{height:52px;font-size:15.5px;border-radius:16px;gap:14px}
    .sa-menu i{font-size:20px}
    .sa-drop{flex-wrap:wrap}.sa-drop .alt{margin-left:34px;white-space:normal}
    .sa-toasts{left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:none}
    .sa-toast{max-width:none}}
  @keyframes saUp{from{transform:translateY(28px);opacity:0}to{transform:none;opacity:1}}
  `;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const scrim = document.createElement('div'); scrim.className = 'sa-scrim';
  scrim.innerHTML = '<div class="sa-modal" role="dialog" aria-modal="true"></div>';
  const toasts = document.createElement('div'); toasts.className = 'sa-toasts'; toasts.setAttribute('aria-live', 'polite');
  document.body.append(scrim, toasts);
  const box = scrim.firstChild;
  // Clicks inside a form stay inside it (the form redraws, so the page-wide handler must not see them).
  box.addEventListener('click', e => e.stopPropagation());

  // ---------- helpers ----------
  const R = n => (n < 0 ? '−' : '') + '₹' + Math.abs(Math.round(n)).toLocaleString('en-IN');
  const num = v => +String(v || '').replace(/[^0-9]/g, '') || 0;
  const fmt = n => n ? n.toLocaleString('en-IN') : '';
  const TODAY = 'Mon 30 Nov 2026';
  const Q = new URLSearchParams(location.search);
  const onPW = /program-workspace/.test(location.pathname);
  const PK0 = onPW ? (Q.get('p') || 'cr-blr') : 'cr-blr', PK = PK0 === 'cr-malaysia' ? 'cr-mal' : PK0;
  const onPS = /person-v6/.test(location.pathname);
  const onPR = /production-v6/.test(location.pathname), PRK = Q.get('p') === 'SH' ? 'SH' : 'CR';
  const PRODS = {
    CR: {name:'Chidambara Rahasyam', budget:587000, roles:12, fees:310000, eg:'SHK-CR-BLR-260103-01', groups:['Venue and generator','Lighting, sound and photos','Promotion and props','Food and the rest']},
    SH: {name:'Sundara Hanuman', budget:584000, roles:7, fees:290000, eg:'SHK-SH-MAA-270124-03', groups:['Venue and generator','Lighting, sound and photos','Promotion, props and idols','Travel, food and the rest']},
  };
  const PR = PRODS[PRK];
  const COVERS = [['','Shuka banner'],['cr-stage','Stage, Bharatanatyam'],['sh-stage','Stage, Ramayana drama'],['cr','Chidambara Rahasyam'],['sh','Sundara Hanuman'],['nirantara','Stage photo'],['taal','Music photo']];
  const PROG = {
    'cr-blr': {name:'Chidambara Rahasyam · Bengaluru', short:'CR · Bengaluru', done:6, tasks:8, spent:567600, topay:152400, fees:310000, filled:10, roles:10, money:'₹6,00,000 received and ₹2,35,000 paid to artists'},
    'sh-maa': {name:'Sundara Hanuman · Chennai', short:'SH · Chennai', done:1, tasks:8, spent:0, topay:0, fees:190000, filled:4, roles:7, money:'Vinay’s ₹20,000 advance'},
    'cr-mal': {name:'Chidambara Rahasyam · Malaysia', short:'CR · Malaysia', done:8, tasks:8, spent:270000, topay:0, fees:0, filled:0, roles:0, money:'₹5,00,000 grant and ₹2,70,000 of costs'},
  };
  const P = PROG[PK] || PROG['cr-blr'];
  const COSTS = {
    'cr-blr': [['Videographer',25000,0],['Venue, Shankaraa Foundation',60000,60000],['Generator',10000,12000],['Ambience and parking',5000,4500],['Lighting artist',25000,25000],['Lighting equipment rental',30000,34000],['Sound engineer',20000,20000],['Sound equipment rental',30000,30000],['Photographer',15000,15000],['Promotion and poster making',20000,18500],['Props (black cloth, stands)',8000,9200],['Food and snacks',20000,23400],['Security',6000,6000],['Waste management',3000,0]],
    'sh-maa': [['Venue, Narada Gana Sabha',50000,0],['Generator',10000,0],['Lighting, sound and photos',135000,0],['Promotion, props and idols',40000,0],['Travel, food and the rest',59000,0]],
  };
  COSTS['cr-mal'] = COSTS['cr-blr'];
  const PEOPLE = [
    ['Janardhan','Violin · last fee ₹40,000 in Bengaluru','janardhan'],['Adamya Ramanand','Mridangam','adamya'],['Akash and Subramanya','Bhattru for rahasyam','akash'],
    ['Archana and Samanvi','Vocalists','archana'],['Chandana','Shivakamasundari dancer · team','chandana'],['Chandana Priya','Sita dancer','chandana-priya'],
    ['Nidhaga Karunad','Nataraja dancer','nidhaga'],['Pathangi Brothers','Vocalists','pathangi'],['Samarth S','Vyaghrapada','samarth'],
    ['Sharath','Patanjali and Nattuvangam','sharath'],['Vinay Varanasi','Storyteller · team','vinay'],
  ];
  const ROLES = {
    'Violin': {plan:40000, sug:'Janardhan', why:'Played violin in Bengaluru'},
    'Angada dancer': {plan:35000}, 'Nadaswaram': {plan:25000},
  };
  const PAY = {
    fee:  {to:'Nidhaga Karunad', sub:'Nataraja dancer', amt:40000, hint:'Agreed fee ₹40,000, nothing paid yet.'},
    bill: {to:'Shree Lights', sub:'Lighting equipment · bill of 5 Jan', amt:34000, hint:'Bill of 5 Jan for ₹34,000. It is late.'},
    back: {to:'Vinay Varanasi', sub:'Generator ₹12,000 · rehearsal lunch ₹4,800', amt:16800, hint:'Vinay paid these himself. Paying back clears his line.'},
  };
  const ini = n => n.split(' ').filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('');
  const av = p => p[2] ? `<img class="av" src="photos/people/${p[2]}.jpg" alt="">` : `<span class="av">${ini(p[0])}</span>`;

  // ---------- state ----------
  let S = {}, view = 'choose', ctx = {};
  const reset = (extra) => { S = Object.assign({t:'fee', proof:'UPI screenshot', dir:'add', owner:'Vinay', who:'shuka', pocket:'Vinay', back:'yes', agreed:'yes', adv:'return', holder:'Vinay', pay:'upi', q:''}, extra || {}); };
  reset();

  // ---------- building blocks ----------
  const head = (t, p, back) => `<div class="sa-mh">${back ? `<button class="sa-bk" data-go="${back}" aria-label="Back"><i class="ti ti-arrow-left"></i></button>` : ''}<div><h2>${t}</h2><p>${p}</p></div><button class="sa-x" data-x aria-label="Close"><i class="ti ti-x"></i></button></div>`;
  const foot = (note, btns) => `<div class="sa-mf"><span class="sa-note">${note}</span>${btns}</div>`;
  const sel = (l, v, i, sub) => `<div class="field"><label>${l}</label><div class="sa-sel"><i class="ti ti-${i}"></i>${v}${sub ? `<small>· ${sub}</small>` : ''}<i class="ti ti-chevron-down chev"></i></div></div>`;
  const inp = (l, k, i, ph, opt) => `<div class="field ${opt && opt.err ? 'sa-err' : ''}" id="f-${k}"><label>${l}${opt && opt.em ? `<em>${opt.em}</em>` : ''}</label><div class="input"><i class="ti ti-${i}"></i><input data-k="${k}" value="${S[k] == null ? '' : S[k]}" placeholder="${ph || ''}" ${i === 'currency-rupee' ? 'inputmode="numeric"' : ''}></div>${opt && opt.err ? `<div class="sa-hint neg" style="margin-top:0">${opt.err}</div>` : ''}</div>`;
  const seg = (k, opts) => `<div class="sa-seg" data-seg="${k}">${opts.map(o => `<button type="button" data-v="${o[0]}" class="${S[k] === o[0] ? 'on' : ''}">${o[1]}</button>`).join('')}</div>`;
  const fseg = (l, k, opts) => `<div class="field"><label>${l}</label>${seg(k, opts)}</div>`;
  const proof = () => fseg('Proof', 'proof', [['UPI screenshot','UPI screenshot'],['Bank slip','Bank slip'],['No proof','No proof']])
    + (S.proof === 'No proof' ? '' : `<div class="sa-drop"><i class="ti ti-photo-up"></i><span><b>Drop the ${S.proof === 'Bank slip' ? 'bank slip' : 'UPI screenshot'} here</b> or click to choose</span></div>`);
  const chg = rows => `<div class="sa-chg" id="sa-chg"><small>What changes</small>${rows.map(r => `<div class="ln"><b>${r[0]}</b><span class="to">${r[3] ? r[3] : `<s>${r[1]}</s><i class="ti ti-arrow-right"></i><b>${r[2]}</b>`}</span></div>`).join('')}</div>`;
  const okBtn = (t, icon, cls) => `<button class="btn ${cls || 'dark'}" data-save><i class="ti ti-${icon || 'check'}"></i>${t}</button>`;
  const doneV = (d) => `<div class="sa-mh" style="padding-bottom:0"><button class="sa-x" data-x aria-label="Close"><i class="ti ti-x"></i></button></div>
    <div class="sa-done"><span class="ok ${d.tone || ''}"><i class="ti ti-${d.icon || 'check'}"></i></span><h2>${d.title}</h2><p>${d.line}</p></div>
    <div class="sa-mb">${d.rows ? chg(d.rows) : ''}${d.next ? `<div class="sa-hint" style="margin-top:0;text-align:center">${d.next}</div>` : ''}</div>
    ${foot(`Saved ${TODAY} by Sindhuri.`, (d.again ? `<button class="btn" data-go="${d.again}">${d.againText || 'Add another'}</button>` : '') + '<button class="btn dark" data-x>Done</button>')}`;

  // ---------- views ----------
  const V = {};
  // Record money
  V.choose = () => head('Record money', 'What kind of money moved?') + `<div class="sa-mb">
      <button class="sa-kind" data-go="in"><span class="ki"><i class="ti ti-arrow-down-left"></i></span><span class="kb"><b>Money in</b><span>Money Shuka received</span><em>For example Tikkl ticket money or a grant</em></span><i class="ti ti-chevron-right"></i></button>
      <button class="sa-kind" data-go="pay"><span class="ki"><i class="ti ti-arrow-up-right"></i></span><span class="kb"><b>Payment</b><span>Money Shuka paid someone</span><em>An artist fee, a bill, or paying back a team member</em></span><i class="ti ti-chevron-right"></i></button>
      <button class="sa-kind" data-go="fund"><span class="ki"><i class="ti ti-building-bank"></i></span><span class="kb"><b>Fund entry</b><span>A change to the Shuka fund, outside any program</span><em>A donation, or money taken out of the fund</em></span><i class="ti ti-chevron-right"></i></button>
    </div>${foot('You can also record money from a program’s Money tab.', '<button class="btn" data-x>Cancel</button>')}`;
  V.in = () => { if (S.amt == null) S.amt = '2,00,000';
    return head('Money in', 'Money Shuka received. It lowers To receive.', 'choose') + `<div class="sa-mb">${sel('Program', 'Chidambara Rahasyam · Bengaluru', 'calendar-event')}
      <div class="sa-g2">${sel('From', 'Tikkl', 'ticket', 'ticket sales')}${inp('Amount', 'amt', 'currency-rupee', '0', {err: S.errAmt})}</div>
      <div class="sa-hint" id="sa-live1"></div>
      ${inp('Received on', 'date', 'calendar', TODAY)}${proof()}${chg([['To receive', R(200000), R(200000)]])}</div>`
      + foot('Only Admins can record money.', '<button class="btn" data-go="choose">Back</button>' + okBtn('Save money in')); };
  V.pay = () => { const p = ctx.to ? {to:ctx.to, sub:ctx.sub || '', amt:ctx.amt || 0, hint:ctx.hint || ''} : PAY[S.t]; if (S.amt == null) S.amt = fmt(p.amt);
    return head('Payment', 'Money Shuka paid. It lowers To pay.', 'choose') + `<div class="sa-mb">
      ${ctx.to ? '' : `<div class="field"><label>What is it for?</label>${seg('t', [['fee','Artist fee'],['bill','Bill'],['back','Pay back']])}</div>`}
      ${sel(S.t === 'back' ? 'Pay back to' : 'Pay to', p.to, S.t === 'bill' ? 'receipt' : 'user', p.sub)}${sel('Program', ctx.to && PK !== 'cr-mal' ? P.name : PROG['cr-blr'].name, 'calendar-event')}
      <div class="sa-g2">${inp('Amount', 'amt', 'currency-rupee', '0', {err: S.errAmt})}${inp('Paid on', 'date', 'calendar', TODAY)}</div>
      <div class="sa-hint" id="sa-live1"></div>
      ${sel('Paid from', 'Shuka money', 'building-bank')}${proof()}${chg([['To pay', R(152400), R(152400)]])}</div>`
      + foot('Payment details are visible to Admins only.', '<button class="btn" data-go="choose">Back</button>' + okBtn('Save payment')); };
  V.fund = () => { if (S.amt == null) S.amt = '25,000'; if (S.reason == null) S.reason = 'A donation from a well-wisher';
    return head('Fund entry', 'For money that isn’t part of a program.', 'choose') + `<div class="sa-mb">
      ${fseg('Add or take out?', 'dir', [['add','Add to the fund'],['out','Take money out']])}
      <div class="sa-g2">${inp('Amount', 'amt', 'currency-rupee', '0')}${inp('Date', 'date', 'calendar', TODAY)}</div>
      ${inp('Reason', 'reason', 'note', S.dir === 'add' ? 'e.g. A donation' : 'Why is money taken out?')}
      ${chg([['Shuka fund', R(230000), R(230000)]])}</div>`
      + foot('Kept in the fund history. Admins only.', '<button class="btn" data-go="choose">Back</button>' + okBtn('Save entry')); };
  V.done = () => doneV(S.last);

  // Add task
  V.task = () => head('Add a task', P.name) + `<div class="sa-mb">
      ${inp('What needs to be done?', 'task', 'checkbox', 'e.g. Confirm the sound engineer', {err: S.errTask})}
      <div class="field"><label>Who will do it?</label>${seg('owner', [['Sindhuri','Sindhuri'],['Vinay','Vinay'],['Chandana','Chandana'],['none','No one yet']])}</div>
      <div class="sa-g2">${inp('Due by', 'due', 'calendar', 'Fri 11 Dec 2026')}${sel('Program', P.short, 'calendar-event')}</div>
      <div class="sa-swr"><span>Remind ${S.owner === 'none' ? 'the team' : S.owner} 2 days before<small>On their Dashboard and in Notifications</small></span><button class="switch ${S.remind === false ? '' : 'on'}" data-sw="remind" aria-label="Remind"></button></div>
      ${chg([['Tasks', `${P.done} of ${P.tasks} done`, `${P.done} of ${P.tasks + 1} done`]])}</div>`
      + foot('Anyone on the team can tick a task done.', '<button class="btn" data-x>Cancel</button>' + okBtn('Add task', 'plus'));

  // Add a bill or cost
  const lines = () => COSTS[PK] || COSTS['cr-blr'];
  V.cost = () => { const L = lines(); if (S.line == null) S.line = 0; const l = L[S.line]; if (S.amt == null) S.amt = fmt(l[1] - l[2] > 0 ? l[1] - l[2] : 0);
    return head('Add a bill', `A cost for ${P.name}. Attach the bill so it can be checked later.`) + `<div class="sa-mb">
      <div class="field"><label>Cost line</label><div class="sa-native"><i class="ti ti-receipt"></i><select data-k="line">${L.map((x, i) => `<option value="${i}" ${+S.line === i ? 'selected' : ''}>${x[0]}</option>`).join('')}</select><i class="ti ti-chevron-down chev"></i></div></div>
      <div class="sa-g2">${inp('Amount', 'amt', 'currency-rupee', '0', {err: S.errAmt})}${inp('Bill date', 'date', 'calendar', TODAY)}</div>
      <div class="sa-meter" id="sa-meter"></div>
      <div class="field"><label>Who paid?</label>${seg('who', [['shuka','Shuka money'],['pocket','Someone’s pocket'],['later','Not paid yet']])}</div>
      ${S.who === 'pocket' ? `<div class="sa-g2"><div class="field"><label>Who paid from their pocket?</label>${seg('pocket', [['Vinay','Vinay'],['Chandana','Chandana'],['Sindhuri','Sindhuri']])}</div><div class="field"><label>Pay them back?</label>${seg('back', [['yes','Yes'],['no','No, a gift']])}</div></div>
        <div class="sa-hint">${S.back === 'yes' ? `A pay back line is added under ${S.pocket}’s name in To pay.` : `Nothing is owed to ${S.pocket}. It is still counted as a cost.`}</div>` : ''}
      ${S.who === 'later' ? '<div class="sa-hint">The amount goes into To pay until the bill is paid.</div>' : ''}
      <div class="sa-drop"><i class="ti ti-file-upload"></i><span><b>Drop the bill photo or PDF</b> or click to choose</span><a class="alt" href="bills-v6.html">From Bills to sort (5)</a></div>
      ${chg([['Spent on this program', R(P.spent), R(P.spent)], ['To pay', R(P.topay), R(P.topay)]])}</div>`
      + foot('A bill counts once it has an amount and a cost line.', '<button class="btn" data-x>Cancel</button>' + okBtn('Add bill', 'plus')); };

  // Fill a role
  const role = () => ctx.role || 'Violin';
  V.assign = () => { const r = ROLES[role()] || {plan:ctx.plan || 0}, sug = r.sug;
    if (S.picked == null && sug && !ctx.person) S.picked = sug; if (ctx.person && S.picked == null) S.picked = ctx.person;
    if (S.fee == null) S.fee = fmt(r.plan);
    const q = (S.q || '').toLowerCase(), list = PEOPLE.filter(p => !q || p[0].toLowerCase().includes(q) || p[1].toLowerCase().includes(q));
    const sorted = sug && !q ? [PEOPLE.find(p => p[0] === sug), ...list.filter(p => p[0] !== sug)] : list;
    const pickedNew = S.picked && !PEOPLE.find(p => p[0] === S.picked);
    return head('Fill a role', `${PROG['sh-maa'].name}`) + `<div class="sa-mb">
      <div class="sa-role"><span class="ri"><i class="ti ti-music"></i></span><div><b>${role()}</b><span>${r.plan ? `${R(r.plan)} planned` : 'No fee planned yet'} · open</span></div><span class="badge b-warn">Open role</span></div>
      <div class="field ${S.errPick ? 'sa-err' : ''}"><label>Who will play it?</label>
        <div class="input" style="height:46px"><i class="ti ti-search"></i><input data-k="q" value="${S.q || ''}" placeholder="Search Artists and team"></div>
        <div class="sa-people">${pickedNew ? `<button class="sa-pp on" data-pick="${S.picked}"><span class="av">${ini(S.picked)}</span><span class="pb"><b>${S.picked}</b><span>Just added · ${S.pSkill || role()}</span></span><span class="rd"></span></button>` : ''}
          ${sorted.slice(0, 6).map(p => `<button class="sa-pp ${S.picked === p[0] ? 'on' : ''}" data-pick="${p[0]}">${av(p)}<span class="pb"><b>${p[0]}</b><span>${p[0] === sug ? `${r.why} · asked ₹45,000 for Chennai` : p[1]}</span></span>${p[0] === sug ? '<span class="badge b-pos">Suggested</span>' : ''}<span class="rd"></span></button>`).join('')}
          ${sorted.length ? '' : `<div style="padding:14px;font-size:13.5px;color:var(--text-2)">No one called “${S.q}” yet.</div>`}
          <button class="sa-pp add" data-go="person"><span class="av"><i class="ti ti-user-plus"></i></span><span class="pb"><b>Add a new person</b><span>Stays in this form · saved to Artists and team</span></span></button>
        </div>${S.errPick ? '<div class="sa-hint neg" style="margin-top:0">Pick a person, or add a new one.</div>' : ''}</div>
      <div class="sa-g2">${inp('Fee for this program', 'fee', 'currency-rupee', '0')}<div class="field"><label>Fee agreed?</label>${seg('agreed', [['yes','Agreed'],['talk','Still talking']])}</div></div>
      <div class="sa-hint">${S.picked === 'Janardhan' ? 'Janardhan asked ₹45,000 for Chennai. His last fee was ₹40,000 in Bengaluru. Fees are agreed per program; the last fee is only a hint.' : 'Fees are agreed per program. A person’s last fee is only a hint.'}</div>
      ${chg([['Roles filled', `${PROG['sh-maa'].filled} of ${PROG['sh-maa'].roles}`, `${PROG['sh-maa'].filled + 1} of ${PROG['sh-maa'].roles}`], ['Artist fees agreed', R(190000), R(190000)]])}</div>`
      + foot('', '<button class="btn link" data-notused>Mark role not used</button><button class="btn" data-x>Cancel</button>' + okBtn('Fill role')); };
  V.person = () => { if (ctx.edit && S.pName == null) { S.pName = ((document.querySelector('.pid h1') || {}).textContent || '').trim(); S.pSkill = (((document.querySelector('.pid p') || {}).textContent || '').split('·')[0] || '').trim(); S.pay = S.pay || 'upi'; }
    if (S.pSkill == null) S.pSkill = ctx.role || '';
    if (ctx.edit) return head(ctx.edit === 'pay' ? 'Edit payment details' : 'Edit person', ctx.edit === 'pay' ? 'Only Admins can see these.' : 'Changes show everywhere this person appears.') + `<div class="sa-mb">
      ${ctx.edit === 'pay' ? '' : `${inp('Full name', 'pName', 'user', 'e.g. Raghav Kumar', {err: S.errName})}<div class="sa-g2">${inp('What they do', 'pSkill', 'music', 'e.g. Violin')}${inp('Phone', 'pPhone', 'phone', '98450 00000', {em:'optional'})}</div>`}
      <div class="field"><label>How to pay them</label>${seg('pay', [['upi','UPI'],['bank','Bank transfer'],['cash','Cash']])}</div>
      ${S.pay === 'upi' ? inp('UPI ID', 'pUpi', 'at', 'name@okbank', {em:'optional'}) : S.pay === 'bank' ? inp('Account details', 'pBank', 'building-bank', 'Account number and IFSC', {em:'optional'}) : ''}
      ${inp('Usual fee', 'pFee', 'currency-rupee', '0', {em:'optional · a hint only'})}</div>`
      + foot('', '<button class="btn" data-x>Cancel</button>' + okBtn('Save changes'));
    return head('Add a new person', ctx.role ? `They’ll be picked for ${ctx.role} when you save.` : 'Saved to Artists and team.', ctx.role ? 'assign' : '') + `<div class="sa-mb">
      ${inp('Full name', 'pName', 'user', 'e.g. Raghav Kumar', {err: S.errName})}
      <div class="sa-g2">${inp('What they do', 'pSkill', 'music', 'e.g. Violin')}${inp('Phone', 'pPhone', 'phone', '98450 00000', {em:'optional'})}</div>
      <div class="field"><label>How to pay them</label>${seg('pay', [['upi','UPI'],['bank','Bank transfer'],['cash','Cash']])}</div>
      ${S.pay === 'upi' ? inp('UPI ID', 'pUpi', 'at', 'name@okbank', {em:'optional'}) : S.pay === 'bank' ? inp('Account details', 'pBank', 'building-bank', 'Add later in their profile', {em:'optional'}) : ''}
      ${inp('Usual fee', 'pFee', 'currency-rupee', '0', {em:'optional · a hint only'})}</div>`
      + foot('You can add a photo and more details in their profile later.', `<button class="btn" data-go="${ctx.role ? 'assign' : 'x'}">${ctx.role ? 'Back' : 'Cancel'}</button>` + okBtn('Add person', 'user-plus')); };

  // Cancel / delete a program
  V.cancel = () => { const sh = PK === 'sh-maa';
    return head(`Cancel this program?`, P.name) + `<div class="sa-mb">
      <ul class="sa-list">
        <li><i class="ti ti-ban"></i><span>Its status becomes <b>Cancelled</b> and its figures lock. You can reopen it later.</span></li>
        <li><i class="ti ti-receipt"></i><span>Money already moved stays in the records: ${P.money}.</span></li>
        ${sh ? '<li><i class="ti ti-calendar-x"></i><span><b>₹1,70,000 due later</b> to 4 artists is cleared. Nothing more is paid.</span></li><li><i class="ti ti-checklist"></i><span><b>7 open tasks</b> are closed.</span></li>' : '<li><i class="ti ti-alert-circle neg"></i><span><b>₹1,52,400 to pay</b> and <b>₹2,00,000 to receive</b> stay open until they are settled.</span></li>'}
      </ul>
      ${sh ? `<div class="field"><label>What happens to Vinay’s ₹20,000 advance?</label>${seg('adv', [['return','Vinay returns it'],['keep','Shuka takes the loss']])}</div>
      <div class="sa-hint">${S.adv === 'return' ? 'It shows in To receive until Vinay hands it back.' : 'It is counted as this program’s loss and taken from the Shuka fund.'}</div>
      <div class="sa-alert"><i class="ti ti-building"></i><span><b>Narada Gana Sabha is booked but not paid.</b> Let the sabha know about Sun 24 Jan.</span></div>` : '<div class="sa-alert neg"><i class="ti ti-alert-triangle"></i><span><b>The show has already happened.</b> Usually you settle and close a program instead of cancelling it.</span></div>'}
      ${inp('Why is it cancelled?', 'why', 'note', 'e.g. The venue is no longer free', {em:'optional'})}</div>`
      + foot('Only Admins can cancel a program.', '<button class="btn" data-x>Keep program</button>' + okBtn('Cancel program', 'ban', 'red')); };
  V.del = () => head('This program can’t be deleted', P.name) + `<div class="sa-mb">
      <div class="sa-alert neg"><i class="ti ti-lock"></i><span><b>It has money recorded</b>: ${P.money}. Programs with money are kept so the books stay complete.</span></div>
      <ul class="sa-list"><li><i class="ti ti-ban"></i><span>If it isn’t happening, <b>cancel it</b>. It keeps its history and can be reopened.</span></li>
      <li><i class="ti ti-trash"></i><span>Only a program with no money in it, like a draft, can be deleted. You can undo a delete for 10 seconds.</span></li></ul></div>`
    + foot('', '<button class="btn" data-x>Close</button><button class="btn dark" data-go="cancel"><i class="ti ti-ban"></i>Cancel it instead</button>');

  // Shuka money held by a team member
  V.hold = () => head('Give Shuka money to someone', 'For cash a team member takes for show-day costs.') + `<div class="sa-mb">
      ${fseg('Who is taking it?', 'holder', [['Vinay','Vinay'],['Chandana','Chandana'],['Sindhuri','Sindhuri']])}
      <div class="sa-g2">${inp('Amount', 'hAmt', 'currency-rupee', '0', {err: S.errAmt})}${inp('Date', 'date', 'calendar', TODAY)}</div>
      ${inp('What is it for?', 'hFor', 'note', 'e.g. Show-day food and auto fares')}
      ${sel('Program', P.name === PROG['cr-mal'].name ? PROG['sh-maa'].name : P.name, 'calendar-event')}
      ${proof()}
      ${chg([['Held by the team', R(0), R(0)]])}
      <div class="sa-hint">This is still Shuka’s money, so the fund doesn’t change. When ${S.holder} is back, record the bills paid from it and what is handed back.</div></div>`
    + foot('Only Admins can give out Shuka money.', '<button class="btn" data-x>Cancel</button>' + okBtn('Give money', 'arrow-right'));
  V.handback = () => { const held = ctx.held || 0; if (S.spent == null) S.spent = ''; if (S.ret == null) S.ret = '';
    return head(`${ctx.holder || 'Vinay'} hands back money`, `Holding ${R(held)} since ${TODAY}`) + `<div class="sa-mb">
      <div class="sa-g2">${inp('Spent on bills', 'spent', 'receipt', '0', {err: S.errAmt})}${inp('Handed back in cash', 'ret', 'currency-rupee', '0')}</div>
      <div class="sa-drop"><i class="ti ti-file-upload"></i><span><b>Drop the bills paid from this money</b> or click to choose</span></div>
      ${chg([['Still holding', R(held), R(held)]])}</div>`
    + foot('Bills added here count as costs for the program.', '<button class="btn" data-x>Cancel</button>' + okBtn('Save')); };

  // Default cover: ink with the outlined name followed by the outlined parrot, which faces the name.
  // Shown on any .cover that has no photo chosen.
  const BRAND = `<svg class="cvbrand" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><svg x="100%" y="50%" overflow="visible"><text x="-142" y="15" text-anchor="end" font-family="Figtree,sans-serif" font-weight="700" font-size="44" letter-spacing="-.9" fill="none" stroke="#fff" stroke-width="1.2" stroke-opacity=".42">Shuka</text><g transform="translate(-56 -28.6) scale(-2.2 2.2) rotate(-8 13 13)" fill="none" stroke="#fff" stroke-width=".55" stroke-linejoin="round" stroke-opacity=".42"><path d="M13 0 A13 13 0 0 1 26 13 A13 13 0 0 1 13 26 H0 V13 A13 13 0 0 1 13 0 Z"/><path d="M26 9.4 H28 A3 3 0 0 1 28 15.4 H25.8" fill="#E9709E" stroke="#E9709E" stroke-opacity="1"/><circle cx="9.5" cy="9.5" r="2.3"/></g></svg></svg>`;
  const brandCovers = () => document.querySelectorAll('.cover').forEach(c => { if (!c.querySelector('.cvbrand')) c.insertAdjacentHTML('afterbegin', BRAND); });
  brandCovers(); new MutationObserver(brandCovers).observe(document.body, {childList: true, subtree: true});
  // Production: edit name and code, usual roles, usual cost lines, cover
  V.prodEdit = () => { const nw = ctx.create; if (S.tName == null) S.tName = nw ? '' : PR.name; if (S.tCode == null) S.tCode = nw ? '' : PRK; if (S.tAbout == null) S.tAbout = '';
    return head(nw ? 'Add a production' : 'Edit production', nw ? 'A show Shuka performs. Its usual roles and costs are copied into each program.' : 'Name, short code and a line about the show.') + `<div class="sa-mb">
      ${inp('Title', 'tName', 'masks-theater', 'e.g. Sundara Hanuman', {err: S.errName})}
      <div class="sa-g2">${inp('Short code', 'tCode', 'hash', 'e.g. SH', {em:'2 to 4 letters', err: S.errCode})}<div class="field"><label>Program codes look like</label><div class="sa-sel" id="sa-eg" style="font-variant-numeric:tabular-nums"></div></div></div>
      <div class="sa-hint" id="sa-live1"></div>
      ${inp('About', 'tAbout', 'note', 'A short line about the show', {em:'optional'})}</div>`
      + foot(nw ? 'You can add roles and cost lines next.' : 'Only Admins can change a production.', '<button class="btn" data-x>Cancel</button>' + okBtn(nw ? 'Add production' : 'Save changes', nw ? 'plus' : 'check')); };
  V.prodRole = () => { const ed = !!ctx.edit, pg = ctx.prog; if (S.rName == null) S.rName = ''; if (S.rFee == null) S.rFee = ''; if (S.rWho == null) S.rWho = '';
    return head(ed ? 'Edit usual role' : pg ? 'Add a role' : 'Add a usual role', pg ? `${PROG['sh-maa'].name}. It starts as an open role.` : `${PR.name}. Every new program starts with it as a suggestion.`) + `<div class="sa-mb">
      ${inp('Role', 'rName', 'music', 'e.g. Flute', {err: S.errName})}
      <div class="sa-g2"><div class="field"><label>${pg ? 'Who might play it' : 'Usual artist'} <em>optional</em></label><div class="sa-native"><i class="ti ti-user"></i><select data-k="rWho"><option value="">No one yet</option>${PEOPLE.map(x => `<option ${S.rWho === x[0] ? 'selected' : ''}>${x[0]}</option>`).join('')}</select><i class="ti ti-chevron-down chev"></i></div></div>
      ${inp(pg ? 'Fee planned' : 'Usual fee', 'rFee', 'currency-rupee', '0', {em:'a hint only'})}</div>
      <div class="sa-hint">${pg ? 'The fee is agreed when you fill the role.' : 'Changing a usual role never changes programs that already exist.'}</div>
      ${pg ? chg([['Roles filled', `4 of 7`, `4 of 8`], ['Artist fees planned', R(290000), R(290000)]]) : chg([['Usual roles', `${PR.roles}`, `${PR.roles + (ed ? 0 : 1)}`], ['Usual artist fees', R(PR.fees), R(PR.fees)]])}</div>`
      + foot('', '<button class="btn" data-x>Cancel</button>' + okBtn(ed ? 'Save role' : 'Add role', ed ? 'check' : 'plus')); };
  V.prodLine = () => { const ed = !!ctx.edit; if (S.lGroup == null) S.lGroup = PR.groups[1]; if (S.lName == null) S.lName = ''; if (S.lAmt == null) S.lAmt = '';
    return head(ed ? 'Edit cost line' : 'Add a usual cost line', `${PR.name}. Copied into every new program’s budget.`) + `<div class="sa-mb">
      ${ed ? '' : `<div class="field"><label>Group</label><div class="sa-native"><i class="ti ti-folder"></i><select data-k="lGroup">${PR.groups.map(g => `<option ${S.lGroup === g ? 'selected' : ''}>${g}</option>`).join('')}</select><i class="ti ti-chevron-down chev"></i></div></div>`}
      <div class="sa-g2">${inp('Cost line', 'lName', 'receipt', 'e.g. Makeup artist', {err: S.errName})}${inp('Usual budget', 'lAmt', 'currency-rupee', '0')}</div>
      ${chg([['Usual costs per program', R(PR.budget), R(PR.budget)], ['Shuka ideation, 10%', R(PR.budget / 10), R(PR.budget / 10)]])}
      <div class="sa-hint">The 10% for Shuka ideation and 10% kept aside follow the costs. Change the rules in Settings.</div></div>`
      + foot('', '<button class="btn" data-x>Cancel</button>' + okBtn(ed ? 'Save line' : 'Add line', ed ? 'check' : 'plus')); };
  V.cover = () => { if (S.cv == null) S.cv = (document.querySelector('.cover') || {}).dataset ? (document.querySelector('.cover').dataset.cv || '') : '';
    return head('Change cover', 'Shown at the top of the page and in lists.') + `<div class="sa-mb"><div class="sa-covers">
      ${COVERS.map(c => `<button class="sa-cv ${c[0] ? '' : 'grad'} ${S.cv === c[0] ? 'on' : ''}" data-cv="${c[0]}">${c[0] ? `<img class="sa-cvi" src="photos/${c[0]}.jpg" alt="">` : ''}<span>${c[1]}</span></button>`).join('')}
      <button class="sa-cv ${S.cv === 'up' ? 'on' : ''} ${S.cvUrl ? '' : 'up'}" data-cv="up">${S.cvUrl ? `<img class="sa-cvi" src="${S.cvUrl}" alt=""><span>${S.cvName}</span>` : '<i class="ti ti-photo-up"></i><span>Upload a photo</span>'}</button></div>
      <div class="sa-hint" style="margin-top:0">A wide photo works best, at least 1600 pixels across.</div></div>`
      + foot('', '<button class="btn" data-x>Cancel</button>' + okBtn('Use this cover')); };

  // New production (from Programs, Productions or an empty screen)
  const onPRS = /productions-v6/.test(location.pathname);
  V.newProd = () => { if (S.tName == null) S.tName = ''; if (S.tCode == null) S.tCode = ''; if (S.setup == null) S.setup = 'blank'; if (S.cv == null) S.cv = '';
    const opt = (k, t, sub) => `<button type="button" class="sa-kind" data-setup="${k}" style="padding:14px;gap:12px;${S.setup === k ? 'box-shadow:0 0 0 1.5px var(--ink)' : ''}"><span class="sa-pp" style="all:unset"><span class="rd" style="display:block;width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 ${S.setup === k ? '6px var(--ink)' : '1.5px var(--line)'}"></span></span><span class="kb"><b style="font-size:14.5px">${t}</b><span style="font-size:12.5px">${sub}</span></span></button>`;
    return head('New production', 'A show Shuka stages in different cities. Programs come next.') + `<div class="sa-mb">
      <div class="sa-g2" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr)">${inp('Title', 'tName', 'masks-theater', 'Title of the show', {err: S.errName})}${inp('Short code', 'tCode', 'hash', 'XX', {em:'2 to 3 letters', err: S.errCode})}</div>
      <div class="sa-hint" id="sa-live1"></div>
      <div class="field"><label>Start the usual roles and costs from</label><div class="sa-g2" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">
        ${opt('blank', 'Blank', 'Add roles later')}${opt('SH', 'Copy SH', '7 roles, 15 cost lines')}${opt('CR', 'Copy CR', '12 roles, 14 cost lines')}</div></div>
      <div class="field"><label>Poster or cover <em>optional</em></label><div class="sa-covers" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        <button class="sa-cv grad ${S.cv === '' ? 'on' : ''}" data-cv=""><span>Shuka banner</span></button>
        <button class="sa-cv ${S.cv === 'up' ? 'on' : ''} ${S.cvUrl ? '' : 'up'}" data-cv="up">${S.cvUrl ? `<img class="sa-cvi" src="${S.cvUrl}" alt=""><span>${S.cvName}</span>` : '<i class="ti ti-photo-up"></i><span>Upload a poster</span>'}</button></div></div>
      ${chg([['Productions', '2', '3']])}</div>`
      + foot('You can change everything later.', '<button class="btn" data-x>Cancel</button>' + okBtn('Create production', 'plus')); };
  V.newProdDone = () => { const n = S.tName.trim(), c = S.tCode;
    return `<div class="sa-mh" style="padding-bottom:0"><button class="sa-x" data-x aria-label="Close"><i class="ti ti-x"></i></button></div>
    <div class="sa-done"><span class="ok"><i class="ti ti-masks-theater"></i></span><h2>${n} is ready</h2><p>Code <b>${c}</b>. Programs will be named like SHK-${c}-CITY-YYMMDD-NN. ${S.setup === 'blank' ? 'Add its usual roles and cost lines when you’re ready.' : `Its usual roles and costs are copied from ${S.setup === 'SH' ? 'Sundara Hanuman' : 'Chidambara Rahasyam'}, so you can change them.`}</p></div>
    <div class="sa-mb">${chg([['Productions', '2', '3']])}</div>
    ${foot(`Saved ${TODAY} by Sindhuri.`, `<button class="btn" data-x>Done</button><a class="btn dark" href="new-program-v6.html" style="text-decoration:none"><i class="ti ti-calendar-plus"></i>Start a program</a>`)}`; };

  // ---------- live updates (no re-render while typing) ----------
  const setTo = (i, txt) => { const b = box.querySelectorAll('#sa-chg .ln .to b')[i]; if (b) b.textContent = txt; };
  const LIVE = {
    in: () => { const a = num(S.amt); setTo(0, R(200000 - a)); const h = box.querySelector('#sa-live1');
      h.className = 'sa-hint ' + (a > 200000 ? 'neg' : ''); h.textContent = a > 200000 ? `That’s ${R(a - 200000)} more than Tikkl owes (₹2,00,000). Check the amount.` : a === 200000 ? '₹2,00,000 is still due from Tikkl. The full amount clears it.' : a ? `${R(200000 - a)} will still be due from Tikkl.` : 'Type the amount that came in.'; },
    pay: () => { const p = ctx.to ? {amt:ctx.amt || 0, to:ctx.to} : PAY[S.t], a = num(S.amt), owed = p.amt; setTo(0, R(152400 - a)); const h = box.querySelector('#sa-live1');
      h.className = 'sa-hint ' + (owed && a > owed ? 'neg' : '');
      h.textContent = owed && a > owed ? `That’s ${R(a - owed)} more than is owed to ${p.to} (${R(owed)}).` : owed && a < owed && a ? `${R(owed - a)} stays in To pay${S.t === 'fee' ? '. Paying less than the fee counts as an advance' : ''}.` : (ctx.hint || (PAY[S.t] || {}).hint || ''); },
    fund: () => setTo(0, R(230000 + (S.dir === 'add' ? 1 : -1) * num(S.amt))),
    cost: () => { const l = lines()[+S.line], a = num(S.amt), after = l[2] + a, pct = x => Math.min(100, x / Math.max(l[1], after) * 100);
      const over = after - l[1], badge = over > 0 ? `<span class="badge b-neg">${R(over)} over budget</span>` : over === 0 ? '<span class="badge b-pos">On budget</span>' : `<span class="badge b-grey">${R(-over)} left</span>`;
      box.querySelector('#sa-meter').innerHTML = `<div class="top"><b>${l[0]}</b>${R(after)} of ${R(l[1])}${badge}</div><div class="bar"><i style="width:${pct(Math.min(after, l[1]))}%"></i>${over > 0 ? `<em style="left:${pct(l[1])}%;width:${pct(over)}%"></em>` : ''}<u style="left:calc(${pct(l[1])}% - 1px)"></u></div>${l[2] ? `<div class="sa-hint" style="margin:0">Already spent on this line: ${R(l[2])}</div>` : ''}`;
      setTo(0, R(P.spent + a)); setTo(1, R(P.topay + ((S.who === 'later' || (S.who === 'pocket' && S.back === 'yes')) ? a : 0))); },
    assign: () => setTo(1, R(190000 + num(S.fee))),
    hold: () => setTo(0, R(num(S.hAmt))),
    handback: () => setTo(0, R((ctx.held || 0) - num(S.spent) - num(S.ret))),
    newProd: () => { const c = String(S.tCode || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3), el = box.querySelector('[data-k="tCode"]');
      if (el && el.value !== c) el.value = S.tCode = c;
      const taken = ['CR', 'SH'].includes(c), h = box.querySelector('#sa-live1'); h.className = 'sa-hint ' + (taken ? 'neg' : '');
      h.textContent = taken ? `${c} is already used by ${c === 'CR' ? 'Chidambara Rahasyam' : 'Sundara Hanuman'}. Pick another code.` : `Program codes will look like SHK-${c || 'XX'}-CITY-YYMMDD-NN.`; },
    prodEdit: () => { const c = String(S.tCode || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4), el = box.querySelector('[data-k="tCode"]');
      if (el && el.value !== c) el.value = S.tCode = c;
      box.querySelector('#sa-eg').textContent = `SHK-${c || '…'}-CITY-YYMMDD-NN`;
      const h = box.querySelector('#sa-live1'); h.className = 'sa-hint ' + (!ctx.create && c && c !== PRK ? 'warn' : '');
      h.textContent = ctx.create ? 'The code goes into every program code, so keep it short.' : c && c !== PRK ? `New programs will use ${c}. Past programs keep their codes, like ${PR.eg}.` : 'The code appears in every program code.'; },
    prodRole: () => { const f = num(S.rFee), was = ctx.edit ? num((ctx.edit.querySelectorAll('td')[3] || {}).textContent) : 0;
      if (ctx.prog) setTo(1, R(290000 + f)); else setTo(1, R(PR.fees - was + f)); },
    prodLine: () => { const a = num(S.lAmt), was = ctx.edit ? num((ctx.edit.querySelectorAll('td')[3] || {}).textContent) : 0, b = PR.budget - was + a;
      setTo(0, R(b)); setTo(1, R(Math.round(b / 10))); },
  };

  // ---------- saving ----------
  const err = (k, msg) => { S[k] = msg; show(view); const f = box.querySelector('.sa-err input, .sa-err select'); if (f) f.focus(); return false; };
  const SAVE = {
    in: () => { const a = num(S.amt); if (!a) return err('errAmt', 'Type the amount.');
      S.last = {title:'Money in saved', line:`${R(a)} from Tikkl for Chidambara Rahasyam · Bengaluru, received ${TODAY.slice(0, 10)}.`, rows:[['To receive', R(200000), R(200000 - a)]], next: a >= 200000 ? 'All the ticket money is in. Bengaluru can be settled once the ₹1,52,400 to pay is paid.' : '', again:'choose', againText:'Record another'}; show('done'); },
    pay: () => { const p = ctx.to ? {to:ctx.to, amt:ctx.amt} : PAY[S.t], a = num(S.amt); if (!a) return err('errAmt', 'Type the amount.');
      S.last = {title: S.t === 'back' ? 'Pay back saved' : 'Payment saved', line:`${R(a)} paid to ${p.to} from Shuka money, ${TODAY.slice(0, 10)}.`, rows:[['To pay', R(152400), R(152400 - a)]], next: p.amt && a < p.amt ? `${R(p.amt - a)} is still to pay to ${p.to}.` : '', again:'choose', againText:'Record another'};
      if (ctx.btn) markRow(ctx.btn, '<span class="badge b-pos">Paid</span>'); show('done'); },
    fund: () => { const a = num(S.amt); S.last = {title:'Fund entry saved', line:`${R(a)} ${S.dir === 'add' ? 'added to' : 'taken out of'} the Shuka fund, ${TODAY.slice(0, 10)}.`, rows:[['Shuka fund', R(230000), R(230000 + (S.dir === 'add' ? a : -a))]], again:'choose', againText:'Record another'}; show('done'); },
    task: () => { if (!String(S.task || '').trim()) return err('errTask', 'Write what needs to be done.');
      const who = S.owner === 'none' ? 'no one yet' : S.owner; close(); toast(`Task added for ${who}: “${S.task.trim()}”`, () => toast('Task removed')); },
    cost: () => { const a = num(S.amt), l = lines()[+S.line]; if (!a) return err('errAmt', 'Type the amount on the bill.');
      const over = l[2] + a - l[1];
      S.last = {title:'Bill added', line:`${R(a)} for ${l[0]}, ${P.short}. ${S.who === 'shuka' ? 'Paid from Shuka money.' : S.who === 'later' ? 'Not paid yet, so it’s in To pay.' : `${S.pocket} paid${S.back === 'yes' ? '; a pay back line is added' : ' and gave it to Shuka'}.`}`,
        rows:[['Spent on this program', R(P.spent), R(P.spent + a)], ...(S.who === 'later' || (S.who === 'pocket' && S.back === 'yes') ? [['To pay', R(P.topay), R(P.topay + a)]] : [])],
        next: over > 0 ? `${l[0]} is now ${R(over)} over its budget.` : '', again:'cost', againText:'Add another bill'};
      S.amt = null; show('done'); },
    assign: () => { if (!S.picked) return err('errPick', 1); const f = num(S.fee); close();
      if (ctx.btn) markRow(ctx.btn, `<span class="badge ${S.agreed === 'yes' ? 'b-pos' : 'b-warn'}">${S.agreed === 'yes' ? 'Agreed' : 'Talking'}</span>`, S.picked, f);
      toast(`${S.picked} is now ${role()} for Chennai · ${R(f)} ${S.agreed === 'yes' ? 'agreed' : 'still being agreed'}`, ctx.undo); },
    person: () => { if (ctx.edit === 'pay') { close(); return toast('Payment details saved'); }
      if (!String(S.pName || '').trim()) return err('errName', 'Write their name.');
      if (ctx.edit) { const n = S.pName.trim(), h = document.querySelector('.pid h1'), old = h ? h.textContent : '', cr = document.getElementById('crumb');
        if (h) h.textContent = n; if (cr) cr.textContent = n; close(); return toast('Changes saved', () => { if (h) h.textContent = old; if (cr) cr.textContent = old; }); }
      const n = S.pName.trim(); if (ctx.role) { S.picked = n; S.errPick = null; show('assign'); toast(`${n} added to Artists and team`); } else { close(); toast(`${n} added to Artists and team`); } },
    cancel: () => { close(); const undo = setCancelled(true); toast(`${P.short} is cancelled`, undo); },
    newProd: () => { const n = String(S.tName || '').trim(), c = String(S.tCode || '');
      if (!n) return err('errName', 'Write the title of the show.'); S.errName = null;
      if (c.length < 2) return err('errCode', 'Use 2 or 3 letters.'); if (['CR', 'SH'].includes(c)) return err('errCode', 'That code is taken.');
      if (onPRS) { const tb = document.querySelector('.content tbody'), first = tb && tb.querySelector('tr');
        if (first) { const tr = first.cloneNode(true), td = tr.querySelectorAll('td'); tr.removeAttribute('data-href'); tr.classList.add('sa-new');
          const img = td[0].querySelector('img'); if (img) { if (S.cv === 'up') img.style.cssText = 'background:var(--grad)'; img.removeAttribute('src'); img.style.background = 'var(--grad)'; }
          const b = td[0].querySelector('b'), sp = td[0].querySelector('span'); if (b) b.textContent = n; if (sp) sp.textContent = `${c} · ${S.setup === 'blank' ? 'no usual roles yet' : (S.setup === 'SH' ? '7' : '12') + ' usual roles'}`;
          if (td[1]) td[1].innerHTML = '<b>0</b>'; if (td[2]) td[2].innerHTML = '<span class="muted">Nothing planned yet</span>';
          if (td[3]) td[3].innerHTML = S.setup === 'blank' ? '<span class="muted">Not set up yet</span>' : (S.setup === 'SH' ? '7 roles · ₹5,84,000' : '12 roles · ₹5,87,000');
          if (td[4]) td[4].innerHTML = '<span class="muted">None yet</span>'; tb.appendChild(tr); } }
      show('newProdDone'); },
    prodEdit: () => { const n = String(S.tName || '').trim(), c = String(S.tCode || '');
      if (!n) return err('errName', 'Write the production’s title.'); if (c.length < 2) return err('errCode', 'Use 2 to 4 letters.');
      close(); if (ctx.create) return toast(`${n} added. Next, add its usual roles and cost lines.`);
      const els = [document.querySelector('.pid h1'), document.getElementById('crumb')].filter(Boolean), old = els.map(e => e.textContent), tile = document.querySelector('.ptile .d'), oc = tile && tile.textContent;
      els.forEach(e => e.textContent = n); if (tile) tile.textContent = c;
      toast(`Saved. ${n}${c !== PRK ? ` now uses the code ${c}` : ''}`, () => { els.forEach((e, i) => e.textContent = old[i]); if (tile) tile.textContent = oc; }); },
    prodRole: () => { const n = String(S.rName || '').trim(); if (!n) return err('errName', 'Write the role’s name.');
      const f = num(S.rFee); close();
      if (ctx.prog) { const pick = [...document.querySelectorAll('button')].filter(b => /^Pick /.test(b.textContent.trim())).pop(), tr = pick && pick.closest('tr');
        if (tr) { const nr = tr.cloneNode(true), td = nr.querySelectorAll('td'); td[0].innerHTML = `<b>${n}</b>`; if (td[2]) td[2].innerHTML = `<span class="muted">${f ? R(f) + ' planned' : 'No fee planned'}</span>`; if (td[3]) td[3].innerHTML = `<span class="muted">${S.rWho ? S.rWho + ' might play' : 'Added today'}</span>`;
          nr.classList.add('sa-new'); tr.after(nr); return toast(`${n} added as an open role`, () => nr.remove()); }
        return toast(`${n} added as an open role`); }
      const tb = (ctx.edit || document.querySelector('#sec tbody tr')).closest('tbody'), snap = tb.innerHTML;
      const cells = `<td><b>${n}</b></td><td>${S.rWho || '<span class="badge b-warn">Open</span>'}</td><td>${ctx.edit ? (ctx.edit.querySelectorAll('td')[2] || {}).innerHTML : 'Added today'}</td><td class="num">${f ? `<b>${R(f)}</b>` : '<span class="muted">No fee yet</span>'}</td><td style="text-align:right"><span class="more"><i class="ti ti-dots-vertical"></i></span></td>`;
      if (ctx.edit) { ctx.edit.innerHTML = cells; ctx.edit.className = 'sa-new'; }
      else { const tot = [...tb.querySelectorAll('tr')].pop(); tot.insertAdjacentHTML('beforebegin', `<tr class="sa-new">${cells}</tr>`); }
      const tot = [...tb.querySelectorAll('tr')].pop(), tc = tot.querySelector('td.num b'), sum = [...tb.querySelectorAll('tr:not(:last-child) td.num b')].reduce((a, b) => a + num(b.textContent), 0); if (tc) tc.textContent = R(sum);
      toast(ctx.edit ? `${n} saved` : `${n} added to the usual roles`, () => { tb.innerHTML = snap; }); },
    prodLine: () => { const n = String(S.lName || '').trim(); if (!n) return err('errName', 'Write the cost line’s name.');
      const a = num(S.lAmt); close();
      const tb = document.querySelector('#sec tbody'); if (!tb) return toast(`${n} added`); const snap = tb.innerHTML;
      if (ctx.edit) { const td = ctx.edit.querySelectorAll('td'); if (ctx.edit.classList.contains('grp')) td[0].innerHTML = `<b>${n}</b>`; else td[0].textContent = n; td[3].innerHTML = ctx.edit.classList.contains('grp') ? `<b>${R(a)}</b>` : R(a); }
      else { const rows = [...tb.querySelectorAll('tr')]; let i = rows.findIndex(r => r.classList.contains('grp') && r.textContent.includes(S.lGroup));
        if (i < 0) i = rows.length - 4; let j = i; while (rows[j + 1] && rows[j + 1].classList.contains('ln') && !rows[j + 1].querySelector('[colspan]')) j++;
        rows[j].insertAdjacentHTML('afterend', `<tr class="ln sa-new"><td>${n}</td><td></td><td>Added today</td><td class="num">${R(a)}</td><td></td></tr>`);
        const g = rows[i].querySelector('td.num b'); if (g && a) g.textContent = R(num(g.textContent) + a);
        const all = [...tb.querySelectorAll('tr')].find(r => /All costs/.test(r.textContent)); if (all && a) { const b = all.querySelector('td.num b'); b.textContent = R(num(b.textContent) + a); } }
      toast(ctx.edit ? `${n} saved` : `${n} added to ${S.lGroup}`, () => { tb.innerHTML = snap; }); },
    cover: () => { const c = document.querySelector('.cover'); close(); if (!c) return; const oldCv = c.dataset.cv || '';
      const set = cv => { c.dataset.cv = cv; c.style.background = ''; let im = c.querySelector('.cvimg');
        if (cv) { if (!im) { im = document.createElement('img'); im.className = 'cvimg'; im.alt = '';
          im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 62%'; c.prepend(im); } im.src = cv === 'up' ? S.cvUrl : `photos/${cv}.jpg`; im.style.objectPosition = cv === 'sh-stage' ? 'center 36%' : 'center 62%'; }
        else if (im) im.remove(); };
      set(S.cv);
      toast('Cover changed', () => set(oldCv)); },
    hold: () => { const a = num(S.hAmt); if (!a) return err('errAmt', 'Type how much is given.');
      holding = {holder:S.holder, amt:a}; paintHold();
      S.last = {title:`${S.holder} is holding ${R(a)}`, line:`${S.hFor ? S.hFor + '. ' : ''}It shows under Money held by the team until ${S.holder} records the bills and hands back the rest.`, rows:[['Held by the team', R(0), R(a)]], next:'The Shuka fund doesn’t change. It’s still Shuka’s money.'}; show('done'); },
    handback: () => { const held = ctx.held || 0, s = num(S.spent), r = num(S.ret);
      if (s + r > held) return err('errAmt', `That’s more than the ${R(held)} ${ctx.holder} is holding.`);
      if (!s && !r) return err('errAmt', 'Add what was spent or handed back.');
      const left = held - s - r; holding = left ? {holder:ctx.holder, amt:left} : null; paintHold(); close();
      toast(left ? `${ctx.holder} still holds ${R(left)}` : `${ctx.holder} has settled the ${R(held)}`); },
  };

  // ---------- render ----------
  function show(v) {
    view = v; box.innerHTML = V[v](); scrim.classList.add('show');
    box.querySelectorAll('[data-x]').forEach(b => b.onclick = close);
    box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { if (b.dataset.go === 'x') return close(); if (['choose', 'in', 'pay', 'fund'].includes(b.dataset.go) && ['in', 'pay', 'fund', 'choose', 'done'].includes(view)) { S.amt = null; ['errAmt'].forEach(k => S[k] = null); } show(b.dataset.go); });
    box.querySelectorAll('[data-save]').forEach(b => b.onclick = () => { if (failing()) return failShow(b); SAVE[view] && SAVE[view](); });
    box.querySelectorAll('[data-cv]').forEach(b => b.onclick = () => { if (b.dataset.cv === 'up' && !S.cvUrl) { const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
      f.onchange = () => { const file = f.files[0]; if (!file) return; S.cvUrl = URL.createObjectURL(file); S.cvName = file.name.length > 22 ? file.name.slice(0, 20) + '…' : file.name; S.cv = 'up'; show(view); }; return f.click(); }
      S.cv = b.dataset.cv; show(view); });
    box.querySelectorAll('[data-setup]').forEach(b => b.onclick = () => { S.setup = b.dataset.setup; show(view); });
    box.querySelectorAll('[data-seg]').forEach(g => g.querySelectorAll('button').forEach(b => b.onclick = () => { S[g.dataset.seg] = b.dataset.v; if (g.dataset.seg === 't') S.amt = null; show(view); }));
    box.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { S[b.dataset.sw] = !b.classList.contains('on'); b.classList.toggle('on'); });
    box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { S.picked = b.dataset.pick; S.errPick = null; show(view); });
    box.querySelectorAll('[data-notused]').forEach(b => b.onclick = () => { close(); if (ctx.btn) markRow(ctx.btn, '<span class="badge b-grey">Not used</span>', 'Not used this time'); toast(`${role()} marked not used for this program`, ctx.undo); });
    box.querySelectorAll('[data-k]').forEach(el => { const ev = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(ev, () => { const k = el.dataset.k; S[k] = el.value;
        if (k === 'line') { const l = lines()[+el.value]; S.amt = fmt(Math.max(0, l[1] - l[2])); const a = box.querySelector('[data-k="amt"]'); if (a) a.value = S.amt; }
        if (k === 'q') { show(view); const q = box.querySelector('[data-k="q"]'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); return; }
        if (S['err' + k[0].toUpperCase() + k.slice(1)] || (k === 'amt' && S.errAmt)) { /* clear on next save */ }
        LIVE[view] && LIVE[view](); }); });
    LIVE[view] && LIVE[view]();
  }
  function close() { scrim.classList.remove('show'); }
  scrim.addEventListener('click', e => { if (e.target === scrim) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { close(); closeMenu(); } });

  // ---------- toast with undo ----------
  function toast(msg, undo) {
    const t = document.createElement('div'); t.className = 'sa-toast';
    t.innerHTML = `<i class="ti ti-circle-check lead"></i><span>${msg}</span>${undo ? '<button>Undo</button>' : ''}<button aria-label="Dismiss"><i class="ti ti-x"></i></button>${undo ? '<span class="t"><i></i></span>' : ''}`;
    toasts.appendChild(t);
    const kill = () => { t.style.opacity = 0; t.style.transition = 'opacity .2s'; setTimeout(() => t.remove(), 200); };
    const bs = t.querySelectorAll('button');
    if (undo) bs[0].onclick = () => { undo(); kill(); toast('Undone'); };
    bs[bs.length - 1].onclick = kill;
    setTimeout(kill, undo ? 10000 : 4000);
  }

  // ---------- table row updates ----------
  function markRow(btn, badgeHtml, who, fee) {
    const tr = btn.closest('tr'); if (!tr) { btn.outerHTML = badgeHtml; return; }
    const before = tr.innerHTML; const tds = tr.querySelectorAll('td');
    if (who && tds[1]) tds[1].innerHTML = `<b style="color:var(--ink)">${who}</b>`;
    if (fee != null && tds[2]) tds[2].innerHTML = `<b>${R(fee)}</b>`;
    const cell = btn.closest('td'); if (cell) cell.innerHTML = badgeHtml;
    tr.style.background = 'rgba(181,122,232,.06)';
    ctx.undo = () => { tr.innerHTML = before; tr.style.background = ''; };
  }

  // ---------- program cancelled state ----------
  function setCancelled(on) {
    const meta = document.querySelector('.pmeta'), badge = meta && meta.querySelector('.badge');
    const old = badge ? badge.outerHTML : '';
    if (badge) badge.outerHTML = '<span class="badge b-neg"><i class="ti ti-ban"></i>Cancelled</span>';
    document.body.classList.add('sa-cancelled');
    return () => { const b = document.querySelector('.pmeta .badge'); if (b && old) b.outerHTML = old; document.body.classList.remove('sa-cancelled'); };
  }

  // ---------- money held by the team (Finances) ----------
  let holding = null;
  function paintHold() {
    document.querySelectorAll('[data-act="hold"], [data-act="handback"]').forEach(b => {
      const strip = b.closest('.strip') || b.closest('section'); if (!strip) return;
      const t = strip.querySelector('.bd b'), s = strip.querySelector('.bd span');
      if (holding) { if (t) t.textContent = `Money held by the team: ${R(holding.amt)}`; if (s) s.textContent = `${holding.holder} is holding ${R(holding.amt)} of Shuka money since ${TODAY.slice(4, 10)}. Record the bills and what comes back.`;
        b.dataset.act = 'handback'; b.innerHTML = '<i class="ti ti-arrow-back-up"></i>Record hand back'; }
      else { if (t) t.textContent = 'Money held by the team'; if (s) s.textContent = 'Nobody is holding Shuka money right now. Use this when someone takes cash for show-day costs.';
        b.dataset.act = 'hold'; b.innerHTML = '<i class="ti ti-cash"></i>Give money to someone'; }
    });
  }

  // ---------- menus (row ⋯ and program ⋯) ----------
  let menu = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null; } }
  function openMenu(anchor, items) {
    closeMenu(); menu = document.createElement('div'); menu.className = 'sa-menu';
    menu.innerHTML = items.map(it => it === '-' ? '<hr>' : it.href ? `<a href="${it.href}"><i class="ti ti-${it.i}"></i>${it.t}</a>` : `<button class="${it.red ? 'red' : ''}"><i class="ti ti-${it.i}"></i>${it.t}</button>`).join('');
    document.body.appendChild(menu);
    const r = anchor.getBoundingClientRect(), w = menu.offsetWidth;
    menu.style.top = (r.bottom + scrollY + 6) + 'px'; menu.style.left = Math.max(12, Math.min(r.right + scrollX - w, innerWidth - w - 12)) + 'px';
    const real = items.filter(i => i !== '-' && !i.href);
    menu.querySelectorAll('button').forEach((b, i) => b.onclick = e => { e.stopPropagation(); closeMenu(); real[i].fn(); });
  }
  function rowMenu(el) {
    const tr = el.closest('tr') || el.closest('.row') || el.closest('li'); if (!tr) return;
    const name = (tr.querySelector('.who b') || tr.querySelector('b') || {}).textContent || 'This row';
    const section = ((document.querySelector(onPR ? '#sec .sec-h h2' : '#sec h1, #sec .head h1, .head h1') || {}).textContent || '').toLowerCase();
    const edit = () => { reset(); ctx = {};
      if (onPS) return show('cost');
      if (onPR) { const td = tr.querySelectorAll('td');
        if (!/role|cost/.test(section)) return location.href = 'program-workspace-v6.html?p=cr-malaysia';
        if (/role/.test(section)) { reset({rName:name.trim(), rFee:fmt(num((td[3] || {}).textContent)), rWho:((td[1] || {}).textContent || '').trim()}); ctx = {edit:tr}; return show('prodRole'); }
        reset({lName:name.trim(), lAmt:fmt(num((td[3] || {}).textContent))}); ctx = {edit:tr}; return show('prodLine'); }
      if (/money in/.test(section)) return openRM('in');
      if (/artist/.test(section)) { ctx = {role: name, person: (tr.querySelectorAll('td')[1] || {}).textContent}; return show('assign'); }
      if (/cost|bill|budget/.test(section)) return show('cost');
      if (/pay/.test(section)) { ctx = {to:name}; return show('pay'); }
      show('task'); };
    openMenu(el, [{i:'pencil', t:'Edit', fn:edit}, '-', {i:'trash', t:'Delete', red:1, fn: () => {
      const parent = tr.parentNode, next = tr.nextSibling; tr.classList.add('sa-gone');
      setTimeout(() => tr.remove(), 250);
      toast(`“${name.trim()}” deleted`, () => { tr.classList.remove('sa-gone'); parent.insertBefore(tr, next); }); }}]);
  }
  function programMenu(el) {
    openMenu(el, [{i:'copy', t:'Use as a new program', href:'new-program-v6.html'}, '-',
      {i:'ban', t:'Cancel program', red:1, fn: () => { reset(); ctx = {}; show('cancel'); }},
      {i:'trash', t:'Delete program', red:1, fn: () => { reset(); ctx = {}; show('del'); }}]);
  }
  if (onPW) { const acts = document.querySelector('.phead .acts');
    if (acts && PK !== 'cr-mal') acts.insertAdjacentHTML('beforeend', '<button class="btn sa-dots" data-act="pmenu" aria-label="More program actions"><i class="ti ti-dots"></i></button>'); }

  // ---------- one click handler for every screen ----------
  const LABEL = [
    [/^Add task$/, b => ({v:'task'})],
    [/^(Add bill|Add a bill)$/, b => ({v:'cost'})],
    [/^Record money in$/, b => ({rm:'in'})],
    [/^Record money$/, b => ({rm:'choose'})],
    [/^Pay (back )?₹/, b => { const tr = b.closest('tr'), tds = tr ? [...tr.querySelectorAll('td')] : [], wb = tr && tr.querySelector('.who b'), who = (wb || {}).textContent || ((tds[1] || tds[0] || {}).textContent || '').trim();
      const sub = tds.map(t => t.textContent.trim()).find(t => t && !t.includes(who)) || ''; const back = /^Pay back/.test(b.textContent.trim()) || /team/i.test(sub);
      return {rm:'pay', t: back ? 'back' : null, ctx:{to: who && who.length < 40 ? who : 'Artist', sub: sub.length < 60 ? sub : sub.slice(0, 57) + '…', amt:num(b.textContent), btn:b}}; }],
    [/^Pick /, b => { const tr = b.closest('tr'); const pl = tr && tr.textContent.match(/₹([\d,]+) planned/); return {v:'assign', ctx:{role:(tr && tr.querySelector('b') || {}).textContent || 'Violin', plan: pl ? num(pl[1]) : 0, btn:b}}; }],
    [/^Edit$/, b => onPR ? {v:'prodEdit'} : onPS ? {v:'person', ctx:{edit: b.closest('.card-h') ? 'pay' : 'about'}} : null],
    [/^Add role$/, b => ({v:'prodRole', ctx: onPW ? {prog:1} : {}})],
    [/^Add cost line$/, b => ({v:'prodLine'})],
    [/^Change cover$/, b => ({v:'cover'})],
  ];
  document.addEventListener('click', e => {
    if (menu && !e.target.closest('.sa-menu')) closeMenu();
    const rm = e.target.closest('[data-rm]');
    if (rm) { e.preventDefault(); return openRM(rm.dataset.rm, rm.dataset.t); }
    const a = e.target.closest('[data-act]');
    if (a) { e.preventDefault(); e.stopPropagation(); const k = a.dataset.act;
      if (k === 'pmenu') return programMenu(a);
      reset(); ctx = {};
      if (k === 'prodNew' || k === 'newProd') return show('newProd');
      if (k === 'handback') ctx = {held: holding ? holding.amt : 0, holder: holding ? holding.holder : 'Vinay'};
      return show(k); }
    const more = e.target.closest('span.more, .sa-more');
    if (more && (onPW || onPR || onPS)) { e.stopPropagation(); return rowMenu(more); }
    if (!(onPW || onPR || onPS || /today-v6|index|people-v6|notifications-v6/.test(location.pathname) || location.pathname.endsWith('/'))) return;
    const b = e.target.closest('button'); if (!b || b.closest('.sa-modal') || b.closest('.np') || b.closest('.pm')) return;
    const label = b.textContent.trim();
    for (const [re, fn] of LABEL) if (re.test(label)) { const r = fn(b); if (!r) continue; reset(r.t ? {t:r.t} : null); ctx = r.ctx || {}; if (r.rm) { show(r.rm); } else show(r.v); return; }
  });


  // ---------- filter chips, export, download, print, replace: work on every screen ----------
  const CHIPS = {
    'All productions': [['All productions'], ['Chidambara Rahasyam', /Chidambara|\bCR\b/], ['Sundara Hanuman', /Sundara|\bSH\b/]],
    'All cities': [['All cities'], ['Bengaluru', /Bengaluru|BLR/], ['Chennai', /Chennai|MAA/], ['Malaysia', /Malaysia/]],
    'Any skill': [['Any skill'], ['Dancers', /dancer/i], ['Vocalists', /Vocal/], ['Musicians', /Mridangam|Violin|Nattuvangam|Bhattru/], ['Storyteller', /Storyteller/], ['Team', /\bteam\b/i]],
    'Any production': [['Any production'], ['Chidambara Rahasyam', /^(Adamya|Akash|Chandana$|Janardhan|Nidhaga|Pathangi|Samarth|Sharath|Sindhuri|Vinay)/, 'name'], ['Sundara Hanuman', /^(Adamya|Archana|Chandana Priya|Vinay|Sindhuri)/, 'name']],
  };
  const chipState = new Map();
  const chipRows = ch => { const card = ch.closest('.card'); const scope = card && card.querySelector('tbody') ? card : document.querySelector('.content') || document; return [...scope.querySelectorAll('tbody tr')]; };
  function applyChips() {
    const groups = new Map();
    chipState.forEach((st, ch) => { const rows = chipRows(ch); groups.set(rows, (groups.get(rows) || [])); });
    const all = new Set(); chipState.forEach((st, ch) => chipRows(ch).forEach(r => all.add(r)));
    all.forEach(r => { if (r.cells.length < 2) return; let ok = true;
      chipState.forEach((st, ch) => { if (!st || !st[1] || !chipRows(ch).includes(r)) return; const txt = st[2] === 'name' ? ((r.querySelector('.who b, b') || {}).textContent || '').trim() : r.textContent; if (!st[1].test(txt)) ok = false; });
      r.style.display = ok ? '' : 'none'; });
  }
  new MutationObserver(() => { if (chipState.size) { clearTimeout(applyChips.t); applyChips.t = setTimeout(applyChips, 30); } }).observe(document.body, {childList: true, subtree: true});
  function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  const csvOf = t => [...t.querySelectorAll('tr')].filter(r => r.style.display !== 'none').map(r => [...r.cells].map(c => '"' + c.innerText.replace(/\s+/g, ' ').trim().replace(/"/g, '""') + '"').join(',')).join('\n');
  const pageName = () => (location.pathname.split('/').pop() || 'shuka').replace(/-v6\.html$|\.html$/, '');
  document.addEventListener('click', e => {
    const b = e.target.closest('button.chip, a.btn, button.btn'); if (!b || b.closest('.sa-modal, .np, .pm, .sa-menu')) return;
    if (b.classList.contains('chip')) {
      const key = b.dataset.chip || (b.dataset.chip = b.textContent.trim()); const opts = CHIPS[key]; if (!opts) return;
      e.stopPropagation();
      return openMenu(b, opts.map(o => ({i: o[1] ? 'filter' : 'list', t: o[0], fn: () => {
        chipState.set(b, o[1] ? o : null); const ic = b.querySelector('i'); b.innerHTML = (ic ? ic.outerHTML : '') + o[0] + '<i class="ti ti-chevron-down" style="font-size:16px"></i>';
        b.classList.toggle('sa-chipon', !!o[1]); applyChips();
        const shown = [...new Set(chipRows(b))].filter(r => r.cells.length > 1 && r.style.display !== 'none').length; toast(o[1] ? `Showing ${shown} ${shown === 1 ? 'row' : 'rows'} for ${o[0]}` : 'Filter cleared'); }})));
    }
    const t = b.textContent.trim();
    if (/^Export( CSV)?$/.test(t)) { e.preventDefault(); const tb = b.closest('.card') && b.closest('.card').querySelector('table') || document.querySelector('.content table');
      if (!tb) return toast('Nothing to export on this screen');
      download(`shuka-${pageName()}.csv`, csvOf(tb), 'text/csv'); return toast(`Exported shuka-${pageName()}.csv`); }
    if (/^Download backup$/.test(t)) { e.preventDefault(); const data = {app: 'Shuka', made: new Date().toISOString(), note: 'Design-review backup', pages: [pageName()], programs: ['CR · Bengaluru', 'CR · Malaysia', 'SH · Chennai']};
      download('shuka-backup.json', JSON.stringify(data, null, 2), 'application/json'); return toast('Backup downloaded · shuka-backup.json'); }
    if (/^Print$/.test(t)) { e.preventDefault(); return window.print(); }
    if (/^(Replace|Upload logo|Change logo)$/.test(t)) { e.preventDefault(); const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
      f.onchange = () => { const file = f.files[0]; if (!file) return; const img = b.closest('.card, .row, div').querySelector('img'); if (img) img.src = URL.createObjectURL(file); toast(`${file.name} is the new logo`); }; return f.click(); }
  }, true);

  // ---------- states for review: ?state=offline | savefail | notfound, ?empty=1 ----------
  const STATE = Q.get('state'); let failedOnce = false;
  const failing = () => STATE === 'offline' || (STATE === 'savefail' && !failedOnce);
  function failShow(b) {
    failedOnce = true; const mb = box.querySelector('.sa-mb'); if (!mb) return;
    const old = mb.querySelector('.sa-fail'); if (old) old.remove();
    mb.insertAdjacentHTML('afterbegin', STATE === 'offline'
      ? '<div class="sa-alert neg sa-fail"><i class="ti ti-wifi-off"></i><span><b>You’re offline, so this can’t be saved yet.</b> What you typed stays here. Save again when the connection is back.</span></div>'
      : '<div class="sa-alert neg sa-fail"><i class="ti ti-alert-triangle"></i><span><b>Couldn’t save.</b> Nothing was changed. Check the connection and try again.</span></div>');
    box.scrollTop = 0; b.innerHTML = '<i class="ti ti-refresh"></i>Try again';
  }
  const content = document.querySelector('.content');
  const clearPage = () => { const kids = [...content.children], h = kids.findIndex(k => k.classList.contains('head'));
    kids.forEach((k, i) => { if (i > h && !k.classList.contains('foot')) k.style.display = 'none'; }); return kids[h]; };
  const emptyBlock = (ic, t, p, btns, grey) => `<section class="sa-empty"><span class="ic0 ${grey ? 'grey' : ''}"><i class="ti ti-${ic}"></i></span><h2>${t}</h2><p>${p}</p><div class="bt">${btns}</div></section>`;
  if (STATE === 'offline') { const tb = document.querySelector('.content');
    if (tb) { tb.insertAdjacentHTML('afterbegin', '<div class="sa-off" role="status"><i class="ti ti-wifi-off"></i><span><b>You’re offline.</b> You can look around. Saving is paused until the connection is back.</span><button class="btn sm">Try again</button></div>');
      tb.querySelector('.sa-off button').onclick = () => toast('Still offline. Shuka will keep checking.'); } }
  if (STATE === 'notfound' && content) { const h = clearPage(); if (h) h.style.display = 'none';
    content.insertAdjacentHTML('afterbegin', emptyBlock('map-search', 'We can’t find that page', 'It may have been deleted, or the link is old. Search for what you need, or go back to the Dashboard.',
      '<a class="btn dark" href="today-v6.html"><i class="ti ti-layout-dashboard"></i>Go to Dashboard</a><button class="btn" data-find><i class="ti ti-search"></i>Search</button>', 1));
    content.querySelector('[data-find]').onclick = () => { const s = document.querySelector('.topbar .search'); if (s) s.click(); }; }
  if (Q.get('empty') && content) { const page = (location.pathname.match(/([a-z-]+)-v6\.html/) || [])[1] || 'today', h = clearPage();
    const E = {
      today: () => { const t = h && h.querySelector('h1'); if (t) t.textContent = 'Welcome to Shuka, Sindhuri';
        const step = (n, t, p, b) => `<div class="sa-step"><span class="n">${n}</span><div class="tx"><b>${t}</b><span>${p}</span></div>${b}</div>`;
        return `<section class="sa-setup"><div class="hd"><h2>Let’s set up Shuka</h2><p>Four steps, in any order. The Dashboard fills in by itself as you go.</p><div class="bar"><i></i></div></div>
          ${step(1, 'Add the team and artists', 'Add each person once, then pick them for any program.', '<a class="btn sm dark" href="people-v6.html?new=1"><i class="ti ti-user-plus"></i>Add people</a>')}
          ${step(2, 'Add a production', 'The show, with its usual roles and costs.', '<button class="btn sm" data-act="prodNew"><i class="ti ti-masks-theater"></i>Add production</button>')}
          ${step(3, 'Start the first program', 'A production staged in a city, on a date.', '<a class="btn sm" href="new-program-v6.html"><i class="ti ti-calendar-plus"></i>New program</a>')}
          ${step(4, 'Enter what’s in the Shuka fund today', 'So the fund and the surplus start from the right amount.', '<button class="btn sm" data-rm="fund"><i class="ti ti-building-bank"></i>Fund entry</button>')}
        </section><p class="sa-hint" style="text-align:center;margin:0">To pay, To receive and Surplus show here once money is recorded.</p>`; },
      programs: () => emptyBlock('calendar-event', 'No programs yet', 'A program is one staging of a production, in a city, on a date. It has its own artists, budget and money.', '<a class="btn dark" href="new-program-v6.html"><i class="ti ti-plus"></i>New program</a><a class="btn" href="productions-v6.html?empty=1">Add a production first</a>'),
      productions: () => emptyBlock('masks-theater', 'No productions yet', 'A production is a show Shuka performs, like a dance drama. Its usual roles and costs are copied into each new program.', '<button class="btn dark" data-act="newProd"><i class="ti ti-plus"></i>Add a production</button>'),
      people: () => emptyBlock('users', 'No one here yet', 'Add artists and team members once. Then pick them for roles in any program and pay them from here.', '<button class="btn dark" data-act="person"><i class="ti ti-user-plus"></i>Add a person</button>'),
      finances: () => emptyBlock('chart-pie', 'No money recorded yet', 'Money in, payments and the Shuka fund show here once something is recorded.', '<button class="btn dark" data-rm="choose"><i class="ti ti-cash"></i>Record money</button><button class="btn" data-rm="fund">Fund entry</button>'),
    };
    if (E[page] && h) h.insertAdjacentHTML('afterend', E[page]());
    // A fresh Shuka has nothing to count yet.
    document.querySelectorAll('.cnt, .rail .dot, .rail .badge, .pillbar .n').forEach(c => c.style.display = 'none'); }

  // ---------- phone: bottom bar, More sheet, top-bar title; table labels for stacked lists ----------
  (() => {
    const rail = document.querySelector('.rail'), top = document.querySelector('.topbar'); if (!rail || !top) return;
    const here = (location.pathname.split('/').pop() || 'today-v6.html').replace(/^index\.html$/, 'today-v6.html');
    const active = (rail.querySelector('.pillbar a.on') || {}).getAttribute ? rail.querySelector('.pillbar a.on').getAttribute('href') : '';
    const bills = (rail.querySelector('a[href="bills-v6.html"] .dot') || {}).textContent || '';
    const MAIN = [['today-v6.html', 'layout-grid', 'Home'], ['programs-v6.html', 'calendar-event', 'Programs'], ['people-v6.html', 'users', 'People'], ['bills-v6.html', 'inbox', 'Bills']];
    const MORE = [['productions-v6.html', 'masks-theater', 'Productions'], ['finances-v6.html', 'wallet', 'Finances'], ['notifications-v6.html', 'bell', 'Notifications'], ['settings-v6.html', 'settings', 'Settings'], ['data-backup-v6.html', 'database', 'Data and backup']];
    const isOn = h => h === active || h === here;
    const inMore = MORE.some(m => isOn(m[0])) || !MAIN.some(m => isOn(m[0]));
    const nav = document.createElement('nav'); nav.className = 'mnav'; nav.setAttribute('aria-label', 'Main');
    nav.innerHTML = MAIN.map(m => `<a href="${m[0]}" class="${isOn(m[0]) ? 'on' : ''}"><i class="ti ti-${m[1]}"></i>${m[2]}${m[0] === 'bills-v6.html' && bills ? `<span class="dot">${bills}</span>` : ''}</a>`).join('')
      + `<button type="button" class="${inMore ? 'on' : ''}" aria-haspopup="dialog"><i class="ti ti-dots"></i>More</button>`;
    const unread = ((document.getElementById('bellN') || {}).textContent || '').trim();
    const sheet = document.createElement('div'); sheet.className = 'msheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'More');
    sheet.innerHTML = `<div><div class="grab"></div>${MORE.map(m => `<a href="${m[0]}" class="${isOn(m[0]) ? 'on' : ''}"><i class="ti ti-${m[1]}"></i>${m[2]}${m[0] === 'notifications-v6.html' && unread && unread !== '0' ? `<span class="n">${unread}</span>` : ''}</a>`).join('')}<hr><a href="signin-v6.html?st=out"><i class="ti ti-logout"></i>Sign out</a></div>`;
    document.body.append(nav, sheet);
    nav.querySelector('button').onclick = () => sheet.classList.add('open');
    sheet.onclick = e => { if (e.target === sheet || e.target.closest('a')) sheet.classList.remove('open'); };
    document.addEventListener('keydown', e => { if (e.key === 'Escape') sheet.classList.remove('open'); });
    // Top bar: logo and name on main screens, a back arrow and the parent's name on inner screens.
    const cr = top.querySelector('.crumbs'); let parent = null;
    if (cr) { const steps = []; cr.childNodes.forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) steps.push([n.textContent.trim(), 'today-v6.html']); else if (n.nodeType === 1 && n.tagName !== 'I') steps.push([n.textContent.trim(), n.getAttribute('href') || (n.querySelector('a') || {}).href || '']); });
      if (steps.length > 2 && !document.querySelector('.rail .pillbar a.on[href="' + here + '"]')) { parent = steps[steps.length - 2]; if (!parent[1]) parent[1] = ({Programs: 'programs-v6.html', Productions: 'productions-v6.html', 'Artists and team': 'people-v6.html', Settings: 'settings-v6.html', Finances: 'finances-v6.html'})[parent[0]] || 'today-v6.html'; } }
    const mt = document.createElement('a'); mt.className = 'mtop';
    if (parent) { mt.href = parent[1]; mt.setAttribute('aria-label', 'Back to ' + parent[0]); mt.innerHTML = `<i class="bk ti ti-chevron-left"></i><span>${parent[0]}</span>`; }
    else { mt.href = 'today-v6.html'; mt.setAttribute('aria-label', 'Shuka, go to Dashboard'); mt.innerHTML = '<span class="logo"><span class="bird"></span></span><span>Shuka</span>'; }
    top.insertBefore(mt, top.firstChild);
    // Table labels: each cell learns its column heading, so the phone list can show "Date: Sat 3 Jan".
    const label = () => document.querySelectorAll('table.table').forEach(t => {
      const hs = []; const hr = t.querySelector('thead tr'); if (hr) [...hr.cells].forEach(c => { for (let i = 0; i < (c.colSpan || 1); i++) hs.push(c.textContent.trim()); });
      t.querySelectorAll('tbody tr, tfoot tr').forEach(r => { let k = 0, go = false;
        [...r.cells].forEach((c, i) => { const h = hs[k] || ''; k += c.colSpan || 1; const txt = c.textContent.trim();
          c.classList.remove('m-first', 'm-go', 'm-acts', 'm-empty', 'm-span');
          if (c.colSpan > 1) return c.classList.add('m-span');
          if (i === 0) return c.classList.add('m-first');
          const ctl = c.querySelector('button, a, .more, input, select');
          if (!ctl && (!txt || txt === '—' || txt === '-') && !c.querySelector('img, svg')) return c.classList.add('m-empty');
          if (!h) { const only = c.children.length === 1 && c.querySelector('.more, .go') && !txt; if (only) { go = true; return c.classList.add('m-go'); } return c.classList.add('m-acts'); }
          if (c.getAttribute('data-th') !== h) c.setAttribute('data-th', h); });
        r.classList.toggle('m-hasgo', go); }); });
    // Which tables stack: all of them on a phone; on a tablet only those wider than their card.
    const fit = () => { const w = window.innerWidth; document.querySelectorAll('table.table').forEach(t => {
      if (w > 1023) return t.classList.remove('t-stack'); if (w <= 767) return t.classList.add('t-stack');
      t.classList.remove('t-stack'); const box = t.closest('.tbl') || t.parentElement; if (!box || !box.clientWidth) return;
      if (t.offsetWidth > box.clientWidth + 2 || t.scrollWidth > t.clientWidth + 2) t.classList.add('t-stack'); }); };
    const both = () => { label(); fit(); };
    both(); let lt; new MutationObserver(() => { clearTimeout(lt); lt = setTimeout(both, 40); }).observe(document.body, {childList: true, subtree: true});
    window.addEventListener('resize', () => { clearTimeout(lt); lt = setTimeout(fit, 80); });
    document.addEventListener('click', () => setTimeout(fit, 80));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  })();

  // ---------- logo goes to the Dashboard; every breadcrumb step is a link ----------
  const logo = document.querySelector('.rail .logo');
  if (logo && logo.tagName !== 'A') { const a = document.createElement('a'); a.className = logo.className; a.href = 'today-v6.html'; a.title = 'Dashboard';
    a.setAttribute('aria-label', 'Shuka, go to the Dashboard'); a.innerHTML = logo.innerHTML; logo.replaceWith(a); }
  const crumbs = document.querySelector('.topbar .crumbs');
  if (crumbs) {
    const TO = {'Shuka':'today-v6.html', 'Programs':'programs-v6.html', 'Settings':'settings-v6.html', 'Productions':'productions-v6.html', 'Artists and team':'people-v6.html'};
    [...crumbs.childNodes].forEach(n => { const t = (n.textContent || '').trim();
      if (n.nodeType === 3 && TO[t]) { const a = document.createElement('a'); a.href = TO[t]; a.textContent = t; n.replaceWith(a, document.createTextNode(' ')); } });
    const last = crumbs.querySelector(':scope > b');
    if (last) { const file = (location.pathname.split('/').pop() || 'today-v6.html'), keep = new URLSearchParams();
      ['id', 'p'].forEach(k => Q.get(k) && keep.set(k, Q.get(k))); if (/settings/.test(file) && Q.get('s')) keep.set('s', Q.get('s'));
      const a = document.createElement('a'); a.href = file + (keep.toString() ? '?' + keep : ''); a.setAttribute('aria-current', 'page'); last.replaceWith(a); a.appendChild(last); }
    crumbs.querySelectorAll('a').forEach(a => a.removeAttribute('style')); }

  // ---------- public ----------
  function openRM(step, t, c) { reset(t ? {t} : {}); ctx = c || {}; show(step || 'choose'); }
  window.openRM = openRM;
  window.SA = {open: (v, c, pre) => { reset(pre); ctx = c || {}; show(v); }, toast};

  const rmq = Q.get('rm'), saq = Q.get('sa');
  if (rmq === 'done') { reset(Q.get('t') ? {t:Q.get('t')} : {}); view = Q.get('d') || 'in'; S.amt = null; V[view](); SAVE[view](); }
  else if (rmq) openRM(rmq, Q.get('t'));
  if (saq === 'menu') { const d = document.querySelector('[data-act="pmenu"]'); if (d) setTimeout(() => programMenu(d), 50); }
  else if (saq === 'handback') { holding = {holder:'Vinay', amt:10000}; paintHold(); reset(); ctx = {held:10000, holder:'Vinay'}; show('handback'); }
  else if (onPRS && Q.get('new')) show('newProd');
  else if (saq && V[saq]) { reset(); ctx = saq === 'person' ? {role:'Angada dancer'} : saq === 'assign' ? {role:'Violin'} : {}; show(saq); }
})();
