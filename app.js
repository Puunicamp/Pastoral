/* ==========================================================================
   PASTORAL UNIVERSITÁRIA DA UNICAMP — SCRIPT PRINCIPAL
   ========================================================================== */

(function () {
  const data = window.PASTORAL_DATA;

  // Alternar tamanho da fonte (botão A)
  let fontExpanded = false;
  window.toggleFontSize = function () {
    fontExpanded = !fontExpanded;
    document.documentElement.style.setProperty('--font-scale', fontExpanded ? '1.14' : '1');
    document.querySelectorAll('.btn-font').forEach((btn) => {
      btn.classList.toggle('active', fontExpanded);
      btn.textContent = fontExpanded ? 'A+' : 'A';
      btn.setAttribute('aria-pressed', String(fontExpanded));
    });
  };

  // Menu mobile
  window.toggleMobileMenu = function () {
    const nav = document.getElementById('mobile-nav');
    const btn = document.getElementById('btn-menu-mobile');
    if (!nav) return;
    const isOpen = nav.classList.toggle('open');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
  };

  window.closeMobileMenu = function () {
    const nav = document.getElementById('mobile-nav');
    const btn = document.getElementById('btn-menu-mobile');
    if (!nav) return;
    nav.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  };

  // Modal PIX
  window.openPixModal = function () {
    const modal = document.getElementById('modal-pix');
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closePixModal = function () {
    const modal = document.getElementById('modal-pix');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Copiar chave PIX
  window.copyPixKey = function (buttonEl) {
    const key = (data && data.contato && data.contato.pixKey) || 'pu.unicamp@gmail.com';
    const original = buttonEl ? buttonEl.textContent : 'Copiar chave';

    const confirmCopy = () => {
      if (!buttonEl) return;
      buttonEl.textContent = 'Copiado';
      setTimeout(() => {
        buttonEl.textContent = original;
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(key).then(confirmCopy).catch(() => fallbackCopy(key, confirmCopy));
    } else {
      fallbackCopy(key, confirmCopy);
    }
  };

  function fallbackCopy(text, onDone) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (_) {}
    document.body.removeChild(area);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closePixModal();
      window.closeMobileMenu();
    }
  });

  document.addEventListener('click', (e) => {
    const modal = document.getElementById('modal-pix');
    if (modal && e.target === modal) {
      window.closePixModal();
    }
  });

  if (!data) return;

  // Atualiza chave PIX exibida
  document.querySelectorAll('[data-pix-key]').forEach((el) => {
    el.textContent = data.contato.pixKey;
  });

  // Se whatsappUrl for preenchido em dados.js, mostra linha na lista de contato
  if (data.contato.whatsappUrl) {
    const infoList = document.getElementById('contact-info-list');
    if (infoList) {
      const li = document.createElement('li');
      li.innerHTML = `
        <span class="label">Grupo de WhatsApp</span>
        <a class="inline-link" href="${data.contato.whatsappUrl}" target="_blank" rel="noopener noreferrer">Entrar no grupo ↗</a>
      `;
      infoList.prepend(li);
    }
  }

  // Renderizar Missas
  function renderMissas() {
    const el = document.getElementById('mass-grid');
    if (!el) return;

    el.innerHTML = data.missas
      .map(
        (m, idx) => `
          <div class="mass-item ${idx === 2 ? 'mass-hc' : ''}">
            <div class="mass-day">${m.dia}</div>
            <div class="mass-time">${m.horario}</div>
            <div class="mass-place">${m.local}</div>
            <div class="mass-org">${m.organizacao}</div>
            <a class="inline-link" href="${m.mapaUrl}" target="_blank" rel="noopener noreferrer">Ver no mapa ↗</a>
          </div>
        `
      )
      .join('');
  }

  // Renderizar Agenda Semanal
  function renderSchedule(diaFiltro) {
    const el = document.getElementById('schedule-list');
    if (!el) return;

    const itens =
      diaFiltro === 'Todos'
        ? data.atividades
        : data.atividades.filter((a) => a.dia === diaFiltro);

    el.innerHTML = itens
      .map((a) => {
        const linksHtml = (a.links || [])
          .map(
            (l) =>
              `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.texto} ↗</a>`
          )
          .join('');

        return `
          <li class="schedule-row">
            <div class="schedule-when">
              <span class="schedule-day">${a.diaCompleto}</span>
              <span class="schedule-time">${a.horario}</span>
            </div>
            <div class="schedule-info">
              <h3>${a.nome}</h3>
              <div class="schedule-place">${a.local}</div>
              <div class="schedule-summary">${a.resumo}</div>
            </div>
            <div class="schedule-links">
              ${linksHtml}
            </div>
          </li>
        `;
      })
      .join('');
  }

  window.filterDay = function (dia, btnEl) {
    document.querySelectorAll('.day-tab').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderSchedule(dia);
  };

  renderMissas();
  renderSchedule('Todos');

  // Atualizar destaque do menu conforme a rolagem na página inicial
  const sectionIds = ['inicio', 'missas', 'atividades', 'contato'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length > 0) {
    const navLinks = document.querySelectorAll('.main-nav a[href^="#"], .mobile-nav a[href^="#"]');

    const setActiveNav = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    };

    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY;
      const nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveNav(sections[sections.length - 1].id);
        return;
      }

      let currentId = sections[0].id;
      const offset = 140;
      for (const sec of sections) {
        if (sec.offsetTop - offset <= scrollY) {
          currentId = sec.id;
        }
      }
      setActiveNav(currentId);
    };

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateActiveOnScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    updateActiveOnScroll();
  }
})();
