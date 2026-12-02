/* ==========================================================================
   PASTORAL UNIVERSITÁRIA DA UNICAMP — INTERAÇÕES E RENDERIZAÇÃO
   ========================================================================== */

(function () {
  const data = window.PASTORAL_DATA;

  // 1. Acessibilidade: alternar tamanho da fonte (botão A)
  let fontExpanded = false;
  window.toggleFontSize = function () {
    fontExpanded = !fontExpanded;
    document.documentElement.style.setProperty('--font-scale', fontExpanded ? '1.14' : '1');
  };

  // 2. Menu mobile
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

  // 3. Modal PIX + Copiar chave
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

  window.copyPixKey = function (buttonEl) {
    const key = (data && data.contato && data.contato.pixKey) || 'pu.unicamp@gmail.com';
    const originalText = buttonEl ? buttonEl.textContent : 'Copiar chave PIX';

    const showCopied = () => {
      if (!buttonEl) return;
      buttonEl.textContent = 'Chave copiada ✓';
      setTimeout(() => {
        buttonEl.textContent = originalText;
      }, 2200);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(key).then(showCopied).catch(() => fallbackCopy(key, showCopied));
    } else {
      fallbackCopy(key, showCopied);
    }
  };

  function fallbackCopy(text, onDone) {
    const input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (_) {}
    document.body.removeChild(input);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closePixModal();
      window.closeMobileMenu();
    }
  });

  // Fechar modal ao clicar fora da caixa
  document.addEventListener('click', (e) => {
    const modal = document.getElementById('modal-pix');
    if (modal && e.target === modal) {
      window.closePixModal();
    }
  });

  // 4. Preenchimento dinâmico na página inicial (quando PASTORAL_DATA existe)
  if (!data) return;

  // Atualizar PIX modal e contatos se existirem na página
  const pixKeyEl = document.getElementById('pix-key-value');
  if (pixKeyEl && data.contato.pixKey) {
    pixKeyEl.textContent = data.contato.pixKey;
  }

  // Se o link do WhatsApp for preenchido em dados.js, adiciona o botão automaticamente
  if (data.contato.whatsappUrl) {
    const heroCta = document.querySelector('.hero-cta-row');
    if (heroCta) {
      const waBtn = document.createElement('a');
      waBtn.href = data.contato.whatsappUrl;
      waBtn.target = '_blank';
      waBtn.rel = 'noopener noreferrer';
      waBtn.className = 'btn-outline-white';
      waBtn.textContent = 'Grupo de WhatsApp ↗';
      heroCta.appendChild(waBtn);
    }
  }

  // Renderizar "Hoje na Pastoral" no Hero
  function renderTodayBox() {
    const labelEl = document.getElementById('today-label');
    const listEl = document.getElementById('today-list');
    if (!labelEl || !listEl) return;

    const diasSemana = [
      'Domingo',
      'Segunda-feira',
      'Terça-feira',
      'Quarta-feira',
      'Quinta-feira',
      'Sexta-feira',
      'Sábado'
    ];

    const hoje = new Date().getDay();
    const isFimDeSemana = hoje === 0 || hoje === 6;
    const diaAlvo = isFimDeSemana ? 1 : hoje;

    labelEl.textContent = isFimDeSemana
      ? 'Começa segunda-feira na Pastoral'
      : `Hoje na Pastoral • ${diasSemana[hoje]}`;

    const eventosHoje = [];

    data.missas
      .filter((m) => m.diaNumero === diaAlvo)
      .forEach((m) => {
        eventosHoje.push({
          horario: m.horario,
          titulo: m.titulo,
          local: m.local
        });
      });

    data.atividades
      .filter((a) => a.diaNumero === diaAlvo)
      .forEach((a) => {
        eventosHoje.push({
          horario: a.horario,
          titulo: `${a.nome} (${a.sigla})`,
          local: a.local
        });
      });

    let html = eventosHoje
      .map(
        (ev) => `
          <li>
            <strong>${ev.horario} — ${ev.titulo}</strong>
            <span>${ev.local}</span>
          </li>
        `
      )
      .join('');

    if (isFimDeSemana) {
      html += `
        <li>
          <strong>Missas de Fim de Semana</strong>
          <span>Confira os horários das <a href="igrejas/" style="color:#7dd3fc; font-weight:600;">Igrejas Próximas ↗</a></span>
        </li>
      `;
    }

    listEl.innerHTML = html;
  }

  // Renderizar Cards de Missas
  function renderMissas() {
    const container = document.getElementById('missas-grid');
    if (!container) return;

    container.innerHTML = data.missas
      .map(
        (m, idx) => `
        <article class="white-card ${idx === 2 ? 'card-dark-accent' : ''}">
          <div class="card-eyebrow">
            <span class="pill">${m.dia}</span>
            <span class="card-time">${m.horario}</span>
          </div>
          <h3>${m.titulo}</h3>
          <div class="card-meta-box">
            <strong>${m.local}</strong>
            <span>${m.organizacao}</span>
          </div>
          <div class="card-links">
            <a class="text-action" href="${m.mapaUrl}" target="_blank" rel="noopener noreferrer">
              Ver no Google Maps ↗
            </a>
          </div>
        </article>
      `
      )
      .join('');
  }

  // Renderizar Cards de Atividades com filtro por dia
  let filtroAtual = 'Todos';

  function renderAtividades(diaSelecionado) {
    const container = document.getElementById('atividades-grid');
    if (!container) return;

    const filtradas =
      diaSelecionado === 'Todos'
        ? data.atividades
        : data.atividades.filter((a) => a.dia === diaSelecionado);

    container.innerHTML = filtradas
      .map((a) => {
        const badgeOnline = a.online
          ? '<span class="pill pill-online">Online</span>'
          : `<span class="pill pill-muted">${a.categoria}</span>`;

        const links = [];
        if (a.linkUrl) {
          links.push(
            `<a class="text-action" href="${a.linkUrl}" target="_blank" rel="noopener noreferrer">${a.linkTexto} ↗</a>`
          );
        }
        if (a.extraLinkUrl) {
          links.push(
            `<a class="text-action" href="${a.extraLinkUrl}" target="_blank" rel="noopener noreferrer">${a.extraLinkTexto} ↗</a>`
          );
        }
        if (a.instagramUrl) {
          links.push(
            `<a class="text-action" href="${a.instagramUrl}" target="_blank" rel="noopener noreferrer">${a.instagramHandle} ↗</a>`
          );
        }

        return `
          <article class="white-card">
            <div class="card-eyebrow">
              <span class="pill">${a.diaCompleto}</span>
              ${badgeOnline}
            </div>
            <div class="card-subtitle-sigla">${a.sigla}</div>
            <h3>${a.nome}</h3>
            <p class="card-desc">${a.descricao}</p>
            <div class="card-meta-box">
              <strong>${a.horario}</strong>
              <span>${a.local}</span>
            </div>
            <div class="card-links">
              ${links.join('')}
            </div>
          </article>
        `;
      })
      .join('');
  }

  window.filterActivities = function (dia, btnEl) {
    filtroAtual = dia;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderAtividades(filtroAtual);
  };

  renderTodayBox();
  renderMissas();
  renderAtividades('Todos');
})();
