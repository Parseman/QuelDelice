/* ===========================
   QUEL DÉLICE — Script principal
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Navigation active au scroll ─── */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(s => observer.observe(s));

  /* ─── Menu hamburger mobile ─── */
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.nav-mobile');

  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Fermer le menu mobile en cliquant sur un lien
  document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ─── Tabs Petits Fours ─── */
  const rangeTabs = document.querySelectorAll('.range-tab');
  const rangePanels = document.querySelectorAll('.range-panel');

  rangeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.range;

      rangeTabs.forEach(t => t.classList.remove('active'));
      rangePanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const panel = document.getElementById('range-' + target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ─── Modal Entremets ─── */
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');

  function openModal(data) {
    document.getElementById('modal-title').textContent = data.name;
    document.getElementById('modal-subtitle').textContent = data.subtitle || 'Entremet & Grand gâteau';
    document.getElementById('modal-description').textContent = data.description;
    document.getElementById('modal-price').textContent = data.price;

    // Image
    const imgContainer = document.getElementById('modal-image');
    imgContainer.innerHTML = '';
    if (data.image) {
      const img = document.createElement('img');
      img.src = data.image;
      img.alt = data.name;
      img.className = 'modal-img';
      imgContainer.appendChild(img);
    } else {
      imgContainer.innerHTML = `
        <div class="modal-img-placeholder">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          <span>Photo à venir</span>
        </div>`;
    }

    // Allergènes
    const allergensList = document.getElementById('modal-allergens');
    allergensList.innerHTML = '';
    if (data.allergens && data.allergens.length > 0) {
      data.allergens.forEach(allergen => {
        const badge = document.createElement('span');
        badge.className = 'allergen-badge';
        badge.innerHTML = `${getAllergenIcon(allergen)} ${allergen}`;
        allergensList.appendChild(badge);
      });
    } else {
      allergensList.innerHTML = '<span class="allergen-badge">Aucun allergène majeur</span>';
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Keyboard Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
    }
  });

  // Attacher les events sur les cartes entremets
  document.querySelectorAll('.cake-card').forEach(card => {
    card.addEventListener('click', () => {
      const data = {
        name:        card.dataset.name,
        subtitle:    card.dataset.subtitle,
        description: card.dataset.description,
        price:       card.dataset.price,
        image:       card.dataset.image || '',
        allergens:   card.dataset.allergens ? card.dataset.allergens.split(',') : []
      };
      openModal(data);
    });
  });

  // Bouton "Nous contacter" dans le modal
  document.getElementById('modal-contact-btn')?.addEventListener('click', () => {
    closeModal();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    // Pré-sélectionner "devis"
    const devisRadio = document.getElementById('type-devis');
    if (devisRadio) devisRadio.checked = true;
  });

  /* ─── Icônes allergènes ─── */
  function getAllergenIcon(allergen) {
    const icons = {
      'Gluten':    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z"/><path d="M12 6v6l4 2"/></svg>`,
      'Lactose':   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8l1 6H7L8 2z"/><path d="M7 8c0 0-2 2-2 6a7 7 0 0 0 14 0c0-4-2-6-2-6"/></svg>`,
      'Œufs':      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="13" rx="7" ry="9"/></svg>`,
      'Fruits à coque': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4z"/></svg>`,
      'Soja':      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 12s1-4 4-4 4 4 4 4-1 4-4 4-4-4-4-4z"/></svg>`,
      'Arachides': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c0 0-8-4-8-10a8 8 0 0 1 16 0c0 6-8 10-8 10z"/></svg>`,
    };
    return icons[allergen.trim()] || `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
  }

  /* ─── Lightbox Galerie ─── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item[data-src]').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.dataset.src;
      if (src && lightboxImg && lightbox) {
        lightboxImg.src = src;
        lightboxImg.alt = item.dataset.alt || 'Photo Quel Délice';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  }
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ─── CTA cards → scroll contact + pré-remplissage ─── */
  document.getElementById('cta-devis')?.addEventListener('click', () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const r = document.getElementById('type-devis');
      if (r) r.checked = true;
    }, 600);
  });
  document.getElementById('cta-rdv')?.addEventListener('click', () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const r = document.getElementById('type-rdv');
      if (r) r.checked = true;
    }, 600);
  });

  /* ─── Formulaire de contact ─── */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('form-submit-btn');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        formSuccess.classList.add('show');
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        throw new Error('Erreur réseau');
      }
    } catch {
      alert('Une erreur est survenue. Veuillez réessayer ou nous contacter directement par téléphone.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Envoyer ma demande';
    }
  });

  /* ─── Animation au scroll (Intersection Observer) ─── */
  const fadeEls = document.querySelectorAll('.pf-card, .cake-card, .gallery-item, .contact-item');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    fadeObserver.observe(el);
  });

});
