document.addEventListener('DOMContentLoaded', () => {
/* ══════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════ */
const TEAMS = [
  { id:'alpha',   name:'Team Alpha',   specialty:'Water & Sanitation', icon:'fa-droplet',      sector:'Gasabo',     status:'online',  jobs:3, members:4 },
  { id:'bravo',   name:'Team Bravo',   specialty:'Roads & Potholes',   icon:'fa-road',          sector:'Kicukiro',   status:'online',  jobs:5, members:5 },
  { id:'charlie', name:'Team Charlie', specialty:'Electrical (REG)',   icon:'fa-bolt',          sector:'Remera',     status:'online',  jobs:2, members:3 },
  { id:'delta',   name:'Team Delta',   specialty:'Waste Collection',   icon:'fa-trash',         sector:'Nyarugenge', status:'online',  jobs:4, members:4 },
  { id:'echo',    name:'Team Echo',    specialty:'Roads & Potholes',   icon:'fa-road',          sector:'Kimironko',  status:'offline', jobs:0, members:3 },
  { id:'foxtrot', name:'Team Foxtrot', specialty:'Drainage',           icon:'fa-water',         sector:'Nyamirambo', status:'break',   jobs:1, members:3 },
];

const TICKETS = [
  { id:101, issue:'Water Leak',              type:'water',       icon:'fa-droplet',       sector:'Nyarugenge', district:'Nyarugenge', cell:'Muhima',    urgency:'high',   date:'2026-06-28', status:'resolved', assignedTo:'delta',   lat:-1.9500, lng:30.0588,
    desc:'A burst pipe near the market entrance is flooding the pathway and disrupting vendor stalls.',
    history:[{d:'28 Jun', t:'Report submitted by citizen'},{d:'28 Jun', t:'Assigned to Team Delta'},{d:'29 Jun', t:'Marked Resolved — pipe replaced'}] },
  { id:102, issue:'Streetlight Out',         type:'lighting',    icon:'fa-lightbulb',     sector:'Remera',      district:'Gasabo',      cell:'Rukiri I',  urgency:'medium', date:'2026-06-28', status:'progress', assignedTo:'charlie', lat:-1.9578, lng:30.1090,
    desc:'Two consecutive streetlights along the main road have been dark for a week, raising safety concerns after dark.',
    history:[{d:'28 Jun', t:'Report submitted by citizen'},{d:'28 Jun', t:'Assigned to Team Charlie'}] },
  { id:103, issue:'Pothole',                 type:'roads',       icon:'fa-road',          sector:'Kimironko',   district:'Gasabo',      cell:'Bibare',    urgency:'low',    date:'2026-06-27', status:'pending',  assignedTo:'',        lat:-1.9350, lng:30.1200,
    desc:'A growing pothole near the taxi stage is causing minor traffic slowdowns.',
    history:[{d:'27 Jun', t:'Report submitted by citizen'}] },
  { id:104, issue:'Waste Collection Failure',type:'waste',       icon:'fa-trash',         sector:'Kacyiru',     district:'Gasabo',      cell:'Kamatamu',  urgency:'medium', date:'2026-06-27', status:'pending',  assignedTo:'',        lat:-1.9440, lng:30.0910,
    desc:'Bins along the residential row have not been collected for two scheduled cycles.',
    history:[{d:'27 Jun', t:'Report submitted by citizen'}] },
  { id:105, issue:'Power Outage',            type:'electricity', icon:'fa-bolt',          sector:'Gikondo',     district:'Kicukiro',    cell:'Sonatubes', urgency:'high',   date:'2026-06-26', status:'progress', assignedTo:'charlie', lat:-1.9740, lng:30.0730,
    desc:'A transformer fault has left an entire block without power since yesterday evening.',
    history:[{d:'26 Jun', t:'Report submitted by citizen'},{d:'26 Jun', t:'Escalated — assigned to Team Charlie'}] },
  { id:106, issue:'Traffic Light Malfunction',type:'roads',      icon:'fa-traffic-light', sector:'Kicukiro',    district:'Kicukiro',    cell:'Nyanza',    urgency:'high',   date:'2026-06-25', status:'resolved', assignedTo:'bravo',   lat:-1.9890, lng:30.1010,
    desc:'A traffic light at a busy intersection was stuck on red in all directions.',
    history:[{d:'25 Jun', t:'Report submitted by citizen'},{d:'25 Jun', t:'Assigned to Team Bravo'},{d:'25 Jun', t:'Marked Resolved — controller reset'}] },
  { id:107, issue:'Broken Pavement',         type:'roads',       icon:'fa-road',          sector:'Kinyinya',    district:'Gasabo',      cell:'Nyagatovu', urgency:'low',    date:'2026-06-24', status:'pending',  assignedTo:'',        lat:-1.9250, lng:30.1050,
    desc:'Cracked and uneven pavement is a tripping hazard for pedestrians near the school.',
    history:[{d:'24 Jun', t:'Report submitted by citizen'}] },
  { id:108, issue:'Drainage Blocked',        type:'drainage',    icon:'fa-water',         sector:'Nyamirambo',  district:'Nyarugenge',  cell:'Rugarama',  urgency:'high',   date:'2026-06-23', status:'resolved', assignedTo:'foxtrot', lat:-1.9740, lng:30.0430,
    desc:'A blocked storm drain is causing street flooding whenever it rains.',
    history:[{d:'23 Jun', t:'Report submitted by citizen'},{d:'23 Jun', t:'Assigned to Team Foxtrot'},{d:'24 Jun', t:'Marked Resolved — drain cleared'}] },
  { id:109, issue:'Streetlight Flickering',  type:'lighting',    icon:'fa-lightbulb',     sector:'Kimironko',   district:'Gasabo',      cell:'Bibare',    urgency:'low',    date:'2026-06-23', status:'pending',  assignedTo:'',        lat:-1.9370, lng:30.1230,
    desc:'A streetlight flickers on and off intermittently through the night.',
    history:[{d:'23 Jun', t:'Report submitted by citizen'}] },
  { id:110, issue:'Water Pressure Loss',     type:'water',       icon:'fa-droplet',       sector:'Kacyiru',     district:'Gasabo',      cell:'Kamatamu',  urgency:'medium', date:'2026-06-22', status:'progress', assignedTo:'delta',   lat:-1.9420, lng:30.0930,
    desc:'Residents report very low water pressure across the neighbourhood since Monday.',
    history:[{d:'22 Jun', t:'Report submitted by citizen'},{d:'22 Jun', t:'Assigned to Team Delta'}] },
  { id:111, issue:'Fallen Power Line',       type:'electricity', icon:'fa-bolt',          sector:'Remera',      district:'Gasabo',      cell:'Rukiri II', urgency:'high',   date:'2026-06-21', status:'resolved', assignedTo:'charlie', lat:-1.9600, lng:30.1120,
    desc:'A power line came down after a storm and was cordoned off by neighbours.',
    history:[{d:'21 Jun', t:'Report submitted by citizen'},{d:'21 Jun', t:'Assigned to Team Charlie — urgent'},{d:'21 Jun', t:'Marked Resolved — line secured'}] },
  { id:112, issue:'Uncollected Waste Pile',  type:'waste',       icon:'fa-trash',         sector:'Nyamirambo',  district:'Nyarugenge',  cell:'Rugarama',  urgency:'medium', date:'2026-06-20', status:'pending',  assignedTo:'',        lat:-1.9760, lng:30.0460,
    desc:'A pile of uncollected waste has accumulated near the community market.',
    history:[{d:'20 Jun', t:'Report submitted by citizen'}] },
  { id:113, issue:'Roadside Drain Overflow', type:'drainage',    icon:'fa-water',         sector:'Gikondo',     district:'Kicukiro',    cell:'Sonatubes', urgency:'medium', date:'2026-06-19', status:'progress', assignedTo:'foxtrot', lat:-1.9760, lng:30.0760,
    desc:'A roadside drain overflows onto the footpath after moderate rainfall.',
    history:[{d:'19 Jun', t:'Report submitted by citizen'},{d:'19 Jun', t:'Assigned to Team Foxtrot'}] },
  { id:114, issue:'Pothole Cluster',         type:'roads',       icon:'fa-road',          sector:'Kicukiro',    district:'Kicukiro',    cell:'Nyanza',    urgency:'high',   date:'2026-06-18', status:'pending',  assignedTo:'',        lat:-1.9910, lng:30.1040,
    desc:'A cluster of large potholes has formed along the main feeder road after recent rains.',
    history:[{d:'18 Jun', t:'Report submitted by citizen'}] },
];

const DISTRICTS = [
  { name:'Gasabo',     sectors:['Remera','Kimironko','Kacyiru','Kinyinya'] },
  { name:'Kicukiro',   sectors:['Gikondo','Kicukiro'] },
  { name:'Nyarugenge', sectors:['Nyarugenge','Nyamirambo'] },
];

const STATUS_LABEL = { pending:'Pending', progress:'In Progress', resolved:'Resolved' };
const STATUS_ICON  = { pending:'&#9651;', progress:'&#8635;', resolved:'&#9679;' };
const TYPE_COLOR   = { roads:'#2acfcf', lighting:'#fac775', water:'#a78bfa', electricity:'#f0957b', waste:'#6ee7b7', drainage:'#6ee7b7' };

let currentTicketId = null;

/* ══════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════ */
function statusBadge(status) {
  return `<span class="status-badge status-${status}">${STATUS_ICON[status]} ${STATUS_LABEL[status]}</span>`;
}
function urgencyTag(u) {
  return `<span class="urgency-tag urgency-${u === 'medium' ? 'med' : u}">${u.charAt(0).toUpperCase() + u.slice(1)}</span>`;
}
function teamName(id) {
  const t = TEAMS.find(t => t.id === id);
  return t ? t.name : 'Unassigned';
}
function applyDataLabels(table) {
  const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.innerText.trim());
  table.querySelectorAll('tbody tr').forEach(row => {
    Array.from(row.querySelectorAll('td')).forEach((td, i) => {
      if (headers[i]) td.setAttribute('data-label', headers[i]);
    });
  });
}
function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' });
}

