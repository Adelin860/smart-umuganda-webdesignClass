/* ============================================================
   SMARTUMUGANDA — DYNAMIC DATABASE & DASHBOARD CONTROLLERS
   ============================================================ */

// ── INITIAL DATA MODELS & REPOSITORIES ───────────────────────
const SECTORS = ['Remera', 'Kimironko', 'Kacyiru', 'Nyamirambo', 'Kanombe', 'Kicukiro'];

const REPAIR_TEAMS = [
  { id: 't1', name: 'Team Alpha', specialty: 'Water systems', cell: 'Remera', members: 4, tasks: 2, status: 'online', org: 'wasac' },
  { id: 't2', name: 'Team Bravo', specialty: 'Electrical Grid', cell: 'Kimironko', members: 3, tasks: 1, status: 'online', org: 'reg' },
  { id: 't3', name: 'Team Charlie', specialty: 'Asphalt & Potholes', cell: 'Kacyiru', members: 5, tasks: 3, status: 'online', org: 'rtda' },
  { id: 't4', name: 'Team Delta', specialty: 'Drainage & Waste', cell: 'Nyamirambo', members: 3, tasks: 0, status: 'online', org: 'waste' },
  { id: 't5', name: 'Team Echo', specialty: 'Water pipelines', cell: 'Kanombe', members: 4, tasks: 1, status: 'online', org: 'wasac' },
  { id: 't6', name: 'Team Foxtrot', specialty: 'Power transformer unit', cell: 'Kicukiro', members: 4, tasks: 0, status: 'offline', org: 'reg' }
];

// Seeded dataset representing reported issues in Kigali
let TICKETS = [
  {
    id: 'UMU-2401',
    topic: 'Burst water supply pipe',
    category: 'water',
    org: 'wasac',
    sector: 'Remera',
    urgency: 'high',
    desc: 'Main water conduit has ruptured near Rukiri II sector road, causing local flooding and cutting off supply to over 20 households.',
    date: '2026-07-14',
    status: 'progress',
    lat: -1.9584,
    lng: 30.1182,
    teamId: 't1',
    image: 'https://images.unsplash.com/photo-1542013936693-8848e574047a?auto=format&fit=crop&w=300&q=80',
    history: [
      { date: '2026-07-14 09:12', log: 'Reported via Citizen Geotag portal.' },
      { date: '2026-07-14 11:30', log: 'Allocated to WASAC Team Alpha by System Dispatch.' }
    ]
  },
  {
    id: 'UMU-2402',
    topic: 'Street lighting failure',
    category: 'lighting',
    org: 'reg',
    sector: 'Kimironko',
    urgency: 'medium',
    desc: 'Entire block of streetlights on KG 18 Ave are offline, creating safety concerns for pedestrian traffic at night.',
    date: '2026-07-15',
    status: 'pending',
    lat: -1.9443,
    lng: 30.1265,
    teamId: '',
    image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&w=300&q=80',
    history: [
      { date: '2026-07-15 21:05', log: 'Reported by local Nyumbakumi leader.' }
    ]
  },
  {
    id: 'UMU-2403',
    topic: 'Dangerous trench pothole',
    category: 'roads',
    org: 'rtda',
    sector: 'Kacyiru',
    urgency: 'high',
    desc: 'Deep fault line in the road surface on the main hill access highway. Vehicles are forced to veer to avoid collision.',
    date: '2026-07-13',
    status: 'resolved',
    lat: -1.9438,
    lng: 30.0894,
    teamId: 't3',
    image: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=300&q=80',
    history: [
      { date: '2026-07-13 07:00', log: 'Reported during Monday commute.' },
      { date: '2026-07-13 08:30', log: 'Dispatched RTDA Team Charlie.' },
      { date: '2026-07-13 16:15', log: 'Pothole asphalt laid and dried. Work verified.' }
    ]
  },
  {
    id: 'UMU-2404',
    topic: 'Clogged drainage channel overflow',
    category: 'waste',
    org: 'waste',
    sector: 'Nyamirambo',
    urgency: 'medium',
    desc: 'Heavy accumulation of household solid waste has restricted runoff in main rainwater culvert.',
    date: '2026-07-12',
    status: 'progress',
    lat: -1.9798,
    lng: 30.0541,
    teamId: 't4',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=300&q=80',
    history: [
      { date: '2026-07-12 14:02', log: 'Filed. Blockage flagged by sanitation supervisor.' },
      { date: '2026-07-12 15:45', log: 'Sanitation unit Team Delta on site with cleanup equipment.' }
    ]
  },
  {
    id: 'UMU-2405',
    topic: 'Damaged power transformer leak',
    category: 'electricity',
    org: 'reg',
    sector: 'Kicukiro',
    urgency: 'high',
    desc: 'Sparking transformer on utility pole causing power fluctuations across Niboye sector.',
    date: '2026-07-16',
    status: 'pending',
    lat: -1.9925,
    lng: 30.1012,
    teamId: '',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=300&q=80',
    history: [
      { date: '2026-07-16 11:20', log: 'Automatic system alert triggered. REG dispatched pending verification.' }
    ]
  },
  {
    id: 'UMU-2406',
    topic: 'Cracked concrete slab drainage',
    category: 'waste',
    org: 'waste',
    sector: 'Kanombe',
    urgency: 'low',
    desc: 'Slab cover broken near community park entrance. Pedestrian hazard but not restricting water flow.',
    date: '2026-07-10',
    status: 'resolved',
    lat: -1.9612,
    lng: 30.1504,
    teamId: 't4',
    image: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=300&q=80',
    history: [
      { date: '2026-07-10 10:15', log: 'Reported by local neighborhood watch.' },
      { date: '2026-07-11 12:00', log: 'Assigned to Team Delta.' },
      { date: '2026-07-12 14:30', log: 'Slab repaired with fresh cement.' }
    ]
  },
  {
    id: 'UMU-2407',
    topic: 'Faulty billing station node',
    category: 'electricity',
    org: 'reg',
    sector: 'Kacyiru',
    urgency: 'low',
    desc: 'Digital smart meter reporting connection issues on remote grid interface.',
    date: '2026-07-09',
    status: 'resolved',
    lat: -1.9422,
    lng: 30.0911,
    teamId: 't2',
    image: '',
    history: [
      { date: '2026-07-09 13:00', log: 'Alert registered.' },
      { date: '2026-07-09 15:30', log: 'Team Bravo updated the firmware remotely.' }
    ]
  }
];

