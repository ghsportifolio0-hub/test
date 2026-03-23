# ☀️ Solar Leads CRM

> CRM completo para captação e gestão de leads de energia solar, com integração ao Google Sheets.

![Solar Leads](https://img.shields.io/badge/Solar-Leads%20CRM-F5A623?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Pronto%20para%20uso-22C55E?style=for-the-badge)

---

## 🚀 Funcionalidades

- ✅ **4 Abas de status**: Pendente | Reunião Marcada | Concluído | Não Quis
- ☀️ **Busca e filtros** por nome, telefone, Instagram, cidade e estado
- 📱 **Links diretos** para WhatsApp e Instagram do lead
- 🗺️ **Todos os 26 estados** do Brasil + Distrito Federal
- 📞 **Roteiro de abordagem** completo para ligações
- 📊 **Google Sheets** como banco de dados (gratuito)
- 💾 **Funciona offline** — dados salvos no navegador (localStorage)
- 📱 **Responsivo** — funciona no celular

---

## 📦 Como publicar no GitHub Pages

### 1. Criar repositório no GitHub
```bash
# No terminal:
git init
git add .
git commit -m "🚀 Solar Leads CRM"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/solar-leads-crm.git
git push -u origin main
```

### 2. Ativar GitHub Pages
1. Vá em **Settings** → **Pages**
2. Em **Source**: selecione `main` e pasta `/ (root)`
3. Clique **Save**
4. Seu site estará disponível em: `https://SEU_USUARIO.github.io/solar-leads-crm`

---

## 🔧 Configurar Google Sheets (Banco de Dados)

### Passo 1 — Criar a planilha
1. Acesse [sheets.google.com](https://sheets.google.com)
2. Crie uma nova planilha
3. Copie o **ID** da URL:
   ```
   https://docs.google.com/spreadsheets/d/[ESTE_É_O_ID]/edit
   ```

### Passo 2 — Configurar o Apps Script
1. Acesse [script.google.com](https://script.google.com)
2. Clique em **Novo Projeto**
3. Apague o código existente
4. Cole o conteúdo do arquivo `google-apps-script.js`
5. Substitua `COLE_O_ID_DA_SUA_PLANILHA_AQUI` pelo ID da sua planilha
6. Clique em **Salvar** (Ctrl+S)

### Passo 3 — Inicializar a planilha
1. No Apps Script, selecione a função `setupSheet` no dropdown
2. Clique no botão **▶ Executar**
3. Autorize o acesso quando solicitado
4. Verifique se a aba "Leads" foi criada na planilha ✅

### Passo 4 — Publicar como Web App
1. No Apps Script, clique em **Implantar** → **Nova implantação**
2. Em "Tipo": selecione **App da Web**
3. Configure:
   - **Descrição**: Solar Leads CRM
   - **Executar como**: Eu (seu email)
   - **Quem pode acessar**: **Qualquer pessoa**
4. Clique **Implantar**
5. **Copie a URL** gerada (começa com `https://script.google.com/macros/s/...`)

### Passo 5 — Conectar ao CRM
1. Abra o site Solar Leads CRM
2. No banner amarelo no topo, cole a URL copiada
3. Clique **Salvar URL**
4. ✅ Pronto! Os leads agora sincronizam com o Google Sheets

---

## 📋 Campos do Lead

| Campo | Descrição |
|-------|-----------|
| Nome | Nome completo do lead |
| Telefone/WhatsApp | Com DDD |
| Instagram | @usuario |
| Email | Email de contato |
| Estado | UF (todos os 26 estados + DF) |
| Cidade | Cidade do lead |
| Conta de Energia | Valor médio em R$ |
| Tipo de Imóvel | Residencial, Comercial, Rural, etc. |
| Status | Pendente / Reunião Marcada / Concluído / Não Quis |
| Data da Reunião | Data e horário se aplicável |
| Observações | Notas livres sobre o lead |

---

## 📞 Roteiro de Abordagem Incluído

O botão 📞 (canto inferior esquerdo) abre o roteiro completo com:

1. **Abertura** — Apresentação e verificação de interesse
2. **Diagnóstico** — Levantamento de conta, imóvel e urgência
3. **Proposta de Valor** — Economia e financiamento
4. **Contornando Objeções** — "Preciso pensar", "Já tenho proposta", "É caro"
5. **Fechamento** — Como marcar a reunião presencial ou online

---

## 🛠️ Tecnologias

- **Frontend**: HTML5 + CSS3 + JavaScript puro (sem dependências)
- **Banco de Dados**: Google Sheets via Apps Script API
- **Backup Local**: localStorage do navegador
- **Hospedagem**: GitHub Pages (gratuito)

---

## 📱 Acesso pelo Celular

Após publicar no GitHub Pages, você pode:
1. Abrir o link no Chrome do celular
2. Tocar em **"Adicionar à tela inicial"**
3. Usar como um app instalado (PWA-like)

---

## 🔒 Privacidade

- Os dados ficam na **sua** conta do Google Sheets
- O código não envia dados para terceiros
- Você tem controle total sobre os leads

---

*Desenvolvido para o setor de energia solar no Brasil* ☀️🇧🇷