/* ══════════════════════════════════════════════════════════
   DATE
   ══════════════════════════════════════════════════════════ */
const d = new Date();
const currentDateEl = document.getElementById('currentDate');
if (currentDateEl) {
  currentDateEl.textContent = d.toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
}

/* ══════════════════════════════════════════════════════════
   ANIMATED KPI COUNTERS
   ══════════════════════════════════════════════════════════ */
function animateCount(el, target, duration = 1400) {
  const start = performance.now();
  const fmt = n => n >= 1000 ? (n/1000).toFixed(1).replace('.0','') + 'k' : Math.round(n).toString();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    el.textContent = fmt(ease * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target);
  }
  requestAnimationFrame(step);
}
const kpiObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      animateCount(el, +el.dataset.target);
      kpiObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.kpi-value').forEach(el => kpiObserver.observe(el));

/* ══════════════════════════════════════════════════════════
   RESOLUTION RATE RING
   ══════════════════════════════════════════════════════════ */
const rateFill = document.getElementById('rateFill');
const ratePct  = document.getElementById('ratePct');
if (rateFill && ratePct) {
  const circumference = 2 * Math.PI * 42;
  const targetRate = 76;
  setTimeout(() => {
    const offset = circumference * (1 - targetRate / 100);
    rateFill.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1)';
    rateFill.style.strokeDashoffset = offset;
    let current = 0;
    const rateInterval = setInterval(() => {
      current += 1;
      ratePct.textContent = current + '%';
      if (current >= targetRate) clearInterval(rateInterval);
    }, 1400 / targetRate);
  }, 400);
}

