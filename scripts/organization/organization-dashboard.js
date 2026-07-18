
document.addEventListener('DOMContentLoaded', () => {

/* ============================================================
   DATA — tasks assigned to this organization
   ============================================================ */
const TASKS = [
  { id:'TSK-0142', title:'Clear drainage channel along KN 5 Rd', sector:'Kimisagara', deadline:'2026-07-19', urgency:'high', status:'pending',  progress:0,  member:'A. Uwase' },
  { id:'TSK-0139', title:'Plant 40 trees near Kimisagara primary school', sector:'Kimisagara', deadline:'2026-07-19', urgency:'med',  status:'progress', progress:55, member:'J. Habimana' },
  { id:'TSK-0137', title:'Repair footpath erosion, Nyamirambo sector', sector:'Nyamirambo', deadline:'2026-07-19', urgency:'high', status:'progress', progress:30, member:'E. Mukamana' },
  { id:'TSK-0135', title:'Clean market grounds, Nyamirambo', sector:'Nyamirambo', deadline:'2026-07-12', urgency:'low',  status:'resolved', progress:100, member:'A. Uwase' },
  { id:'TSK-0133', title:'Trim overgrowth along Gisozi feeder road', sector:'Gisozi', deadline:'2026-07-12', urgency:'med',  status:'resolved', progress:100, member:'P. Ndayisenga' },
  { id:'TSK-0131', title:'Repaint community center fence, Remera', sector:'Remera', deadline:'2026-07-26', urgency:'low',  status:'pending', progress:0, member:'J. Habimana' },
  { id:'TSK-0128', title:'Clear illegal dumping site, Kacyiru', sector:'Kacyiru', deadline:'2026-07-19', urgency:'high', status:'progress', progress:65, member:'E. Mukamana' },
  { id:'TSK-0125', title:'Install storm drain covers, Gisozi', sector:'Gisozi', deadline:'2026-07-26', urgency:'med', status:'pending', progress:0, member:'P. Ndayisenga' },
  { id:'TSK-0121', title:'Repair playground fencing, Kimisagara', sector:'Kimisagara', deadline:'2026-07-05', urgency:'low', status:'resolved', progress:100, member:'A. Uwase' },
];

const WEEKLY = [
  { day:'Wk 1', assigned:6, completed:4 },
  { day:'Wk 2', assigned:8, completed:6 },
  { day:'Wk 3', assigned:5, completed:5 },
  { day:'Wk 4', assigned:9, completed:3 },
  { day:'Wk 5', assigned:7, completed:6 },
  { day:'Wk 6', assigned:9, completed:2 },
];

const MEMBER_CAP = { 'A. Uwase':5, 'J. Habimana':4, 'E. Mukamana':4, 'P. Ndayisenga':5 };
const MEMBER_ICON = { 'A. Uwase':'fa-user', 'J. Habimana':'fa-user', 'E. Mukamana':'fa-user', 'P. Ndayisenga':'fa-user' };

let activeFilters = { status:'all', urgency:'all', sector:'all' };

/* ============================================================
   HELPERS
   ============================================================ */
function statusMeta(status){
  if (status==='resolved') return { cls:'status-resolved', icon:'fa-circle-check', label:'Completed' };
  if (status==='progress') return { cls:'status-progress', icon:'fa-spinner', label:'In Progress' };
  return { cls:'status-pending', icon:'fa-hourglass-half', label:'Pending' };
}
function urgencyMeta(u){
  if (u==='high') return { cls:'urgency-high', label:'High' };
  if (u==='med')  return { cls:'urgency-med',  label:'Medium' };
  return { cls:'urgency-low', label:'Low' };
}
function fmtDate(iso){
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month:'short', day:'numeric' });
}
function isOverdue(iso){
  const today = new Date('2026-07-18T00:00:00');
  return new Date(iso + 'T00:00:00') < today;
}
function applyDataLabels(table){
  if (!table) return;
  const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
  table.querySelectorAll('tbody tr').forEach(row=>{
    Array.from(row.querySelectorAll('td')).forEach((td, i)=>{
      if (headers[i]) td.setAttribute('data-label', headers[i]);
    });
  });
}

