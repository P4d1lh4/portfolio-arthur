import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import { ui } from '../data/ui';

const LanguageContext = createContext();

export const translations = {
  pt: {
    docTitle: 'Arthur Padilha — Desenvolvedor Full-Stack',
    nav: {
      brand: 'Arthur Padilha',
      links: [
        { label: 'Home', path: '/' },
        { label: 'Sobre', path: '/sobre' },
        { label: 'Experiência', path: '/experiencias' },
        { label: 'Projetos', path: '/projetos' },
        { label: 'Contato', path: '/contato' },
      ],
      cv: 'Baixar CV',
      menu: 'Menu',
      skip: 'Pular para o conteúdo',
    },
    explore: {
      eyebrow: 'Navegue',
      title: 'Explore',
      cta: 'Abrir',
      cards: [
        { path: '/sobre', title: 'Sobre', desc: 'Quem sou e como trabalho' },
        { path: '/experiencias', title: 'Experiência', desc: 'Trajetória profissional e formação' },
        { path: '/projetos', title: 'Projetos', desc: 'Trabalhos selecionados, com código e demo' },
        { path: '/contato', title: 'Contato', desc: 'E-mail, WhatsApp e redes' },
      ],
    },
    hero: {
      available: 'Disponível para novas oportunidades',
      titleParts: [
        { t: 'Transformo ' },
        { t: 'dados', accent: true },
        { t: ' em ' },
        { t: 'produtos digitais', accent: true },
        { t: '.' },
      ],
      subtitle:
        'Desenvolvedor full-stack e bacharel em Ciência da Computação (CESAR School). Construo aplicações web completas — do front-end em React a APIs em FastAPI e Node.js — com foco em dados, IA e código limpo.',
      ctaProjects: 'Ver projetos',
      ctaCv: 'Baixar CV',
      metrics: [
        { value: 'Recife, PE', label: 'Brasil' },
        { value: 'Front-end', label: '@ Seaway' },
        { value: 'Bacharel', label: 'CESAR School' },
      ],
    },
    about: {
      eyebrow: 'Sobre',
      title: 'Sobre mim',
      bio: [
        'Sou desenvolvedor e bacharel em Ciência da Computação pela CESAR School, em Recife. Trabalho como desenvolvedor front-end na Seaway e já atuei em estágio full-stack, criando APIs e interfaces em times ágeis.',
        'Meu foco é unir desenvolvimento web a dados: gosto de transformar dados brutos em produtos úteis, seja um dashboard de análise, um sistema acadêmico com autenticação e testes, ou uma ferramenta com IA. Valorizo código limpo, testável e bem documentado.',
      ],
      factsLabel: 'Perfil',
      facts: [
        { k: 'Localização', v: 'Recife, PE · Brasil' },
        { k: 'Formação', v: 'Ciência da Computação — CESAR School' },
        { k: 'Idiomas', v: 'Português (nativo), Inglês (avançado)' },
        { k: 'Foco', v: 'Full-stack · Dados · IA' },
      ],
      softLabel: 'Soft skills',
      soft: ['Comunicação', 'Organização', 'Adaptabilidade', 'Trabalho em equipe', 'Proatividade', 'Resolução de problemas'],
    },
    skills: {
      eyebrow: 'Stack',
      title: 'Tecnologias',
      subtitle: 'Ferramentas que uso no dia a dia para construir e entregar.',
      groups: [
        { name: 'Linguagens', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'C'] },
        { name: 'Front-end', items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'] },
        { name: 'Back-end', items: ['Node.js', 'Express', 'FastAPI', 'Flask'] },
        { name: 'Dados & IA', items: ['Power BI', 'APIs de LLM (Claude, Groq, OpenAI)', 'Recharts', 'Pandas'] },
        { name: 'DevOps & Ferramentas', items: ['Git', 'GitHub', 'Docker', 'Supabase', 'GitHub Actions', 'ServiceNow'] },
      ],
    },
    projects: {
      eyebrow: 'Trabalhos',
      title: 'Projetos em destaque',
      subtitle: 'Uma seleção de projetos que mostram como trabalho — do back-end à experiência final.',
      featured: 'Destaque',
      viewCode: 'Ver código',
      viewDemo: 'Demo ao vivo',
      viewDetails: 'Ver detalhes',
      privateNote: 'Repositório privado',
      shotSoon: 'Screenshot em breve',
      moreTitle: 'Quer ver mais?',
      moreText: 'Meus outros repositórios e contribuições estão no GitHub.',
      moreBtn: 'Ver GitHub',
      // Legendas das imagens, indexadas pelo caminho em public/projects/.
      shots: {
        'readmissao-sus/hospitais.png': 'Razão observado/esperado de readmissão por hospital, com IC 95%: laranja acima do esperado, cinza compatível.',
        'farmacovigilancia/painel.png': 'Painel de sinais: PTs da semaglutida com casos, PRR, ROR, intervalos de 95% e χ².',
        'farmacovigilancia/forest-plot.png': 'Forest plot em escala log com os 20 PTs mais notificados e o IC 95% de cada PRR.',
        'health-project/panorama.png': 'Aba Panorama: indicadores da coorte e taxa de readmissão por internações anteriores e por destino da alta.',
        'health-project/desempenho.png': 'Aba Desempenho: métricas no teste, faixas de risco, calibração e comparação dos modelos.',
        'nielsen-analytics/dashboard.png': 'Relatório gerado pelo CLI: violações por passo, severidade e a evidência capturada pelo Playwright.',
        'nielsen-analytics/achados.png': 'Lista de violações de um passo: heurística de Nielsen, severidade, seletor do elemento e o trecho de código sugerido para corrigir.',
        'entregadores/dashboard.png': 'Dashboard da operação: total de entregas, taxa de sucesso, tempo médio e os entregadores com melhor aproveitamento.',
        'entregadores/mapa.png': 'Heat map das rotas em Leaflet: coletas, entregas e densidade por distrito postal de Dublin.',
      },
      items: {
        'readmissao-sus': {
          category: 'Dados · Machine Learning · Saúde',
          title: 'Readmissão SUS',
          description:
            'Previsão de readmissão hospitalar não planejada em 30 dias com 940 mil altas públicas do SIH/SUS de Pernambuco, comparação de hospitais com ajuste de risco e Sumário de Alta em FHIR no padrão da RNDS.',
          highlights: [
            'ROC-AUC 0,79 em um ano que o modelo não viu (2024)',
            'Investigação de vazamento: o 0,84 inicial era bom demais',
            'Sumário de Alta em FHIR R4 validado com o validador da HL7',
            '180 testes com pytest e decisões de método documentadas',
          ],
          detail: {
            tagline:
              'Dados públicos do SUS, sem CPF nem CNS: achar a mesma pessoa entre internações, prever quem volta ao hospital e entregar o resultado num documento FHIR.',
            summary: [
              'O projeto baixa as AIHs reduzidas do SIH/SUS de Pernambuco (2023 e 2024) direto do FTP do DATASUS e monta uma base de 940.139 altas. Delas, 5,5% voltam ao hospital sem planejamento em até 30 dias. O modelo treina com as altas de 2023 e é testado nas 420.746 de 2024, como seria em uso.',
              'O primeiro resultado foi ROC-AUC 0,84, alto demais para o problema. Investiguei e o excesso vinha de voltas programadas (quimioterapia, cirurgia em etapas) e de AIHs administrativas do mesmo hospital. Tirei esses casos do alvo e o número caiu para 0,79: o resultado honesto. É a segunda versão do Health-Project, agora com dados brasileiros e interoperabilidade.',
            ],
            how: [
              {
                t: 'Dados do DATASUS',
                d: 'O SIH-RD é baixado do FTP, lido com pyreaddbc, guardado em Parquet e montado num banco DuckDB com SQL versionado: staging, internações, coorte, episódios e atributos.',
              },
              {
                t: 'Linkage sem identificador',
                d: 'A base pública não tem CPF nem CNS. A mesma pessoa é achada por uma chave determinística (nascimento, sexo, CEP e município), guardada só como hash SHA-256 com sal. As colisões são medidas e marcadas.',
              },
              {
                t: 'Modelo com validação temporal',
                d: 'Logistic Regression, Random Forest e XGBoost, com validação cruzada agrupada por pessoa. O XGBoost venceu e ficou calibrado, com erro médio de 0,4 ponto percentual. A investigação de vazamento roda a cada treino.',
              },
              {
                t: 'Hospitais com ajuste de risco',
                d: 'Um modelo sem o hospital calcula quantas readmissões cada um teria com pacientes de perfil parecido. Dos 193 hospitais com pelo menos 100 altas, 28 ficam acima do esperado e 39 abaixo, com IC 95%.',
              },
              {
                t: 'Sumário de Alta em FHIR',
                d: 'Cada alta vira um Bundle FHIR R4 com os perfis da RNDS e da SES-GO. Uma API em FastAPI devolve o documento junto com o risco. Nada é enviado à RNDS: a validação é local, com o validador oficial da HL7 em Docker.',
              },
            ],
            stack: [
              {
                g: 'Dados',
                items: [
                  { n: 'DuckDB + SQL', d: 'Banco local com o SQL versionado de cada etapa.' },
                  { n: 'Parquet + pyreaddbc', d: 'Leitura dos .dbc do DATASUS e armazenamento colunar.' },
                ],
              },
              {
                g: 'Modelo',
                items: [
                  { n: 'scikit-learn + XGBoost', d: 'Três candidatos, validação cruzada agrupada e validação temporal.' },
                  { n: 'Importância por permutação', d: 'Mostra quais atributos carregam o sinal.' },
                ],
              },
              {
                g: 'Interoperabilidade',
                items: [
                  { n: 'FHIR R4', d: 'Perfis da RNDS e o sumario-alta da SES-GO.' },
                  { n: 'Validador HL7 em Docker', d: 'Versão e digest fixos, sem instalar Java no Windows.' },
                ],
              },
              {
                g: 'Serviço e qualidade',
                items: [
                  { n: 'FastAPI', d: 'Sumário de Alta com a probabilidade de readmissão.' },
                  { n: 'Streamlit + Plotly', d: 'Razão observado/esperado por hospital.' },
                  { n: 'pytest', d: '180 testes, mais os de integração com o validador.' },
                ],
              },
            ],
            build: [
              {
                t: 'Desconfiei do número bom',
                d: 'ROC-AUC acima de 0,80 é tratado como suspeita. Testei atributo por atributo e grupo por grupo até achar a origem, e mudei a definição do alvo em vez de esconder o problema.',
              },
              {
                t: 'Registrei cada decisão',
                d: 'Linkage, perfil FHIR, AIHs contíguas, voltas programadas e ajuste de risco viraram decisões numeradas em docs/decisoes.md, com os números antes e depois.',
              },
              {
                t: 'Protegi o dado',
                d: 'Chave só como hash com sal, nenhum dado bruto no git e nenhuma previsão por paciente gravada. Paciente e profissional do FHIR são sintéticos.',
              },
              {
                t: 'Escrevi as limitações',
                d: 'O README diz o que o modelo não vê (gravidade clínica, internações fora do SUS) e por que a tabela de hospitais aponta onde olhar, não um ranking de qualidade.',
              },
            ],
          },
        },
        farmacovigilancia: {
          category: 'Dados · Saúde · Estatística',
          title: 'Farmacovigilância de GLP-1',
          description:
            'Detecção de sinais de eventos adversos dos agonistas de GLP-1 (semaglutida, tirzepatida e outros) em 1,5 milhão de notificações do FAERS, a base da FDA, com PRR, ROR e um painel em Streamlit.',
          highlights: [
            '1,5 milhão de casos deduplicados em 4 trimestres do FAERS',
            'Nome de medicamento em texto livre normalizado (0,0019% sem mapa)',
            'PRR, ROR e χ² em SQL no DuckDB, conferidos contra o SciPy',
            'Recupera sinais conhecidos, como pancreatite e eventos GI',
          ],
          detail: {
            tagline:
              'Que pares medicamento–evento aparecem nas notificações mais do que o esperado? E o método recupera o que já se sabe sobre os GLP-1?',
            summary: [
              'O FAERS reúne as notificações espontâneas de eventos adversos recebidas pela FDA. O projeto baixa quatro trimestres (2025Q4 a 2026Q3), deduplica os casos, normaliza o nome dos medicamentos e calcula medidas de desproporcionalidade para cada par princípio ativo e evento.',
              'Na saída, náusea, vômito, constipação, colelitíase e pancreatite aparecem como sinal para a semaglutida, o que bate com o conhecido. O projeto fala sempre em sinal, nunca em causa ou risco: notificação espontânea não mede incidência.',
            ],
            how: [
              {
                t: 'Pipeline em etapas',
                d: 'Download, ingestão, deduplicação, normalização, sinais e relatório são comandos separados. Cada um lê a saída do anterior e pode rodar de novo sem efeito colateral.',
              },
              {
                t: 'Deduplicação',
                d: 'O mesmo caso aparece em vários trimestres. Fica a maior versão de cada caseid, com desempate definido, e saem os casos que a FDA apagou. De 1.514.612 casos distintos sobram 1.510.804, um por linha.',
              },
              {
                t: 'Normalização do medicamento',
                d: 'O nome vem em texto livre. Regras por radical e marca resolvem quase tudo, a API RxNav da NLM entra para o resto e o RapidFuzz pega erros de digitação. Das 212 mil linhas candidatas, sobram 4 sem princípio ativo.',
              },
              {
                t: 'Medidas de sinal',
                d: 'Para cada par, uma tabela 2×2 de casos gera PRR, ROR, intervalos de 95% e χ² com correção de Yates, tudo em SQL no DuckDB. Sinal pelo critério de Evans e pelo IC do ROR.',
              },
              {
                t: 'Números reproduzíveis',
                d: 'Todo número do README sai de um módulo que o gera e regrava o bloco. Ninguém digita número à mão.',
              },
            ],
            stack: [
              {
                g: 'Dados',
                items: [
                  { n: 'DuckDB', d: 'Cálculo das tabelas 2×2 e das medidas em SQL.' },
                  { n: 'Parquet', d: 'Uma tabela por trimestre e a base limpa.' },
                ],
              },
              {
                g: 'Normalização',
                items: [
                  { n: 'RxNav (NLM)', d: 'Resolve o princípio ativo do que as regras não pegaram, com cache.' },
                  { n: 'RapidFuzz', d: 'Casamento aproximado por token contra nomes e marcas.' },
                ],
              },
              {
                g: 'Interface e qualidade',
                items: [
                  { n: 'Streamlit', d: 'Painel com filtro de sinais e forest plot em escala log.' },
                  { n: 'pytest + ruff', d: '97 testes com dados pequenos feitos à mão, sem internet.' },
                ],
              },
            ],
            build: [
              {
                t: 'Conferi a estatística',
                d: 'Os testes calculam PRR, ROR, IC e χ² numa tabela feita à mão e comparam com o SciPy. O programa para se a soma da 2×2 não bater com o universo.',
              },
              {
                t: 'Tratei célula zero sem inventar',
                d: 'Sem correção de Haldane: o que não é definido fica nulo e conta como "não sinal", em vez de virar um número que parece real.',
              },
              {
                t: 'Listei os vieses',
                d: 'Notoriedade, efeito Weber, mascaramento e confusão por indicação estão no README, junto com as limitações próprias do projeto.',
              },
            ],
          },
        },
        'nielsen-analytics': {
          category: 'IA · Automação · QA',
          title: 'Nielsen Analytics',
          description:
            'CLI que audita usabilidade combinando automação de navegador e um LLM multimodal: navega por fluxos, captura evidências e gera um relatório com as heurísticas de Nielsen e WCAG 2.1.',
          highlights: [
            'Automação de navegador com Playwright (headless)',
            'Análise multimodal com a API da Anthropic (Claude)',
            'Validação de schema com Zod e CLI com Commander',
            'Relatório em dashboard HTML interativo + Docker',
          ],
          detail: {
            tagline:
              'Três fases separadas de propósito: captura determinística, análise multimodal com LLM e um dashboard HTML de arquivo único.',
            summary: [
              'A ideia central é separar o que precisa ser reproduzível do que precisa ser interpretado. A captura não usa IA nenhuma: um Chromium headless executa um fluxo descrito em YAML e grava evidência crua. Só depois um modelo multimodal lê essa evidência e aponta as violações.',
              'O resultado é um relatório com as heurísticas de Nielsen e critérios da WCAG 2.1, onde cada achado traz severidade de 1 a 4, o seletor do elemento e uma sugestão de correção em código.',
            ],
            how: [
              {
                t: 'Fase 1, captura',
                d: 'O Playwright percorre o fluxo do YAML (goto, type, click, wait) e grava três artefatos por passo: screenshot do viewport, árvore de acessibilidade e o DOM limpo, sem script, style e comentário. Tudo cai numa pasta com timestamp, indexada por um session-manifest.json. Ação com seletor expira em 5s, navegação em 30s, e um passo que falha interrompe o fluxo.',
              },
              {
                t: 'Fase 2, análise',
                d: 'Cada passo vira um payload multimodal: screenshot em base64, DOM e árvore ARIA no mesmo prompt. Os três juntos porque cada um mostra um lado do problema. A imagem mostra o que o usuário vê, o ARIA mostra o que o leitor de tela anuncia e o DOM mostra o que o código declara.',
              },
              {
                t: 'Saída forçada por schema',
                d: 'A resposta do modelo é validada com Zod contra um schema de auditoria. Em vez de texto livre que alguém precisa reler, sai JSON com heuristic, severity, element_selector e suggested_code_fix, pronto para consumir por programa.',
              },
              {
                t: 'Fase 3, dashboard',
                d: 'Um HTML de arquivo único junta o manifesto da captura com o relatório. O conteúdo é montado com textContent e caracteres especiais são escapados, então texto vindo da página auditada não vira injeção dentro do relatório.',
              },
              {
                t: 'Tudo de uma vez',
                d: 'O comando pipeline roda as três fases a partir de um único arquivo de config, com fail-fast se a captura ou a análise quebrar.',
              },
            ],
            stack: [
              {
                g: 'Núcleo do CLI',
                items: [
                  { n: 'TypeScript + Node.js', d: 'Base do projeto, compilado para dist/.' },
                  { n: 'Playwright', d: 'Dirige o Chromium headless e captura screenshot, ARIA e DOM.' },
                  { n: 'Commander', d: 'Comandos e flags do CLI (run, analyze, report, pipeline).' },
                  { n: 'Zod', d: 'Valida o YAML de config por união discriminada e a resposta do LLM.' },
                ],
              },
              {
                g: 'Camada de IA',
                items: [
                  { n: 'Anthropic SDK', d: 'Chamada multimodal ao Claude, com prompt caching do system prompt entre os passos.' },
                  { n: 'Motor agent-sdk', d: 'Usa o Claude Code já autenticado, cobrado no plano.' },
                  { n: 'Motor api', d: 'Chama a API direto com uma chave, cobrado por token.' },
                ],
              },
              {
                g: 'Camada de serviço (opcional)',
                items: [
                  { n: 'Express', d: 'API HTTP que enfileira auditorias.' },
                  { n: 'BullMQ + Redis', d: 'Fila de jobs e worker em background.' },
                  { n: 'PostgreSQL + Prisma', d: 'Persistência dos relatórios.' },
                  { n: 'S3 ou MinIO', d: 'Armazenamento dos screenshots com URL assinada.' },
                ],
              },
              {
                g: 'Qualidade',
                items: [
                  { n: 'node:test via tsx', d: 'Suíte de testes sem framework extra.' },
                  { n: 'typecheck', d: 'Checagem de tipos separada do build.' },
                  { n: 'GitHub Actions', d: 'Typecheck, teste e build em cada push e PR.' },
                ],
              },
            ],
            build: [
              {
                t: 'Tirei a IA da captura',
                d: 'A fase 1 é totalmente determinística. O mesmo YAML produz a mesma evidência, o que deixa auditar o que o modelo viu e reexecutar a análise sem precisar navegar de novo.',
              },
              {
                t: 'Montei o payload multimodal',
                d: 'Combinar screenshot, DOM e árvore ARIA no mesmo prompt encontra problema que nenhum dos três encontra sozinho, como um botão que parece certo na tela mas não tem nome acessível.',
              },
              {
                t: 'Forcei saída estruturada',
                d: 'Schema Zod em cima da resposta do modelo, para o relatório ser dado consumível e não redação.',
              },
              {
                t: 'Cuidei da resiliência',
                d: 'Falha do LLM em um passo é registrada e a análise segue nos outros. O processo termina com exit code 1 para o CI saber que houve problema.',
              },
              {
                t: 'Escrevi o dashboard',
                d: 'HTML de arquivo único, sem build e sem servidor, para o relatório poder ser anexado e aberto em qualquer lugar.',
              },
            ],
          },
        },
        'health-project': {
          category: 'Machine Learning · Saúde',
          title: 'Health-Project — Readmissão hospitalar',
          description:
            'Pipeline de machine learning que estima a chance de um paciente com diabetes voltar ao hospital em 30 dias, com API em FastAPI, dashboard em Streamlit e explicação por SHAP.',
          highlights: [
            '99 mil atendimentos do dataset público da UCI',
            'Validação cruzada agrupada por paciente, sem vazamento',
            'Probabilidades calibradas e limiar ligado à capacidade da equipe',
            'API, dashboard de cinco abas e 49 testes com pytest',
          ],
          detail: {
            tagline:
              'Dos dados brutos até uma decisão que a equipe de alta consegue usar: quem acompanhar, dada a capacidade que ela tem.',
            summary: [
              'O projeto usa o dataset Diabetes 130-US hospitals (UCI, 1999–2008): 99.343 atendimentos de 69.990 pacientes. Compara três modelos, escolhe o vencedor por validação cruzada agrupada por paciente e salva o pipeline com o limiar de decisão.',
              'O XGBoost chegou a ROC-AUC 0,68 no teste, o típico para esta base. O README diz isso com clareza: o modelo ordena o risco, mas cerca de 1 em cada 5 alertas é uma readmissão real. Foi a primeira versão; o Readmissão SUS refaz o problema com dados brasileiros.',
            ],
            how: [
              {
                t: 'Coorte e atributos',
                d: 'Altas por óbito saem da coorte. Diagnósticos viram grupos de CID-9, e a engenharia de atributos é o primeiro passo do pipeline salvo, então treino e inferência usam o mesmo código.',
              },
              {
                t: 'Divisão por paciente',
                d: 'Nenhum paciente aparece em treino e teste. A seleção usa validação cruzada de 5 folds agrupada por paciente, e o limiar é o que maximiza o F1 nas previsões fora da dobra.',
              },
              {
                t: 'API',
                d: 'POST /predict recebe os dados brutos de um atendimento e devolve a probabilidade e a decisão. Contagem negativa ou campo desconhecido responde 422.',
              },
              {
                t: 'Dashboard',
                d: 'Cinco abas: onde a readmissão se concentra, fatores de risco, desempenho do modelo, limiar e capacidade, e o risco de um paciente com os atributos que mais pesaram.',
              },
            ],
            stack: [
              {
                g: 'Modelo',
                items: [
                  { n: 'scikit-learn + XGBoost', d: 'Logistic Regression, Random Forest e XGBoost comparados.' },
                  { n: 'SHAP', d: 'Explicação global e por previsão.' },
                ],
              },
              {
                g: 'Serviço',
                items: [
                  { n: 'FastAPI', d: 'Endpoint de previsão e health check.' },
                  { n: 'Streamlit + Altair', d: 'Dashboard com filtros e tabela de dados em cada gráfico.' },
                ],
              },
              {
                g: 'Qualidade',
                items: [{ n: 'pytest', d: '49 testes com dados sintéticos, sem depender do dataset.' }],
              },
            ],
            build: [
              {
                t: 'Evitei o vazamento clássico',
                d: 'O mesmo paciente em treino e teste infla o resultado nesta base. A divisão e a validação são agrupadas por paciente desde o início.',
              },
              {
                t: 'Mantive as probabilidades honestas',
                d: 'Sem peso de classe, para a probabilidade continuar interpretável. Em dez faixas do teste, o previsto fica a menos de 2 pontos do observado.',
              },
              {
                t: 'Liguei o limiar à operação',
                d: 'A aba de capacidade responde quantas readmissões a equipe encontra a cada mil altas, dado quantos pacientes ela consegue acompanhar.',
              },
            ],
          },
        },
        entregadores: {
          category: 'Full-stack · Dados',
          title: 'Análise de Dados para Entregadores',
          description:
            'Plataforma de análise de dados de entregas com dashboard interativo, visualização geográfica e um assistente de IA para insights.',
          highlights: [
            'Dashboard com gráficos e métricas',
            'Visualização de rotas em mapas (Leaflet)',
            'Assistente de IA para insights (OpenAI)',
            'Persistência e auth com Supabase',
          ],
          detail: {
            tagline:
              'Transforma o CSV exportado da operação em três leituras: os números, a geografia e a pergunta em linguagem natural.',
            summary: [
              'O ponto de partida é sempre um CSV vindo da operação. A plataforma aceita upload de vários arquivos, normaliza os dados e, a partir daí, abre três formas de olhar para eles: o dashboard com os números, o mapa com a geografia e o assistente para perguntar em texto.',
              'A camada que mais mudou o uso foi a geográfica. Ver as rotas e a densidade de entregas desenhadas em cima da cidade responde perguntas que uma tabela não responde, como onde a operação se concentra e onde o tempo se perde.',
            ],
            how: [
              {
                t: 'Importação',
                d: 'A tela de Data Import aceita upload múltiplo de CSV, com armazenamento local dimensionado para até 50 MB de dados.',
              },
              {
                t: 'Números',
                d: 'A página de Analytics reúne os KPIs da operação e os gráficos, construídos com Recharts.',
              },
              {
                t: 'Geografia',
                d: 'O Leaflet com tiles do OpenStreetMap desenha as rotas no mapa, e uma página dedicada mostra o heat map de densidade de entregas.',
              },
              {
                t: 'Pergunta aberta',
                d: 'O assistente recebe o contexto do dataset carregado e responde via API da OpenAI, para perguntar sobre os dados em vez de montar filtro na mão.',
              },
              {
                t: 'Persistência',
                d: 'O Supabase guarda os dados e cuida da autenticação.',
              },
            ],
            stack: [
              {
                g: 'Front-end',
                items: [
                  { n: 'React 18 + TypeScript', d: 'Base da aplicação.' },
                  { n: 'Vite', d: 'Dev server e build.' },
                  { n: 'Tailwind + shadcn/ui', d: 'Componentes de interface.' },
                ],
              },
              {
                g: 'Visualização',
                items: [
                  { n: 'Recharts', d: 'Gráficos e métricas do dashboard.' },
                  { n: 'Leaflet + OpenStreetMap', d: 'Mapa de rotas e heat map de densidade.' },
                ],
              },
              {
                g: 'Dados e IA',
                items: [
                  { n: 'Supabase', d: 'Banco e autenticação.' },
                  { n: 'OpenAI', d: 'Assistente que analisa o dataset carregado.' },
                ],
              },
            ],
            build: [
              {
                t: 'Separei as páginas por pergunta',
                d: 'Analytics para número, mapa e heat map para geografia, Drivers para desempenho por entregador e a análise com IA para pergunta aberta. Cada tela responde uma coisa, em vez de um painel único tentando responder tudo.',
              },
              {
                t: 'Fiz a camada geográfica',
                d: 'Desenho das rotas sobre o mapa e o heat map de densidade, que é a leitura mais direta de onde a operação concentra entrega.',
              },
              {
                t: 'Tratei a importação',
                d: 'Upload múltiplo de CSV com normalização, porque na prática os arquivos chegam de fontes diferentes e em formatos que não combinam.',
              },
            ],
          },
        },
      },
    },
    projectDetail: {
      back: 'Todos os projetos',
      summaryTitle: 'O que é',
      howTitle: 'Como funciona',
      stackTitle: 'A stack, peça por peça',
      buildTitle: 'O que eu construí',
      galleryTitle: 'Mais telas',
      nextLabel: 'Próximo projeto',
      yearLabel: 'Ano',
      techLabel: 'Tecnologias',
      notFoundTitle: 'Projeto não encontrado',
      notFoundText: 'Esse endereço não corresponde a nenhum projeto publicado.',
      notFoundCta: 'Ver todos os projetos',
    },
    experience: {
      eyebrow: 'Trajetória',
      title: 'Experiência',
      current: 'Atual',
      items: [
        {
          role: 'Desenvolvedor Front-end',
          company: 'Seaway',
          period: 'Jul 2025 — Atual',
          description:
            'Desenvolvimento e manutenção da aplicação web em React: ajuste de layouts, correção de bugs e otimização das rotas do usuário.',
        },
        {
          role: 'Desenvolvedor Full-stack (Estágio)',
          company: 'WebStar',
          period: 'Mai 2025 — Jul 2025',
          description:
            'APIs RESTful em Node.js/Express, interfaces em React e integração com bancos de dados SQL e NoSQL, atuando em time ágil.',
        },
        {
          role: 'Auxiliar de Professor — Fundamentos de Programação',
          company: 'NExT / CESAR School',
          period: '2022 — 2023',
          description:
            'Monitoria de programação em Python: apoio a alunos em aulas práticas, correção de exercícios e preparação de materiais didáticos.',
        },
      ],
      talksLabel: 'Palestras & eventos',
      talks: [
        'Palestrante — Introdução ao Python, Olimpíada Brasileira de Robótica (2022)',
        'Palestrante — Frameworks, Maratona de Inovação, CESAR School (2022)',
      ],
      eduLabel: 'Formação',
      education: [
        { course: 'Bacharelado em Ciência da Computação', place: 'CESAR School', period: 'Fev/2022 — Jun/2026 (concluído)' },
        { course: 'Ensino Médio', place: 'Colégio Motivo', period: 'Concluído em 2020' },
      ],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos conversar',
      subtitle: 'Estou aberto a novas oportunidades e projetos. A forma mais rápida de me achar é por e-mail ou WhatsApp.',
      email: 'E-mail',
      whatsapp: 'WhatsApp',
      location: 'Localização',
      locationValue: 'Recife, PE — Brasil',
      social: 'Redes',
    },
    footer: {
      tagline: 'Desenvolvedor full-stack com foco em dados e IA.',
      built: 'Feito com React',
      back: 'Voltar ao topo',
    },
  },

  en: {
    docTitle: 'Arthur Padilha — Full-Stack Developer',
    nav: {
      brand: 'Arthur Padilha',
      links: [
        { label: 'Home', path: '/' },
        { label: 'About', path: '/sobre' },
        { label: 'Experience', path: '/experiencias' },
        { label: 'Projects', path: '/projetos' },
        { label: 'Contact', path: '/contato' },
      ],
      cv: 'Download CV',
      menu: 'Menu',
      skip: 'Skip to content',
    },
    explore: {
      eyebrow: 'Browse',
      title: 'Explore',
      cta: 'Open',
      cards: [
        { path: '/sobre', title: 'About', desc: 'Who I am and how I work' },
        { path: '/experiencias', title: 'Experience', desc: 'Professional journey and education' },
        { path: '/projetos', title: 'Projects', desc: 'Selected work, with code and demos' },
        { path: '/contato', title: 'Contact', desc: 'Email, WhatsApp and social' },
      ],
    },
    hero: {
      available: 'Available for new opportunities',
      titleParts: [
        { t: 'I turn ' },
        { t: 'data', accent: true },
        { t: ' into ' },
        { t: 'digital products', accent: true },
        { t: '.' },
      ],
      subtitle:
        'Full-stack developer with a B.Sc. in Computer Science (CESAR School). I build complete web applications — from React front-ends to FastAPI and Node.js APIs — focused on data, AI and clean code.',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV',
      metrics: [
        { value: 'Recife, PE', label: 'Brazil' },
        { value: 'Front-end', label: '@ Seaway' },
        { value: 'B.Sc.', label: 'CESAR School' },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'About me',
      bio: [
        "I'm a developer with a B.Sc. in Computer Science from CESAR School in Recife. I work as a front-end developer at Seaway and previously did a full-stack internship, building APIs and interfaces in agile teams.",
        'My focus is blending web development with data: I like turning raw data into useful products — an analytics dashboard, an academic system with auth and tests, or an AI-powered tool. I value clean, testable and well-documented code.',
      ],
      factsLabel: 'Profile',
      facts: [
        { k: 'Location', v: 'Recife, PE · Brazil' },
        { k: 'Education', v: 'Computer Science — CESAR School' },
        { k: 'Languages', v: 'Portuguese (native), English (advanced)' },
        { k: 'Focus', v: 'Full-stack · Data · AI' },
      ],
      softLabel: 'Soft skills',
      soft: ['Communication', 'Organization', 'Adaptability', 'Teamwork', 'Proactivity', 'Problem solving'],
    },
    skills: {
      eyebrow: 'Stack',
      title: 'Technologies',
      subtitle: 'Tools I use day to day to build and ship.',
      groups: [
        { name: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'C'] },
        { name: 'Front-end', items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'] },
        { name: 'Back-end', items: ['Node.js', 'Express', 'FastAPI', 'Flask'] },
        { name: 'Data & AI', items: ['Power BI', 'LLM APIs (Claude, Groq, OpenAI)', 'Recharts', 'Pandas'] },
        { name: 'DevOps & Tools', items: ['Git', 'GitHub', 'Docker', 'Supabase', 'GitHub Actions', 'ServiceNow'] },
      ],
    },
    projects: {
      eyebrow: 'Work',
      title: 'Featured projects',
      subtitle: 'A selection of projects that show how I work — from back-end to final experience.',
      featured: 'Featured',
      viewCode: 'View code',
      viewDemo: 'Live demo',
      viewDetails: 'View details',
      privateNote: 'Private repository',
      shotSoon: 'Screenshot coming soon',
      moreTitle: 'Want to see more?',
      moreText: 'My other repositories and contributions are on GitHub.',
      moreBtn: 'View GitHub',
      // Image captions, keyed by the path under public/projects/.
      shots: {
        'readmissao-sus/hospitais.png': 'Observed/expected readmission ratio per hospital with 95% CI: orange above expected, grey compatible.',
        'farmacovigilancia/painel.png': 'Signal dashboard: semaglutide events with cases, PRR, ROR, 95% intervals and χ².',
        'farmacovigilancia/forest-plot.png': 'Log-scale forest plot of the 20 most reported events with each PRR’s 95% CI.',
        'health-project/panorama.png': 'Overview tab: cohort indicators and readmission rate by prior admissions and discharge destination.',
        'health-project/desempenho.png': 'Performance tab: test metrics, risk bands, calibration and model comparison.',
        'nielsen-analytics/dashboard.png': 'The report the CLI generates: violations per step, severity and the evidence Playwright captured.',
        'nielsen-analytics/achados.png': 'The violation list for a single step: Nielsen heuristic, severity, element selector and the suggested code fix.',
        'entregadores/dashboard.png': 'Operations dashboard: total deliveries, success rate, average time and the best-performing drivers.',
        'entregadores/mapa.png': 'Route heat map on Leaflet: pickups, deliveries and density across Dublin postal districts.',
      },
      items: {
        'readmissao-sus': {
          category: 'Data · Machine Learning · Health',
          title: 'Readmissão SUS',
          description:
            'Predicts unplanned 30-day hospital readmission from 940k public discharges in the Brazilian public health system (SIH/SUS, Pernambuco), compares hospitals with risk adjustment and emits a FHIR discharge summary following the national (RNDS) profiles.',
          highlights: [
            'ROC-AUC 0.79 on a year the model never saw (2024)',
            'Leakage investigation: the first 0.84 was too good',
            'FHIR R4 discharge summary checked with the HL7 validator',
            '180 pytest tests and documented method decisions',
          ],
          detail: {
            tagline:
              'Public SUS data with no national ID: find the same person across admissions, predict who comes back and deliver the result as a FHIR document.',
            summary: [
              'The project downloads the reduced hospital admission records (AIH) of Pernambuco for 2023 and 2024 straight from the DATASUS FTP and builds a base of 940,139 discharges. Of those, 5.5% return unplanned within 30 days. The model trains on 2023 and is tested on the 420,746 discharges of 2024, as it would be in use.',
              'The first result was ROC-AUC 0.84, too high for the problem. I investigated and the excess came from scheduled returns (chemotherapy, staged surgery) and administrative records from the same hospital. Removing them from the target brought it to 0.79: the honest number. It is the second version of Health-Project, now with Brazilian data and interoperability.',
            ],
            how: [
              {
                t: 'DATASUS data',
                d: 'SIH-RD files are downloaded from the FTP, read with pyreaddbc, stored as Parquet and assembled in a DuckDB database with versioned SQL: staging, admissions, cohort, episodes and features.',
              },
              {
                t: 'Linkage without an ID',
                d: 'The public base has no national ID. The same person is found through a deterministic key (birth date, sex, postal code and city), stored only as a salted SHA-256 hash. Collisions are measured and flagged.',
              },
              {
                t: 'Temporal validation',
                d: 'Logistic Regression, Random Forest and XGBoost, with cross-validation grouped by person. XGBoost won and is well calibrated, with a mean error of 0.4 percentage points. The leakage investigation runs on every training.',
              },
              {
                t: 'Risk-adjusted hospitals',
                d: 'A model without the hospital estimates how many readmissions each one would have with similar patients. Of the 193 hospitals with at least 100 discharges, 28 sit above expected and 39 below, with 95% CIs.',
              },
              {
                t: 'FHIR discharge summary',
                d: 'Each discharge becomes a FHIR R4 Bundle with the RNDS and SES-GO profiles. A FastAPI service returns the document together with the risk. Nothing is sent to RNDS: validation is local, with the official HL7 validator in Docker.',
              },
            ],
            stack: [
              {
                g: 'Data',
                items: [
                  { n: 'DuckDB + SQL', d: 'Local database with versioned SQL for each step.' },
                  { n: 'Parquet + pyreaddbc', d: 'Reads the DATASUS .dbc files into columnar storage.' },
                ],
              },
              {
                g: 'Model',
                items: [
                  { n: 'scikit-learn + XGBoost', d: 'Three candidates, grouped cross-validation and temporal validation.' },
                  { n: 'Permutation importance', d: 'Shows which features carry the signal.' },
                ],
              },
              {
                g: 'Interoperability',
                items: [
                  { n: 'FHIR R4', d: 'RNDS profiles and the SES-GO discharge summary.' },
                  { n: 'HL7 validator in Docker', d: 'Pinned version and digest, no Java install on Windows.' },
                ],
              },
              {
                g: 'Service and quality',
                items: [
                  { n: 'FastAPI', d: 'Discharge summary with the readmission probability.' },
                  { n: 'Streamlit + Plotly', d: 'Observed/expected ratio per hospital.' },
                  { n: 'pytest', d: '180 tests, plus integration tests against the validator.' },
                ],
              },
            ],
            build: [
              {
                t: 'I distrusted the good number',
                d: 'A ROC-AUC above 0.80 is treated as suspicious. I tested feature by feature and group by group until I found the source, and changed the target definition instead of hiding the problem.',
              },
              {
                t: 'I recorded every decision',
                d: 'Linkage, FHIR profile, contiguous records, scheduled returns and risk adjustment became numbered decisions in docs/decisoes.md, with the numbers before and after.',
              },
              {
                t: 'I protected the data',
                d: 'The key is only a salted hash, no raw data goes into git and no per-patient prediction is stored. Patient and practitioner in the FHIR output are synthetic.',
              },
              {
                t: 'I wrote down the limits',
                d: 'The README states what the model cannot see (clinical severity, admissions outside SUS) and why the hospital table points where to look, not a quality ranking.',
              },
            ],
          },
        },
        farmacovigilancia: {
          category: 'Data · Health · Statistics',
          title: 'GLP-1 Pharmacovigilance',
          description:
            'Detects adverse-event signals for GLP-1 agonists (semaglutide, tirzepatide and others) across 1.5 million reports in FAERS, the FDA database, using PRR, ROR and a Streamlit dashboard.',
          highlights: [
            '1.5 million deduplicated cases across 4 FAERS quarters',
            'Free-text drug names normalized (0.0019% unmapped)',
            'PRR, ROR and χ² in DuckDB SQL, checked against SciPy',
            'Recovers known signals such as pancreatitis and GI events',
          ],
          detail: {
            tagline:
              'Which drug–event pairs show up in reports more than expected? And does the method recover what is already known about GLP-1 drugs?',
            summary: [
              'FAERS collects the spontaneous adverse-event reports the FDA receives. The project downloads four quarters (2025Q4 to 2026Q3), deduplicates the cases, normalizes drug names and computes disproportionality measures for every active ingredient and event pair.',
              'In the output, nausea, vomiting, constipation, cholelithiasis and pancreatitis show up as signals for semaglutide, which matches what is known. The project always speaks of signals, never cause or risk: spontaneous reports do not measure incidence.',
            ],
            how: [
              {
                t: 'Staged pipeline',
                d: 'Download, ingestion, deduplication, normalization, signals and report are separate commands. Each reads the previous output and can run again with no side effects.',
              },
              {
                t: 'Deduplication',
                d: 'The same case appears in several quarters. The highest version of each caseid is kept with a defined tie-break, and cases the FDA deleted are dropped. 1,514,612 distinct cases become 1,510,804, one per row.',
              },
              {
                t: 'Drug normalization',
                d: 'Drug names are free text. Stem and brand rules solve almost everything, the NLM RxNav API handles the rest and RapidFuzz catches typos. Of 212k candidate rows, 4 are left without an ingredient.',
              },
              {
                t: 'Signal measures',
                d: 'For each pair, a 2×2 table of cases yields PRR, ROR, 95% intervals and Yates-corrected χ², all in DuckDB SQL. Signals by the Evans criterion and by the ROR interval.',
              },
              {
                t: 'Reproducible numbers',
                d: 'Every number in the README comes from a module that generates and rewrites that block. No number is typed by hand.',
              },
            ],
            stack: [
              {
                g: 'Data',
                items: [
                  { n: 'DuckDB', d: '2×2 tables and measures computed in SQL.' },
                  { n: 'Parquet', d: 'One table per quarter plus the clean base.' },
                ],
              },
              {
                g: 'Normalization',
                items: [
                  { n: 'RxNav (NLM)', d: 'Resolves the ingredient when the rules miss, with a cache.' },
                  { n: 'RapidFuzz', d: 'Approximate token matching against names and brands.' },
                ],
              },
              {
                g: 'Interface and quality',
                items: [
                  { n: 'Streamlit', d: 'Dashboard with a signal filter and a log-scale forest plot.' },
                  { n: 'pytest + ruff', d: '97 tests on small handmade data, no internet needed.' },
                ],
              },
            ],
            build: [
              {
                t: 'I checked the statistics',
                d: 'Tests compute PRR, ROR, CI and χ² on a handmade table and compare them with SciPy. The program stops if the 2×2 does not add up to the universe.',
              },
              {
                t: 'I handled zero cells without inventing',
                d: 'No Haldane correction: what is undefined stays null and counts as "no signal", instead of becoming a number that looks real.',
              },
              {
                t: 'I listed the biases',
                d: 'Notoriety, the Weber effect, masking and confounding by indication are in the README, together with the project’s own limitations.',
              },
            ],
          },
        },
        'nielsen-analytics': {
          category: 'AI · Automation · QA',
          title: 'Nielsen Analytics',
          description:
            'A CLI that audits usability by combining browser automation with a multimodal LLM: it walks through flows, captures evidence and generates a report using Nielsen heuristics and WCAG 2.1.',
          highlights: [
            'Headless browser automation with Playwright',
            'Multimodal analysis with the Anthropic (Claude) API',
            'Schema validation with Zod and a CLI with Commander',
            'Interactive HTML dashboard report + Docker',
          ],
          detail: {
            tagline:
              'Three phases kept deliberately separate: deterministic capture, multimodal LLM analysis and a single-file HTML dashboard.',
            summary: [
              'The core idea is separating what has to be reproducible from what has to be interpreted. Capture uses no AI at all: a headless Chromium runs a flow described in YAML and records raw evidence. Only then does a multimodal model read that evidence and point out the violations.',
              'The output is a report built on Nielsen heuristics and WCAG 2.1 criteria, where each finding carries a severity from 1 to 4, the element selector and a suggested fix in code.',
            ],
            how: [
              {
                t: 'Phase 1, capture',
                d: 'Playwright walks the YAML flow (goto, type, click, wait) and records three artifacts per step: a viewport screenshot, the accessibility tree and a cleaned DOM with scripts, styles and comments stripped. Everything lands in a timestamped folder indexed by a session-manifest.json. Selector actions time out at 5s, navigation at 30s, and a failed step halts the flow.',
              },
              {
                t: 'Phase 2, analysis',
                d: 'Each step becomes a multimodal payload: base64 screenshot, DOM and ARIA tree in the same prompt. All three together because each shows a different side of the problem. The image shows what the user sees, ARIA shows what a screen reader announces and the DOM shows what the code declares.',
              },
              {
                t: 'Schema-enforced output',
                d: 'The model response is validated with Zod against an audit schema. Instead of free text somebody has to reread, it produces JSON with heuristic, severity, element_selector and suggested_code_fix, ready to be consumed programmatically.',
              },
              {
                t: 'Phase 3, dashboard',
                d: 'A single-file HTML merges the capture manifest with the report. Content is built with textContent and special characters are escaped, so text coming from the audited page cannot turn into an injection inside the report.',
              },
              {
                t: 'All at once',
                d: 'The pipeline command runs all three phases from one config file, failing fast if capture or analysis breaks.',
              },
            ],
            stack: [
              {
                g: 'CLI core',
                items: [
                  { n: 'TypeScript + Node.js', d: 'Project foundation, compiled to dist/.' },
                  { n: 'Playwright', d: 'Drives headless Chromium and captures screenshot, ARIA and DOM.' },
                  { n: 'Commander', d: 'CLI commands and flags (run, analyze, report, pipeline).' },
                  { n: 'Zod', d: 'Validates the YAML config as a discriminated union and the LLM response.' },
                ],
              },
              {
                g: 'AI layer',
                items: [
                  { n: 'Anthropic SDK', d: 'Multimodal calls to Claude, with prompt caching for the system prompt across steps.' },
                  { n: 'agent-sdk engine', d: 'Uses the already-authenticated Claude Code, billed to the plan.' },
                  { n: 'api engine', d: 'Calls the API directly with a key, billed per token.' },
                ],
              },
              {
                g: 'Service layer (optional)',
                items: [
                  { n: 'Express', d: 'HTTP API that enqueues audits.' },
                  { n: 'BullMQ + Redis', d: 'Job queue and background worker.' },
                  { n: 'PostgreSQL + Prisma', d: 'Report persistence.' },
                  { n: 'S3 or MinIO', d: 'Screenshot storage with presigned URLs.' },
                ],
              },
              {
                g: 'Quality',
                items: [
                  { n: 'node:test via tsx', d: 'Test suite with no extra framework.' },
                  { n: 'typecheck', d: 'Type checking kept separate from the build.' },
                  { n: 'GitHub Actions', d: 'Typecheck, test and build on every push and PR.' },
                ],
              },
            ],
            build: [
              {
                t: 'I kept AI out of the capture',
                d: 'Phase 1 is fully deterministic. The same YAML produces the same evidence, which makes it possible to audit what the model saw and rerun the analysis without navigating again.',
              },
              {
                t: 'I designed the multimodal payload',
                d: 'Combining screenshot, DOM and ARIA tree in one prompt finds problems none of the three finds alone, like a button that looks right on screen but has no accessible name.',
              },
              {
                t: 'I forced structured output',
                d: 'A Zod schema on top of the model response, so the report is consumable data rather than prose.',
              },
              {
                t: 'I handled resilience',
                d: 'An LLM failure on one step is recorded and the analysis continues on the others. The process exits with code 1 so CI knows something went wrong.',
              },
              {
                t: 'I wrote the dashboard',
                d: 'Single-file HTML, no build and no server, so the report can be attached and opened anywhere.',
              },
            ],
          },
        },
        'health-project': {
          category: 'Machine Learning · Health',
          title: 'Health-Project — Hospital readmission',
          description:
            'A machine learning pipeline that estimates whether a patient with diabetes returns to hospital within 30 days, with a FastAPI service, a Streamlit dashboard and SHAP explanations.',
          highlights: [
            '99k encounters from the public UCI dataset',
            'Cross-validation grouped by patient, no leakage',
            'Calibrated probabilities and a threshold tied to team capacity',
            'API, five-tab dashboard and 49 pytest tests',
          ],
          detail: {
            tagline:
              'From raw data to a decision the discharge team can use: who to follow up, given the capacity it has.',
            summary: [
              'The project uses the Diabetes 130-US hospitals dataset (UCI, 1999–2008): 99,343 encounters from 69,990 patients. It compares three models, picks the winner with cross-validation grouped by patient and saves the pipeline with its decision threshold.',
              'XGBoost reached ROC-AUC 0.68 on the test set, typical for this dataset. The README says so plainly: the model ranks risk, but about 1 in 5 alerts is a real readmission. This was the first version; Readmissão SUS redoes the problem with Brazilian data.',
            ],
            how: [
              {
                t: 'Cohort and features',
                d: 'Discharges by death are removed. Diagnoses become ICD-9 groups, and feature engineering is the first step of the saved pipeline, so training and inference run the same code.',
              },
              {
                t: 'Split by patient',
                d: 'No patient appears in both train and test. Selection uses 5-fold cross-validation grouped by patient, and the threshold maximizes F1 on out-of-fold predictions.',
              },
              {
                t: 'API',
                d: 'POST /predict takes the raw fields of an encounter and returns the probability and the decision. Negative counts or unknown keys get a 422.',
              },
              {
                t: 'Dashboard',
                d: 'Five tabs: where readmission concentrates, risk factors, model performance, threshold and capacity, and one patient’s risk with the features that weighed most.',
              },
            ],
            stack: [
              {
                g: 'Model',
                items: [
                  { n: 'scikit-learn + XGBoost', d: 'Logistic Regression, Random Forest and XGBoost compared.' },
                  { n: 'SHAP', d: 'Global and per-prediction explanations.' },
                ],
              },
              {
                g: 'Service',
                items: [
                  { n: 'FastAPI', d: 'Prediction endpoint and health check.' },
                  { n: 'Streamlit + Altair', d: 'Dashboard with filters and a data table under each chart.' },
                ],
              },
              {
                g: 'Quality',
                items: [{ n: 'pytest', d: '49 tests on synthetic data, independent of the dataset.' }],
              },
            ],
            build: [
              {
                t: 'I avoided the classic leak',
                d: 'The same patient in train and test inflates results on this dataset. Split and validation are grouped by patient from the start.',
              },
              {
                t: 'I kept probabilities honest',
                d: 'No class weights, so the probability stays interpretable. Across ten test bins, predicted is within 2 points of observed.',
              },
              {
                t: 'I tied the threshold to operations',
                d: 'The capacity tab answers how many readmissions the team catches per thousand discharges, given how many patients it can follow.',
              },
            ],
          },
        },
        entregadores: {
          category: 'Full-stack · Data',
          title: 'Delivery Data Analytics',
          description:
            'Delivery-data analytics platform with an interactive dashboard, geographic visualization and an AI assistant for insights.',
          highlights: [
            'Dashboard with charts and metrics',
            'Route visualization on maps (Leaflet)',
            'AI assistant for insights (OpenAI)',
            'Persistence and auth with Supabase',
          ],
          detail: {
            tagline:
              'Turns the CSV exported from delivery operations into three readings: the numbers, the geography and the plain-language question.',
            summary: [
              'The starting point is always a CSV from operations. The platform takes multiple file uploads, normalizes the data and opens three ways of looking at it: the dashboard for numbers, the map for geography and the assistant for questions in plain text.',
              'The layer that changed how it gets used the most is the geographic one. Seeing routes and delivery density drawn over the city answers questions a table cannot, like where the operation concentrates and where time gets lost.',
            ],
            how: [
              {
                t: 'Import',
                d: 'The Data Import screen accepts multiple CSV uploads, with local storage sized for up to 50 MB of data.',
              },
              {
                t: 'Numbers',
                d: 'The Analytics page gathers the operational KPIs and the charts, built with Recharts.',
              },
              {
                t: 'Geography',
                d: 'Leaflet with OpenStreetMap tiles draws routes on the map, and a dedicated page renders the delivery density heat map.',
              },
              {
                t: 'Open questions',
                d: 'The assistant receives the loaded dataset as context and answers through the OpenAI API, so you can ask about the data instead of building filters by hand.',
              },
              {
                t: 'Persistence',
                d: 'Supabase stores the data and handles authentication.',
              },
            ],
            stack: [
              {
                g: 'Front-end',
                items: [
                  { n: 'React 18 + TypeScript', d: 'Application foundation.' },
                  { n: 'Vite', d: 'Dev server and build.' },
                  { n: 'Tailwind + shadcn/ui', d: 'UI components.' },
                ],
              },
              {
                g: 'Visualization',
                items: [
                  { n: 'Recharts', d: 'Dashboard charts and metrics.' },
                  { n: 'Leaflet + OpenStreetMap', d: 'Route map and density heat map.' },
                ],
              },
              {
                g: 'Data and AI',
                items: [
                  { n: 'Supabase', d: 'Database and authentication.' },
                  { n: 'OpenAI', d: 'Assistant that analyzes the loaded dataset.' },
                ],
              },
            ],
            build: [
              {
                t: 'I split the pages by question',
                d: 'Analytics for numbers, map and heat map for geography, Drivers for per-courier performance and the AI analysis for open questions. Each screen answers one thing, instead of a single panel trying to answer everything.',
              },
              {
                t: 'I built the geographic layer',
                d: 'Route rendering over the map and the density heat map, which is the most direct read on where the operation concentrates deliveries.',
              },
              {
                t: 'I handled the import',
                d: 'Multiple CSV upload with normalization, because in practice the files arrive from different sources in formats that do not line up.',
              },
            ],
          },
        },
      },
    },
    projectDetail: {
      back: 'All projects',
      summaryTitle: 'What it is',
      howTitle: 'How it works',
      stackTitle: 'The stack, piece by piece',
      buildTitle: 'What I built',
      galleryTitle: 'More screens',
      nextLabel: 'Next project',
      yearLabel: 'Year',
      techLabel: 'Technologies',
      notFoundTitle: 'Project not found',
      notFoundText: 'This address does not match any published project.',
      notFoundCta: 'View all projects',
    },
    experience: {
      eyebrow: 'Journey',
      title: 'Experience',
      current: 'Current',
      items: [
        {
          role: 'Front-end Developer',
          company: 'Seaway',
          period: 'Jul 2025 — Present',
          description:
            'Development and maintenance of the web application in React: layout adjustments, bug fixing and optimization of user flows.',
        },
        {
          role: 'Full-stack Developer (Internship)',
          company: 'WebStar',
          period: 'May 2025 — Jul 2025',
          description:
            'RESTful APIs in Node.js/Express, React interfaces and SQL/NoSQL database integration, working in an agile team.',
        },
        {
          role: 'Teaching Assistant — Programming Fundamentals',
          company: 'NExT / CESAR School',
          period: '2022 — 2023',
          description:
            'Python programming assistance: supporting students in practical classes, grading exercises and preparing teaching materials.',
        },
      ],
      talksLabel: 'Talks & events',
      talks: [
        'Speaker — Intro to Python, Brazilian Robotics Olympiad (2022)',
        'Speaker — Frameworks, Innovation Marathon, CESAR School (2022)',
      ],
      eduLabel: 'Education',
      education: [
        { course: 'B.Sc. in Computer Science', place: 'CESAR School', period: 'Feb/2022 — Jun/2026 (completed)' },
        { course: 'High School', place: 'Colégio Motivo', period: 'Completed in 2020' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's talk",
      subtitle: "I'm open to new opportunities and projects. The fastest way to reach me is by email or WhatsApp.",
      email: 'Email',
      whatsapp: 'WhatsApp',
      location: 'Location',
      locationValue: 'Recife, PE — Brazil',
      social: 'Social',
    },
    footer: {
      tagline: 'Full-stack developer focused on data and AI.',
      built: 'Built with React',
      back: 'Back to top',
    },
  },
};

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem('portfolio-language');
    if (saved === 'pt' || saved === 'en') return saved;
  } catch (e) { /* localStorage may be unavailable */ }
  const nav = (typeof navigator !== 'undefined' && navigator.language) || 'pt';
  return nav.toLowerCase().startsWith('pt') ? 'pt' : 'en';
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    try { localStorage.setItem('portfolio-language', language); } catch (e) { /* ignore */ }
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'pt' ? 'en' : 'pt'));
  }, []);

  const value = useMemo(
    () => ({ language, t: { ...translations[language], ui: ui[language] }, toggleLanguage }),
    [language, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