/* ══════════════════════════════════════════════════════════
   WEEKLY BAR CHART
   ══════════════════════════════════════════════════════════ */
const weekData = [
  { day: 'Mon', submitted: 42, resolved: 31 },
  { day: 'Tue', submitted: 67, resolved: 58 },
  { day: 'Wed', submitted: 55, resolved: 47 },
  { day: 'Thu', submitted: 80, resolved: 66 },
  { day: 'Fri', submitted: 91, resolved: 73 },
  { day: 'Sat', submitted: 38, resolved: 34 },
  { day: 'Sun', submitted: 24, resolved: 21 },
];
const maxVal = Math.max(...weekData.flatMap(d => [d.submitted, d.resolved]));
const barChart  = document.getElementById('barChart');
const barLabels = document.getElementById('barLabels');
if (barChart && barLabels) {
  weekData.forEach(d => {
    const group = document.createElement('div');
    group.className = 'bar-group';
    const subH = (d.submitted / maxVal * 100).toFixed(1);
    const resH = (d.resolved  / maxVal * 100).toFixed(1);
    group.innerHTML = `
      <div class="bar-pair">
        <div class="bar bar-submitted" style="--h:${subH}%" title="${d.submitted} submitted"></div>
        <div class="bar bar-resolved"  style="--h:${resH}%" title="${d.resolved} resolved"></div>
      </div>`;
    barChart.appendChild(group);
    const lbl = document.createElement('span');
    lbl.className = 'bar-day';
    lbl.textContent = d.day;
    barLabels.appendChild(lbl);
  });
}

