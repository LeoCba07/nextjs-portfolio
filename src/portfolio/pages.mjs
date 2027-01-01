import { projects } from './projects.mjs'

// These are also the routes used by the scene viewer and the offline artwork export.
// Keys stay in Spanish so links saved before the bilingual paths still resolve.
const sections = [
  {
    key: 'inicio', paths: ['/es', '/en'],
    names: ['Inicio', 'Home'],
    descriptions: [
      'Soy Leo, desarrollador full stack y especialista en QA en Communities.Tech. Cofundé JLRT Software en Argentina. Conocé los seis lugares donde trabajé.',
      'I’m Leo, a full-stack developer and QA specialist at Communities.Tech and co-founder of JLRT Software in Argentina. Explore six places I’ve worked.',
    ],
  },
  {
    key: 'sobre-mi', paths: ['/es/sobre-mi', '/en/about'],
    names: ['Sobre mí', 'About me'],
    descriptions: [
      'Soy Leandro Trabucco. Trabajo en desarrollo full stack y QA desde Córdoba, Argentina. Con mi socio en JLRT Software hacemos sistemas para talleres y comercios.',
      'I’m Leandro Trabucco, a full-stack developer and QA specialist in Córdoba, Argentina. At JLRT Software we build tools for local repair shops and stores.',
    ],
  },
  {
    key: 'proyectos', paths: ['/es/proyectos', '/en/projects'],
    names: ['Proyectos', 'Projects'],
    descriptions: [
      'Jidou Navi, El Alto, Calibr.ar y Agile. Qué desarrollé en cada proyecto, las tecnologías que usé y cómo probé el software.',
      'Explore Jidou Navi, El Alto, Calibr.ar and Agile. See what I built for each project, the tools I used and how I tested it.',
    ],
  },
  {
    key: 'experiencia', paths: ['/es/experiencia', '/en/experience'],
    names: ['Experiencia', 'Experience'],
    descriptions: [
      'Mi trabajo en desarrollo y QA en Communities.Tech y como cofundador de JLRT Software. También trabajé en hotelería en Japón y en YPF en Argentina.',
      'My work in development and QA at Communities.Tech and as a co-founder of JLRT Software, plus earlier roles in hospitality in Japan and at YPF in Argentina.',
    ],
  },
  {
    key: 'educacion', paths: ['/es/educacion', '/en/education'],
    names: ['Educación', 'Education'],
    descriptions: [
      'Estudio programación en la Universidad Tecnológica Nacional. En Le Wagon Tokio aprendí desarrollo web y trabajé en Nihongo Hero.',
      'I study programming at Universidad Tecnológica Nacional in Argentina. At Le Wagon Tokyo I studied web development and helped build Nihongo Hero.',
    ],
  },
  {
    key: 'hobbies', paths: ['/es/hobbies', '/en/hobbies'],
    names: ['Hobbies', 'Hobbies'],
    descriptions: [
      'Una vuelta por mi escritorio. Los libros que leo, la música que escucho, mis juegos de Steam, el mate, el café y mi rutina de entrenamiento.',
      'Take a look around my desk. Find the books I’m reading, the music I listen to, my Steam games, mate, coffee and my training routine.',
    ],
  },
  {
    key: 'contacto', paths: ['/es/contacto', '/en/contact'],
    names: ['Contacto', 'Contact'],
    descriptions: [
      '¿Querés que trabajemos juntos? Escribime desde acá o encontrame en LinkedIn y GitHub. Mi currículum está disponible en español e inglés.',
      'Get in touch with Leandro Trabucco about work or a project. Find my email, LinkedIn, GitHub and résumé in English and Spanish.',
    ],
  },
]
const cases = projects.map(({slug, title, descriptions}) => ({
  key: 'proyectos/' + slug,
  paths: ['/es/proyectos/' + slug, '/en/projects/' + slug],
  names: [title, title],
  descriptions,
}))
export const pages = [...sections, ...cases].map(page => ({
  ...page,
  titles: page.key === 'inicio'
    ? ['Leandro Trabucco | Desarrollo full stack y QA', 'Leandro Trabucco | Full-stack Developer & QA Specialist']
    : page.names.map(name => name + ' · Leandro Trabucco'),
}))
const imageAlt = [
  'La oficina de Leandro Trabucco en miniatura, con su escritorio, la biblioteca y un vinilo de Green Day.',
  'Leandro Trabucco’s miniature office with his desk, bookshelf and Green Day record.',
]
export function alternates(page, site) {
  return {
    es: site + page.paths[0],
    en: site + page.paths[1],
    'x-default': site + (page.key === 'inicio' ? '/' : page.paths[1]),
  }
}
const escapeHTML = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function metadata(page, lang, site, path) {
  const title = escapeHTML(page.titles[lang])
  const description = escapeHTML(page.descriptions[lang])
  const image = site + '/images/og-image.png?v=office-1'
  const locales = ['es_AR', 'en_US']
  const tags = { title, description, image, 'image:alt': imageAlt[lang] }
  return [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + description + '">',
    '<link rel="canonical" href="' + site + path + '">',
    ...Object.entries(alternates(page, site)).map(([code, href]) =>
      '<link rel="alternate" hreflang="' + code + '" href="' + href + '">'),
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Leandro Trabucco">',
    '<meta property="og:locale" content="' + locales[lang] + '">',
    '<meta property="og:locale:alternate" content="' + locales[1-lang] + '">',
    '<meta property="og:url" content="' + site + path + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:type" content="image/png">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...Object.entries(tags).flatMap(([key, value]) => [
      '<meta property="og:' + key + '" content="' + value + '">',
      '<meta name="twitter:' + key + '" content="' + value + '">',
    ]),
  ].join('\n')
}