/* ============================================================
   RENDER: KPIs + donut
   ============================================================ */
function renderKPIs(){
  const total = TASKS.length;
  const completed = TASKS.filter(t=>t.status==='resolved').length;
  const progress = TASKS.filter(t=>t.status==='progress').length;
  const pending = TASKS.filter(t=>t.status==='pending').length;

  document.getElementById('kpiTotal').textContent = total;
  document.getElementById('kpiCompleted').textContent = completed;
  document.getElementById('kpiProgress').textContent = progress;
  document.getElementById('kpiPending').textContent = pending;
  document.getElementById('pendingBadge').textContent = pending;
  document.getElementById('donutTotal').textContent = total;
  document.getElementById('legCompleted').textContent = completed;
  document.getElementById('legProgress').textContent = progress;
  document.getElementById('legPending').textContent = pending;

  const r = 54;
  const circumference = 2 * Math.PI * r;
  const segs = [
    { el: document.getElementById('segCompleted'), val: completed },
    { el: document.getElementById('segProgress'),  val: progress  },
    { el: document.getElementById('segPending'),   val: pending   },
  ];
  let offsetAcc = 0;
  segs.forEach(seg=>{
    const frac = total ? seg.val/total : 0;
    const segLen = frac * circumference;
    seg.el.style.strokeDasharray = `${segLen} ${circumference - segLen}`;
    seg.el.style.strokeDashoffset = -offsetAcc;
    offsetAcc += segLen;
  });
}

/* ============================================================
   RENDER: bar chart
   ============================================================ */
function renderBarChart(){
  const container = document.getElementById('barChart');
  const labels = document.getElementById('barLabels');
  container.innerHTML = '';
  labels.innerHTML = '';
  const maxVal = Math.max(...WEEKLY.map(w=>Math.max(w.assigned, w.completed))) || 1;

  WEEKLY.forEach(w=>{
    const group = document.createElement('div');
    group.className = 'bar-group';
    const pair = document.createElement('div');
    pair.className = 'bar-pair';

    const barA = document.createElement('div');
    barA.className = 'bar bar-assigned';
    barA.setAttribute('data-val', `Assigned: ${w.assigned}`);
    pair.appendChild(barA);

    const barC = document.createElement('div');
    barC.className = 'bar bar-completed';
    barC.setAttribute('data-val', `Completed: ${w.completed}`);
    pair.appendChild(barC);

    group.appendChild(pair);
    container.appendChild(group);

    const lbl = document.createElement('div');
    lbl.className = 'bar-day';
    lbl.textContent = w.day;
    labels.appendChild(lbl);

    requestAnimationFrame(()=>{
      barA.style.height = (w.assigned / maxVal * 100) + '%';
      barC.style.height = (w.completed / maxVal * 100) + '%';
    });
  });
}

/* ============================================================
   RENDER: overview mini panels
   ============================================================ */