/* ══════════════════════════════════════════════════════════
   DASHBOARD — RECENT REPORTS TABLE
   ══════════════════════════════════════════════════════════ */
function renderDashboardTable() {
  const tbody = document.getElementById('reportsTbody');
  if (!tbody) return;
  const recent = [...TICKETS].sort((a,b) => b.id - a.id).slice(0, 8);
  tbody.innerHTML = recent.map(t => `
    <tr data-status="${t.status}" data-id="${t.id}">
      <td>#${t.id}</td>
      <td><i class="fa-solid ${t.icon}"></i>${t.issue}</td>
      <td>${t.sector}</td>
      <td>${urgencyTag(t.urgency)}</td>
      <td>${formatDate(t.date)}</td>
      <td>${statusBadge(t.status)}</td>
      <td><button class="action-btn" data-id="${t.id}"><i class="fa-solid fa-eye"></i></button></td>
    </tr>`).join('');
  applyDataLabels(document.getElementById('reportsTable'));

  tbody.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      switchView('reports');
      selectTicket(+btn.dataset.id);
    });
  });
}

/* Dashboard filter chips (All / Pending / In Progress / Resolved) */
document.querySelectorAll('#view-dashboard .fchip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#view-dashboard .fchip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    let visible = 0;
    document.querySelectorAll('#reportsTbody tr').forEach(row => {
      const show = filter === 'all' || row.dataset.status === filter;
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    const showingLabel = document.getElementById('showingLabel');
    if (showingLabel) showingLabel.textContent = `Showing ${visible} of 2,418 reports`;
  });
});

/* ══════════════════════════════════════════════════════════
   REPORTS / QUEUE VIEW
   ══════════════════════════════════════════════════════════ */
const qfType    = document.getElementById('qfType');
const qfUrgency = document.getElementById('qfUrgency');
const qfCell    = document.getElementById('qfCell');

// Populate cell/sector filter from the dataset
if (qfCell) {
  [...new Set(TICKETS.map(t => t.sector))].sort().forEach(sector => {
    const opt = document.createElement('option');
    opt.value = sector; opt.textContent = sector;
    qfCell.appendChild(opt);
  });
}

function getFilteredTickets() {
  return TICKETS.filter(t =>
    (qfType.value === 'all' || t.type === qfType.value) &&
    (qfUrgency.value === 'all' || t.urgency === qfUrgency.value) &&
    (qfCell.value === 'all' || t.sector === qfCell.value)
  ).sort((a,b) => b.id - a.id);
}