// A working text version while the scene scripts are unavailable, using the
// same project paragraphs and URLs as the interactive view.
function plainPage(page, lang) {
  const project = projects.find(p => 'proyectos/' + p.slug === page.key)
  const story = project?.story
  const paragraphs = project ? project.copy[lang] : [page.descriptions[lang]]
  const paragraph = text => '<p>' + escapeHTML(text) + '</p>'
  const links = entries => entries.map(p =>
    '<a href="' + p.paths[lang] + '">' + p.names[lang] + '</a>').join(' · ')
  return `<article id="plain">
    <h1>${escapeHTML(page.titles[lang])}</h1>
    <nav>${links(sections)} · <a href="${page.paths[1-lang]}">${lang ? 'Español' : 'English'}</a></nav>
    ${project ? '<h2>' + (lang ? 'My role' : 'Mi aporte') + '</h2>' + paragraph(project.contribution[lang]) : ''}
    ${paragraphs.map(paragraph).join('')}
    ${project ? '<p><a href="' + escapeHTML(project.site) + '">' + (lang ? 'Visit ' : 'Visitar ') + escapeHTML(project.title) + '</a>' +
      (project.extra ? ' · <a href="' + escapeHTML(project.extra[1]) + '">' + escapeHTML(project.extra[0]) + '</a>' : '') + '</p>' : ''}
    ${story ? '<details><summary>' + escapeHTML(story.title[lang]) + '</summary>' +
      story.body[lang].map(paragraph).join('') +
      (story.steps || []).map(step => '<a href="' + project.repo + '/' + step[0] + '">' + step[lang+1] + '</a>').join(' · ') +
      '</details>' : ''}
    <p>${links(cases)}</p>
    <a href="/Leandro_Trabucco_Resume.pdf">Résumé</a> ·
    <a href="/Leandro_Trabucco_Curriculum.pdf">CV en español</a> ·
    <a href="mailto:leandrotrabucco@gmail.com">leandrotrabucco@gmail.com</a> ·
    <a href="https://github.com/LeoCba07">GitHub</a> ·
    <a href="https://www.linkedin.com/in/leandro-trabucco/">LinkedIn</a>
  </article>`
}

export function renderPortfolio(template, path, site) {
  const page = path === '/' ? pages[0] : pages.find(p => p.paths.includes(path))
  if (!page) return null
  const lang = Number(page.paths[1] === path)
  return template
    .replace('lang="es-AR"', lang ? 'lang="en"' : 'lang="es-AR"')
    .replace('<!--metadata-->', () => metadata(page, lang, site, path))
    .replace('<!--plain-->', () => plainPage(page, lang))
    .replace('<!--data-->', () => JSON.stringify({projects, pages, imageAlt, site}).replaceAll('<', '\\u003c'))
}