// ── APP LEVEL STATE MANAGEMENT ──────────────────────────────
let appState = {
  activeView: 'dashboard',
  selectedOrg: 'all',  // This matches the selector option values
  selectedTicket: null,
  filters: {
    type: 'all',
    urgency: 'all',
    cell: 'all',
    dashboardStatus: 'all'
  },
  mapInstance: null,
  markerGroup: null
};

// Global Date init
document.getElementById('currentDate').innerText = new Date('2026-07-16').toDateString();

// Toast notification helper
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.borderLeftColor = type === 'success' ? 'var(--c-accent)' : 'var(--c-danger)';
  toast.innerHTML = `
    <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}" style="color: ${type === 'success' ? 'var(--c-accent)' : 'var(--c-danger)'};"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ── DATA FILTERING PIPELINE ──────────────────────────────────
function getFilteredTickets() {
  return TICKETS.filter(t => {
    // 1. Filter by Organization (Allocation Group)
    if (appState.selectedOrg !== 'all' && t.org !== appState.selectedOrg) {
      return false;
    }
    // 2. Filter by Infrastructure Category
    if (appState.filters.type !== 'all') {
      const typeMap = {
        roads: ['roads'],
        lighting: ['lighting'],
        water: ['water'],
        electricity: ['electricity'],
        waste: ['waste']
      };
      if (!typeMap[appState.filters.type]?.includes(t.category)) {
        return false;
      }
    }
    // 3. Filter by Urgency
    if (appState.filters.urgency !== 'all' && t.urgency !== appState.filters.urgency) {
      return false;
    }
    // 4. Filter by Sector
    if (appState.filters.cell !== 'all' && t.sector !== appState.filters.cell) {
      return false;
    }
    return true;
  });
}

// ── RENDER CONTROLLERS ───────────────────────────────────────
function updateDashboardMetrics() {
  const currentSet = getFilteredTickets();
  const total = currentSet.length;
  const resolved = currentSet.filter(t => t.status === 'resolved').length;
  const progress = currentSet.filter(t => t.status === 'progress').length;
  const pending = currentSet.filter(t => t.status === 'pending').length;

  // Render counters
  document.getElementById('kpi-total').innerText = total;
  document.getElementById('kpi-resolved').innerText = resolved;
  document.getElementById('kpi-progress').innerText = progress;
  document.getElementById('kpi-pending').innerText = pending;

  // Sidebar task indicator
  document.getElementById('sidebarTasksBadge').innerText = pending + progress;
  

  // Update Resolution Percent
  const resRate = total > 0 ? Math.round((resolved / total) * 100) : 100;
  document.getElementById('kpi-res-percent').innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> ${resRate}% Completion Rate`;
  document.getElementById('ratePct').innerText = `${resRate}%`;

  // Draw Circular Progress
  const circle = document.getElementById('rateFill');
  const circumference = 2 * Math.PI * 42; // r=42 -> 263.89
  const offset = circumference - (resRate / 100) * circumference;
  circle.style.strokeDashoffset = offset;

  // Update breakdown numbers
  document.querySelector('.rate-breakdown li:nth-child(1) .rb-val').innerText = `${resolved} Tasks`;
  document.querySelector('.rate-breakdown li:nth-child(2) .rb-val').innerText = `${progress} Tasks`;
  document.querySelector('.rate-breakdown li:nth-child(3) .rb-val').innerText = `${pending} Tasks`;

  // Draw weekly activity bar chart
  drawWeeklyChart(currentSet);

  // Draw Infrastructure Donut Breakdown
  drawDonutChart(currentSet);

  // Load Table listing
  renderDashboardTable(currentSet);

  // Load Sector breakdown
  renderSectorHealth(currentSet);
}