function renderRecentTasks(){
  const tbody = document.getElementById('recentTaskBody');
  tbody.innerHTML = '';
  const recent = [...TASKS].slice(0,5);
  recent.forEach(t=>{
    const sm = statusMeta(t.status);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${t.id}</td>
      <td>${t.title}</td>
      <td>${t.sector}</td>
      <td><span class="status-badge ${sm.cls}"><i class="fa-solid ${sm.icon}"></i> ${sm.label}</span></td>
    `;
    tbody.appendChild(tr);
  });
  applyDataLabels(tbody.closest('table'));
}

function renderDeadlineMini(){
  const list = document.getElementById('deadlineListMini');
  list.innerHTML = '';
  const upcoming = TASKS
    .filter(t=>t.status!=='resolved')
    .sort((a,b)=> new Date(a.deadline) - new Date(b.deadline))
    .slice(0,4);
  if (!upcoming.length){
    list.innerHTML = `<li style="color:var(--c-text-muted); font-size:var(--step--1);">No upcoming deadlines.</li>`;
    return;
  }
  upcoming.forEach(t=> list.appendChild(deadlineItem(t)));
}

function deadlineItem(t){
  const d = new Date(t.deadline + 'T00:00:00');
  const dd = d.getDate();
  const mm = d.toLocaleDateString('en-US', { month:'short' });
  const overdue = isOverdue(t.deadline);
  const li = document.createElement('li');
  li.className = 'deadline-item';
  li.innerHTML = `
    <div class="dl-date-chip ${overdue ? 'overdue' : ''}"><span class="dd">${dd}</span><span class="mm">${mm}</span></div>
    <div class="dl-info">
      <span class="dl-title">${t.title}</span>
      <span class="dl-sub">${t.sector} · ${t.id} ${overdue ? '· Overdue' : ''}</span>
    </div>
  `;
  return li;
}

function renderDeadlinesFull(){
  const list = document.getElementById('deadlineListFull');
  list.innerHTML = '';
  const upcoming = TASKS
    .filter(t=>t.status!=='resolved')
    .sort((a,b)=> new Date(a.deadline) - new Date(b.deadline));
  document.getElementById('deadlineCountBadge').textContent = upcoming.length;
  if (!upcoming.length){
    list.innerHTML = `<li style="color:var(--c-text-muted); font-size:var(--step--1); padding:1.5rem;">No upcoming deadlines.</li>`;
    return;
  }
  upcoming.forEach(t=> list.appendChild(deadlineItem(t)));
}

/* ============================================================
   RENDER: task table (My Tasks view)
   ============================================================ */
function getFilteredTasks(){
  return TASKS.filter(t=>{
    if (activeFilters.status !== 'all' && t.status !== activeFilters.status) return false;
    if (activeFilters.urgency !== 'all' && t.urgency !== activeFilters.urgency) return false;
    if (activeFilters.sector !== 'all' && t.sector !== activeFilters.sector) return false;
    return true;
  });
}

function renderTable(){
  const tbody = document.getElementById('taskTableBody');
  tbody.innerHTML = '';
  const filtered = getFilteredTasks();
  document.getElementById('taskCountBadge').textContent = `${filtered.length} task${filtered.length===1?'':'s'}`;

  if (!filtered.length){
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="8" style="text-align:center; color:var(--c-text-muted); padding:2rem;">No tasks match these filters.</td>`;
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach(t=>{
    const sm = statusMeta(t.status);
    const um = urgencyMeta(t.urgency);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${t.id}</td>
      <td>${t.title}</td>
      <td>${t.sector}</td>
      <td>${fmtDate(t.deadline)}</td>
      <td><span class="urgency-tag ${um.cls}">${um.label}</span></td>
      <td>
        <div class="task-progress-wrap">
          <div class="task-progress-track"><div class="task-progress-fill" data-pct="${t.progress}"></div></div>
          <span class="task-progress-pct">${t.progress}%</span>
        </div>
      </td>
      <td><span class="status-badge ${sm.cls}"><i class="fa-solid ${sm.icon}"></i> ${sm.label}</span></td>
      <td><button class="action-btn" title="View task"><i class="fa-solid fa-arrow-up-right-from-square"></i></button></td>
    `;
    tbody.appendChild(tr);
  });
  applyDataLabels(tbody.closest('table'));

  requestAnimationFrame(()=>{
    tbody.querySelectorAll('.task-progress-fill').forEach(el=>{
      el.style.width = el.getAttribute('data-pct') + '%';
    });
  });
}

/* ============================================================
   RENDER: team workload (full view)
   ============================================================ */
function renderTeamsGrid(){
  const grid = document.getElementById('teamsGrid');
  grid.innerHTML = '';
  const names = Object.keys(MEMBER_CAP);
  document.getElementById('memberCountBadge').textContent = `${names.length} members`;

  names.forEach(name=>{
    const myTasks = TASKS.filter(t=>t.member===name && t.status!=='resolved');
    const cap = MEMBER_CAP[name];
    const initials = name.split(' ').map(p=>p[0]).join('').slice(0,2);
    const card = document.createElement('div');
    card.className = 'team-card';
    const taskItems = myTasks.length
      ? myTasks.map(t=>`<li><i class="fa-solid fa-circle-dot" style="font-size:0.4rem; color:var(--c-accent);"></i> <strong>${t.id}</strong> ${t.title}</li>`).join('')
      : `<li style="color:var(--c-text-muted);">No open tasks — fully clear.</li>`;
    card.innerHTML = `
      <div class="team-card-head">
        <div class="team-card-icon">${initials}</div>
        <span class="team-card-cap">${myTasks.length}/${cap} active</span>
      </div>
      <span class="team-card-name">${name}</span>
      <ul class="team-card-tasks">${taskItems}</ul>
    `;
    grid.appendChild(card);
  });
}

/* ============================================================
   TOASTS
   ============================================================ */
function showToast(msg, icon='fa-circle-check'){
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color:var(--c-accent);"></i> ${msg}`;
  container.appendChild(toast);
  setTimeout(()=>{ toast.style.transition='opacity 0.3s'; toast.style.opacity='0'; setTimeout(()=>toast.remove(), 300); }, 3000);
}

/* ============================================================
   VIEW SWITCHING
   ============================================================ */
const VIEW_TITLES = { overview:'Overview', tasks:'My Tasks', calendar:'Deadlines', team:'Team Workload' };

function switchView(view){
  document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = VIEW_TITLES[view] || 'Overview';
  closeSidebar();

  if (view === 'overview') { renderKPIs(); renderBarChart(); renderRecentTasks(); renderDeadlineMini(); }
  if (view === 'tasks')    renderTable();
  if (view === 'calendar') renderDeadlinesFull();
  if (view === 'team')     renderTeamsGrid();
}

document.querySelectorAll('.nav-item[data-view]').forEach(item=>{
  item.addEventListener('click', e=>{
    e.preventDefault();
    switchView(item.dataset.view);
  });
});

document.getElementById('viewAllTasksBtn').addEventListener('click', ()=> switchView('tasks'));

document.querySelectorAll('.kpi-clickable').forEach(card=>{
  card.addEventListener('click', ()=>{
    const status = card.dataset.status;
    switchView('tasks');
    activeFilters.status = status;
    document.getElementById('filterStatus').value = status;
    renderTable();
  });
});

/* ============================================================
   SIDEBAR MOBILE TOGGLE
   ============================================================ */
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
function openSidebar(){ sidebar.classList.add('open'); overlay.classList.add('active'); }
function closeSidebar(){ sidebar.classList.remove('open'); overlay.classList.remove('active'); }
document.getElementById('menuToggle').addEventListener('click', openSidebar);
document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

/* ============================================================
   FILTER EVENTS (My Tasks view)
   ============================================================ */
document.getElementById('filterStatus').addEventListener('change', e=>{
  activeFilters.status = e.target.value; renderTable();
});
document.getElementById('filterUrgency').addEventListener('change', e=>{
  activeFilters.urgency = e.target.value; renderTable();
});
document.getElementById('filterSector').addEventListener('change', e=>{
  activeFilters.sector = e.target.value; renderTable();
});
document.getElementById('clearFilters').addEventListener('click', ()=>{
  activeFilters = { status:'all', urgency:'all', sector:'all' };
  document.getElementById('filterStatus').value = 'all';
  document.getElementById('filterUrgency').value = 'all';
  document.getElementById('filterSector').value = 'all';
  renderTable();
});

document.getElementById('refreshBtn').addEventListener('click', ()=>{
  const active = document.querySelector('.nav-item.active[data-view]');
  switchView(active ? active.dataset.view : 'overview');
  showToast('Dashboard refreshed');
});

/* ============================================================
   INIT
   ============================================================ */
switchView('overview');

});
