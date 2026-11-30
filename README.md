# Portfólio de Engenharia Cloud & DevOps — Vinicius Santos

> Portfólio técnico executivo construído com **React**, **TypeScript**, **Tailwind CSS** e **Vite**, projetado para apresentar arquiteturas de nuvem, automação de infraestrutura (IaC), esteiras de CI/CD e sistemas de telemetria.

---

## 👨‍💻 Sobre o Autor

- **Nome:** Vinicius Santos (Vinicius Pereira dos Santos)
- **Função:** Cloud & DevOps Engineer Júnior
- **Certificações AWS:**
  - AWS Certified Solutions Architect – Associate (`SAA-C03`, 2025)
  - AWS Certified Developer – Associate (`DVA-C02`, 2025)
  - AWS Certified Cloud Practitioner (`CLF-C02`, 2024)
- **Atuação:** Analista Técnico no Setor de Telemetria e Sistemas da **Guará Space (UFMA)**
- **Formação:** Graduando em ADS (CEUMA) | Técnico em Informática (IFMA) | Gestão da Qualidade (UEMA) | Escola da Nuvem (DPCN / Developer)
- **Localização:** São Luís / Itapecuru-Mirim, Maranhão — Brasil

---

## 🛠️ Stack Tecnológica do Portfólio

- **Frontend:** React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Build Tool:** Vite
- **Hospedagem & Deploy:** Compatível 100% com Vercel, AWS Amplify ou GitHub Pages (SPA estática)
- **Automação:** GitHub Actions (`.github/workflows/ci.yml`)

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/vinisanths/devops-portfolio.git
   cd devops-portfolio
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse a aplicação no navegador em `http://localhost:5173`.

4. **Verifique os tipos TypeScript:**
   ```bash
   npx tsc --noEmit
   ```

5. **Gere o build de produção:**
   ```bash
   npm run build
   ```
   Os arquivos finais otimizados serão gerados na pasta `dist/`.

---

## 🌐 Como Publicar (Deploy)

### Opção 1: Deploy na Vercel (Recomendado)
O projeto já conta com o arquivo `vercel.json` configurado na raiz para suporte completo ao roteamento de rotas SPA.

1. Crie uma conta ou faça login em [vercel.com](https://vercel.com).
2. Clique em **Add New Project** e importe este repositório do GitHub.
3. As configurações padrão são detectadas automaticamente:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**.

### Opção 2: Deploy no AWS Amplify (Hosting Estático)
1. Acesse o console da **AWS** e abra o **AWS Amplify Hosting**.
2. Conecte seu repositório GitHub e selecione a branch `main`.
3. Nas configurações de compilação (*Build Settings*), confirme:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
4. Na aba **Rewrites and redirects** do Amplify, adicione uma regra de redirecionamento para SPA:
   - **Source address:** `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
   - **Target address:** `/index.html`
   - **Type:** `200 (Rewrite)`
5. Clique em **Save and deploy**.

---

## 📬 Contato

- **LinkedIn:** [linkedin.com/in/vinicius-santos-info](https://www.linkedin.com/in/vinicius-santos-info)
- **GitHub:** [github.com/vinisanths](https://github.com/vinisanths)
- **Medium:** [medium.com/@vinisanths](https://medium.com/@vinisanths)
- **E-mail:** [vinipsantos0@gmail.com](mailto:vinipsantos0@gmail.com)
- **WhatsApp:** [+55 (98) 98263-8829](https://wa.me/5598982638829)