function drawWeeklyChart(tickets) {
  const barChart = document.getElementById('barChartContainer');
  const barLabels = document.getElementById('barLabelsContainer');
  barChart.innerHTML = '';
  barLabels.innerHTML = '';

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Group incidents by day of submission relative to a mock range
  const submissionsByDay = [1, 2, 3, 1, 4, 2, 1]; 
  const resolutionsByDay = [1, 1, 2, 0, 3, 1, 1];

  // Adjust metrics dynamically if filtered
  const factor = appState.selectedOrg === 'all' ? 1.0 : 0.4;

  days.forEach((day, index) => {
    const subVal = Math.round(submissionsByDay[index] * factor * 5);
    const resVal = Math.round(resolutionsByDay[index] * factor * 4);

    const group = document.createElement('div');
    group.className = 'bar-group';
    group.innerHTML = `
      <div class="bar-pair">
        <div class="bar bar-submitted" style="height: ${subVal * 6}px;" data-val="${subVal} Assigned"></div>
        <div class="bar bar-resolved" style="height: ${resVal * 6}px;" data-val="${resVal} Done"></div>
      </div>
    `;
    barChart.appendChild(group);

    const label = document.createElement('div');
    label.className = 'bar-day';
    label.innerText = day;
    barLabels.appendChild(label);
  });
}

function drawDonutChart(tickets) {
  const legend = document.getElementById('donutLegendList');
  legend.innerHTML = '';

  // Compute category map
  const categories = {
    water: { label: 'Water Systems', count: 0, color: 'var(--c-purple)' },
    electricity: { label: 'Energy Network', count: 0, color: 'var(--c-danger)' },
    roads: { label: 'RTDA Roadworks', count: 0, color: 'var(--c-accent)' },
    lighting: { label: 'Street Lighting', count: 0, color: 'var(--c-warn)' },
    waste: { label: 'Waste collection', count: 0, color: 'var(--c-green)' }
  };

  tickets.forEach(t => {
    if (categories[t.category]) {
      categories[t.category].count++;
    }
  });

  const total = tickets.length;
  document.getElementById('donutTotalText').innerText = total;

  Object.entries(categories).forEach(([key, value]) => {
    if (value.count > 0 || appState.selectedOrg === 'all') {
      const percentage = total > 0 ? Math.round((value.count / total) * 100) : 0;
      
      const li = document.createElement('li');
      li.innerHTML = `
        <span class="dl-dot" style="background:${value.color};"></span>
        ${value.label} <strong>${value.count} (${percentage}%)</strong>
      `;
      legend.appendChild(li);
    }
  });

  // Dynamically size single segment representation for mock display
  const circumference = 301.6; // 2 * pi * 48
  const segment = document.getElementById('donutFillSeg');
  if (total > 0) {
    segment.style.strokeDasharray = `${circumference} ${circumference}`;
    segment.style.strokeDashoffset = '0';
  } else {
    segment.style.strokeDasharray = `0 ${circumference}`;
  }
}

