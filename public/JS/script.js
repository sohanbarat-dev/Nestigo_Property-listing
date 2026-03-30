(() => {
  'use strict';

  // ── Bootstrap form validation ──────────────────────────────
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });

  // ── Live rating slider ─────────────────────────────────────
  const ratingRange = document.getElementById('ratingRange');
  const ratingValue = document.getElementById('ratingValue');
  const starPreview = document.getElementById('starPreview');

  function updateStars(val) {
    if (!starPreview) return;
    starPreview.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const icon = document.createElement('i');
      icon.className = i <= val ? 'bi bi-star-fill' : 'bi bi-star';
      starPreview.appendChild(icon);
    }
  }

  if (ratingRange) {
    ratingRange.addEventListener('input', () => {
      const val = parseInt(ratingRange.value);
      if (ratingValue) ratingValue.textContent = val;
      updateStars(val);
    });
    // Init on page load
    updateStars(parseInt(ratingRange.value));
  }

  // ── Image URL live preview ─────────────────────────────────
  const imageUrlInput = document.getElementById('imageUrlInput');
  const imgPreview = document.getElementById('imgPreview');
  const imgPreviewBox = document.getElementById('imgPreviewBox');

  if (imageUrlInput && imgPreview) {
    imageUrlInput.addEventListener('input', () => {
      const url = imageUrlInput.value.trim();
      if (url) {
        imgPreview.src = url;
        imgPreview.onload = () => {
          if (imgPreviewBox) imgPreviewBox.style.display = 'block';
        };
        imgPreview.onerror = () => {
          if (imgPreviewBox) imgPreviewBox.style.display = 'none';
        };
      } else {
        if (imgPreviewBox) imgPreviewBox.style.display = 'none';
      }
    });
  }

  // ── Auto-dismiss flash alerts after 4s ────────────────────
  document.querySelectorAll('.flash-msg').forEach(alert => {
    setTimeout(() => {
      const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
      if (bsAlert) bsAlert.close();
    }, 4000);
  });
})();