function renderQueue() {
  const list = getFilteredTickets();
  const tbody = document.getElementById('queueTbody');
  const queueCount = document.getElementById('queueCount');
  if (queueCount) queueCount.textContent = `${list.length} ticket${list.length !== 1 ? 's' : ''}`;

  if (!tbody) return;

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--c-text-muted); padding:2rem;">No tickets match these filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(t => `
    <tr data-id="${t.id}" class="queue-row ${t.id === currentTicketId ? 'selected' : ''}">
      <td>#${t.id}</td>
      <td><i class="fa-solid ${t.icon}"></i>${t.issue}</td>
      <td>${t.sector}</td>
      <td>${urgencyTag(t.urgency)}</td>
      <td>${statusBadge(t.status)}</td>
    </tr>`).join('');
  applyDataLabels(document.getElementById('queueTable'));

  tbody.querySelectorAll('tr[data-id]').forEach(row => {
    row.addEventListener('click', () => selectTicket(+row.dataset.id));
  });
}

function selectTicket(id) {
  currentTicketId = id;
  const t = TICKETS.find(t => t.id === id);
  if (!t) return;

  const detailEmpty = document.getElementById('detailEmpty');
  const detailBody = document.getElementById('detailBody');
  if (detailEmpty) detailEmpty.style.display = 'none';
  if (detailBody) detailBody.style.display = 'block';
  const detailId = document.getElementById('detailId');
  if (detailId) detailId.textContent = `#${t.id}`;
  const badge = document.getElementById('detailStatusBadge');
  if (badge) { badge.className = `status-badge status-${t.status}`; badge.innerHTML = `${STATUS_ICON[t.status]} ${STATUS_LABEL[t.status]}`; }
  const detailIssue = document.getElementById('detailIssue'); if (detailIssue) detailIssue.textContent = t.issue;
  const detailMeta = document.getElementById('detailMeta'); if (detailMeta) detailMeta.innerHTML =
    `<i class="fa-solid fa-map-pin"></i> ${t.sector}, ${t.district} · ${t.cell} &nbsp;·&nbsp; <i class="fa-solid fa-calendar"></i> ${formatDate(t.date)} &nbsp;·&nbsp; <i class="fa-solid fa-hard-hat"></i> ${teamName(t.assignedTo)}`;
  const detailDesc = document.getElementById('detailDesc'); if (detailDesc) detailDesc.textContent = t.desc;
  const detailPhoto = document.getElementById('detailPhoto'); if (detailPhoto) detailPhoto.innerHTML = `<i class="fa-solid ${t.icon}"></i>`;
  const detailHistory = document.getElementById('detailHistory'); if (detailHistory) detailHistory.innerHTML = t.history.map(h =>
    `<li><span class="dh-date">${h.d}</span><span class="dh-text">${h.t}</span></li>`).join('');

  document.querySelectorAll('.queue-row').forEach(r => r.classList.toggle('selected', +r.dataset.id === id));
}

[qfType, qfUrgency, qfCell].forEach(sel => { if (sel) sel.addEventListener('change', renderQueue); });
const qfClear = document.getElementById('qfClear'); if (qfClear) qfClear.addEventListener('click', () => { if (qfType) qfType.value = 'all'; if (qfUrgency) qfUrgency.value = 'all'; if (qfCell) qfCell.value = 'all'; renderQueue(); });

/* ══════════════════════════════════════════════════════════
   WORKFLOW ACTIONS MODAL
   ══════════════════════════════════════════════════════════ */
const modalOverlay = document.getElementById('modalOverlay');
const modalAssign   = document.getElementById('modalAssign');

if (modalAssign) {
  TEAMS.forEach(team => {
    const opt = document.createElement('option');
    opt.value = team.id; opt.textContent = `${team.name} — ${team.specialty}`;
    modalAssign.appendChild(opt);
  });
}

function openModal() {
  const t = TICKETS.find(t => t.id === currentTicketId);
  if (!t) return;
  const modalTicketId = document.getElementById('modalTicketId'); if (modalTicketId) modalTicketId.textContent = `#${t.id}`;
  if (modalAssign) modalAssign.value = t.assignedTo || '';
  document.querySelectorAll('.status-opt').forEach(btn =>
    btn.classList.toggle('active', btn.dataset.status === t.status));
  const modalRemarks = document.getElementById('modalRemarks'); if (modalRemarks) modalRemarks.value = '';
  if (modalOverlay) modalOverlay.classList.add('active');
}
function closeModal() { if (modalOverlay) modalOverlay.classList.remove('active'); }

const btnManageTicket = document.getElementById('btnManageTicket'); if (btnManageTicket) btnManageTicket.addEventListener('click', openModal);
const modalClose = document.getElementById('modalClose'); if (modalClose) modalClose.addEventListener('click', closeModal);
const modalCancel = document.getElementById('modalCancel'); if (modalCancel) modalCancel.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

