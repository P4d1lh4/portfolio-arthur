# Portfólio — Arthur Padilha

Portfólio pessoal em React, numa página única com estudos de caso por projeto. Design "Mono": quase preto,
coluna estreita, navegação por uma "ilha" flutuante que mostra a seção atual e o progresso de leitura.
Tema escuro e claro, bilíngue (PT/EN), acessível e otimizado para SEO/compartilhamento.

**Ao vivo:** https://p4d1lh4.github.io/portfolio-arthur

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10-0055FF?logo=framer&logoColor=white)

## Stack

- **React 18** (Create React App)
- **Framer Motion** — animações de scroll (respeita `prefers-reduced-motion`)
- **React Icons**
- **Geist / Geist Mono** (Google Fonts)

## Rodar localmente

```bash
npm install
npm start        # http://localhost:3000
npm run build    # build de produção em /build
npm run deploy   # publica em gh-pages
```

## Estrutura

```
public/              index.html (SEO/OG/JSON-LD), favicon, CV, projects/ (screenshots)
src/
  index.css          tokens (escuro e claro), base, botões, rodapé
  App.js             Router: /projetos/:slug vai para o estudo de caso, o resto para a Home
  pages/Home.js      página única; /sobre, /experiencias, /projetos e /contato rolam até a seção
  pages/ProjectDetail.js  estudo de caso de cada projeto
  components/Island/ ilha de navegação (seção atual, % lido, idioma, tema, CV)
  components/home/   Intro, seções (experiência, projetos, stack, formação, contato), CopyEmail
  hooks/             useTheme, useActiveSection
  context/           LanguageContext (textos longos PT/EN)
  data/ui.js         textos novos da interface, ids das seções e dados de contato
  data/projects.js   metadados dos projetos (links, stack, imagens)
```

## Como manter

- **Textos:** `src/context/LanguageContext.js` (PT e EN lado a lado); textos curtos da interface em `src/data/ui.js`.
- **Projetos:** `src/data/projects.js`. Só entra no site quem tem `status: 'published'`.
  Para mostrar um projeto pronto (ex. `entregadores`), mude `status` para `'published'`.
- **Screenshot de projeto:** coloque a imagem em `public/projects/` (ex. `readmissao-sus/hospitais.png`)
  e aponte o campo `image` do projeto para o nome do arquivo. Sem imagem → placeholder automático.
- **Links quebrados:** botões só aparecem quando `repoUrl`/`demoUrl` existem — nunca há link morto.
- **Currículo:** substitua `public/Arthur-Padilha-CV.pdf` para atualizar o download.
- **OG image:** `public/og-image.svg` é a fonte; exporte um PNG 1200×630 como `public/og-image.png`
  para o preview em redes sociais (LinkedIn/WhatsApp costumam não renderizar SVG).

## Autor

**Arthur Pedrosa Padilha** — Recife, PE
[LinkedIn](https://www.linkedin.com/in/arthur-ppadilha) · [GitHub](https://github.com/P4d1lh4) · arthur.ppadilha09@gmail.com
