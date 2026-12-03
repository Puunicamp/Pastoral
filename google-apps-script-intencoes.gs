/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — INTENÇÕES DA SANTA MISSA (PASTORAL UNIVERSITÁRIA UNICAMP)
 * ============================================================================
 * COMO USAR (leva ~2 minutos):
 * 1. Crie uma Planilha nova no Google Drive da Pastoral (ex.: "Intenções da Missa - PU Unicamp").
 * 2. No menu superior da planilha, clique em: Extensões → Apps Script.
 * 3. Apague o código padrão e cole TODO este arquivo lá.
 * 4. Salve (Ctrl+S).
 * 5. Clique em: Implantar → Nova implantação → Tipo: "App da Web".
 *    - Executar como: "Eu (conta da Pastoral)"
 *    - Quem pode acessar: "Qualquer pessoa"
 * 6. Clique em "Implantar", autorize o acesso à planilha e COPIE a URL gerada (termina com /exec).
 * 7. Cole essa URL em dados.js no campo: intencoes.scriptUrl
 *
 * COMO MODERAR E ESCREVER NO QUADRO DO SITE:
 * - Na coluna "Aprovado", escreva SIM para exibir a intenção no quadro público do site.
 * - Para tirar da semana anterior, basta trocar para NÃO ou apagar a linha.
 * - Você também pode digitar intenções manualmente direto na planilha com Aprovado = SIM!
 */

const SHEET_NAME = 'Intenções';
const HEADERS = [
  'Data/Hora',
  'Missa',
  'Tipo',
  'Intenção',
  'Enviado por',
  'Autorizou mural',
  'Aprovado'
];

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET: devolve ao site todas as intenções com Aprovado = SIM
 */
function doGet() {
  try {
    const sheet = getSheet();
    const values = sheet.getDataRange().getValues();
    const intencoes = [];

    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      const missa = String(row[1] || '').trim();
      const tipo = String(row[2] || '').trim();
      const texto = String(row[3] || '').trim();
      const autor = String(row[4] || '').trim();
      const aprovado = String(row[6] || '').trim().toUpperCase();

      if (aprovado === 'SIM' && texto) {
        intencoes.push({
          missa: missa || 'Santa Missa',
          tipo: tipo || 'Intenção',
          texto: texto,
          autor: autor
        });
      }
    }

    return jsonResponse({ ok: true, intencoes: intencoes });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err), intencoes: [] });
  }
}

/**
 * POST: recebe uma nova intenção enviada pelo formulário do site
 */
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const missa = String(body.missa || '').trim().slice(0, 80);
    const tipo = String(body.tipo || '').trim().slice(0, 80);
    const texto = String(body.texto || '').trim().slice(0, 320);
    const autor = String(body.autor || '').trim().slice(0, 80);
    const autorizouMural = body.autorizouMural ? 'SIM' : 'NÃO';

    if (!texto) {
      return jsonResponse({ ok: false, error: 'Intenção vazia' });
    }

    const sheet = getSheet();
    const agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm');

    // Aprovado sempre começa como "NÃO" para evitar spam no quadro público
    sheet.appendRow([
      agora,
      missa || 'Quarta-feira (18h10)',
      tipo || 'Intenção particular',
      texto,
      autor,
      autorizouMural,
      'NÃO'
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