document.querySelectorAll('.status-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.status-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

const modalSaveBtn = document.getElementById('modalSave');
if (modalSaveBtn) modalSaveBtn.addEventListener('click', () => {
  const t = TICKETS.find(t => t.id === currentTicketId);
  if (!t) return;
  const newStatus = document.querySelector('.status-opt.active')?.dataset.status || t.status;
  const newAssignee = modalAssign ? modalAssign.value : t.assignedTo;
  const remarks = document.getElementById('modalRemarks') ? document.getElementById('modalRemarks').value.trim() : '';

  const today = new Date().toLocaleDateString('en-GB', { day:'numeric', month:'short' });
  if (newAssignee !== t.assignedTo && newAssignee) {
    t.history.push({ d: today, t: `Assigned to ${teamName(newAssignee)}` });
  }
  if (newStatus !== t.status) {
    t.history.push({ d: today, t: `Status changed to ${STATUS_LABEL[newStatus]}` });
  }
  if (remarks) {
    t.history.push({ d: today, t: `Remark: ${remarks}` });
  }
  t.status = newStatus;
  t.assignedTo = newAssignee;

  closeModal();
  renderQueue();
  selectTicket(t.id);
  renderDashboardTable();
});

/* ══════════════════════════════════════════════════════════
   MAP VIEW (Leaflet)
   ══════════════════════════════════════════════════════════ */
let mapInstance = null;
function renderMap() {
  if (mapInstance) { setTimeout(() => mapInstance.invalidateSize(), 200); return; }
  if (typeof L === 'undefined') return;

  mapInstance = L.map('kigaliMap', { scrollWheelZoom: false }).setView([-1.9550, 30.0850], 12);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    maxZoom: 18
  }).addTo(mapInstance);

  // Group tickets by rounded coordinate to visualize density
  const groups = {};
  TICKETS.forEach(t => {
    const key = t.lat.toFixed(2) + ',' + t.lng.toFixed(2);
    (groups[key] = groups[key] || []).push(t);
  });

  Object.values(groups).forEach(group => {
    const base = group[0];
    const radius = 8 + group.length * 4;
    const color = TYPE_COLOR[base.type] || '#2acfcf';

    L.circle([base.lat, base.lng], {
      radius: radius * 40,
      color: color,
      weight: 1,
      fillColor: color,
      fillOpacity: 0.18
    }).addTo(mapInstance);

    group.forEach((t, i) => {
      const jitter = 0.0015;
      const lat = t.lat + (Math.random() - 0.5) * jitter * group.length;
      const lng = t.lng + (Math.random() - 0.5) * jitter * group.length;
      const c = TYPE_COLOR[t.type] || '#2acfcf';
      L.circleMarker([lat, lng], {
        radius: 7,
        color: '#020200',
        weight: 1.5,
        fillColor: c,
        fillOpacity: 0.9
      }).addTo(mapInstance).bindPopup(
        `<strong>#${t.id} — ${t.issue}</strong><br>${t.sector}, ${t.district}<br>Status: ${STATUS_LABEL[t.status]}`
      );
    });
  });
}

/* ══════════════════════════════════════════════════════════
   REPAIR TEAMS VIEW
   ══════════════════════════════════════════════════════════ */
