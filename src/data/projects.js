// Non-translatable project metadata. Text (title/description/highlights/detail) lives in
// LanguageContext under projects.items[slug]. Only status === 'published' is rendered.
//
// To add a screenshot: drop the file in public/projects/<slug>/ and set `image` to the
// path relative to public/projects/ (e.g. 'readmissao-sus/hospitais.png').
// `image`   -> card thumbnail + hero of the detail page (16:10, 1600x1000).
// `gallery` -> the OTHER shots, shown on the detail page only. Captions are optional and
//              live in LanguageContext under projects.shots, keyed by the same path.
// Missing image -> a clean placeholder. Empty gallery -> the section isn't rendered.
// Missing repoUrl/demoUrl -> that button simply isn't rendered (never a broken link).

export const projects = [
  {
    slug: 'readmissao-sus',
    status: 'published',
    featured: true,
    year: '2026',
    image: 'readmissao-sus/hospitais.png',
    gallery: [],
    repoUrl: 'https://github.com/P4d1lh4/readmissao-sus',
    demoUrl: null,
    tech: ['Python', 'DuckDB', 'SQL', 'XGBoost', 'scikit-learn', 'FHIR R4', 'FastAPI', 'Streamlit', 'Docker', 'pytest'],
  },
  {
    slug: 'farmacovigilancia',
    status: 'published',
    featured: true,
    year: '2026',
    image: 'farmacovigilancia/painel.png',
    gallery: ['farmacovigilancia/forest-plot.png'],
    repoUrl: 'https://github.com/P4d1lh4/farmacovigilancia',
    demoUrl: null,
    tech: ['Python', 'DuckDB', 'SQL', 'Parquet', 'RapidFuzz', 'RxNav API', 'Streamlit', 'pytest'],
  },
  {
    slug: 'nielsen-analytics',
    status: 'published',
    featured: true,
    year: '2026',
    image: 'nielsen-analytics/dashboard.png',
    gallery: ['nielsen-analytics/achados.png'],
    repoUrl: 'https://github.com/P4d1lh4/Nielsen-analytics',
    demoUrl: null,
    tech: ['TypeScript', 'Playwright', 'Anthropic API', 'Zod', 'Commander', 'Prisma', 'Docker'],
  },
  {
    slug: 'health-project',
    status: 'published',
    featured: false,
    year: '2026',
    image: 'health-project/panorama.png',
    gallery: ['health-project/desempenho.png'],
    repoUrl: 'https://github.com/P4d1lh4/health-project',
    demoUrl: null,
    tech: ['Python', 'scikit-learn', 'XGBoost', 'SHAP', 'FastAPI', 'Streamlit', 'pytest'],
  },

  {
    slug: 'entregadores',
    status: 'published',
    featured: false,
    year: '2025',
    image: 'entregadores/dashboard.png',
    gallery: ['entregadores/mapa.png'],
    repoUrl: 'https://github.com/P4d1lh4/Projeto-para-entregadores',
    demoUrl: null,
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Leaflet', 'OpenAI', 'Recharts'],
  },
];

export const bySlug = (slug) => projects.find((p) => p.slug === slug);
