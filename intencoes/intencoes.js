/* ==========================================================================
   PASTORAL UNIVERSITÁRIA DA UNICAMP — INTENÇÕES DA MISSA
   Integração com Google Planilhas via Google Apps Script
   ========================================================================== */

(function () {
  const data = window.PASTORAL_DATA || {};
  const scriptUrl = (data.intencoes && data.intencoes.scriptUrl || '').trim();

  const form = document.getElementById('intention-form');
  const submitBtn = document.getElementById('btn-submit');
  const feedbackEl = document.getElementById('form-feedback');
  const muralList = document.getElementById('mural-list');

  let todasIntencoes = [];
  let filtroAtual = 'Todas';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showFeedback(message, type) {
    if (!feedbackEl) return;
    feedbackEl.textContent = message;
    feedbackEl.className = 'form-feedback show ' + (type === 'error' ? 'is-error' : 'is-success');
  }

  function renderMural() {
    if (!muralList) return;

    if (!scriptUrl) {
      muralList.innerHTML =
        '<li class="mural-empty">O mural de intenções aparecerá aqui assim que a planilha do Google for conectada em <strong>dados.js</strong>.</li>';
      return;
    }

    const itens =
      filtroAtual === 'Todas'
        ? todasIntencoes
        : todasIntencoes.filter((item) => item.missa === filtroAtual);

    if (!itens.length) {
      muralList.innerHTML =
        '<li class="mural-empty">Ainda não há intenções publicadas no quadro para esta celebração.</li>';
      return;
    }

    muralList.innerHTML = itens
      .map((item) => {
        const autorHtml = item.autor
          ? `<div class="mural-author">Enviado por ${escapeHtml(item.autor)}</div>`
          : '';
        return `
          <li class="mural-row">
            <div class="mural-meta">
              <span class="mural-mass">${escapeHtml(item.missa)}</span>
              <span class="mural-type">${escapeHtml(item.tipo)}</span>
            </div>
            <div>
              <div class="mural-text">${escapeHtml(item.texto)}</div>
              ${autorHtml}
            </div>
          </li>
        `;
      })
      .join('');
  }

  async function carregarMural() {
    if (!muralList) return;

    if (!scriptUrl) {
      renderMural();
      return;
    }

    try {
      const response = await fetch(scriptUrl, { method: 'GET' });
      if (!response.ok) throw new Error('Falha ao carregar mural');
      const json = await response.json();
      todasIntencoes = Array.isArray(json.intencoes) ? json.intencoes : [];
      renderMural();
    } catch (_) {
      muralList.innerHTML =
        '<li class="mural-empty">Não foi possível carregar o quadro agora. Tente atualizar a página em instantes.</li>';
    }
  }

  window.filterIntentions = function (missa, btnEl) {
    filtroAtual = missa;
    document.querySelectorAll('#mural .day-tab').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderMural();
  };

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const missa = document.getElementById('missa').value;
      const tipo = document.getElementById('tipo').value;
      const texto = document.getElementById('texto').value.trim();
      const autor = document.getElementById('autor').value.trim();
      const autorizouMural = document.getElementById('autorizouMural').checked;

      if (!texto) {
        showFeedback('Escreva a intenção ou os nomes antes de enviar.', 'error');
        document.getElementById('texto').focus();
        return;
      }

      if (!scriptUrl) {
        showFeedback(
          'O envio ainda não foi conectado à planilha do Google. Configure o link em dados.js seguindo o README.md.',
          'error'
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      try {
        // text/plain evita preflight CORS no Google Apps Script
        const response = await fetch(scriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            missa,
            tipo,
            texto,
            autor,
            autorizouMural
          })
        });

        if (!response.ok) throw new Error('Erro HTTP');

        form.reset();
        showFeedback(
          autorizouMural
            ? 'Intenção enviada! Ela foi recebida pela Pastoral e aparecerá no mural assim que for revisada.'
            : 'Intenção enviada! Ela foi recebida de forma privada pela equipe da Santa Missa.',
          'success'
        );
      } catch (_) {
        showFeedback(
          'Não foi possível enviar sua intenção agora. Tente novamente em instantes ou envie pelo Instagram @pastoralunicamp.',
          'error'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar intenção';
      }
    });
  }

  carregarMural();
})();