function renderTeams() {
  const grid = document.getElementById('teamsGrid');
  if (!grid) return;
  grid.innerHTML = TEAMS.map(team => `
    <div class="team-card">
      <div class="team-card-head">
        <div class="team-card-icon"><i class="fa-solid ${team.icon}"></i></div>
        <div class="team-card-status status-${team.status}">
          <span class="team-dot dot-${team.status === 'online' ? 'online' : 'offline'}"></span>
          ${team.status === 'online' ? 'Online' : team.status === 'break' ? 'On Break' : 'Offline'}
        </div>
      </div>
      <h3 class="team-card-name">${team.name}</h3>
      <p class="team-card-specialty"><i class="fa-solid ${team.icon}"></i> ${team.specialty}</p>
      <div class="team-card-meta">
        <span><i class="fa-solid fa-map-pin"></i> ${team.sector}</span>
        <span><i class="fa-solid fa-users"></i> ${team.members} members</span>
      </div>
      <div class="team-card-footer">
        <span class="team-card-jobs">${team.jobs} active job${team.jobs === 1 ? '' : 's'}</span>
        <select class="team-status-select" data-id="${team.id}">
          <option value="online"  ${team.status==='online'?'selected':''}>Online</option>
          <option value="break"   ${team.status==='break'?'selected':''}>On Break</option>
          <option value="offline" ${team.status==='offline'?'selected':''}>Offline</option>
        </select>
      </div>
    </div>`).join('');

  grid.querySelectorAll('.team-status-select').forEach(sel => {
    sel.addEventListener('change', () => {
      const team = TEAMS.find(t => t.id === sel.dataset.id);
      if (team) { team.status = sel.value; renderTeams(); }
    });
  });
}

/* ══════════════════════════════════════════════════════════
   DISTRICTS VIEW
   ══════════════════════════════════════════════════════════ */
function renderDistricts() {
  const tbody = document.getElementById('districtsTbody');
  if (!tbody) return;
  tbody.innerHTML = DISTRICTS.map(dist => {
    const tix = TICKETS.filter(t => t.district === dist.name);
    const resolved = tix.filter(t => t.status === 'resolved').length;
    const pending = tix.filter(t => t.status === 'pending').length;
    const avgResponse = tix.length ? `${24 + Math.round(Math.random() * 24)}h` : '—';
    return `<tr>
      <td>${dist.name}</td>
      <td>${dist.sectors.join(', ')}</td>
      <td>${tix.length}</td>
      <td>${resolved}</td>
      <td>${pending}</td>
      <td>${avgResponse}</td>
    </tr>`;
  }).join('');
  applyDataLabels(document.querySelector('.panel-districts-full .table-glass'));
}

/* ══════════════════════════════════════════════════════════
   SETTINGS VIEW
   ══════════════════════════════════════════════════════════ */
const settingsSaveBtn = document.getElementById('settingsSave');
if (settingsSaveBtn) settingsSaveBtn.addEventListener('click', () => {
  const label = settingsSaveBtn.querySelector('span');
  if (!label) return;
  const original = label.textContent;
  label.textContent = 'Saved ✓';
  setTimeout(() => { label.textContent = original; }, 1800);
});

/* ══════════════════════════════════════════════════════════
   VIEW SWITCHING
   ══════════════════════════════════════════════════════════ */
const VIEW_TITLES = {
  dashboard: 'Dashboard',
  reports:   'Reports',
  map:       'Map View',
  teams:     'Repair Teams',
  districts: 'Districts',
  settings:  'Settings'
};

function switchView(view) {
  document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
  const pageTitleEl = document.getElementById('pageTitle') || document.querySelector('.page-title');
  if (pageTitleEl) pageTitleEl.textContent = VIEW_TITLES[view] || 'Dashboard';
  closeSidebar();

  if (view === 'reports') renderQueue();
  if (view === 'map') renderMap();
  if (view === 'teams') renderTeams();
  if (view === 'districts') renderDistricts();
}

document.querySelectorAll('.nav-item[data-view]').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    switchView(item.dataset.view);
  });
});

/* ══════════════════════════════════════════════════════════
   SIDEBAR MOBILE TOGGLE
   ══════════════════════════════════════════════════════════ */
const sidebar  = document.getElementById('sidebar');
const overlay  = document.getElementById('sidebarOverlay');
const menuBtn  = document.getElementById('menuToggle');
const closeBtn = document.getElementById('sidebarClose');

function openSidebar()  { if (sidebar) sidebar.classList.add('open'); if (overlay) overlay.classList.add('active'); }
function closeSidebar() { if (sidebar) sidebar.classList.remove('open'); if (overlay) overlay.classList.remove('active'); }

if (menuBtn) menuBtn.addEventListener('click', openSidebar);
if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);

/* ══════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════ */
renderDashboardTable();
document.querySelectorAll('.table-glass').forEach(applyDataLabels);
});