function renderDashboardTable(tickets) {
  const tbody = document.getElementById('dashboardTableTbody');
  tbody.innerHTML = '';

  // Get selected filter state
  const statusFilter = appState.filters.dashboardStatus;
  const filtered = tickets.filter(t => statusFilter === 'all' || t.status === statusFilter);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--c-text-muted);">No incident tasks meet specified filters.</td></tr>`;
    return;
  }

  filtered.forEach(t => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-family:var(--font-display); font-weight:700;">${t.id}</td>
      <td style="font-weight:600;">${t.topic}</td>
      <td><i class="fa-solid fa-location-crosshairs"></i> ${t.sector}</td>
      <td><span class="urgency-tag urgency-${t.urgency}">${t.urgency}</span></td>
      <td>${t.date}</td>
      <td><span class="status-badge status-${t.status}">${t.status}</span></td>
      <td>
        <button class="action-btn" onclick="navigateToTicket('${t.id}')">
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

const ORG_LABELS = {
  wasac: 'WASAC',
  reg: 'REG',
  rtda: 'RTDA',
  waste: 'Waste Mgmt'
};

function renderSectorHealth(tasks){
  const tbody = document.getElementById('districtsTbody');
  tbody.innerHTML = '';

  const badgeEl = document.getElementById('sectorHealthBadge');
  if (badgeEl) {
    badgeEl.textContent = `${SECTORS.length} sectors`;
  }

  SECTORS.forEach(sector=>{
    const sectorTasks = tasks.filter(t=>t.sector===sector);
    const total = sectorTasks.length;
    const completed = sectorTasks.filter(t=>t.status==='resolved').length;
    const pending = total - completed;
    const rate = total > 0 ? Math.round((completed/total) * 100) : 100;
    const scoreLabel = rate >= 80 ? '🟢 Excellent' : (rate >= 50 ? '🟡 Moderate' : '🔴 Needs Attention');

    // Distinct authorities responsible for this sector's tasks
    const orgsInSector = [...new Set(sectorTasks.map(t => t.org))];
    const authorityText = orgsInSector.length
      ? orgsInSector.map(o => ORG_LABELS[o] || o).join(', ')
      : '—';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight:600;"><i class="fa-solid fa-map-pin" style="color:var(--c-accent); margin-right:0.4rem;"></i>${sector}</td>
      <td>${authorityText}</td>
      <td>${total}</td>
      <td>${completed}</td>
      <td>${pending}</td>
      <td style="font-weight:700;">${scoreLabel} (${rate}%)</td>
    `;
    tbody.appendChild(tr);
  });
}

// ── INTERACTIVE GIS MAP ──────────────────────────────────────
function initializeMap() {
  if (appState.mapInstance) return;

  // Centered in Kigali
  appState.mapInstance = L.map('kigaliMap', {
    zoomControl: true,
    scrollWheelZoom: false
  }).setView([-1.95, 30.1], 13);

  // Premium Dark Theme CartoDB Tile Layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
  }).addTo(appState.mapInstance);

  appState.markerGroup = L.layerGroup().addTo(appState.mapInstance);
  renderMapMarkers();
}

function renderMapMarkers() {
  if (!appState.markerGroup) return;
  appState.markerGroup.clearLayers();

  const currentSet = getFilteredTickets();

  currentSet.forEach(t => {
    // Select color based on category
    let color = '#2acfcf';
    if (t.category === 'lighting') color = '#fac775';
    if (t.category === 'water') color = '#a78bfa';
    if (t.category === 'electricity') color = '#f0957b';
    if (t.category === 'waste') color = '#6ee7b7';

    // Custom glowing SVG marker
    const svgIcon = L.divIcon({
      html: `<span style="background-color: ${color}; width: 12px; height: 12px; border: 2px solid white; border-radius: 50%; display: inline-block; box-shadow: 0 0 8px ${color}"></span>`,
      className: 'custom-map-icon',
      iconSize: [12, 12]
    });

    const popupHtml = `
      <div style="font-family: var(--font-body);">
        <strong style="color:var(--c-accent);">${t.id} - ${t.topic}</strong><br>
        <span style="font-size:0.8rem; color:#ccc;">Location: ${t.sector} Sector</span><br>
        <span style="font-size:0.8rem; color:#ccc;">Urgency: ${t.urgency.toUpperCase()}</span><br>
        <span style="font-size:0.8rem; color:#ccc;">Status: ${t.status.toUpperCase()}</span>
      </div>
    `;

    L.marker([t.lat, t.lng], { icon: svgIcon })
      .bindPopup(popupHtml)
      .addTo(appState.markerGroup);
  });
}

// ── DISPATCH & REPORTS OPERATION QUEUE ────────────────────────
function renderReportsQueue() {
  const tbody = document.getElementById('queueTbody');
  tbody.innerHTML = '';

  const currentSet = getFilteredTickets();
  document.getElementById('queueCount').innerText = `${currentSet.length} Incident task(s) currently filtered`;

  if (currentSet.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:3rem; color:var(--c-text-muted);">No incident tasks match filters.</td></tr>`;
    document.getElementById('detailBody').style.display = 'none';
    document.getElementById('detailEmpty').style.display = 'flex';
    return;
  }

  currentSet.forEach(t => {
    const tr = document.createElement('tr');
    tr.className = 'queue-row';
    if (appState.selectedTicket && appState.selectedTicket.id === t.id) {
      tr.className += ' selected';
    }
    tr.setAttribute('data-id', t.id);
    tr.innerHTML = `
      <td style="font-family:var(--font-display); font-weight:700;">${t.id}</td>
      <td style="font-weight:600;">${t.topic}</td>
      <td>${t.sector}</td>
      <td><span class="urgency-tag urgency-${t.urgency}">${t.urgency}</span></td>
      <td><span class="status-badge status-${t.status}">${t.status}</span></td>
    `;
    tr.addEventListener('click', () => {
      selectTicket(t.id);
    });
    tbody.appendChild(tr);
  });

  // Load selected ticket details if set
  if (appState.selectedTicket) {
    renderTicketDetail(appState.selectedTicket);
  }
}

function selectTicket(id) {
  const ticket = TICKETS.find(t => t.id === id);
  if (!ticket) return;

  appState.selectedTicket = ticket;
  
  // Update class lists of rows
  document.querySelectorAll('#queueTable tbody tr').forEach(row => {
    row.classList.remove('selected');
    if (row.getAttribute('data-id') === id) {
      row.classList.add('selected');
    }
  });

  renderTicketDetail(ticket);
}

function renderTicketDetail(t) {
  document.getElementById('detailEmpty').style.display = 'none';
  const body = document.getElementById('detailBody');
  body.style.display = 'flex';

  document.getElementById('detailId').innerText = t.id;
  
  const badge = document.getElementById('detailStatusBadge');
  badge.className = `status-badge status-${t.status}`;
  badge.innerText = t.status;

  // Add mock visual evidence
  const photo = document.getElementById('detailPhoto');
  if (t.image) {
    photo.innerHTML = `<img src="${t.image}" alt="Incident image">`;
  } else {
    photo.innerHTML = `<i class="fa-solid fa-image"></i>`;
  }

  document.getElementById('detailIssue').innerText = t.topic;
  
  const assignedTeam = REPAIR_TEAMS.find(team => team.id === t.teamId);
  const teamText = assignedTeam ? `🚨 Dispatched to: ${assignedTeam.name}` : `⚠️ Allocation Pending`;
  document.getElementById('detailMeta').innerText = `Sector: ${t.sector} | ${teamText} | Date Filed: ${t.date}`;

  document.getElementById('detailDesc').innerText = t.desc;

  // Draw timeline history logs
  const hist = document.getElementById('detailHistory');
  hist.innerHTML = '';
  t.history.forEach(h => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="dh-date">${h.date}</span>
      <span>${h.log}</span>
    `;
    hist.appendChild(li);
  });
}

function navigateToTicket(id) {
  appState.activeView = 'reports';
  appState.selectedTicket = TICKETS.find(t => t.id === id);
  
  // Toggle active views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-reports').classList.add('active');

  // Toggle navigation items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-view') === 'reports') {
      item.classList.add('active');
    }
  });

  renderReportsQueue();
}

// ── WORKFORCE MODULE ─────────────────────────────────────────
function renderWorkforces() {
  const grid = document.getElementById('teamsGrid');
  grid.innerHTML = '';

  const selectedOrg = appState.selectedOrg;
  const filteredTeams = REPAIR_TEAMS.filter(t => selectedOrg === 'all' || t.org === selectedOrg);

  document.getElementById('activeTeamsBadge').innerText = `${filteredTeams.filter(t => t.status === 'online').length} Units Active`;

  if (filteredTeams.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--c-text-muted);">No workforce units registered under selected authority.</div>`;
    return;
  }

  filteredTeams.forEach(t => {
    const card = document.createElement('div');
    card.className = 'team-card';
    
    // Compute current load
    const activeTasksCount = TICKETS.filter(ticket => ticket.teamId === t.id && ticket.status !== 'resolved').length;

    card.innerHTML = `
      <div class="team-card-head">
        <div class="team-card-icon"><i class="fa-solid fa-hard-hat"></i></div>
        <div class="team-card-status">
          <span class="team-dot dot-${t.status}"></span>
          ${t.status.toUpperCase()}
        </div>
      </div>
      <div>
        <h3 class="team-card-name">${t.name}</h3>
        <p class="team-card-specialty"><i class="fa-solid fa-screwdriver-wrench"></i> ${t.specialty}</p>
      </div>
      <div style="font-size:0.85rem; color:var(--c-text-muted); display:flex; justify-content:space-between; margin-top:0.5rem; border-top:1px solid rgba(42,207,207,0.06); padding-top:0.6rem;">
        <span>Assigned Base: <strong>${t.cell}</strong></span>
        <span>Workforce Size: <strong>${t.members} Staff</strong></span>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
        <span style="font-size:0.85rem; color:var(--c-text-muted);">Active Workload</span>
        <span class="team-card-jobs">${activeTasksCount} Pending Tasks</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── INTERACTIVE WORKFLOW MODALS & ACTIONS ─────────────────────
function initWorkflowModal() {
  const modal = document.getElementById('modalOverlay');
  const openBtn = document.getElementById('btnManageTicket');
  const closeBtns = [document.getElementById('modalClose'), document.getElementById('modalCancel')];
  const saveBtn = document.getElementById('modalSave');

  openBtn.addEventListener('click', () => {
    if (!appState.selectedTicket) return;
    const t = appState.selectedTicket;

    document.getElementById('modalTicketId').innerText = t.id;
    document.getElementById('modalRemarks').value = '';

    // Bind repair teams matching current ticket organization
    const teamSelect = document.getElementById('modalAssign');
    teamSelect.innerHTML = `<option value="">Leave Unassigned</option>`;
    
    const availableTeams = REPAIR_TEAMS.filter(team => team.org === t.org);
    availableTeams.forEach(team => {
      const selectedAttr = t.teamId === team.id ? 'selected' : '';
      teamSelect.innerHTML += `<option value="${team.id}" ${selectedAttr}>${team.name} (${team.specialty})</option>`;
    });

    // Set active status tab
    document.querySelectorAll('#modalStatusGroup .status-opt').forEach(opt => {
      opt.classList.remove('active');
      if (opt.getAttribute('data-status') === t.status) {
        opt.classList.add('active');
      }
    });

    modal.classList.add('active');
  });

  closeBtns.forEach(btn => btn.addEventListener('click', () => {
    modal.classList.remove('active');
  }));

  // Status option selector
  document.querySelectorAll('#modalStatusGroup .status-opt').forEach(opt => {
    opt.addEventListener('click', function() {
      document.querySelectorAll('#modalStatusGroup .status-opt').forEach(o => o.classList.remove('active'));
      this.classList.add('active');
    });
  });

  saveBtn.addEventListener('click', () => {
    const t = appState.selectedTicket;
    if (!t) return;

    const chosenTeam = document.getElementById('modalAssign').value;
    const activeStatusOpt = document.querySelector('#modalStatusGroup .status-opt.active');
    const chosenStatus = activeStatusOpt ? activeStatusOpt.getAttribute('data-status') : t.status;
    const remarks = document.getElementById('modalRemarks').value.trim();

    // Mutate state
    t.status = chosenStatus;
    t.teamId = chosenTeam;

    const dateStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    if (remarks) {
      t.history.push({ date: dateStr, log: `Operator Note: ${remarks}` });
    }
    t.history.push({ date: dateStr, log: `Ticket mutated to status: ${chosenStatus.toUpperCase()}` });

    modal.classList.remove('active');
    showToast(`Ticket ${t.id} updated successfully!`);

    // Re-render
    updateDashboardMetrics();
    renderReportsQueue();
    renderMapMarkers();
  });
}

// File new incident form setup
function initNewIncidentModal() {
  const modal = document.getElementById('newIncidentModalOverlay');
  const trigger = document.getElementById('btnTriggerNew');
  const closeBtns = [document.getElementById('newIncidentClose'), document.getElementById('newIncidentCancel')];
  const saveBtn = document.getElementById('newIncidentSave');

  trigger.addEventListener('click', () => {
    modal.classList.add('active');
  });

  closeBtns.forEach(btn => btn.addEventListener('click', () => {
    modal.classList.remove('active');
  }));

  saveBtn.addEventListener('click', () => {
    const topic = document.getElementById('newIncTopic').value.trim();
    const category = document.getElementById('newIncCategory').value;
    const sector = document.getElementById('newIncSector').value;
    const urgency = document.getElementById('newIncUrgency').value;
    const desc = document.getElementById('newIncDesc').value.trim();

    if (!topic) {
      showToast('Please specify incident topic name', 'error');
      return;
    }

    // Determine targeted utility org based on category
    let org = 'wasac';
    if (category === 'electricity' || category === 'lighting') org = 'reg';
    if (category === 'roads') org = 'rtda';
    if (category === 'waste') org = 'waste';

    const newId = `UMU-${TICKETS.length + 2401}`;
    
    // Add realistic Kigali coordinates inside the chosen sector bounding range
    let lat = -1.95;
    let lng = 30.1;
    if (sector === 'Remera') { lat = -1.958; lng = 30.115; }
    else if (sector === 'Kimironko') { lat = -1.944; lng = 30.126; }
    else if (sector === 'Kacyiru') { lat = -1.943; lng = 30.089; }
    else if (sector === 'Nyamirambo') { lat = -1.979; lng = 30.054; }
    else if (sector === 'Kanombe') { lat = -1.961; lng = 30.150; }
    else if (sector === 'Kicukiro') { lat = -1.9925; lng = 30.1012; }

    const newTicket = {
      id: newId,
      topic,
      category,
      org,
      sector,
      urgency,
      desc: desc || 'Filed via dashboard manager console.',
      date: new Date().toISOString().slice(0, 10),
      status: 'pending',
      lat,
      lng,
      teamId: '',
      image: '',
      history: [
        { date: new Date().toISOString().slice(0, 16).replace('T', ' '), log: 'Incident successfully filed from central controller.' }
      ]
    };

    TICKETS.unshift(newTicket);
    modal.classList.remove('active');
    showToast(`New Task ${newId} allocated successfully!`);

    // Reset fields
    document.getElementById('newIncTopic').value = '';
    document.getElementById('newIncDesc').value = '';

    // Re-render dashboard components
    updateDashboardMetrics();
    renderReportsQueue();
    renderMapMarkers();
  });
}

// Global Core Events configuration
function initCoreEvents() {
  // Mobile navigation drawer toggle
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const sidebarClose = document.getElementById('sidebarClose');

  menuToggle.addEventListener('click', () => {
    sidebar.classList.add('open');
    overlay.classList.add('active');
  });

  const hideMobileNav = () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  };

  overlay.addEventListener('click', hideMobileNav);
  sidebarClose.addEventListener('click', hideMobileNav);

  // Dynamic Organization Switcher
  const orgSelector = document.getElementById('orgSelector');
  orgSelector.addEventListener('change', function() {
    appState.selectedOrg = this.value;
    
    // Adjust avatar title and user scope info dynamically
    const nameMap = {
      all: 'Central Administrator',
      wasac: 'WASAC Field Engineer',
      reg: 'REG Dispatch Center',
      rtda: 'RTDA Roadways Supervisor',
      waste: 'Kigali Waste Inspector'
    };
    const orgMap = {
      all: 'City of Kigali',
      wasac: 'Water Utility Division',
      reg: 'Energy Utility Division',
      rtda: 'Highway Systems Department',
      waste: 'Municipal Solid Waste'
    };
    
    document.getElementById('userTitleName').innerText = nameMap[this.value];
    document.getElementById('userTitleOrg').innerText = orgMap[this.value];
    document.getElementById('mainHeaderTitle').innerText = `${this.options[this.selectedIndex].text} Console`;

    showToast(`Switched workspace views to: ${this.options[this.selectedIndex].text}`);

    // Global pipeline refreshes
    updateDashboardMetrics();
    renderReportsQueue();
    renderWorkforces();
    renderMapMarkers();
  });

  // Sidebar navigation routes
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const targetView = this.getAttribute('data-view');
      appState.activeView = targetView;

      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      this.classList.add('active');

      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      const activeEl = document.getElementById(`view-${targetView}`);
      if (activeEl) {
        activeEl.classList.add('active');
      }

      hideMobileNav();

      if (targetView === 'map') {
        setTimeout(initializeMap, 100);
      } else if (targetView === 'teams') {
        renderWorkforces();
      } else if (targetView === 'reports') {
        renderReportsQueue();
      }
    });
  });

  // Table filter chips
  document.querySelectorAll('#tableFilterChips .fchip').forEach(chip => {
    chip.addEventListener('click', function() {
      document.querySelectorAll('#tableFilterChips .fchip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      appState.filters.dashboardStatus = this.getAttribute('data-filter');
      renderDashboardTable(getFilteredTickets());
    });
  });

  // Reports view filter adjustments
  document.getElementById('qfType').addEventListener('change', function() {
    appState.filters.type = this.value;
    renderReportsQueue();
  });
  document.getElementById('qfUrgency').addEventListener('change', function() {
    appState.filters.urgency = this.value;
    renderReportsQueue();
  });
  document.getElementById('qfCell').addEventListener('change', function() {
    appState.filters.cell = this.value;
    renderReportsQueue();
  });
  document.getElementById('qfClear').addEventListener('click', () => {
    document.getElementById('qfType').value = 'all';
    document.getElementById('qfUrgency').value = 'all';
    document.getElementById('qfCell').value = 'all';
    appState.filters.type = 'all';
    appState.filters.urgency = 'all';
    appState.filters.cell = 'all';
    renderReportsQueue();
    showToast('Dispatch filters cleared.');
  });

  // Save configurations trigger
  document.getElementById('btnSaveAllSettings').addEventListener('click', () => {
    const inputName = document.getElementById('settingProfileName').value;
    const defaultOrg = document.getElementById('settingDefaultOrg').value;
    
    document.getElementById('userTitleName').innerText = inputName;
    document.getElementById('orgSelector').value = defaultOrg;
    document.getElementById('orgSelector').dispatchEvent(new Event('change'));
    
    showToast('System configuration profiles updated!');
  });

  // Logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    showToast('Logged out successfully');
    window.location.href = '../../index.html';
  });
}

// Start application
window.onload = function() {
  initCoreEvents();
  initWorkflowModal();
  initNewIncidentModal();

  // Initial metric load
  updateDashboardMetrics();
};