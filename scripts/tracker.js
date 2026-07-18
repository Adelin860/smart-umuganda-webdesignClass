// kets Database
const TICKETS_DB = [
  {
    id: 'UMU-2401',
    topic: 'Burst Water Supply Pipe',
    category: 'Water & Sanitation',
    sector: 'Remera',
    urgency: 'high',
    date: 'July 14, 2026',
    desc: 'Main water conduit has ruptured near Rukiri II sector road, causing local flooding and cutting off supply to over 20 households.',
    status: 'progress',
    history: [
      { date: '14 Jul 2026 09:12', log: 'Reported via Citizen Geotag portal.' },
      { date: '14 Jul 2026 11:30', log: 'Allocated to WASAC Team Alpha by System Dispatch.' }
    ]
  },
  {
    id: 'UMU-2402',
    topic: 'Street Lighting Failure',
    category: 'Street Lighting',
    sector: 'Kimironko',
    urgency: 'medium',
    date: 'July 15, 2026',
    desc: 'Entire block of streetlights on KG 18 Ave are offline, creating safety concerns for pedestrian traffic at night.',
    status: 'pending',
    history: [
      { date: '15 Jul 2026 21:05', log: 'Reported by local Nyumbakumi leader.' }
    ]
  },
  {
    id: 'UMU-2403',
    topic: 'Dangerous Trench Pothole',
    category: 'Roads & Potholes',
    sector: 'Kacyiru',
    urgency: 'high',
    date: 'July 13, 2026',
    desc: 'Deep fault line in the road surface on the main hill access highway. Vehicles are forced to veer to avoid collision.',
    status: 'resolved',
    history: [
      { date: '13 Jul 2026 07:00', log: 'Reported during Monday commute.' },
      { date: '13 Jul 2026 08:30', log: 'Dispatched RTDA Team Charlie.' },
      { date: '13 Jul 2026 16:15', log: 'Pothole asphalt laid and dried. Work verified.' }
    ]
  },
  {
    id: 'UMU-2404',
    topic: 'Clogged Drainage Channel Overflow',
    category: 'Drainage Channels',
    sector: 'Nyamirambo',
    urgency: 'medium',
    date: 'July 12, 2026',
    desc: 'Heavy accumulation of household solid waste has restricted runoff in main rainwater culvert.',
    status: 'progress',
    history: [
      { date: '12 Jul 2026 14:02', log: 'Filed. Blockage flagged by sanitation supervisor.' },
      { date: '12 Jul 2026 15:45', log: 'Sanitation unit Team Delta on site with cleanup equipment.' }
    ]
  }
];

// Handles executing lookup on load if parameter 'ticket' is present in URL
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const ticketParam = urlParams.get('ticket');
  if (ticketParam) {
    fillMockTicket(ticketParam);
  }

  // Setup interactive comparison sliders
  setupSlider('sliderContainer1', 'afterContainer1', 'handle1');
  setupSlider('sliderContainer2', 'afterContainer2', 'handle2');
});

// Utility to pre-fill search inputs
function fillMockTicket(id) {
  const input = document.getElementById('ticketIdInput');
  if (input) {
    input.value = id;
    const form = document.getElementById('trackerSearchForm');
    if (form) {
      form.dispatchEvent(new Event('submit'));
    }
  }
}

