# Pastoral Universitária da Unicamp — Site Oficial

Site oficial da **Pastoral Universitária da Unicamp** (Campinas/SP), com a identidade visual alinhada ao Folheto Digital de São Carlo Acutis.

## Estrutura do Projeto

- `index.html` — Página principal (Hero, Missas no Campus, Programação Semanal e Contato/PIX)
- `intencoes/index.html` — Página de **Intenções da Missa** (formulário de envio + mural moderado via Google Planilhas)
- `igrejas/index.html` — Igrejas Próximas à Unicamp (missas de fim de semana em Barão Geraldo)
- `google-apps-script-intencoes.gs` — Código pronto para colar no Google Apps Script da Planilha de Intenções
- `dados.js` — **Arquivo único para editar horários, salas, links do Google Meet, URL das intenções, contatos e chave PIX**
- `styles.css` — Estilos e paleta oficial da marca (`#02a0db` / `#064b6e`)
- `app.js` — Filtro de atividades por dia, painel dinâmico "Hoje na Pastoral", botão de fonte `A`, menu mobile e modal de PIX com cópia rápida
- `logo.png` — Logo oficial da Pastoral
- `redirect-antigo-pastoral.html` — Arquivo opcional para colocar como `index.html` no repositório antigo `Pastoral` após migrar para a raiz

---

## Como atualizar horários e grupos no próximo semestre

1. Abra o arquivo `dados.js`.
2. Edite o horário, sala ou link desejado dentro de `missas` ou `atividades`.
3. Salve e faça o push para o GitHub. O site atualiza automaticamente!

### Como adicionar uma foto real da comunidade no topo (Hero)

1. Salve a foto na pasta raiz do projeto (ex.: `foto-pastoral.jpg`).
2. Abra `index.html`, procure o comentário `DICA: Quando quiser colocar uma foto real da comunidade` e descomente a tag `<img>`.

---

## Como publicar na raiz `https://puunicamp.github.io/` (Grátis)

Para tirar o `/Pastoral/` da URL (evitando erro 404 quando alguém digita `/pastoral/` em minúsculo), siga estes 3 passos:

### Passo 1 — Criar o repositório raiz no GitHub
1. Entre na conta **`puunicamp`** no GitHub.
2. Clique em **New repository**.
3. Em **Repository name**, digite exatamente:
   ```text
   puunicamp.github.io
   ```
4. Deixe como **Public** e clique em **Create repository** (não precisa marcar README/.gitignore).

### Passo 2 — Enviar este site para o novo repositório
No terminal (PowerShell) dentro desta pasta (`C:\Users\INFOTECNO\OneDrive\Desktop\Pastoral\Pastoral`):

```powershell
git add .
git commit -m "Novo site da Pastoral Universitária da Unicamp"
git remote add site-raiz https://github.com/puunicamp/puunicamp.github.io.git
git push site-raiz main
```

*(Depois, no GitHub, vá em **Settings → Pages** do repositório `puunicamp.github.io` e confirme que **Source** está em **GitHub Actions** ou **Deploy from a branch: `main` / `/ (root)`**.)*

Em 1–2 minutos o site estará no ar em **`https://puunicamp.github.io/`** — e os sites de eventos (como `https://puunicamp.github.io/MissaSaoCarlosAcutis/`) continuam funcionando normalmente!

### Passo 3 — Redirecionar o link antigo `/Pastoral/` (recomendado)
Para que cartazes, QR Codes e links antigos de `https://puunicamp.github.io/Pastoral/` não parem de funcionar:
1. No repositório antigo `puunicamp/Pastoral`, substitua o conteúdo do `index.html` pelo conteúdo do arquivo `redirect-antigo-pastoral.html`.
2. Assim, quem acessar `/Pastoral/` será redirecionado automaticamente para `https://puunicamp.github.io/`.

---

## Como conectar a aba de Intenções da Missa ao Google Planilhas (2 minutos)

1. Crie uma planilha nova no Google Drive da Pastoral (ex.: **Intenções da Missa — PU Unicamp**).
2. No menu da planilha, vá em **Extensões → Apps Script**.
3. Apague o código inicial e cole todo o conteúdo do arquivo `google-apps-script-intencoes.gs`.
4. Salve (`Ctrl + S`).
5. Clique em **Implantar → Nova implantação**, escolha **App da Web**:
   - **Executar como:** `Eu` (conta da Pastoral)
   - **Quem pode acessar:** `Qualquer pessoa`
6. Clique em **Implantar**, autorize o acesso e copie a **URL do app da Web** (termina com `/exec`).
7. Cole essa URL em `dados.js` no campo `intencoes.scriptUrl` e faça `git push` para `site-raiz main`.

### Como gerenciar o Mural de Intenções no dia a dia
- Tudo que for enviado pelo site cai na planilha com `Aprovado = NÃO` (proteção contra spam).
- Para publicar uma intenção no quadro público do site, basta escrever **`SIM`** na coluna **Aprovado**.
- Vocês também podem digitar intenções manualmente direto na planilha com `Aprovado = SIM`.
- Após a missa de quinta-feira, basta mudar `SIM` para `NÃO` (ou arquivar/apagar as linhas) para limpar o mural para a próxima semana.
