document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
    if (el.classList.contains('reveal') && el.style.getPropertyValue('--i')) {
      el.style.transitionDelay = `${parseInt(el.style.getPropertyValue('--i')) * 0.12}s`;
    }
    observer.observe(el);
  });

  document.querySelectorAll('#feedFilters .fchip').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('#feedFilters .fchip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      var filter = btn.dataset.filter;
      var visible = 0;
      document.querySelectorAll('#publicFeedTbody tr').forEach(function(row) {
        var show = filter === 'all' || row.dataset.status === filter;
        row.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      const feedEmpty = document.getElementById('feedEmpty');
      if (feedEmpty) feedEmpty.style.display = visible ? 'none' : 'block';
    });
  });

  document.querySelectorAll('.table-glass').forEach(function(table) {
    var headers = Array.from(table.querySelectorAll('thead th'))
      .map(function(th) { return th.innerText.trim(); });
    table.querySelectorAll('tbody tr').forEach(function(row) {
      Array.from(row.querySelectorAll('td')).forEach(function(td, i) {
        if (headers[i]) td.setAttribute('data-label', headers[i]);
      });
    });
  });
});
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

  // Close menu after clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
      navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}