// Search form handler
function handleSearch(event) {
  event.preventDefault();
  
  const queryInput = document.getElementById('ticketIdInput').value.trim().toUpperCase();
  const alertMsg = document.getElementById('searchMessage');
  const detailsCard = document.getElementById('trackerResult');

  if (!queryInput) {
    alertMsg.innerHTML = `<span style="color: var(--c-danger);"><i class="fa-solid fa-triangle-exclamation"></i> Please input a valid Ticket ID.</span>`;
    detailsCard.style.display = 'none';
    return;
  }

  // Database lookup
  const record = TICKETS_DB.find(ticket => ticket.id === queryInput);

  if (!record) {
    alertMsg.innerHTML = `<span style="color: var(--c-danger);"><i class="fa-solid fa-circle-xmark"></i> Ticket ID not found. Try 'UMU-2401', 'UMU-2402', 'UMU-2403' or 'UMU-2404'.</span>`;
    detailsCard.style.display = 'none';
    return;
  }

  // Bind Data Values
  alertMsg.innerHTML = `<span style="color: var(--c-green);"><i class="fa-solid fa-circle-check"></i> Record loaded successfully!</span>`;
  bindTicketDetails(record);
  detailsCard.style.display = 'block';
  detailsCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Bind record values to details card
function bindTicketDetails(ticket) {
  document.getElementById('resTopic').innerText = ticket.topic;
  document.getElementById('resSector').innerText = `Sector: ${ticket.sector} | Category: ${ticket.category}`;
  document.getElementById('resDate').innerText = ticket.date;
  document.getElementById('resDesc').innerText = ticket.desc;

  // Urgency classification
  const badge = document.getElementById('resUrgency');
  badge.className = `urgency-badge urgency-${ticket.urgency}`;
  badge.innerText = `${ticket.urgency} priority`;

  // Activity logs loader
  const list = document.getElementById('resHistory');
  list.innerHTML = '';
  ticket.history.forEach(log => {
    list.innerHTML += `
      <li class="activity-log-item">
        <span class="log-item-date">${log.date}</span>
        <span class="log-item-text">${log.log}</span>
      </li>
    `;
  });

  // Render stepper transitions
  resetStepperTimeline();

  if (ticket.status === 'pending') {
    applyStepperState(1);
  } else if (ticket.status === 'progress') {
    applyStepperState(3);
  } else if (ticket.status === 'resolved') {
    applyStepperState(4);
  }
}

// Reset node details
function resetStepperTimeline() {
  const steps = [
    { num: 2, id: 'step-verified', iconId: 'step-icon-2', titleId: 'step-title-2' },
    { num: 3, id: 'step-dispatched', iconId: 'step-icon-3', titleId: 'step-title-3' },
    { num: 4, id: 'step-resolved', iconId: 'step-icon-4', titleId: 'step-title-4' }
  ];

  steps.forEach(s => {
    const node = document.getElementById(s.id);
    node.classList.remove('active');

    const icon = document.getElementById(s.iconId);
    icon.innerHTML = s.num === 4 ? '<i class="fa-solid fa-flag-checkered"></i>' : s.num;
    icon.style.borderColor = 'rgba(42, 207, 207, 0.2)';
    icon.style.color = 'rgba(255, 255, 255, 0.4)';
    icon.style.backgroundColor = 'var(--c-deep)';
    icon.style.boxShadow = 'none';

    document.getElementById(s.titleId).style.color = 'rgba(255, 255, 255, 0.4)';
  });

  const connector = document.getElementById('connectorFill');
  connector.style.width = '0%';
  connector.style.height = '0%';
}

// Transition stepper progress values
function applyStepperState(activeNodes) {
  const connector = document.getElementById('connectorFill');
  const isMobile = window.innerWidth <= 768;

  // Set line completion percents
  if (activeNodes === 1) {
    if (isMobile) connector.style.height = '0%';
    else connector.style.width = '0%';
  } else if (activeNodes === 2) {
    markNodeCompleted('step-verified', 'step-icon-2', 'step-title-2');
    if (isMobile) connector.style.height = '33%';
    else connector.style.width = '33%';
  } else if (activeNodes === 3) {
    markNodeCompleted('step-verified', 'step-icon-2', 'step-title-2');
    markNodeCompleted('step-dispatched', 'step-icon-3', 'step-title-3');
    if (isMobile) connector.style.height = '66%';
    else connector.style.width = '66%';
  } else if (activeNodes === 4) {
    markNodeCompleted('step-verified', 'step-icon-2', 'step-title-2');
    markNodeCompleted('step-dispatched', 'step-icon-3', 'step-title-3');
    markNodeCompleted('step-resolved', 'step-icon-4', 'step-title-4');
    if (isMobile) connector.style.height = '100%';
    else connector.style.width = '100%';
  }
}

function markNodeCompleted(nodeId, iconId, titleId) {
  const node = document.getElementById(nodeId);
  node.classList.add('active');

  const icon = document.getElementById(iconId);
  icon.innerHTML = '<i class="fa-solid fa-check"></i>';
  icon.style.borderColor = 'var(--c-accent)';
  icon.style.color = 'var(--c-accent)';
  icon.style.backgroundColor = 'var(--c-mid)';
  icon.style.boxShadow = '0 0 15px rgba(42, 207, 207, 0.4)';

  document.getElementById(titleId).style.color = 'white';
}

// Interactive Before/After image comparison sliders logic
function setupSlider(containerId, afterId, handleId) {
  const container = document.getElementById(containerId);
  const after = document.getElementById(afterId);
  const handle = document.getElementById(handleId);

  let isDragging = false;

  const handleMove = (clientX) => {
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    after.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    handle.style.left = `${percentage}%`;
  };

  // Mouse drag events
  handle.addEventListener('mousedown', () => isDragging = true);
  window.addEventListener('mouseup', () => isDragging = false);
  container.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  });

  // Mobile Touch support
  handle.addEventListener('touchstart', () => isDragging = true);
  window.addEventListener('touchend', () => isDragging = false);
  container.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  });
}
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
      navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}