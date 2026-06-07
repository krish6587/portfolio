// ── Section Navigation ──
function show(id, btn) {
  document.querySelectorAll('.sec').forEach(function(s) {
    s.classList.remove('on');
  });
  document.querySelectorAll('.nb').forEach(function(b) {
    b.classList.remove('active');
  });
  document.getElementById(id).classList.add('on');
  btn.classList.add('active');
}

// ── Certificate Modal ──
function openModal() {
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

// Close modal when clicking outside
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ── Add Certificate ──
function addCert() {
  var n = document.getElementById('cn').value.trim();
  var i = document.getElementById('ci').value.trim();
  var y = document.getElementById('cy').value.trim();
  var f = document.getElementById('cf').value.trim();

  if (!n) {
    alert('Certificate name zaroori hai!');
    return;
  }

  var certIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="#3B6D11" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
    </svg>`;

  var extIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>`;

  var card = document.createElement('div');
  card.className = 'cert-card';
  card.innerHTML =
    '<div class="cert-top">' +
      '<div class="cert-icon">' + certIcon + '</div>' +
      '<div>' +
        '<div class="cert-name">' + n + '</div>' +
        (i ? '<div class="cert-issuer">' + i + '</div>' : '') +
      '</div>' +
    '</div>' +
    (y ? '<div class="cert-date">' + y + '</div>' : '') +
    (f ? '<a class="cert-btn" href="' + f + '" target="_blank">' + extIcon + ' View certificate</a>' : '');

  document.getElementById('cert-list').appendChild(card);

  // Clear inputs
  ['cn', 'ci', 'cy', 'cf'].forEach(function(id) {
    document.getElementById(id).value = '';
  });

  closeModal();
}
