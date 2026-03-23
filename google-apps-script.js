// ============================================================
// SOLAR LEADS CRM — Google Apps Script
// Cole este código em: script.google.com → Novo Projeto
// ============================================================

// 🔧 CONFIGURAÇÃO: Cole aqui o ID da sua planilha Google Sheets
// Exemplo: https://docs.google.com/spreadsheets/d/XXXX_ID_AQUI_XXXX/edit
const SHEET_ID = 'COLE_O_ID_DA_SUA_PLANILHA_AQUI';
const SHEET_NAME = 'Leads'; // Nome da aba na planilha

// Cabeçalhos das colunas (NÃO altere a ordem!)
const HEADERS = [
  'id', 'nome', 'telefone', 'instagram', 'email',
  'estado', 'cidade', 'conta', 'imovel', 'status',
  'data_reuniao', 'obs', 'data_criacao', 'data_atualizacao'
];

// ============================================================
// INICIALIZAR PLANILHA (execute uma vez manualmente)
// ============================================================
function setupSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  
  // Criar cabeçalhos se não existirem
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    
    // Formatar cabeçalhos
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground('#F5A623');
    headerRange.setFontColor('#000000');
    headerRange.setFontWeight('bold');
    headerRange.setFontSize(11);
    
    // Congelar cabeçalho
    sheet.setFrozenRows(1);
    
    // Ajustar largura das colunas
    sheet.setColumnWidth(1, 80);   // id
    sheet.setColumnWidth(2, 180);  // nome
    sheet.setColumnWidth(3, 140);  // telefone
    sheet.setColumnWidth(4, 140);  // instagram
    sheet.setColumnWidth(5, 180);  // email
    sheet.setColumnWidth(6, 60);   // estado
    sheet.setColumnWidth(7, 140);  // cidade
    sheet.setColumnWidth(8, 100);  // conta
    sheet.setColumnWidth(9, 120);  // imovel
    sheet.setColumnWidth(10, 130); // status
    sheet.setColumnWidth(11, 150); // data_reuniao
    sheet.setColumnWidth(12, 250); // obs
    sheet.setColumnWidth(13, 100); // data_criacao
    sheet.setColumnWidth(14, 110); // data_atualizacao
  }
  
  Logger.log('✅ Planilha configurada com sucesso!');
}

// ============================================================
// GET — Retorna todos os leads
// ============================================================
function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  
  try {
    const sheet = getSheet();
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return jsonResponse({ leads: [], total: 0 });
    }
    
    const headers = data[0];
    const leads = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue; // skip empty rows
      
      const lead = {};
      headers.forEach((h, idx) => {
        lead[h] = row[idx] ? String(row[idx]) : '';
      });
      leads.push(lead);
    }
    
    return jsonResponse({ leads, total: leads.length });
    
  } catch (err) {
    return jsonResponse({ error: err.message });
  }
}

// ============================================================
// POST — Criar, Atualizar ou Excluir lead
// ============================================================
function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const { action, lead } = payload;
    
    const sheet = getSheet();
    
    if (action === 'create') {
      createLead(sheet, lead);
      return jsonResponse({ success: true, action: 'created', id: lead.id });
    }
    
    if (action === 'update') {
      updateLead(sheet, lead);
      return jsonResponse({ success: true, action: 'updated', id: lead.id });
    }
    
    if (action === 'delete') {
      deleteLead(sheet, lead.id);
      return jsonResponse({ success: true, action: 'deleted', id: lead.id });
    }
    
    return jsonResponse({ error: 'Ação desconhecida: ' + action });
    
  } catch (err) {
    return jsonResponse({ error: err.message });
  }
}

// ============================================================
// HELPERS
// ============================================================
function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    setupSheet();
    sheet = ss.getSheetByName(SHEET_NAME);
  }
  return sheet;
}

function createLead(sheet, lead) {
  const row = HEADERS.map(h => lead[h] || '');
  sheet.appendRow(row);
  colorRowByStatus(sheet, sheet.getLastRow(), lead.status);
}

function updateLead(sheet, lead) {
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(lead.id)) {
      const rowNum = i + 1;
      const row = HEADERS.map(h => lead[h] || '');
      sheet.getRange(rowNum, 1, 1, HEADERS.length).setValues([row]);
      colorRowByStatus(sheet, rowNum, lead.status);
      return;
    }
  }
  
  // Se não encontrou, cria
  createLead(sheet, lead);
}

function deleteLead(sheet, id) {
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(id)) {
      sheet.deleteRow(i + 1);
      return;
    }
  }
}

function colorRowByStatus(sheet, rowNum, status) {
  const colors = {
    pendente: '#FEF9C3',    // amarelo claro
    reuniao: '#DBEAFE',     // azul claro
    concluido: '#DCFCE7',   // verde claro
    nao_quis: '#FEE2E2'     // vermelho claro
  };
  
  const color = colors[status] || '#FFFFFF';
  sheet.getRange(rowNum, 1, 1, HEADERS.length).setBackground(color);
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
