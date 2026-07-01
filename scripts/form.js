document.addEventListener('DOMContentLoaded', () => {
  /* ── Character counter ────────────────────────────────────── */
  const descField  = document.getElementById('description');
  const charCount   = document.getElementById('charCount');
  if (descField && charCount) {
    descField.addEventListener('input', () => {
      charCount.textContent = descField.value.length;
    });
  }

  /* ── Photo upload: drag & drop + previews ─────────────────── */
  const uploadZone     = document.getElementById('uploadZone');
  const photoInput     = document.getElementById('photoInput');
  const uploadEmpty    = document.getElementById('uploadEmpty');
  const uploadPreviews = document.getElementById('uploadPreviews');
  let selectedFiles = [];

  function renderPreviews() {
    if (!uploadPreviews || !uploadEmpty) return;
    uploadPreviews.innerHTML = '';
    uploadEmpty.style.display = selectedFiles.length ? 'none' : 'flex';
    uploadPreviews.style.display = selectedFiles.length ? 'grid' : 'none';

    selectedFiles.forEach((file, i) => {
      const reader = new FileReader();
      reader.onload = e => {
        const thumb = document.createElement('div');
        thumb.className = 'upload-thumb';
        thumb.innerHTML = `
          <img src="${e.target.result}" alt="Preview of ${file.name}">
          <button type="button" class="thumb-remove" data-i="${i}" aria-label="Remove photo">
            <i class="fa-solid fa-xmark"></i>
          </button>`;
        uploadPreviews.appendChild(thumb);
        thumb.querySelector('.thumb-remove').addEventListener('click', (ev) => {
          ev.stopPropagation();
          selectedFiles.splice(+ev.currentTarget.dataset.i, 1);
          renderPreviews();
        });
      };
      reader.readAsDataURL(file);
    });
  }

  function addFiles(fileList) {
    const files = Array.from(fileList || []).filter(f => f.type && f.type.startsWith('image/'));
    selectedFiles = selectedFiles.concat(files);
    renderPreviews();
  }

  if (uploadZone) uploadZone.addEventListener('click', () => photoInput && photoInput.click());
  if (uploadZone) uploadZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); photoInput && photoInput.click(); }
  });
  if (photoInput) photoInput.addEventListener('change', () => addFiles(photoInput.files));

  ['dragenter', 'dragover'].forEach(evt =>
    uploadZone && uploadZone.addEventListener(evt, (e) => { e.preventDefault(); uploadZone.classList.add('drag-active'); })
  );
  ['dragleave', 'drop'].forEach(evt =>
    uploadZone && uploadZone.addEventListener(evt, (e) => { e.preventDefault(); uploadZone.classList.remove('drag-active'); })
  );
  if (uploadZone) uploadZone.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  });

  /* ── Geolocation ───────────────────────────────────────────── */
  const geoBtn    = document.getElementById('geoBtn');
  const geoResult = document.getElementById('geoResult');
  const geoError  = document.getElementById('geoError');
  const geoCoords = document.getElementById('geoCoords');
  const latInput  = document.getElementById('latInput');
  const lngInput  = document.getElementById('lngInput');

  if (geoBtn) geoBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      geoError && geoError.classList.add('visible');
      return;
    }
    geoBtn.classList.add('loading');
    const span = geoBtn.querySelector('span');
    if (span) span.textContent = 'Locating…';
    geoError && geoError.classList.remove('visible');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        if (latInput) latInput.value = latitude;
        if (lngInput) lngInput.value = longitude;
        if (geoCoords) geoCoords.textContent = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
        geoResult && geoResult.classList.add('visible');
        geoBtn.classList.remove('loading');
        if (span) span.textContent = 'Location Captured';
      },
      () => {
        geoBtn.classList.remove('loading');
        if (span) span.textContent = 'Use My Current Location';
        geoError && geoError.classList.add('visible');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });

  const reportForm = document.getElementById('reportForm');
  if (reportForm) reportForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const form = document.getElementById('reportForm');
    const success = document.getElementById('successMsg');
    if (!form || !success) return;
    form.style.transition = 'opacity 0.4s';
    form.style.opacity = '0';
    setTimeout(() => {
      form.style.display = 'none';
      success.style.display = 'flex';
      success.style.opacity = '0';
      success.style.transition = 'opacity 0.5s';
      requestAnimationFrame(() => { success.style.opacity = '1'; });
    }, 400);
  });

  if (reportForm) reportForm.addEventListener('reset', function() {
    setTimeout(() => {
      selectedFiles = [];
      renderPreviews();
      if (charCount) charCount.textContent = '0';
      geoResult && geoResult.classList.remove('visible');
      geoError && geoError.classList.remove('visible');
      const span = geoBtn && geoBtn.querySelector('span'); if (span) span.textContent = 'Use My Current Location';
      if (latInput) latInput.value = '';
      if (lngInput) lngInput.value = '';
    }, 0);
  });
});
