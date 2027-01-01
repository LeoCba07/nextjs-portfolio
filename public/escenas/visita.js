'use strict';
(()=>{
// Keep the complete text version if the separate scene data failed to load.
if (typeof A === 'undefined' || typeof MINI === 'undefined' || typeof OUTLINES === 'undefined') return
const greetings = ["<svg viewBox=\"0 1 46 10\" class=\"welcome\" aria-hidden=\"true\"><path d=\"M0 2h1v1h-1zM1 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM0 3h1v1h-1zM4 3h1v1h-1zM0 4h1v1h-1zM4 4h1v1h-1zM0 5h1v1h-1zM1 5h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM0 6h1v1h-1zM4 6h1v1h-1zM0 7h1v1h-1zM4 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM6 2h1v1h-1zM6 4h1v1h-1zM6 5h1v1h-1zM6 6h1v1h-1zM6 7h1v1h-1zM6 8h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM8 5h1v1h-1zM11 5h1v1h-1zM8 6h1v1h-1zM9 6h1v1h-1zM10 6h1v1h-1zM11 6h1v1h-1zM8 7h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM15 4h1v1h-1zM13 5h1v1h-1zM16 5h1v1h-1zM13 6h1v1h-1zM16 6h1v1h-1zM13 7h1v1h-1zM16 7h1v1h-1zM13 8h1v1h-1zM16 8h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM18 5h1v1h-1zM22 5h1v1h-1zM19 6h1v1h-1zM21 6h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM20 8h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM24 5h1v1h-1zM27 5h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM24 7h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM27 8h1v1h-1zM29 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM29 5h1v1h-1zM32 5h1v1h-1zM29 6h1v1h-1zM32 6h1v1h-1zM29 7h1v1h-1zM32 7h1v1h-1zM29 8h1v1h-1zM32 8h1v1h-1zM34 2h1v1h-1zM34 4h1v1h-1zM34 5h1v1h-1zM34 6h1v1h-1zM34 7h1v1h-1zM34 8h1v1h-1zM39 2h1v1h-1zM39 3h1v1h-1zM37 4h1v1h-1zM38 4h1v1h-1zM39 4h1v1h-1zM36 5h1v1h-1zM39 5h1v1h-1zM36 6h1v1h-1zM39 6h1v1h-1zM36 7h1v1h-1zM39 7h1v1h-1zM37 8h1v1h-1zM38 8h1v1h-1zM39 8h1v1h-1zM42 4h1v1h-1zM43 4h1v1h-1zM41 5h1v1h-1zM44 5h1v1h-1zM41 6h1v1h-1zM44 6h1v1h-1zM41 7h1v1h-1zM44 7h1v1h-1zM42 8h1v1h-1zM43 8h1v1h-1z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\".18\"/></svg>","<svg viewBox=\"0 1 34 10\" class=\"welcome\" aria-hidden=\"true\"><path d=\"M0 2h1v1h-1zM4 2h1v1h-1zM0 3h1v1h-1zM4 3h1v1h-1zM0 4h1v1h-1zM4 4h1v1h-1zM0 5h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM0 6h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM0 7h1v1h-1zM1 7h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM9 6h1v1h-1zM6 7h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM11 2h1v1h-1zM11 3h1v1h-1zM11 4h1v1h-1zM11 5h1v1h-1zM11 6h1v1h-1zM11 7h1v1h-1zM12 8h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM14 5h1v1h-1zM14 6h1v1h-1zM14 7h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM19 6h1v1h-1zM22 6h1v1h-1zM19 7h1v1h-1zM22 7h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM24 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM24 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM30 5h1v1h-1zM33 5h1v1h-1zM30 6h1v1h-1zM31 6h1v1h-1zM32 6h1v1h-1zM33 6h1v1h-1zM30 7h1v1h-1zM31 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\".18\"/></svg>"];
const places = [
  {
    id: 'sobre-mi',
    title: ['Sobre mí', 'About me'],
    place: ['Estación de servicio YPF', 'YPF gas station'],
    city: ['Argentina', 'Argentina'],
    key: 'yp1',
    // Keep the street view on the cover. At rest the rear till is clear of the fascia.
    angle: 40,
    coverTurn: 8,
    // The tracks are off the model. The end of the shift starts at the exit arrow.
    // Coffee sits in the rear till beside the keyboard (forecourt.ts, CUP).
    pins: [[.52694011, .80154262, .04, 'tren'], [.57786122, .51656958, 1.436, 'cajan']],
    noteTitle: ['El fin del turno', 'End of my shift'],
    memory: [
      'El tren de la mañana me avisaba que ya terminaba mi turno.',
      'The morning train meant my shift was almost over.',
    ],
  },
  {
    id: 'proyectos',
    title: ['Proyectos', 'Projects'],
    place: 'Café Med',
    city: ['Tokio', 'Tokyo'],
    key: 'm3',
    angle: 2,
    // Midpoint of the curved counter and laptop on glass-tables-3.
    pins: [[.44142786, .55004048, 1.1, 'medb'], [.72272915, .64160726, 1, 'keys']],
    noteTitle: ['Mi lado de la barra', 'My side of the bar'],
    memory: [
      'A veces me tocaba la barra. Atendía las mesas del desayuno buffet en Café Med y, en plena hora pico de la cena, cruzaba al restaurante para emplatar o recibir a la gente.',
      'Some days I worked the bar. I waited tables at Café Med’s breakfast buffet, then headed over to the restaurant to plate dishes or greet guests during the dinner rush.',
    ],
  },
  {
    id: 'experiencia',
    title: ['Experiencia', 'Experience'],
    place: 'Hotel Locus',
    city: ['Miyakojima', 'Miyakojima'],
    key: 'l1',
    // The desk-facing side of the map pillar and the bell are both visible from the terrace.
    angle: 10,
    // Counter bell (21.70, 1.117, −0.35) and map on the road-side pillar.
    pins: [[.5976811, .3023674, 1.117, 'lobby'], [.43035, .26524, 1.45, 'island']],
    noteTitle: ['En recepción', 'At the front desk'],
    memory: [
      'Era el único extranjero de la empresa. Por eso solía atender a los huéspedes que venían de otros países y me encargaba de los pedidos de conserjería.',
      'I was the only person at the company from outside Japan, so I usually looked after international guests and handled concierge requests.',
    ],
  },
  {
    id: 'educacion',
    title: ['Educación', 'Education'],
    place: 'Yukishio Steak',
    city: ['Miyakojima', 'Miyakojima'],
    key: 'y1',
    angle: 16,
    // Left glass pane of the double doors, clear of the porch column.
    pins: [[.36, .353, .96, 'teppan'], [.69655, .65685, .48, 'entrada']],
    noteTitle: ['En los descansos', 'On my breaks'],
    memory: [
      'Tenía dos horas entre turnos y volver a casa en bici me llevaba 45 minutos en subida. Me quedaba acá con la compu, estudiando japonés y programación.',
      'I had two hours between shifts and a 45-minute uphill bike ride home. I’d stay here with my laptop and study Japanese and programming.',
    ],
  },
  {
    id: 'hobbies',
    title: ['Hobbies', 'Hobbies'],
    place: ['Mi escritorio', 'My desk'],
    city: ['Argentina', 'Argentina'],
    key: 'me1',
    pins: [
      [.385660,.476561,.884, 'pad'],
      [.769608,.581578,.721, 'insects'],
      [.627580,.698408,.36, 'books'],
      [.740379,.307696,1.742, 'album'],
      [.651454,.578495,.846, 'straps'],
      [.546811,.383344,1.248,'monitor'],
      [.583549,.515077,1.011,'mate'],
    ],
  },
  {
    id: 'contacto',
    title: ['Contacto', 'Contact'],
    place: 'Hyatt Centric Ginza',
    city: ['Tokio', 'Tokyo'],
    key: 'h9',
    angle: 8,
    coverTurn: -11,
    // The laptop, street-side bike and red bench across from the desk.
    pins: [[.423562,.392755,1.17,'recep1'],[.47988,.76109,.64,'bikes'],[.620253,.688845,.48,'aibo']],
    noteTitle: ['El bell desk', 'The bell desk'],
    memory: [
      'Todavía me acuerdo del aroma a hierba limón, pimienta negra y miel. Había arte en cada rincón. Acá hice amigos para toda la vida. Con ellos aprendí cuánto trabajo en equipo hay detrás de un servicio impecable.',
      'I can still smell the lemongrass, black pepper and honey. There was art around every corner. I made lifelong friends here. They taught me how much teamwork goes into making great service look effortless.',
    ],
  },
]
const closeUps = {
  cajan: {
    noteTitle: ['El primer café', 'Morning coffee'],
    memory: [
      'A la mañana les preparaba café a los que salían para el campo.',
      'I made coffee for farmers on their way to the fields.',
    ],
  },
  keys: {
    noteTitle: ['Las mesas', 'Window seats'],
    memory: [
      'Lo que más recuerdo de Café Med es el sonido de los teclados. Veía a la gente trabajar desde ahí y pensaba «algún día voy a tener esa flexibilidad».',
      'What I remember most about Café Med is the sound of typing. I’d watch people working remotely from their tables and think, “Someday I’ll have that kind of flexibility.”',
    ],
  },
  island: {
    noteTitle: ['Miyakojima', 'Miyakojima'],
    memory: [
      'Viví un año en Miyakojima. Unas 55.000 personas viven entre todas sus islas. La principal se cruza en auto en 45 minutos y, para mí, tiene las playas más lindas de Japón.',
      'I lived in Miyakojima for a year. About 55,000 people live across these islands. You can drive across the main one in 45 minutes. I still think it has the best beaches in Japan.',
    ],
  },
  entrada: {
    noteTitle: ['Omotenashi', 'Omotenashi'],
    memory: [
      'Mi primer trabajo en una empresa 100 % japonesa fue en una isla remota. Tuve que adaptarme rápido. Ahí aprendí lo que es el omotenashi, anticiparte a lo que necesita un cliente antes de que te lo pida.',
      'My first job at an entirely Japanese company was on a remote island. I had to adapt fast. This is where I learned about omotenashi, the art of anticipating what a guest needs before they ask.',
    ],
  },
  bikes: {
    noteTitle: ['Las bicis', 'Bicycles'],
    memory: [
      'Me quedé con ganas de dar una vuelta por Ginza en una de estas bicis. Todavía la tengo pendiente.',
      'I still want to take one of these bikes for a spin around Ginza.',
    ],
  },
  aibo: {
    noteTitle: ['El lobby', 'The lobby'],
    memory: [
      'El lobby estaba en el cuarto piso. Ahí, aibo, el perro robot del hotel, recibía a todos los huéspedes con una sonrisa.',
      'The lobby was on the fourth floor. That’s where aibo, the hotel’s robot dog, greeted every guest with a smile.',
    ],
  },
}
const links = {
  github: 'https://github.com/LeoCba07',
  linkedin: 'https://linkedin.com/in/leandro-trabucco',
  email: 'leandrotrabucco@gmail.com',
  jlrt: 'https://jlrt-software.com.ar',
  nihongo: 'https://github.com/LeoCba07/Nihongo-Hero',
}
const {projects, pages, site, imageAlt} = JSON.parse(document.getElementById('portfolioData').textContent)
const slugs = projects.map(p => p.slug)
const byKey = new Map(pages.map(p => [p.key, p]))
const byPath = new Map(pages.flatMap(p => p.paths.map(path => [path, p])))
document.getElementById('plain').remove()
function companyRole() {
  return '<a class="roleLink" href="' + address(2, -1, 1) + '">JLRT Software</a>'
}
function headshot() {
  return '<span class="printPhoto" aria-hidden="true"><i>'+img('leo')+'</i></span>'
}
// Keep the tools attached to their projects, with the same stacks as the main portfolio.
const toolsByProject = [
  ['React Native','TypeScript','Expo','Supabase','Mapbox'],
  ['Next.js','TypeScript','Tailwind CSS','Sanity','Playwright'],
  ['Next.js','TypeScript','Tailwind CSS','Supabase','PostgreSQL'],
  ['Electron','React','TypeScript','SQLite','Supabase'],
]
function techLine(names) {
  const special = {'React Native':'react','Google Analytics':'google'}
  return '<ul class="stack" aria-label="'+t('Tecnologías','Tech stack')+'">'+names.map((name,index)=>{
    const key=special[name]||name.toLowerCase().replace(/[ .]/g,'')
    return '<li data-tool="'+key+'" style="--order:'+index+'"><i>'+img('tech'+key)+'</i><span>'+name+'</span></li>'
  }).join('')+'</ul>'
}
function toolName(key,name) {
  return '<span class="toolName">'+img('tech'+key,'',key)+name+'</span>'
}
function profile() {
  const example = (id, label) =>
    '<a class="shopCase" data-case="'+id+'" href="'+address(1,id)+'" aria-label="'+
    label+' · '+t('Ver ','View ')+projects[id].title+'">'+label+'</a>'
  return (
    '<div class="portrait">' +
    headshot() +
    '<div><h3>'+t('¡Hola! Soy Leo.', 'Hey! I’m Leo.')+'</h3><span class="homeTown">'+
    t('Vivo en Oncativo, Córdoba, Argentina','Based in Oncativo, Córdoba, Argentina')+
    img('ar','','homeFlag')+'</span></div></div>'+
    para(t(
      'Soy desarrollador full stack y especialista en QA en Communities.Tech. Después de cuatro años en Japón volví a Argentina y cofundé '+companyRole()+'. Hacemos software para '+example(2,'talleres mecánicos')+' y '+example(3,'comercios')+' de la zona.',
      'I’m a full-stack developer and QA specialist at Communities.Tech. After four years in Japan, I moved back to Argentina and co-founded '+companyRole()+'. We build software for '+example(2,'auto repair shops')+' and '+example(3,'stores')+' in our region.'
    ))+
    para(t(
      'Mi socio y yo también somos clientes de varios de esos negocios. Me gusta poder ver cómo funciona lo que hacemos de los dos lados del mostrador.',
      'My co-founder and I are customers at some of those businesses, too. I like getting to see our work from both sides of the counter.'
    ))+
    para(t(
      'Lo que más disfruto es resolver problemas. Para mí, el código es un medio para eso.',
      'I genuinely enjoy solving problems. For me, code is a means to an end.'
    ))+
    '<div class="daily">'+
      techLine(['TypeScript','React','Next.js','PostgreSQL','Playwright','Postman'])+
      '<p class="workflow">'+t('Trabajo en ', 'I work in ')+toolName('vscode','VS Code')+
        t('. Uso ', ' and use ')+toolName('codex','Codex')+t(' y ',' and ')+toolName('claudecode','Claude Code')+
        t(' a diario.', ' every day.')+'</p>'+
    '</div>'+
    '<p class="spoken">' +
    ic('Languages') +
    t(
      'Español nativo · Inglés C2 · Portugués B1 · Japonés N3',
      'Spanish (native) · English C2 · Portuguese B1 · Japanese N3',
    ) +
    '</p>'
  )
}
function experience() {
  return (
    job(
      'ct',
      'Communities.Tech',
      t('QA Specialist y desarrollador full stack', 'QA Specialist & full-stack developer'),
      t('Nov 2026 – hoy · Texas, EE. UU. (remoto desde Argentina)', 'Nov 2026 – present · Texas, USA (remote from Argentina)'),
      t(
        'Soy el único QA del equipo de producto. Pruebo cada cambio en la plataforma de contratación y liquidación de sueldos en un entorno propio. Recorro los flujos completos, pruebo las API con Postman y verifico los datos con SQL.',
        'I’m the only QA specialist on the product team. I test each change to our staffing and payroll platform in its own environment. I run end-to-end regression tests, check APIs in Postman and verify the data with SQL.',
      ) +
        '</p><p>' +
        t(
          'También desarrollo las pantallas y la lógica del servidor de un producto nuevo.',
          'I also build the interface and server-side logic for a new product.',
        ),
    ) +
    job(
      'jlrt',
      link(links.jlrt,'JLRT Software'),
      t('Cofundador y desarrollador', 'Co-founder & developer'),
      t('Abr 2026 – hoy · Córdoba, Argentina', 'Apr 2026 – present · Córdoba, Argentina'),
      t(
        'Fundamos JLRT para que los comercios de la zona puedan dejar atrás sistemas que les quedaron chicos sin perder años de información.',
        'We started JLRT after watching local businesses work around software they’d outgrown. We want them to be able to switch systems without losing years of records.'
      ) +
      '</p><p>'+t(
        'Diseñamos cada sistema con quienes lo usan. Desarrollo las interfaces en React y TypeScript, la lógica de negocio en PostgreSQL y la sincronización de las cajas que operan sin conexión.',
        'We design the software with the people who use it. I work on the interfaces in React and TypeScript, business logic in PostgreSQL and offline sync for cash registers.'
      ) +
        '<span class="joblinks">' +
        [2, 3, 1]
          .map(
            (i) =>
              '<a href="' +
              address(1, i) +
              '" data-case="' +
              i +
              '">' +
              logo('logo' + i) +
              projects[i].title +
              ic('ArrowRight') +
              '</a>',
          )
          .join('') +
        '</span>',
    ) +
    '<section class="job past"><div>' + logo('hyatt', 'Hyatt') +
    '<div><h3>Hyatt Centric Ginza</h3><small>' +
    jobDetails(t('Oct 2024 – oct 2025 · Tokio, Japón','Oct 2024 – Oct 2025 · Tokyo, Japan')) +
    '</small></div></div><strong>Front Office Host</strong>' +
    para(t(
      'En recepción atendía en japonés e inglés. Usaba OPERA PMS para el check-in y el check-out, y cuando algo fallaba en el sistema, mis compañeros me llamaban para darles una mano.',
      'I checked guests in and out using OPERA PMS and handled requests in Japanese and English. My teammates also came to me when they ran into trouble with the system.',
    )) +
    '<div class="earlier"><h3>' + t('Hotelería y gastronomía en Japón','Hospitality in Japan') +
    '</h3><small><span class="period">2022 – 2024</span></small></div>' +
    para(t(
      'En Tokio atendía a los socios del Tokyo American Club en dos de sus restaurantes. Después me mudé a Miyakojima, en Okinawa. Ahí trabajé en la recepción del Hotel Locus y en Yukishio Steak, donde recibía a los clientes y cerraba la caja.',
      'I served members at two restaurants in the Tokyo American Club. On Miyakojima, Okinawa, I worked the front desk at Hotel Locus and handled guest seating and end-of-day cash reconciliation at Yukishio Steak.',
    )) +
    '<div class="marks">' + previousEmployers() +
    '</div>' +
    '<a class="stationShift" href="' + address(0) + t('/explorar','/explore') + '" title="' +
    t('Explorar la estación', 'Explore the gas station') + '">' +
    '<span class="ypfMark"><img src="/escenas/a/ypf.svg" alt=""></span>' +
    '<div><h3>YPF · Oncativo, Argentina</h3><small>' +
    jobDetails(t('Abr – oct 2021 · Contrato', 'Apr – Oct 2021 · Contract')) +
    '</small></div>' + ic('ArrowRight') + '</a>' +
    '<strong>' + t('Encargado de turno', 'Shift Leader') + '</strong>' +
    para(t(
      'Coordinaba el turno, manejaba la caja y atendía a los clientes en hora pico. De paso, me volví inmune al olor a nafta.',
      'I led shifts, ran the register and served customers through the rush. Somewhere along the way, I became immune to the smell of gasoline.',
    )) + '</section>'
  )
}
function education() {
  return (
    job(
      'utn',
      link('https://www.frc.utn.edu.ar/carreras/tecnicatura-universitaria-en-programacion/', 'UTN'),
      t('Tecnicatura Universitaria en Programación', 'University degree in programming'),
      t('May 2026 – hoy · Argentina', 'May 2026 – present · Argentina'),
      t(
        'Estudio en la Universidad Tecnológica Nacional mientras trabajo. La carrera dura dos años y tiene 1.375 horas de programación, bases de datos, arquitectura de computadoras, sistemas operativos y estadística.',
        'I’m studying at Argentina’s Universidad Tecnológica Nacional alongside work. The two-year, 1,375-hour program covers programming, databases, computer architecture, operating systems and statistics.',
      ),
    ) +
    job(
      'wagon',
      link('https://www.lewagon.com/tokyo',t('Le Wagon Tokio', 'Le Wagon Tokyo')),
      t('Desarrollo de software con IA', 'AI software development'),
      t('Oct – dic 2025 · Japón', 'Oct – Dec 2025 · Japan'),
      t(
        'Durante nueve semanas trabajé con Ruby on Rails, JavaScript, SQL y APIs. Para el proyecto final, entre cuatro armamos ',
        'Nine weeks of Ruby on Rails, JavaScript, SQL and APIs. In the final two weeks, four of us built ',
      ) +
        link(links.nihongo, 'Nihongo Hero') +
        t(
          ', una app para aprender japonés desde el celu.',
          ', a web app for learning Japanese on your phone.',
        ) +
        '<span class="alumniStory">'+link('https://blog.lewagon.com/graduate-stories/tokyo-alumni-projects/',
          t('Mi entrevista sobre Jidou Navi en Le Wagon','My Jidou Navi interview on the Le Wagon blog'))+'</span>',
    )
  )
}
function contact() {
  const project = contactOrigin()
  const subject = project ? '?subject=' + encodeURIComponent(t('Consulta sobre ', 'Question about ') + project.title) : ''
  return (
    '<div class="contact"><div class="calling">'+headshot()+
    '<div><h3>Leandro Trabucco</h3><small>'+img('ar','','homeFlag')+' Oncativo, Argentina · UTC−3</small>'+
    '<span class="available">'+t('Abierto a propuestas remotas','Open to remote work')+'</span>'+
    '<span class="workFocus">'+t('Desarrollo full stack · Automatización de pruebas','Full-stack development · QA automation')+'</span></div></div>'+
    '<p class="invitation">'+(project ? tr(project.inquiry) : t('¿Querés que trabajemos juntos? Escribime y contame qué estás armando o qué perfil buscás.',
      'Have a project in mind or a role you think I’d be a good fit for? Send me a note.'))+'</p>'+
    '<div class="mail">' +
    link('mailto:' + links.email + subject, ic('Mail') + '<span>' + links.email.replace('@','<wbr>@') + '</span>', false) +
    btn('copy', 'Copy', t('Copiar correo', 'Copy email')) +
    '</div>' +
    '<div class="contactProfiles">'+
      link(links.github,ic('Github')+'<span>GitHub</span>')+
      link(links.linkedin,ic('Linkedin')+'<span>LinkedIn</span>')+
      link(links.jlrt,logo('jlrt')+'<span>JLRT Software</span>')+
    '</div><div class="downloads">'+
    cv('es', 'Currículum · ES') +
    cv('en', 'Résumé · EN') +
    '</div></div>'
  )
}

const shelf = [
  {
    "title": [
      "Hábitos atómicos",
      "Atomic Habits"
    ],
    "by": "James Clear",
    "cover": 15770952,
    "now": true
  },
  {
    "title": [
      "Tokio blues",
      "Norwegian Wood"
    ],
    "by": "Haruki Murakami",
    "cover": 6391163,
    "now": false
  },
  {
    "title": [
      "Ikigai",
      "Ikigai"
    ],
    "by": "Héctor García, Francesc Miralles",
    "cover": 15777689,
    "now": false
  },
  {
    "title": [
      "El temor de un hombre sabio",
      "The Wise Man’s Fear"
    ],
    "by": "Patrick Rothfuss",
    "cover": 12518396,
    "now": false
  },
  {
    "title": [
      "Cómo ganar amigos e influir sobre las personas",
      "How to Win Friends and Influence People"
    ],
    "by": "Dale Carnegie",
    "cover": 13112610,
    "next": true
  },
  {
    "title": [
      "Kafka en la orilla",
      "Kafka on the Shore"
    ],
    "by": "Haruki Murakami",
    "cover": 15259162,
    "next": true
  },
  {
    "title": [
      "Meditaciones",
      "Meditations"
    ],
    "by": [
      "Marco Aurelio",
      "Marcus Aurelius"
    ],
    "cover": 14831466,
    "next": true
  }
]

const machineData = [{"key":"insects","area":["Takadanobaba, Tokio","Takadanobaba, Tokyo"],"title":["Grillos comestibles","Edible crickets"]},{"key":"machine3456","area":["Tochigi","Tochigi"],"title":["Papel para origami","Origami paper"]},{"key":"machine3647","area":["Shibuya, Tokio","Shibuya, Tokyo"],"title":["Bananas frescas","Fresh bananas"]},{"key":"machine3630","area":["Yamatokoriyama, Nara","Yamatokoriyama, Nara"],"title":["Peces dorados","Goldfish"]},{"key":"machine3426","area":["Asakusa, Tokio","Asakusa, Tokyo"],"title":["Masa de arroz para modelar","Rice clay craft kits"]},{"key":"machine3654","area":["Kōnosu, Saitama","Kōnosu, Saitama"],"title":["Torta chiffon","Chiffon cake"]},{"key":"machine3454","area":["Edogawa, Tokio","Edogawa, Tokyo"],"title":["Curry de distintas regiones","Regional Japanese curries"]},{"key":"machine3765","area":["Chōfu, Tokio","Chōfu, Tokyo"],"title":["Fideos soba frescos","Fresh soba noodles"]}];

const profileLinks = {steam:'https://steamcommunity.com/id/leocba'}
function machineLine(){
  return '<div class="machineLine"><time datetime="2026-07">' +
    t('Lanzamiento · julio de 2026', 'Launched July 2026') + '</time></div>'
}
const training = { kg: 100, sets: 3, reps: 6, km: 10, seconds: 63 * 60 }
function workouts() {
  const { kg, sets, reps, km, seconds } = training
  const fmt = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
  return (
    '<dl class="workouts"><div><dt>' +
    t('Press de banca', 'Bench press') +
    '</dt><dd><b>' +
    kg +
    ' kg</b><small>' +
    sets +
    t(' series de ', ' sets of ') +
    reps +
    t(' repeticiones', ' reps') +
    '</small></dd></div><div><dt>' +
    km +
    ' km</dt><dd><b>' +
    fmt(Math.floor(seconds / 60)) + ':' + String(seconds % 60).padStart(2,'0') +
    '</b><small>' +
    fmt(Math.round(seconds / km)) +
    ' min/km</small></dd></div></dl>'
  )
}
function book(b) {
  const cover = '<span class="cover">'+img('cover'+b.cover)+'</span>'
  return '<li class="'+(b.now?'current':'favorite')+'"><div class="bookFace">'+
    cover+'<span class="bookTitle">'+
    (b.now?'<em>'+t('Leyendo ahora','Reading now')+'</em>':'')+
    '<strong>'+tr(b.title)+'</strong><small>'+tr(b.by)+'</small></span></div></li>'
}
let nextShelf = false
function bookChoices() {
  return shelf.filter(b=>!b.now && Boolean(b.next)===nextShelf).map(book).join('')
}
function openShelf() {
  const tabs = [t('Favoritos','Favorites'),t('Por leer','Up next')]
  return '<ul class="volumes">'+book(shelf.find(b=>b.now))+
    '<li class="shelfLabel"><div class="shelfSwitcher" role="group" aria-label="'+t('Estante','Shelf')+'">'+
    tabs.map((name,i)=>'<button data-shelf="'+i+'" aria-pressed="'+(!!i===nextShelf)+'">'+name+'</button>').join('')+
    '</div></li>'+bookChoices()+'</ul>'
}
function changeShelf(i){
  if (nextShelf===Boolean(+i)) return
  nextShelf=Boolean(+i)
  const shelfList=noteBox.querySelector('.volumes')
  shelfList.querySelectorAll('[data-shelf]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.shelf===i))
  shelfList.querySelectorAll('.favorite').forEach(el=>el.remove())
  shelfList.insertAdjacentHTML('beforeend',bookChoices())
  announce(shelfList.querySelectorAll('.favorite strong').length+' '+t('libros','books')+' · '+
    [...shelfList.querySelectorAll('.favorite strong')].map(el=>el.textContent).join(', '))
}
function workoutsDetail(){
  const tally = Array.from({length:training.sets},()=>'<span>'+'<i></i>'.repeat(training.reps)+'</span>').join('')
  return workouts().replace(/<small>/, '<span class="tally" aria-hidden="true">'+tally+'</span><small>')
    .replace(/<small>([^<]*min\/km)/, '<span class="track" aria-hidden="true">'+'<i></i>'.repeat(training.km)+'</span><small>$1')
}
function profileLoading(kind){
  const github=kind==='github'
  const message=github?t('Cargando contribuciones…','Loading contributions…'):t('Cargando juegos…','Loading games…')
  const shapes=github
    ? '<span class="heat waitGrid">'+Array.from({length:98},(_,n)=>
        '<i style="--tick:'+(Math.floor(n/7)+Math.abs(n%7-3))+'"></i>').join('')+'</span>'
    : ('<span class="waitGame"><span class="gameFrame">'+ic('Gamepad2')+'</span></span>').repeat(3)
  return '<span class="waitLabel">'+message+'</span><div aria-hidden="true">'+shapes+'</div>'
}
function profileView(kind){
  // Keep the profile under the visitor's finger when the response arrives.
  const account=kind==='steam'?link(profileLinks.steam, t('Agregame en Steam','Add me on Steam')):
    link(links.github,ic('Github')+t('Seguime en GitHub','Follow me on GitHub'))
  return '<div class="profileView" data-account="'+kind+'">'+account+'<div class="activity"></div><div class="profileWait" role="status"></div></div>'
}
// Never interpolate a name from a remote profile as markup.
function printProfile(box,kind,data,previous) {
  const el=(tag,txt,cls)=>{
    const node=document.createElement(tag)
    if(txt!=null)node.textContent=txt
    if(cls)node.className=cls
    return node
  }
  const fragment=document.createDocumentFragment()
  const externalImg=(src,cls)=>{
    const image=el('img',null,cls)
    image.alt=''
    image.referrerPolicy='no-referrer'
    image.addEventListener('error',()=>{image.hidden=true})
    image.addEventListener('load',()=>{image.hidden=false})
    image.src=src
    return image
  }
  if(kind==='github') {
    const {days,contributions,commit,unavailable}=data
    const profile=box.previousElementSibling
    const oldChart=profile.querySelector('.calendarChart')
    // A commit can change without a change to the calendar. Avoid replacing
    // ninety cells and restarting the reveal while the visitor reads it.
    if(!days?.length){
      oldChart?.remove()
      profile.removeAttribute('aria-describedby')
      if(unavailable==='calendar')
        fragment.append(el('small',t('Contribuciones no disponibles','Contributions unavailable'),'overline'))
    }else if(!oldChart || previous?.contributions!==contributions || JSON.stringify(previous?.days)!==JSON.stringify(days)){
      const locale=t('es-AR','en-US')
      const format=new Intl.DateTimeFormat(locale,{day:'numeric',month:'short',timeZone:'UTC'})
      const label=date=>format.format(new Date(date+'T12:00Z'))
      const chart=el('span',null,'calendarChart')
      chart.id='contributionDates'
      chart.append(el('strong',contributions.toLocaleString(locale)+t(' contribuciones',' contributions'),'feature'),
        el('small',t('En los últimos 3 meses','In the last 3 months'),'overline'))
      const graph=el('span',null,'heat')
      graph.setAttribute('aria-hidden','true')
      const firstDay=new Date(days[0][0]+'T12:00Z').getUTCDay()
      graph.style.setProperty('--weeks',Math.ceil((firstDay+days.length)/7))
      for(const [i,[date,n,count]] of days.entries()) {
        const tile=el('i',null,'tone'+n)
        if(i===0)tile.style.gridRowStart=firstDay+1
        tile.title=label(date)+' · '+count
        graph.append(tile)
      }
      const range=el('span',null,'calendarDates')
      range.append(el('span',label(days[0][0])),el('span',label(days.at(-1)[0])))
      chart.append(graph,range)
      if(oldChart)oldChart.replaceWith(chart)
      else profile.append(chart)
      profile.setAttribute('aria-describedby',chart.id)
    }
    if(commit){
      const line=el('a',null,'lastPush')
      line.href=commit.url
      line.target='_blank'
      line.rel='noopener noreferrer'
      const meta=el('small',t('Último commit público','Latest public commit'))
      meta.append(el('span',commit.repo.split('/').at(-1)),el('b','+'+commit.additions,'added'),el('b','−'+commit.deletions,'removed'))
      const aside=el('em',t('Espero que no introduzca ningún bug','Hopefully this doesn’t introduce any bugs'),'commitAside')
      aside.setAttribute('aria-hidden','true')
      line.append(meta,el('span',commit.title),aside)
      fragment.append(line)
    }else if(unavailable==='commit'){
      fragment.append(el('small',t('Último commit público no disponible','Latest public commit unavailable'),'overline'))
    }
  } else {
    const identity=el('a',null,'steamIdentity')
    const invite=t('Agregame en Steam','Add me on Steam')
    identity.href=profileLinks.steam
    identity.target='_blank'
    identity.rel='noopener noreferrer'
    if(data.avatar)identity.append(externalImg(data.avatar,'avatar'))
    const account=el('strong','leocba')
    const cta=el('small',invite)
    cta.insertAdjacentHTML('beforeend',ic('ArrowUpRight'))
    const user=el('span')
    user.append(account,cta)
    identity.append(user)
    if(data.logo)identity.append(externalImg(data.logo,'steamLogo'))
    fragment.append(identity)
    const number=value=>{
      const n=Number(String(value).replaceAll(',',''))
      return Number.isFinite(n)?n.toLocaleString(t('es-AR','en-US')):value
    }
    const addGame=(g,main)=>{
      const line=el('div',null,'playedGame'+(main?' mainGame':''))
      if(g.image){
        const art=el('div',null,'gameFrame')
        art.append(externalImg(g.image,'gameArtwork'))
        line.append(art)
      }
      const word=el('span',g.name)
      if(main && g.achievements)word.append(el('small',number(g.achievements)+t(' logros',' achievements')))
      line.append(word,el('span',g.hours?number(g.hours)+' h':''))
      fragment.append(line)
    }
    if(data.name){
      fragment.append(el('small',t('Mi favorito en Steam','Featured favorite'),'overline'))
      addGame(data,true)
    }
    const other=data.recent.filter(g=>g.name!==data.name)
    if(other.length){
      fragment.append(el('small',t('Jugados recientemente · horas totales','Recently played · total hours'),'overline'))
      for(const g of other)addGame(g,false)
    }
  }
  box.replaceChildren(fragment)
  box.dataset.checked=data.checkedAt
}
// A desk object owns its UI and refresh timers. A visitor can switch
// objects while a single bounded request finishes for each provider.
const profileCache=new Map(), profileRequests=new Map(), retryAfter=new Map()
function requestProfile(kind){
  if(profileRequests.has(kind))return profileRequests.get(kind)
  if(retryAfter.get(kind)>Date.now())return Promise.reject(Error('Waiting to retry'))
  const lifetime=125000
  const controller=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),12000)
  const request=(async()=>{
    const response=await fetch('/api/'+kind,{signal:controller.signal,cache:'no-store'})
    if(!response.ok){
      const seconds=Number(response.headers.get('retry-after'))
      if(seconds>0 && Number.isFinite(seconds))retryAfter.set(kind,Date.now()+seconds*1000)
      throw Error()
    }
    retryAfter.delete(kind)
    const data=await response.json()
    // The visitor's clock can be minutes ahead of the server. Calculate
    // freshness in server time, then keep a local deadline for this tab.
    const now=Date.now()
    const server=Date.parse(response.headers.get('date'))
    const age=Math.max(0,Number(response.headers.get('age'))||0)*1000
    const observed=Number.isFinite(server) ? server+age : now
    const checked=Date.parse(data.checkedAt)
    let remaining=lifetime-Math.max(0,observed-checked)
    // Different responses can come from different server caches. Don't
    // roll activity back or extend its lifetime on a duplicate response.
    const current=profileCache.get(kind)
    if(current){
      // Keep a still-valid complete result when only half of GitHub replies.
      // Never renew its deadline from the partial response.
      if(data.unavailable && !current.data.unavailable && current.deadline>now){
        retryAfter.set(kind,Math.min(current.deadline,now+30000))
        throw Error('Partial update')
      }
      const prior=Date.parse(current.data.checkedAt)
      if(checked<prior)throw Error()
      if(checked===prior)remaining=Math.min(remaining,current.deadline-now)
    }
    if(!(remaining>0))throw Error()
    // A cached response may be nearly a minute old already.
    const delay=data.unavailable?30000:Math.max(30000,Math.min(61000,remaining-12000))
    const entry={data,deadline:now+remaining,refreshAt:now+delay}
    profileCache.set(kind,entry)
    return entry
  })().finally(()=>{
    clearTimeout(timeout)
    profileRequests.delete(kind)
  })
  profileRequests.set(kind,request)
  return request
}
function followProfile(box,kind) {
  if(!/^https?:$/.test(location.protocol))return
  let pending, lastContent, current, expires, refresh, hint
  const wait=box.nextElementSibling
  const stopWaiting=()=>{
    clearTimeout(hint)
    wait.replaceChildren()
    box.removeAttribute('aria-busy')
  }
  const showWaiting=()=>{
    clearTimeout(hint)
    hint=setTimeout(()=>{
      if(pending && !current && box.isConnected)wait.innerHTML=profileLoading(kind)
    },180)
  }
  const ctl=new AbortController()
  const fallback=box.previousElementSibling
  const status=document.createElement('small')
  status.className='connectionNote'
  status.setAttribute('role','status')
  status.hidden=true
  box.parentElement.append(status)
  const revealLink=link=>{
    const tall=link.offsetHeight>box.closest('.noteBody').clientHeight-8
    link.scrollIntoView({block:tall?'start':'nearest',inline:'nearest'})
  }
  if(kind==='github'){
    fallback.setAttribute('aria-label','LeoCba07 · GitHub')
    fallback.addEventListener('focus',()=>{
      if(fallback.matches(':focus-visible'))revealLink(fallback)
    },{signal:ctl.signal})
  }
  // A calendar can move the commit below the fold. Only follow an
  // already visible keyboard focus when the content changes.
  const keepFocus=()=>{
    const from=document.activeElement
    if(from!==fallback && !box.contains(from))return
    const r=from.getBoundingClientRect()
    const bounds=box.closest('.noteBody').getBoundingClientRect()
    const visible=from.matches(':focus-visible') &&
      r.top<Math.min(innerHeight,bounds.bottom) && r.bottom>Math.max(0,bounds.top)
    return ()=>{
      const link=from===fallback && kind==='github' ? fallback : box.querySelector('a')||fallback
      if(link!==document.activeElement)link.focus({preventScroll:true})
      if(visible)revealLink(link)
    }
  }
  const render=entry=>{
    const {data}=entry
    const {checkedAt,...content}=data
    const stamp=JSON.stringify(content)
    if(stamp!==lastContent){
      const restore=keepFocus()
      printProfile(box,kind,data,current?.data)
      lastContent=stamp
      restore?.()
    } else {
      box.dataset.checked=checkedAt
      // Only retry failed artwork. An unchanged refresh keeps focus and the
      // successful images even when a CDN was temporarily unavailable.
      for(const image of box.querySelectorAll('img[hidden]')) if(image.complete)image.src=image.src
    }
    current=entry
    armExpiry()
  }
  const discard=(failed=false)=>{
    clearTimeout(expires)
    status.hidden=!failed
    if(failed)status.textContent=t('No se pudo actualizar el perfil.','Couldn’t refresh this profile.')
    const restore=keepFocus()
    if(profileCache.get(kind)===current)profileCache.delete(kind)
    lastContent=current=undefined
    box.replaceChildren()
    fallback.querySelector('.calendarChart')?.remove()
    fallback.removeAttribute('aria-describedby')
    delete box.dataset.checked
    if(pending && !failed)showWaiting()
    restore?.()
  }
  // A slow refresh must not extend the previous response's lifetime.
  // Use the same deadline after changing languages and after tab suspension.
  const armExpiry=()=>{
    clearTimeout(expires)
    if(!current)return
    const remaining=current.deadline-Date.now()
    if(remaining<=0)discard(!pending)
    else expires=setTimeout(()=>discard(!pending),remaining)
  }
  const cached=profileCache.get(kind)
  if(cached?.deadline>Date.now())render(cached)
  else profileCache.delete(kind)
  const cancel=()=>{
    clearTimeout(refresh)
    pending=null
    stopWaiting()
  }
  const update=async()=>{
    if(document.hidden || pending || !box.isConnected)return
    clearTimeout(refresh)
    const request=pending=requestProfile(kind)
    if(!current){status.hidden=true;showWaiting()}
    let delay=61000
    box.setAttribute('aria-busy','true')
    armExpiry()
    try{
      const entry=await request
      if(!box.isConnected || request!==pending)return
      delay=Math.max(0,entry.refreshAt-Date.now())
      render(entry)
      status.hidden=true
    }catch{
      if(request!==pending)return
      if(retryAfter.get(kind)>Date.now())delay=retryAfter.get(kind)-Date.now()
      if(current && current.deadline>Date.now()){
        const checked=Date.parse(current.data.checkedAt)
        current.refreshAt=0
        const when=new Date(checked).toLocaleTimeString(t('es-AR','en-US'),{hour:'2-digit',minute:'2-digit'})
        status.hidden=false
        status.textContent=t('Sin actualizar desde las ','Last updated at ')+when
      } else discard(true)
    }finally{
      if(request===pending){
        stopWaiting()
        pending=null
        refresh=setTimeout(update,delay)
      }
    }
  }
  const resume=()=>{
    if(document.hidden || pending)return
    clearTimeout(refresh)
    const now=Date.now()
    const latest=profileCache.get(kind)
    if(latest && latest!==current && latest.deadline>now){
      render(latest)
      status.hidden=true
    }
    if(current && current.deadline>now && current.refreshAt>now)
      refresh=setTimeout(update,current.refreshAt-now)
    else update()
  }
  document.addEventListener('visibilitychange',()=>document.hidden?cancel():resume(),{signal:ctl.signal})
  window.addEventListener('pagehide',cancel,{signal:ctl.signal})
  window.addEventListener('pageshow',e=>{if(e.persisted)resume()},{signal:ctl.signal})
  window.addEventListener('online',update,{signal:ctl.signal})
  resume()
  return ()=>{cancel();clearTimeout(expires);ctl.abort()}
}
const brews = {
  yerba: [
    ['rosamonte', 'Tomo más mate del que debería. Si te tuviera que recomendar una yerba, sería <strong>Rosamonte Selección Especial</strong>. Siempre amargo.',
      'I drink more mate than I should. If I had to recommend one yerba, it’d be <strong>Rosamonte Selección Especial</strong>. Always without sugar.'],
    ['nobleza', '<strong>Nobleza Gaucha</strong>, otro clásico.', '<strong>Nobleza Gaucha</strong>. Another classic.'],
    ['barbacua', '<strong>La Merced Barbacuá</strong>. Cara, pero ese ahumado lo vale.',
      '<strong>La Merced Barbacuá</strong>. Pricey, but worth it for that smoky taste.'],
  ],
  coffee: [
    ['cincoHispanos', 'Si sos más del café, te recomiendo <strong>Cinco Hispanos</strong>. Acá en Argentina se consigue fácil. Me gusta amargo, fuerte y con poca acidez.',
      'If you’re more into coffee, I’d go with <strong>Cinco Hispanos</strong>. It’s easy to find here in Argentina. I like my coffee strong, bitter and low in acidity.'],
    ['pike', '<strong>Starbucks Pike Place</strong>. Tueste medio, con notas de cacao. Acá sale un poco más caro, pero me encantó.',
      '<strong>Starbucks Pike Place</strong>. Medium roast with a hint of cocoa. It costs a bit more here, but I loved it.'],
    ['lion', '<strong>Lion Coffee Original Roast</strong>, el del paquete rojo de Hawái. Suave y agradable, apenas dulce y casi sin amargor.',
      '<strong>Lion Coffee Original Roast</strong>, the red bag from Hawaii. Smooth and mellow, with a hint of sweetness and almost no bitterness.'],
  ],
}
const brewIndex = {yerba:0, coffee:0}
function drinks() {
  // The longest note sets the row height so a second tap still hits the pack.
  return Object.entries(brews).map(([kind,choices])=>{
    const label=kind==='yerba'?t('Cambiar de yerba','Try another yerba'):t('Cambiar de café','Try another coffee')
    const [pack,es,en]=choices[brewIndex[kind]]
    return '<div class="brew"><button type="button" data-brew="'+kind+'" aria-label="'+label+'">'+img(pack,'','brewIcon')+'</button>'+
      '<div class="brewCopy">'+choices.map(([,es,en])=>'<p aria-hidden="true">'+t(es,en)+'</p>').join('')+
      '<p aria-live="polite" aria-atomic="true">'+t(es,en)+'</p></div></div>'
  }).join('')
}
function changeBrew(button) {
  const kind=button.dataset.brew, choices=brews[kind]
  brewIndex[kind]=(brewIndex[kind]+1)%choices.length
  const [pack,es,en]=choices[brewIndex[kind]]
  const image=button.querySelector('img')
  image.getAnimations().forEach(a=>a.cancel())
  image.src=A[pack]
  button.nextElementSibling.querySelector('[aria-live]').innerHTML=t(es,en)
  if (!nominal.matches) image.animate([
    {transform:'scale(.84) rotate(-5deg)'},{transform:'scale(.96) rotate(2deg)'},{transform:'none'}
  ],{duration:245,easing:'ease-out'})
}
function music() {
  const bands = [['linkin-park.svg','Linkin Park'],['rata-blanca.png','Rata Blanca'],
    ['the-1975.svg','The 1975'],['radiohead.svg','Radiohead'],['one-ok-rock.svg','ONE OK ROCK'],
    ['rammstein.svg','Rammstein'],['slipknot.svg','Slipknot']]
  return '<div class="music"><div class="record">'+snapshot('album')+para(t(
    'Mi cumple de 10 fue literalmente de <strong>Green Day</strong>. Años después cumplí el sueño de verlos en vivo en Japón, apenas dos semanas después de ver a <strong>Linkin Park</strong>.',
    'My 10th birthday was literally <strong>Green Day</strong> themed. Years later, I fulfilled my dream of seeing them live in Japan, just two weeks after seeing <strong>Linkin Park</strong>.'
  ))+'</div><ul class="bands">'+bands.map(([file,name])=>'<li><img src="/escenas/a/'+file+'" alt="'+name+'"></li>').join('')+'</ul>'+
    para(t('También me gusta el techno. Igual, según lo que esté haciendo, escucho de todo.',
      'I’m into techno too. I’ll listen to just about anything depending on what I’m doing.'))+'</div>'
}
function weeklyTraining(){
  const push=t('Tocá varias veces','Keep tapping')
  return '<div class="weekly">'+para(t('Entreno con pesas cuatro días por semana, estoy tratando de agarrarle el gusto a correr y juego al fútbol una vez por semana. Soy tan competitivo que hasta me miro un videito de tácticas por YouTube antes de un fútbol 5 con amigos.',
    'I lift four days a week, play football once a week and I’m trying to get into running. I’m competitive enough to watch a tactics video on YouTube before a game of five-a-side with friends.'))+
    '</div><div class="pressSet">'+(repsDone===training.reps?personalBests():
      '<button type="button" data-press><span class="sr">'+t('Press de banca','Bench press')+' · '+training.kg+' kg. </span><span class="liftScene" aria-hidden="true">'+
      '<span class="liftFilm"></span><span class="weightTag">'+training.kg+' kg</span><span class="repStamp"></span></span>'+
      '<span class="liftControl"><b class="effort">'+push+'<span aria-hidden="true">'+push+'</span></b>'+
      '<span class="repCount" aria-live="polite" aria-atomic="true">'+repCount()+'</span></span></button>')+'</div>'
}
// Keep only earned reps when the visitor closes the note.
let repsDone=0
const effort=[3,3,4,4,5,5]
function repCount(){
  return '<strong>'+repsDone+'</strong> / '+training.reps+' <span class="grip" aria-hidden="true">'+
    '<i class="done"></i>'.repeat(repsDone)+'<i></i>'.repeat(training.reps-repsDone)+'</span>'
}
function personalBests(){
  return '<h4 class="bests" tabindex="-1"><b>'+training.reps+' / '+training.reps+'</b>'+
    t('Algunas marcas de las que estoy orgulloso','Some personal bests I’m proud of')+'</h4>'+workoutsDetail()
}
function finishSet(button){
  const set=button.parentElement, focused=document.activeElement===button
  set.innerHTML=personalBests()
  if(focused)set.querySelector('.bests').focus({preventScroll:true})
  set.scrollIntoView({block:'nearest',inline:'nearest'})
}
// The fill and the barbell follow the same lift. A pause costs height, never
// completed reps. The accessible, reduced-motion variant has no time limit.
function createLift(button){
  const film=button.querySelector('.liftFilm'), count=button.querySelector('.repCount')
  const stamp=button.querySelector('.repStamp'), meter=button.querySelector('.effort')
  let height=0, target=0, lastTap=0, lastFrame=0, descent=0, pending=0, running=false
  function paint(progress){
    const frame=Math.round(19*progress)
    film.style.backgroundPosition='50% '+(frame*100/19)+'%'
    meter.classList.toggle('straining',progress>.68 && progress<1)
    meter.style.setProperty('--load',(progress*100).toFixed(1)+'%')
  }
  function credit(now){
    repsDone++
    count.innerHTML=repCount()
    const final=repsDone===training.reps
    if(nominal.matches){
      if(final)finishSet(button)
      else paint(0)
      height=target=0
      return
    }
    stamp.textContent=final?t('¡Serie completa!','Set complete!'):
      repsDone===training.reps-1?t('¡Una más!','One more!'):'× '+repsDone
    const hit=stamp.animate([
      {opacity:0,transform:'translateX(28%) skewX(-14deg)'},
      {opacity:1,transform:'rotate(-4deg)',offset:.16},
      {opacity:1,transform:'rotate(-4deg)',offset:.78},
      {opacity:0,transform:'translateX(-18%) rotate(-4deg)'}
    ],{duration:final?830:480,easing:'ease-out'})
    if(final){
      // Switching motion preferences can cancel the last stamp mid-flight.
      hit.onfinish=hit.oncancel=()=>{if(button.isConnected)finishSet(button)}
    }else descent=now+125
  }
  function update(now){
    if(!button.isConnected)return
    const dt=Math.max(0,Math.min(60,now-lastFrame))
    lastFrame=now
    if(descent){
      const f=Math.max(0,Math.min(1,(now-descent)/345))
      height=1-f*f*(3-2*f)
      paint(height)
      if(f===1||nominal.matches)descent=height=target=0
    }else{
      // Carry taps made during the controlled return into the next push.
      while(pending && target<1){
        target=Math.min(1,target+1/effort[repsDone]+.012)
        pending--
        lastTap=now
      }
      if(!nominal.matches && now-lastTap>390 && target<1)
        target=Math.max(0,target-dt*(.00055+repsDone*.00004))
      const sticking=height>.34 && height<.68
      const speed=dt/(470+repsDone*48)*(sticking ? .66 : 1)
      height=nominal.matches ? target : Math.min(target,height+speed)
      paint(height)
      if(height===1)credit(now)
    }
    running=!nominal.matches && repsDone<training.reps && !!(height||target||pending||descent)
    if(running)requestAnimationFrame(update)
  }
  return ()=>{
    if(repsDone===training.reps)return
    // Buffer at most one early tap across lockout, never a whole set.
    const limit=descent ? 1 : Math.ceil((1-target)*effort[repsDone])+1
    pending=Math.min(limit,pending+1)
    if(!running){
      lastFrame=performance.now()
      update(lastFrame)
    }
  }
}
const lifts=new WeakMap()
function benchPress(button){
  if(!lifts.has(button))lifts.set(button,createLift(button))
  lifts.get(button)()
}
// These eight seed entries have no uploader. Show community members separately.
const members=['leocba07','jidounavistudio','kio','nahi','Arii']
let featuredMember=0
function communityMember(){
  const name=members[featuredMember]
  return '<img alt="" width="38" height="38" src="/escenas/a/jn-'+name+'.webp">'+
    '<span>'+t('Comunidad','Community')+'<b>@'+name+'</b></span>'+ic('ChevronRight')
}
// Draw without replacement, including across the end of a round.
let currentMachine=0, remainingMachines=[]
function vendingCard() {
  const m=machineData[currentMachine]
  return '<div class="machinePicture">'+img(m.key,tr(m.title))+'</div>'+
    '<div class="machineText"><strong>'+tr(m.title)+'</strong>'+
    '<small>'+ic('MapPin')+tr(m.area)+'</small>'+
    '<button type="button" class="machineCredit" data-member title="'+t('Ver otro perfil','Next community member')+'">'+communityMember()+'</button></div>'
}
function drawMachine(){
  if(!remainingMachines.length)remainingMachines=machineData.map((_,i)=>i).filter(i=>i!==currentMachine)
  currentMachine=remainingMachines.splice(Math.floor(Math.random()*remainingMachines.length),1)[0]
  featuredMember=(featuredMember+1)%members.length
  const card=noteBox.querySelector('.vendingCard')
  card.innerHTML=vendingCard()
  if(!nominal.matches) card.animate([{opacity:.42,transform:'translateY(-7px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'})
}
function vending() {
  return '<div class="vending"><div class="vendingIntro">'+img('logo0','','miniJidou')+para(t('Algunas de las máquinas expendedoras más raras que tenemos en el mapa de Japón.','Some of the strangest vending machines on our map of Japan.'))+
    '</div><div class="vendingCard" aria-live="polite" aria-atomic="true">'+vendingCard()+'</div>'+
    '<div class="vendingActions"><button class="lucky" data-draw-machine>'+ic('Shuffle')+t('Voy a tener suerte','I’m feeling lucky')+'</button>'+
    '<button class="toMachine" data-project="0">'+t('Ver proyecto','View project')+ic('ArrowRight')+'</button></div></div>'
}
function objectInfo(key, pin) {
  switch (key) {
    case 'books':
      return [t('Mi biblioteca', 'My bookshelf'),openShelf()]
    case 'pad':
      return ['Steam', profileView('steam')]
    case 'monitor':
      return ['GitHub',profileView('github')]
    case 'mate':
      return [t('Mate y café', 'Mate & coffee'), drinks()]
    case 'straps':
      return [t('Entrenamiento', 'Training'),weeklyTraining()]
    case 'album':
      return [t('Música','Music'),music()]
    case 'insects':
      return ['Jidou Navi',vending()]
  }
}

// One detail lives in the same layout as the room, independent of the photo viewer.
const noteBox = document.createElement('aside')
noteBox.id = 'annotation'
noteBox.setAttribute('role', 'region')
noteBox.setAttribute('aria-labelledby', 'noteTitle')
noteBox.hidden = true
let noteSource = null
let stopProfile
const leader = document.createElementNS('http://www.w3.org/2000/svg','svg')
leader.id = 'sightline'
leader.setAttribute('aria-hidden','true')
leader.innerHTML = '<path fill="none" pathLength="1"/><path fill="none" pathLength="1"/>'
let sceneTransition = false, settling, trackingLine
function slideModel(from, duration) {
  if (!from || nominal.matches || !big || lens.scale !== 1 || gesture) return
  const model = scene.querySelector('.model')
  settling?.cancel()
  const after = model.getBoundingClientRect()
  if (Math.abs(after.left-from.left)+Math.abs(after.width-from.width)+Math.abs(after.top-from.top)>2) {
    settling = model.animate([{transform:diff(from,after)},{transform:'none'}], {
      duration,easing:'cubic-bezier(.2,.85,.24,1)'
    })
  }
}
function foldNote(restore = false, interactive = false) {
  noteSwipe = null
  stopProfile?.()
  stopProfile = null
  if (!noteSource) return
  const previous = noteSource
  const pin = previous.matches('.pin')
  const from = interactive && pin ? scene.querySelector('.model').getBoundingClientRect() : null
  settling?.cancel()
  for (const a of noteBox.getAnimations()) a.cancel()
  noteSource = null
  if (pin) updateTitle()
  previous.setAttribute('aria-expanded', 'false')
  previous.removeAttribute('aria-controls')
  noteBox.hidden = true
  stopWalkthrough()
  const shot = noteBox.querySelector('img.snapshot')
  noteBox.replaceChildren()
  // Removing an image alone can leave its multi-MB animation downloading.
  // A language switch can reuse that request in the replacement note.
  if (shot && !shot.complete) setTimeout(() => shot.removeAttribute('src'), 0)
  noteBox.remove()
  cancelAnimationFrame(trackingLine)
  for (const path of leader.children) for (const motion of path.getAnimations()) motion.cancel()
  leader.remove()
  scene.classList.remove('annotated')
  if (pin && interactive) {
    writeRoute(exploreAddress(),true)
    updateLens()
    // Expanding the desk can put the just-closed object beyond the
    // zoomed viewport. Touch focus doesn't trigger :focus-visible.
    positionPins(restore ? previous : null)
    rememberCamera()
    slideModel(from,270)
  }
  if (restore && previous.isConnected) {
    previous.focus({ preventScroll: true })
    if (pin) keepReadingTarget(previous)
  }
}
function placeNote() {
  if (!noteSource?.matches('.pin') || !noteBox.isConnected) return
  if (noteSource.hidden) { leader.remove(); return }
  const stage = studio.getBoundingClientRect()
  const dest = noteBox.querySelector('h3').getBoundingClientRect()
  const source = noteSource.getBoundingClientRect()
  const edge = scene.getBoundingClientRect()
  const x = source.left + source.width/2, y = source.top + source.height/2
  if (dest.left < edge.right-45 || x < edge.left || x > edge.right || y < edge.top || y > edge.bottom) {
    leader.remove()
    return
  }
  if (!leader.isConnected) studio.append(leader)
  const x1 = x - stage.left, y1 = y - stage.top
  const x2 = dest.left - stage.left - 9, y2 = dest.top - stage.top + dest.height/2
  const elbow = Math.max(x1+14,x2-Math.min(128,(x2-x1)*.44))
  const d = 'M'+(x1+11)+' '+y1+' H'+(elbow-18)+' L'+(x2-24)+' '+y2+' H'+x2
  // The connector floats over the room. Cut small clearances around the
  // other symbols so their shapes remain legible at every camera angle.
  if (active === 4) {
    let clip = 'M0 0H'+stage.width+'V'+stage.height+'H0Z'
    for (const symbol of scene.querySelectorAll('.pin[aria-expanded="false"]:not([hidden]) b')) {
      const r = symbol.getBoundingClientRect()
      if (r.right < x || r.left > edge.right || r.bottom < edge.top || r.top > edge.bottom) continue
      const cx=r.left-stage.left+r.width/2, cy=r.top-stage.top+r.height/2, radius=r.width/2+3
      clip += 'M'+cx+' '+(cy-radius)+'L'+(cx+radius)+' '+cy+' '+cx+' '+(cy+radius)+' '+(cx-radius)+' '+cy+'Z'
    }
    leader.style.clipPath = 'path(evenodd, "'+clip+'")'
  } else leader.style.removeProperty('clip-path')
  if (leader.firstChild.getAttribute('d') !== d)
    for(const path of leader.children)path.setAttribute('d',d)
}
new ResizeObserver(() => {
  const shot = noteBox.querySelector('.snapshot')
  noteBox.classList.toggle('enlarged', !!shot && shot.offsetWidth * devicePixelRatio >= 792)
  placeNote()
}).observe(noteBox)
function drawDetail(from, pin) {
  if (nominal.matches) return
  const ease = 'cubic-bezier(.2,.85,.24,1)'
  const sidebar = pin && noteBox.getBoundingClientRect().left >= scene.getBoundingClientRect().right - 2
  const slide = sidebar
    ? noteBox.querySelector('.snapshot') ? 'translateX(-20px)' : 'translateX(-25px) skewX(-4deg)'
    : 'translateY(12px)'
  slideModel(from,325)
  if (leader.isConnected) {
    for (const line of leader.children) line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{
      duration:260,delay:from?160:0,fill:'backwards',easing:ease
    })
  }
  const delay = pin ? from ? 250 : 100 : 0
  const opening = noteBox.animate([{opacity:0,transform:slide},{opacity:1,transform:'none'}],{
    duration:285, delay, fill:'backwards',easing:ease
  })
  // ResizeObserver doesn't see transforms. Follow both moving ends until
  // the note and miniature settle, then go back to resize events only.
  if (sidebar) {
    const follow = () => {
      placeNote()
      if (opening.playState==='running' || settling?.playState==='running')
        trackingLine = requestAnimationFrame(follow)
    }
    trackingLine = requestAnimationFrame(follow)
  }
  for (const [i,node] of [...noteBox.querySelectorAll('.volumes li, .exhibit')].entries())
    node.animate([{opacity:0,transform:'translateY(9px) scale(.97)'},{opacity:1,transform:'none'}],{
      duration:300,delay:delay+35+Math.min(i,5)*52,fill:'backwards',easing:ease
    })
}
// A touch user can read the next detail without hunting for a second
// small marker, including when the object is on the far side of the desk.
function notePager(source) {
  const pins = [...scene.querySelectorAll('.pin')]
  const index = pins.indexOf(source)
  if (index < 0 || pins.length < 2) return ''
  const count = '<span>' + (index + 1) + ' / ' + pins.length + '</span>'
  const arrow = (step, label = '') => {
    const name = pins[(index + step + pins.length) % pins.length].getAttribute('aria-label')
    return step < 0
      ? btn('prevNote', 'ArrowLeft', t('Anterior', 'Previous') + ' · ' + name, label)
      : btn('nextNote', 'ArrowRight', t('Siguiente', 'Next') + ' · ' + name, label)
  }
  // With only two stops the entire counter is one stable touch target.
  const controls = pins.length === 2
    ? arrow(index === 0 ? 1 : -1, count)
    : arrow(-1) + count + arrow(1)
  return '<div class="notePager">' + controls + '</div>'
}
function stepNote(by, control) {
  const pins = [...scene.querySelectorAll('.pin')]
  const index = pins.indexOf(noteSource)
  if (index < 0 || pins.length < 2) return
  const next = pins[(index + by + pins.length) % pins.length]
  holdFrame()
  if (next.hidden) frame(0)
  restoreExploration({key:next.dataset.peek || next.dataset.object})
  if (control) {
    const pager = noteBox.querySelector('.notePager')
    const target = pager.querySelector('[data-act="' + control + '"]') || pager.querySelector('button')
    target.focus({preventScroll:true})
  }
  if (!nominal.matches) {
    noteBox.querySelector('.noteBody').animate([
      { opacity:.35, transform:'translateX('+by*18+'px)' }, { opacity:1, transform:'none' }
    ],{duration:210,easing:'ease-out'})
  }
}
// Browser pinch zoom and the scene's own magnifier are independent.
// A finger moving across an enlarged page should pan it, not switch notes.
const pageZoomed = () => window.visualViewport?.scale > 1.01
function syncPageZoom() {
  document.documentElement.classList.toggle('pageZoomed',pageZoomed())
}
window.visualViewport?.addEventListener('resize',syncPageZoom)
syncPageZoom()
let noteSwipe = null
noteBox.addEventListener('touchstart', e => {
  noteSwipe = null
  // Swiping a cover changes notes. Leave the controls to their own taps.
  if (pageZoomed() || e.touches.length !== 1 || !noteBox.classList.contains('docked') ||
      e.target.closest('button,input,summary')) return
  const {clientX:x, clientY:y} = e.touches[0]
  if (x > 24 && x < innerWidth-24) noteSwipe = {x,y}
}, {passive:true})
noteBox.addEventListener('touchcancel', () => { noteSwipe = null }, {passive:true})
noteBox.addEventListener('touchend', e => {
  const start = noteSwipe
  noteSwipe = null
  if (!start || e.touches.length || pageZoomed()) return
  const dx = e.changedTouches[0].clientX - start.x
  const dy = e.changedTouches[0].clientY - start.y
  if (Math.abs(dx) > Math.max(48, Math.abs(dy)*2)) stepNote(dx < 0 ? 1 : -1)
}, {passive:true})
function revealNote(source, key, title, body) {
  if (!sceneTransition && source.matches('.pin')) holdFrame()
  const from = !sceneTransition && !noteSource && source.matches('.pin') && lens.scale===1 ? scene.querySelector('.model').getBoundingClientRect() : null
  const same = source === noteSource
  foldNote(false,same)
  if (same) return
  noteSource = source
  const pin = source.matches('.pin')
  source.setAttribute('aria-expanded', 'true')
  source.setAttribute('aria-controls', noteBox.id)
  noteBox.className = 'item-' + key + ' ' + (pin ? 'fieldNote' : 'inlineNote')
  noteBox.removeAttribute('style')
  noteBox.innerHTML =
    '<h3 id="noteTitle" tabindex="-1">' + title + '</h3>' +
    (pin ? notePager(source) : '') +
    btn('fold', 'X', t('Cerrar nota', 'Close note')) +
    '<div class="noteBody">' +
    body +
    '</div>'
  noteBox.hidden = false
  if (pin) {
    writeRoute(exploreAddress(),true)
    scene.classList.add('annotated')
    noteBox.classList.add('docked')
    scene.after(noteBox)
    updateTitle()
    noteBox.scrollTop = 0
    updateLens()
    positionPins()
    placeNote()
    if (!sceneTransition) rememberCamera()
  } else {
    source.after(noteBox)
  }
  const account = noteBox.querySelector('[data-account]')
  if(account) stopProfile=followProfile(account.querySelector('.activity'),account.dataset.account)
  if (!sceneTransition) drawDetail(from,pin)
  if (pin && source.matches(':focus-visible'))
    noteBox.querySelector('[data-act=fold]').focus({ preventScroll: true })
  if (!pin) noteBox.scrollIntoView({block:'nearest'})
  else requestAnimationFrame(() => {
    // In a short, stacked layout the entire note may sit below the fold.
    // Wait for the final camera layout, including on shared links.
    if (noteSource !== source || !noteBox.isConnected) return
    const title = noteBox.querySelector('h3')
    const {top,bottom} = title.getBoundingClientRect()
    const headerBottom = $('header').getBoundingClientRect().bottom
    if (['place','album','insects','straps','mate','monitor','pad'].includes(key) && phoneBar()) {
      // Keep the whole caption above the fixed mobile bar, even on a short
      // phone. The page scrolls as one surface so the room stays reachable.
      const limit = $('#switcher').getBoundingClientRect().top
      const note = noteBox.getBoundingClientRect()
      if (top < headerBottom || note.height > limit-headerBottom-8)
        noteBox.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'})
      else if (note.bottom > limit-8)
        // Mobile WebKit can ignore scroll-padding on the root scrollport.
        window.scrollBy({top:note.bottom-limit+8,behavior:'instant'})
    } else if (bottom > innerHeight || top < headerBottom)
      title.scrollIntoView({block:'start',inline:'nearest'})
  })
  announce(title)
}
// When the motion preference changes, replace just the animated picture.
// The close control, keyboard focus, and the reading position stay in place.
const stillShots = { tren:'paso', teppan:'mesa' }
const detailFrame = key => nominal.matches ? (stillShots[key] || key) :
  key === 'album' ? 'albumMotion' : key

// The train and the record use animated WebP. Each walk starts at the door
// on a fresh visit, waits on its last frame and downloads only while open.
function snapshot(key) {
  const walk = A[key+'Motion']
  if (!nominal.matches && walk?.endsWith('.mp4')) {
    return '<div class="snapshot walkthrough">' +
      '<video muted playsinline disablepictureinpicture preload="auto" aria-hidden="true" poster="'+ A[key+'Start'] +'" src="'+walk+'"></video>' +
      '<span class="walkWait" role="status"></span>' +
      '<button type="button"></button></div>'
  }
  const alt = key === 'album' ? 'American Idiot · Green Day' : key === 'teppan' ? t('Mi compu junto a la ventana','My laptop by the window') : ''
  return img(detailFrame(key), alt, 'snapshot')
}
function stopWalkthrough() {
  const video = noteBox.querySelector('.walkthrough video')
  if (!video) return
  video.pause()
  video.removeAttribute('src')
  video.load()
}
function startWalkthrough() {
  const frame = noteBox.querySelector('.walkthrough')
  if (!frame) return
  const video = frame.querySelector('video')
  const toggle = frame.querySelector('button')
  const status = frame.querySelector('.walkWait')
  let waitTimer
  const clearWait = () => {
    clearTimeout(waitTimer)
    waitTimer = undefined
    status.textContent = ''
  }
  // A slow download can still have enough buffered frames to keep playing.
  // Only show the hint when playback itself has to wait.
  const waitForVideo = () => {
    if (waitTimer !== undefined || video.paused || video.ended) return
    waitTimer = setTimeout(() => {
      if (frame.isConnected && !video.paused && !video.ended && !video.error) {
        // Keep the poster on screen right up to the first frame, without
        // replaying the entrance fade when playback finally catches up.
        if (!frame.classList.contains('ready')) frame.classList.add('showPoster')
        status.textContent = t('Cargando video…', 'Loading video…')
      }
    }, 500)
  }
  video.addEventListener('waiting', waitForVideo)
  for (const event of ['playing','pause','ended','error','emptied','abort'])
    video.addEventListener(event, clearWait)
  // Start decoding during the panel entrance. Only reveal a composited frame.
  const reveal=()=>frame.classList.add('ready')
  if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal)
  else video.addEventListener('playing',reveal,{once:true})
  video.addEventListener('timeupdate',()=>{if(video.currentTime>0)reveal()},{once:true})
  const sync = () => {
    const label = video.ended ? t('Volver a ver', 'Replay') :
      video.paused ? t('Reproducir', 'Play') : t('Pausar', 'Pause')
    toggle.setAttribute('aria-label', label)
    toggle.title = label
    frame.classList.toggle('playing', !video.paused)
    frame.classList.toggle('ended', video.ended)
  }
  const play = () => {
    video.play().catch(() => {
      // Low power mode can require a deliberate tap to start playback.
      if (frame.isConnected && video.paused) {clearWait();reveal();sync()}
    })
    waitForVideo()
  }
  video.muted = true
  for (const event of ['play','pause','ended']) video.addEventListener(event,sync)
  frame.addEventListener('click', () => {
    if (video.paused) play()
    else {video.pause();reveal()}
  })
  play()
  sync()
}
noteBox.addEventListener('error', event => {
  const media = event.target
  if (!media.matches?.('img.snapshot, .walkthrough video')) return
  const key = noteSource?.dataset.peek || noteSource?.dataset.object
  const still = stillShots[key] || key
  const frame = media.closest('.snapshot')
  if (!A[still] || media.getAttribute('src') === A[still]) frame.remove()
  else frame.outerHTML = img(still, media.alt || '', 'snapshot')
}, true)
function syncSnapshotMotion() {
  const key = noteSource?.dataset.peek || noteSource?.dataset.object
  const frame = noteBox.querySelector('.snapshot')
  if (!frame || !key) return
  if (frame.contains(document.activeElement))
    noteBox.querySelector('[data-act=fold]').focus({preventScroll:true})
  stopWalkthrough()
  frame.outerHTML = snapshot(key)
  startWalkthrough()
}
function pinNote(source, key) {
  const place = closeUps[key] || places[active]
  revealNote(source, 'place', tr(place.noteTitle), snapshot(key) + para(tr(place.memory)))
  if (source === noteSource) startWalkthrough()
}
function openObject(key, source) {
  const [title, content] = objectInfo(key, source.matches('.pin'))
  revealNote(source, key, title, content)
}
function animateCut() {
  if (nominal.matches) return
  const room = scene.querySelector('.world,.pov')
  if (!room) return
  room.animate(
    [{ clipPath: 'polygon(0 0,0 0,0 100%,0 100%)' }, { clipPath: 'polygon(0 0,130% 0,100% 100%,0 100%)' }],
    { duration: 430, easing: 'cubic-bezier(.18,.8,.24,1)' },
  )
}

// Carry the selected item across the split / expanded layout switch.
// Only switch the source when the destination actually has that item.
function carryNote() {
  if (noteSource?.dataset.peek) return { key: noteSource.dataset.peek }
  if (!noteSource?.dataset.object || active !== 4) return null
  return {key:noteSource.dataset.object}
}
function restoreNote(state) {
  if (!state) return
  const container = big ? scene : panel
  const target = [...container.querySelectorAll('[data-object],[data-peek]')].find(
    row => row.dataset.object === state.key || row.dataset.peek === state.key
  )
  if (!target || (target.hidden && !sceneTransition)) return
  if (target.dataset.peek) pinNote(target,state.key)
  else openObject(state.key, target)
}

// In the expanded scene the drag gesture moves a magnified view.
// Arrow controls and the keyboard continue to turn the scene at any scale.
const lens = { scale: 1, x: 0, y: 0, scales: [1, 1.45, 2, 2.7] }
function lensTools() {
  return (
    '<div class="lensTools">' +
    btn('farther', 'ZoomOut', t('Alejar', 'Zoom out')) +
    '<output aria-live="polite"></output>' +
    btn('nearer', 'ZoomIn', t('Acercar', 'Zoom in')) +
    '</div>'
  )
}
function updateLens() {
  const target = scene.querySelector('.model')
  if (!target || !big) return
  const factor = lens.scale
  target.classList.toggle('enlarged', target.offsetWidth * factor * devicePixelRatio >= 792)
  const limit = (offset, dimension, space) => {
    const bound = Math.max(0, (dimension * factor - space) / 2)
    return Math.max(-bound, Math.min(bound, offset))
  }
  lens.x = limit(lens.x, target.offsetWidth, scene.clientWidth)
  lens.y = limit(lens.y, target.offsetHeight, scene.clientHeight - 40)
  scene.style.setProperty('--factor', factor)
  scene.style.setProperty('--pan-x', lens.x + 'px')
  scene.style.setProperty('--pan-y', lens.y + 'px')
  scene.classList.toggle('panning', factor > 1)
  const dial = tools.querySelector('.lensTools')
  if (!dial) return
  const out = dial.querySelector('output'),
    label = +factor.toFixed(2) + '×'
  if (out.textContent !== label) out.textContent = label
  // Keep keyboard focus on the zoom control at either limit.
  // stepLens only acts when there is another scale in that direction.
  dial.querySelector('[data-act=farther]').setAttribute('aria-disabled',String(factor === 1))
  dial.querySelector('[data-act=nearer]').setAttribute('aria-disabled',String(factor === lens.scales.at(-1)))
}
function stepLens(by) {
  const next = by > 0 ? lens.scales.find(s => s > lens.scale) : lens.scales.findLast(s => s < lens.scale)
  if (next) {
    scaleScene(next)
    // Native Back can follow a button press before the wheel timer fires.
    rememberCamera()
  }
}
function scaleScene(scale, pointer) {
  if (scale === lens.scale) return
  holdFrame()
  if (noteSource) {
    foldNote(noteBox.contains(document.activeElement))
    writeRoute(exploreAddress(),true)
  }
  settling?.cancel()
  const ratio = scale / lens.scale
  if (pointer) {
    // Scale about the pixel under the cursor, respecting the bounds in updateLens.
    const rect = scene.querySelector('.model').getBoundingClientRect()
    lens.x += (1 - ratio) * (pointer.clientX - rect.left - rect.width / 2)
    lens.y += (1 - ratio) * (pointer.clientY - rect.top - rect.height / 2)
  } else {
    lens.x *= ratio
    lens.y *= ratio
  }
  lens.scale = scale
  if (scale === 1) lens.x = lens.y = 0
  updateLens()
  positionPins()
}
// Don't switch modes on a stray trackpad tick. Count only a short burst
// directed into the scene, and let the page keep its ordinary upward scroll.
let wheelDistance = 0, lastWheel = -Infinity, scrollingUntil = 0
function wheelLens(e) {
  if (active < 0 || part >= 0 || gesture || e.defaultPrevented || e.ctrlKey || e.metaKey ||
      e.altKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      e.target.closest('#annotation, input, textarea')) return
  const units = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 100 : 1
  let pixels = Math.min(120, Math.max(-120, e.deltaY * units))
  // A wheel gesture that started by scrolling the page belongs to the
  // document through its last inertial tick, even when it reaches the top.
  if (!e.cancelable) return
  if (big && lens.scale===1 && (pixels>0 || scrollY>1 || performance.now()<scrollingUntil)) {
    if (document.documentElement.scrollHeight>innerHeight+1) scrollingUntil=performance.now()+300
    return
  }
  if (!big) {
    const box = scene.querySelector('.model')?.getBoundingClientRect()
    if (pixels >= 0 || scrollY > 1 || !matchMedia('(hover: hover) and (pointer: fine)').matches ||
        !box || e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) {
      wheelDistance = 0
      return
    }
    const now = performance.now()
    if (now - lastWheel > 160) wheelDistance = 0
    lastWheel = now
    wheelDistance += pixels
    if (wheelDistance > -44) return
    pixels = Math.max(-100, wheelDistance)
    zoom()
  }
  e.preventDefault()
  const factor = lens.scale * 1.45 ** (-pixels / 100)
  const max = lens.scales.at(-1)
  scaleScene(factor < 1.002 ? 1 : factor > max - .002 ? max : factor, e)
}
function resetLens() {
  wheelDistance = 0
  scrollingUntil = 0
  lens.scale = 1
  lens.x = 0
  lens.y = 0
  scene.classList.remove('panning')
  for (const key of ['--factor', '--pan-x', '--pan-y']) scene.style.removeProperty(key)
}

// Keep the heading's real text and focus target. Only separate the pieces of type
// that move independently so kerning and accents survive the cut.
function dressPanel(panel) {
  const title = panel.querySelector('.heading h2')
  if (!title || title.firstElementChild) return
  const label = title.textContent
  const pieces = label.match(/^(.)(.*?)(\s\S+|.{2})$/u)
  if (!pieces) return
  title.setAttribute('aria-label', label)
  title.replaceChildren(
    ...pieces.slice(1).map((text) => {
      const cut = document.createElement('span')
      cut.setAttribute('aria-hidden', 'true')
      cut.textContent = text
      return cut
    }),
  )
}

// Coordinates are in the same 792 × 544 projection as each resting camera.
// Draw the shell first, then the structure inside it and a detail specific to the place.
const sceneStrokes = {
  // YPF · canopy, pump island, pickup
  yp1: [
    [
      'M68 396 441 501 723 280V193L662 242 632 234',
      'M68 396 188 301M91 228 286 73 652 176 453 330 390 313',
      'M91 228 140 242 324 97 582 170 414 300',
    ],
    [
      'M91 228V266L140 280V242M140 280 324 134V97M324 134 546 196',
      'M652 176V215L453 369V330M453 369 390 351',
      'M663 242V326L723 280M663 262 723 212',
      'M174 290 323 170 344 175 189 300 174 296ZM224 273V347L239 353V261',
      'M322 167V291L306 286V209M366 294 473 209 489 214 383 299',
      'M68 396V409L441 514V501M441 514 723 292V280',
    ],
    [
      'M330 301 386 316V342L330 328ZM330 328V355M385 342V397',
      'M252 384 278 365 310 368 326 358 331 361 325 376 379 390 358 414 252 393ZM326 359 306 380 305 402',
      'M485 315 517 290V319L485 344Z',
    ],
  ],
  // Café Med · two bars and the curved pendant above them
  m3r2: [
    [
      'M57 275 399 506 734 340 694 313M57 275 66 268V204L130 173',
      'M66 204 185 284 253 251 135 170 128 175',
      'M172 193 305 124 339 144 392 116V61L411 52 570 159 577 181V229L658 285',
    ],
    [
      'M66 204 185 284V350L66 268M185 350 253 316V251M130 180V242L186 280',
      'M172 193 183 201 234 174 251 185 314 152M252 185V236L223 251',
      'M392 61 576 184V260L552 271V207L576 195M392 61V131L442 165',
      'M253 316 282 301M433 285 476 285V221L455 220M476 285Q489 298 512 289L552 271',
      'M380 436 684 286M418 401 684 268M452 385V449M585 320V384',
      'M57 275 399 515 734 340M336 407 357 399 429 448 414 458 336 407V431L414 484V458',
    ],
    [
      'M281 318Q309 349 398 298Q431 279 434 261L433 285Q426 315 349 346Q299 365 281 344Z',
      'M273 201Q276 158 336 148L451 218C439 261 350 277 293 237Q273 226 273 201Z',
      'M295 200Q310 172 333 171L429 228C396 259 294 248 295 200Z',
    ],
  ],
  // Hotel Locus · glass façade, lobby and terrace loungers
  l1r10: [
    [
      'M110 406 120 395V323L110 320V309L121 297V221L518 324V400L681 218V140',
      'M110 406 518 501 681 316V140L281 36V71L254 66V131L228 154V177L173 235',
      'M110 309 508 410 681 218M518 501V421L681 238',
    ],
    [
      'M121 297 518 400M121 236 518 338M110 320 508 422 518 414',
      'M254 66 521 144 435 261 232 209 341 105V158L467 190',
      'M340 158 290 215M341 182 450 210M216 302 216 222 339 103M505 270 568 285 626 225 555 207',
      'M144 241V303M179 251V312M214 260V321M248 270V331M266 274V344M323 289V357M349 295V355M383 304V364M417 313V375M452 322V384M485 331V391',
      'M613 123V200L681 218M554 382V458M597 337V411M639 289V362',
      'M110 418 509 522 681 326M424 480V434L446 439V493',
    ],
    [
      'M238 403 260 378 281 384 255 411ZM265 411 287 384 305 389 282 419Z',
      'M344 430 366 404 386 410 360 437ZM371 438 393 411 413 417 387 445Z',
      'M262 343V267L328 284V360M262 282 328 299',
    ],
  ],
  // Yukishio · stepped partitions, lintel and teppanyaki counter
  y1r16: [
    [
      'M193 471 96 300V200L200 177V262L247 254V168L338 152 345 171 515 136V171',
      'M193 471 696 358 688 339V306L661 266V205L629 148 362 205 382 239',
      'M96 200 151 292 382 239 390 247 419 241 424 253V295L183 345 179 292',
    ],
    [
      'M151 292V397M106 221V294L151 374M96 300 193 482V471M193 482 696 370V358',
      'M247 254 362 229M273 248V187L304 181V229M337 153V244M458 183V174L500 165V177',
      'M625 149V291L661 299V205M594 155 629 215M497 181V252L575 235',
      'M419 295V396L688 339M425 360 688 306M182 344V436L209 433V339M404 299V399',
      'M149 293 181 327M185 292 389 249M388 302V379M243 332V364L323 347V315',
    ],
    [
      'M463 355 442 293 609 254 617 265 455 305 480 350Z',
      'M464 321 630 285V309L476 342M453 287 494 278M546 267 590 257',
      'M212 299 375 265M234 317 354 292',
    ],
  ],
  // Oncativo · office walls, window, desk and record
  me1: [
    [
      'M165 437 166 124 294 23 627 99 628 413',
      'M165 437 500 513 628 413M165 437 257 362',
      'M166 124 187 130 317 29M294 49V250',
    ],
    [
      'M176 179 234 133V309L176 355ZM182 182 227 146V316M178 283 230 241M175 356 191 362 249 315 234 309',
      'M253 284 302 244 565 301 519 347 253 291V284L519 339 565 301M260 293V375L320 391V306',
      'M440 331V420L518 437V347M440 364 512 377M518 371 576 383V448L518 437M576 383 619 348V415L576 448',
      'M338 200V128L495 164V226M164 437V449L500 526V513M500 526 628 423V413',
      'M252 283 439 322M301 377V409L267 421M301 409 346 431M301 409 298 437',
    ],
    [
      'M320 207 378 213V254L317 248ZM317 248 308 264 367 272 378 254',
      'M384 205 472 222V276L384 257ZM428 266V278',
      'M508 154 557 163V218L508 208ZM557 166C610 162 604 232 557 215M502 208 598 226',
      'M506 229Q500 242 481 230M502 228 493 295',
    ],
  ],
  // Hyatt Centric · façade, wood panelling and entrance
  h9r45: [
    [
      'M137 362 459 510 527 445V313L489 296M527 406 624 313V228',
      'M137 362 158 343V208L161 138 169 132 489 278V301L527 313V445L459 510',
      'M252 170 334 94 339 97V116L390 137 401 124 624 228V312',
    ],
    [
      'M161 138 481 285 489 278M177 166 464 295V335L177 205ZM159 207 480 360 527 313',
      'M480 360V484M498 343V434M158 343 206 305V231M454 347V420L480 432',
      'M290 189 325 139V110L394 144V224M394 144 406 132 567 212V294M567 221 617 246V309',
      'M438 153V236M466 164V245M496 178V259M520 189V271M542 199V280',
      'M320 285V359L357 376V302M415 331V403L454 420V347M137 362V374L459 521 527 456V445M459 510V521',
    ],
    [
      'M341 392 347 384 406 412 401 419ZM224 263 249 276V306L224 294Z',
      'M321 298 357 316M321 315 357 332M321 331 357 348M321 347 357 364M338 294V367',
      'M416 344 454 362M416 361 454 379M416 377 454 395M416 393 454 411M434 339V410',
    ],
  ],
}

// All strokes share the intro's clock. Normalized lengths let short window
// edges and long roof lines finish together without reading SVG geometry.
const sketchDuration = 2070
function drawPlace(key, outline, at) {
  const plan = sceneStrokes[key]
  const wash = document.createElement('span')
  wash.className = 'etching'
  wash.style.backgroundImage = 'url(' + OUTLINES[key] + ')'
  outline.append(wash)
  if (!plan) return
  const paths = layer => layer.map(d => '<path pathLength="100" d="'+d+'"/>').join('')
  outline.insertAdjacentHTML('beforeend',
    '<svg viewBox="0 0 792 544" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<g class="perimeter">' + paths(plan[0]) + '</g>' +
      '<g class="interior">' + paths(plan[1]) + '</g>' +
      '<g class="landmark">' + paths(plan[2].slice(0,1)) + '</g>' +
      '<g class="landmark detailInk">' + paths(plan[2].slice(1)) + '</g>' +
      '<g class="pencil">' + paths(plan[0]) + '</g>' +
    '</svg>')
  const trace = (name, delay, duration, pen = false) => {
    const layer = outline.querySelector('.' + name)
    const timing = {delay:at+delay,duration,fill:'both',easing:'cubic-bezier(.34,.12,.46,.96)'}
    moves.push(layer.animate(pen ? [
      {strokeDashoffset:'8',opacity:0},
      {opacity:1,offset:.09},
      {opacity:1,offset:.86},
      {strokeDashoffset:'-100',opacity:0}
    ] : [
      {strokeDashoffset:'100'},
      {strokeDashoffset:'0'}
    ],timing))
  }
  trace('perimeter', 0, 1540)
  trace('pencil', 0, 1540, true)
  trace('interior', 480, 1190)
  trace('landmark', 940, 820)
  trace('detailInk', 1260, sketchDuration - 1260)
  moves.push(wash.animate([
    {maskPosition:'0% 0%',opacity:0},
    {maskPosition:'0% 100%',opacity:.51}
  ],{delay:at+830,duration:sketchDuration-830,fill:'both',easing:'ease-out'}))
}

const $ = (s) => document.querySelector(s)
const home = $('#home'),
  detail = $('#detail'),
  rail = $('#rail'),
  studio = $('#studio'),
  scene = $('#scene'),
  tools = $('#tools'),
  page = $('#page'),
  panel = $('#panel'),
  letter = $('#letter')
const nominal = window.matchMedia('(prefers-reduced-motion: reduce)')
// Back can rebuild an evicted document. In that case the browser restores
// the scroll position and the history entry owns the camera.
const historyLoad = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
let lang = currentRoute().startsWith('#en/') || currentRoute() === '#en' ? 1 : 0,
  active = -1,
  part = -1,
  big = false,
  offset = 0,
  gesture = null
const t = (a, b) => (lang ? b : a),
  tr = (x) => (Array.isArray(x) ? x[lang] : x),
  ic = (k) => SVG[k]
const q = (k) => places[k].title[lang]
const where = (k) => tr(places[k].place) + ' · ' + tr(places[k].city)
// Use the sun over Oncativo, even when the visitor is in another time zone.
// The whole local daylight interval falls on one UTC date here. Approximate
// solar declination and equation of time at noon, including refraction.
function officeLightAt(now) {
  const date = new Date(now)
  const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  const yearStart = Date.UTC(date.getUTCFullYear(), 0, 1)
  const phase = 2 * Math.PI * (midnight - yearStart) / (Date.UTC(date.getUTCFullYear() + 1, 0, 1) - yearStart)
  const {sin, cos, acos, PI} = Math
  const rad = PI / 180, lat = -31.92 * rad, longitude = -63.68
  const drift = 229.18 * (.000075 + .001868*cos(phase) - .032077*sin(phase)
    - .014615*cos(2*phase) - .040849*sin(2*phase))
  const decl = .006918 - .399912*cos(phase) + .070257*sin(phase)
    - .006758*cos(2*phase) + .000907*sin(2*phase) - .002697*cos(3*phase) + .00148*sin(3*phase)
  const noon = midnight + (720 - 4 * longitude - drift) * 60000
  const halfDay = acos((sin(-.833*rad) - sin(lat)*sin(decl)) / (cos(lat)*cos(decl))) / rad * 240000
  const sunrise = noon - halfDay, sunset = noon + halfDay
  return { day: now >= sunrise && now < sunset,
    next: now < sunrise ? sunrise : now < sunset ? sunset : midnight + 86400000 }
}
const officeIndex = places.findIndex(p => p.key === 'me1')
let officeDay = officeLightAt(Date.now()).day, lightTimer
for (const key of Object.keys(A)) {
  if (/^me1(r\d+)?$/.test(key)) A['day-' + key] = A[key].replace('/a/', '/a/day/')
  if (key.startsWith('product0')) A['thumb' + key] = A[key].replace('/product0', '/thumbproduct0')
}
MINI['day-me1'] = OFFICE_DAY_PREVIEW
// Let tiny, complete versions of the actual renders stand in until the full
// frame is decoded. A late request must never undo a rotation or a new scene.
const warming = new Set()
// Use actual image latency on browsers without Network Information.
let slowFramesUntil = 0
function trackFrame(start){
  const now=performance.now()
  if(now-start>140)slowFramesUntil=now+30000
}
const limitFrames = () => navigator.connection?.saveData || performance.now()<slowFramesUntil
const previewsByKey = { ...MINI }
// A browser can discard an image between preloading and displaying it.
// Keep the inline version available even after the first successful visit.
document.addEventListener('error', event => {
  const pic = event.target
  if (!pic.matches?.('img.world')) return
  const key = Object.keys(previewsByKey).find(k => A[k] === pic.getAttribute('src'))
  if (key) pic.src = MINI[key] = previewsByKey[key]
}, true)
function sceneSource(key) {
  const preview = MINI[key]
  if (!preview) return A[key]
  if (!warming.has(key)) {
    warming.add(key)
    const full = new Image()
    const start = performance.now()
    if (active >= 0) full.fetchPriority = 'high'
    full.src = A[key]
    full.decode().then(() => {
      trackFrame(start)
      delete MINI[key]
      document.querySelectorAll('.world').forEach(pic => {
        if (pic.getAttribute('src') === preview) pic.src = A[key]
      })
    }, () => {
      // Keep the local preview. Re-entering the place will retry this angle.
    }).finally(() => warming.delete(key))
  }
  return preview
}
// The hidden rail never needs to start image requests on a direct visit.
const img = (key, alt = '', cls = '') => {
  const size = SHOT_SIZES[key]
  const dims = size ? ' width="'+size[0]+'" height="'+size[1]+'"' : ''
  return '<img class="' + cls + '" src="' + (MINI[key] || A[key]) + '" alt="' + alt + '" draggable="false"'+dims+'>'
}
const logo = (k, alt = '') => '<span data-logo="' + k + '" class="logo' + (k === 'jlrt' ? ' jlrtMark' : '') + '">' + img(k, alt) + '</span>'
const link = (href, label, arrow = true) =>
  '<a href="' +
  href +
  '" ' +
  (href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener noreferrer"') +
  '>' +
  label +
  (arrow ? ic('ArrowUpRight') : '') +
  '</a>'
const cv = (l, txt) =>
  '<a class="cv" download="Leandro_Trabucco_' +
  (l === 'en' ? 'Resume' : 'Curriculum') +
  '.pdf" href="' +
  A[l] +
  '">' +
  txt +
  ic('Download') +
  '</a>'
const para = (s) => '<p>' + s + '</p>'
const btn = (act, k, title, label = '', extra = '') =>
  '<button type="button" data-act="' +
  act +
  '" title="' +
  title +
  '" aria-label="' +
  title +
  '" ' +
  extra +
  '>' +
  ic(k) +
  label +
  '</button>'
const jump = (i, s) => '<button class="jump" data-go="' + i + '">' + s + ic('ArrowRight') + '</button>'
function jobDetails(line) {
  const [dates, location] = line.split(' · ')
  return '<span class="period">'+dates+'</span><span>'+location+'</span>'
}
function previousEmployers() {
  const employers = [
    ['tac', 'Tokyo American Club', 'https://www.tokyoamericanclub.org/'],
    ['uds', 'Okinawa UDS', 'https://okinawa-uds.co.jp/'],
    ['nova', 'NOVA Holdings', 'https://nova-holdings.jp/'],
  ]
  return employers.map(([key,name,url]) =>
    '<a href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+'">'+
    logo(key)+'<span class="employerName" aria-hidden="true">'+name+'</span></a>').join('')
}
const job = (k, title, role, date, txt) =>
  '<section class="job"><div>' +
  logo(k) +
  '<div><h3>' +
  title +
  '</h3><small>' +
  jobDetails(date) +
  '</small></div></div><strong>' +
  role +
  '</strong>' +
  para(txt) +
  '</section>'
const announce = (m) => {
  $('#announce').textContent = m
}
const mod = (n) => ((n % 48) + 48) % 48
const frameKey = (p, relative = 0) => {
  const i = mod((p.angle || 0) + relative)
  const light = officeDay && p.key === 'me1' ? 'day-' : ''
  return light + p.key + (i ? 'r' + i : '')
}
const coverKey = (p, turn = 0) => frameKey(p, (p.coverTurn||0) + turn)
const art = places.map((p, k) => {
  const el = document.createElement('div')
  el.className = 'place'
  el.innerHTML =
    '<a class="pick" data-go="' +
    k +
    '"><span class="model">' +
    img(coverKey(p), '', 'world') +
    '</span><span class="cap"><b></b></span></a>'
  el.dataset.index = k
  home.appendChild(el)
  return el
})
// The lines follow the edge of the page like the contours on the desk mat.
function contours() {
  let svg = ''
  for (let side = 0; side < 2; side++) {
    svg += '<g ' + (side ? 'transform="translate(1500 940) rotate(180)"' : '') + '>'
    for (let i = 0; i < 32; i++) {
      let d = 'M'
      for (let j = 0; j <= 165; j++) {
        let a = -1.1 + j * 0.02,
          x = Math.cos(a),
          y = Math.sin(a),
          r =
            155 +
            i * 16 +
            27 * Math.sin(4 * a + side + i * 0.062) +
            23 * Math.sin(7 * a - i * 0.05) +
            13 * Math.sin(11 * a + side) +
            16 * Math.sin(2 * a + i * 0.13)
        d += Math.round(-138 + x * r * 1.08) + ' ' + Math.round(745 + y * r * 0.87) + ' '
      }
      svg += '<path d="' + d + '" opacity="' + (0.9 - i * 0.022).toFixed(2) + '"/>'
    }
    svg += '</g>'
  }
  $('#lines').innerHTML = svg
}
function sectionLinks(mobile) {
  return [-1,0,1,2,3,4,5].map(i =>
    (mobile ? '<button' : '<a href="' + pageURL(address(i)) + '"') + ' data-go="' + i + '"><span>' +
    (i === -1 ? t('Inicio', 'Home') : q(i)) +
    '</span>' + (mobile ? ic('ChevronRight') + '</button>' : '</a>')
  ).join('')
}
// Use the same embedded miniature as the home grid, never a full room
// render just to open the phone menu.
function fillSectionImages() {
  for (const item of document.querySelectorAll('#index [data-go]:not([data-go="-1"])')) {
    const src = previewsByKey[coverKey(places[Number(item.dataset.go)])]
    if (!src) continue
    const image = item.querySelector('img') || new Image()
    if (!image.isConnected) {
      image.alt = ''
      image.draggable = false
      item.prepend(image)
    }
    if (image.getAttribute('src') !== src) image.src = src
  }
}
function markCurrent() {
  for(const item of document.querySelectorAll('#nav [data-go]')){
    if(+item.dataset.go === active) item.setAttribute('aria-current','page')
    else item.removeAttribute('aria-current')
  }
  document.body.classList.toggle('inProjects',active===1)
  detail.classList.toggle('office',active===4)
  const menu = $('#menu')
  const sections = t('Secciones','Sections')
  menu.dataset.label = sections
  menu.setAttribute('aria-label',active < 0 ? sections : sections + ' · ' + q(active))
  menu.querySelector('span').textContent = active < 0 ? sections : q(active)
}
const sceneInfo = $('#sceneInfo'), credit = $('#sceneCredit')
let creditPinned = false
function alignCredit() {
  const parent = credit.offsetParent.getBoundingClientRect()
  const anchor = sceneInfo.getBoundingClientRect()
  const x = Math.max(12, Math.min(innerWidth - credit.offsetWidth - 12, anchor.right - credit.offsetWidth))
  credit.style.setProperty('--info-x', x - parent.left + 'px')
}
function showCredit(visible, pinned = false) {
  creditPinned = visible && pinned
  credit.hidden = !visible
  sceneInfo.setAttribute('aria-expanded', String(visible))
  if (visible) alignCredit()
}
sceneInfo.addEventListener('pointerenter',e => {
  if (e.pointerType === 'mouse' && credit.hidden) showCredit(true)
})
sceneInfo.addEventListener('focus',() => {
  if (sceneInfo.matches(':focus-visible')) showCredit(true)
})
sceneInfo.addEventListener('blur',() => showCredit(false))
sceneInfo.addEventListener('click',() => showCredit(!creditPinned,true))
$('#origin').addEventListener('pointerleave',() => {
  if (!creditPinned && !sceneInfo.matches(':focus-visible')) showCredit(false)
})
document.addEventListener('pointerdown',e => {
  if (!credit.hidden && !sceneInfo.contains(e.target) && !credit.contains(e.target)) showCredit(false)
})
function header() {
  showCredit(false)
  document.documentElement.lang = t('es-AR', 'en')
  $('#brand').setAttribute('aria-label', t('Leandro Trabucco · Inicio', 'Leandro Trabucco · Home'))
  $('#brand').setAttribute('aria-describedby','role')
  $('#role').innerHTML =
    t('Desarrollador full stack y QA', 'Full-stack developer & QA') +
    ' <span class="founder">' +
    t('Cofundador de JLRT', 'JLRT co-founder') +
    '</span>'
  $('#nav').innerHTML =
    '<div id="switcher"><div id="phoneActions"></div><button data-act="menu" id="menu" aria-label="' +
    t('Secciones', 'Sections') +
    '" aria-expanded="false" aria-controls="index">' +
    ic('Menu') +
    '<svg class="placesIcon" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true"><path d="M2 4h5v6H2zM9 4h5v6H9zM16 4h5v6h-5zM2 12h5v6H2zM9 12h5v6H9zM16 12h5v6h-5z"/></svg>' +
    '<span>' +
    t('Secciones', 'Sections') +
    '</span></button><div class="menuShade" aria-hidden="true"></div><div id="index" hidden>' +
    sectionLinks(true) + '</div></div><div id="sections">' + sectionLinks(false) + '</div>' +
    '<span class="sep"></span><button class="language" data-act="lang" aria-label="' +
    t('View in English', 'Ver en español') +
    '"><b>ES</b><i>/</i><b>EN</b></button>'
  $('#direct').innerHTML =
    link('mailto:'+links.email,ic('Mail')+'<span>'+links.email+'</span>',false) +
    link(links.github,ic('Github')+'<span>GitHub</span>',false) +
    link(links.linkedin,ic('Linkedin')+'<span>LinkedIn</span>',false)
  $('#footerCV').innerHTML = cv(t('es','en'), t('CV · ES','CV · EN'))
  sceneInfo.setAttribute('aria-label',t('Sobre los escenarios','About the scenes'))
  credit.textContent = t(
    'Los escenarios son parte de un proyecto personal más amplio llamado Eyes Closed.',
    'Scenarios are taken from a wider personal project called Eyes Closed.'
  )
  $('#originText').textContent = t(
    'Seis lugares donde trabajé, recreados con mapas, fotos públicas y recuerdos.',
    'These are six places I’ve worked. I rebuilt them from maps, public photos and memory.',
  )
  markCurrent()
  for (const [k, p] of art.entries()) {
    const title = p.querySelector('.cap b')
    if (title) {
      title.textContent = q(k)
      p.querySelector('.pick').href = pageURL(address(k))
    }
  }
}
let slide = 0,
  jobID = 0
// Captions describe the visible evidence and are reused in the lightbox.
const screens = [
  [
    ['El mapa de expendedoras en Japón', 'Map of vending machines in Japan'],
    ['Una visita registrada y la insignia que desbloquea', 'A check-in and the badge it unlocks'],
    ['Pasaporte con lugares visitados e insignias', 'Passport with visited places and badges'],
  ],
  [
    ['El complejo y las cabañas', 'Cabin overview'],
    ['Consulta de disponibilidad', 'Availability inquiry'],
    ['Fotos y capacidad', 'Cabin photos and capacity'],
    ['Tarifas por temporada', 'Nightly rates by season'],
  ],
  [
    ['Agenda del taller', 'Workshop calendar'],
    ['Orden de reparación', 'Repair order'],
    ['Orden para imprimir', 'Printable work order'],
    ['Historial por patente', 'Vehicle history'],
    ['Estado de presupuestos', 'Estimate status'],
    ['Stock de repuestos', 'Parts inventory'],
  ],
  [
    ['Punto de venta', 'Point of sale'],
    ['Cobro en efectivo', 'Cash payment'],
    ['Búsqueda de productos', 'Product lookup'],
    ['Precios por categoría', 'Prices by category'],
    ['Control de vencimientos', 'Expiration dates'],
    ['Pedidos mayoristas', 'Wholesale orders'],
  ],
]
const counts = screens.map((items) => items.length)
const catalog = document.createElement('div')
catalog.id = 'catalog'
studio.appendChild(catalog)
const caption = (i) => tr(screens[part][i])
// Keep the source file keys stable when a new view leads the gallery.
const galleryOrder = {2:[5,0,1,2,3,4], 3:[0,5,1,2,3,4]}
const productKey = (i) => {
  const asset = galleryOrder[part]?.[i] ?? i
  return 'product' + part + (asset ? 'x' + asset : '') + (part === 0 && !lang ? 'es' : '')
}
// Each listener belongs to one slide, even if a later request finishes first.
function previewShot(image, index = slide) {
  const thumb = A['thumb' + productKey(index)]
  if (!thumb || (image.complete && image.naturalWidth)) return
  const preview = () => {
    if (!image.isConnected || image.complete) return
    // Firefox also paints the alt text over the preview during a slow load.
    image.style.color = 'transparent'
    image.style.backgroundImage = 'url("' + thumb + '")'
  }
  // Reuse the loaded filmstrip. Phone captures have no strip, so only
  // request a small copy if the full-size download stalls or fails.
  if (part === 0) setTimeout(preview, 300)
  else preview()
  function clearPreview() {
    image.style.removeProperty('color')
    image.style.removeProperty('background-image')
  }
  image.addEventListener('load', clearPreview, {once:true})
  image.addEventListener('error', () => {
    clearPreview()
    if (image.isConnected) image.src = thumb
  }, {once:true})
}
function gallery(animate = false) {
  const show = part !== -1
  studio.classList.toggle('catalog', show)
  catalog.hidden = !show
  if (!show) {
    catalog.innerHTML = ''
    return
  }
  // Reserve a stable frame while replacing the shot or returning from the viewer.
  // Agile mixes 16:10 checkout screens and a 16:9 product search.
  catalog.style.setProperty('--shot-ratio', ['600/1333', '1280/650', '16/9', '16/10'][part])
  const photos = part === 0 ? [0, 1, 2] : [slide]
  const frameBar = part === 0 ? '' :
    '<span class="frameBar" aria-hidden="true"><b>' + String(slide + 1).padStart(2,'0') +
    '</b><span>' + caption(slide) + '</span>' + ic('Maximize2') + '</span>'
  const bigshot = (i) =>
    '<button class="screen" data-shot="' +
    i +
    '" aria-label="' +
    t('Ampliar captura ', 'Expand screenshot ') +
    (i + 1) +
    ' · ' +
    caption(i) +
    '">' +
    frameBar + img(productKey(i), caption(i)) +
    '</button>'
  catalog.innerHTML =
    '<div class="shots ' +
    (part === 0 ? 'mobileapp' : '') +
    '">' +
    photos.map(bigshot).join('') +
    '</div>' +
    (part === 0
      ? '<small>' +
        ic('Maximize2') +
        t('Tocá una captura para ampliarla', 'Select a screen to enlarge it') +
        '</small>'
      : '<div class="film">' +
        Array.from(
          { length: counts[part] },
          (_, i) =>
            '<button class="filmstrip" aria-label="' +
            t('Captura ', 'Screenshot ') +
            (i + 1) +
            ' · ' +
            caption(i) +
            '" data-slide="' +
            i +
            '" aria-pressed="' +
            (i === slide) +
            '">' +
            img('thumb'+productKey(i)) +
            '</button>',
        ).join('') +
        '</div>')
  catalog.querySelectorAll('.screen img').forEach((image, i) => previewShot(image, part === 0 ? i : slide))
  if (animate === 'enter' && !nominal.matches) {
    // Reveal each frame along a diagonal, leaving the underlying buttons in place.
    catalog.querySelectorAll('.screen').forEach((screen, i) => {
      moves.push(screen.animate([
        { clipPath:'polygon(-12% 0,-2% 0,-16% 100%,-12% 100%)', transform:'translateX(-6%) skewX(-4deg)' },
        { clipPath:'polygon(-12% 0,124% 0,112% 100%,-12% 100%)', transform:'none' },
      ], { duration:440, delay:65*i, fill:'backwards', easing:'cubic-bezier(.2,.76,.18,1)' }))
    })
    const strip = catalog.querySelector('.film, small')
    moves.push(strip.animate([{opacity:0, transform:'translateY(10px)'},{opacity:1, transform:'none'}],
      {duration:220, delay:205, fill:'backwards', easing:'ease-out'}))
  } else if (animate && !nominal.matches) {
    let shots = catalog.querySelector('.shots')
    shots.animate(
      [
        { opacity: 0, transform: 'translateY(12px) scale(.97)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 280, easing: 'ease-out' },
    )
  }
}
function setSlide(i, focus) {
  slide = (i + counts[part]) % counts[part]
  saveGallery({ slide })
  if (letter.open) {
    resetMagnify()
    // Changing src on the previous element can leave the old pixels
    // under the new caption until the next image finishes decoding.
    const view = letter.querySelector('.photoScroll')
    view.innerHTML = img(productKey(slide), caption(slide))
    previewShot(view.querySelector('img'))
    letter.querySelector('.caption').textContent = caption(slide)
    letter.querySelector('.nums').textContent = slide + 1 + ' / ' + counts[part]
  } else {
    gallery(true)
    catalog
      .querySelector(focus ? '[data-act="' + focus + '"]' : '[data-slide="' + slide + '"]')
      ?.focus({ preventScroll: true })
    keepReadingTarget(document.activeElement)
  }
  announce(projects[part].title + ' ' + (slide + 1) + ' / ' + counts[part])
}
// A preview is one browser step regardless of how many images someone views.
// Keep the public URL on the case itself, including when a link is shared.
function saveGallery(fields, push = false) {
  try {
    history[push ? 'pushState' : 'replaceState']({ ...history.state, ...fields }, '')
  } catch { /* The native close action still works without session history. */ }
}
// Store the reading position on its own history entry. Exploring an item
// and following a project link must not overwrite the original opener.
function rememberReading(focus, item = null) {
  const reading = { focus, item, y: window.scrollY, panel: page.scrollTop }
  // The whole picture opens Explore. Keep the caption visible on return
  // after translation or rotation only if it was in view before the tap.
  if (focus === '.enterScene') {
    const { top, bottom } = scene.querySelector(focus).getBoundingClientRect()
    reading.captionVisible = top < innerHeight && bottom > 0
  }
  saveGallery({ reading })
}
function resumeReading() {
  const saved = history.state?.reading
  if (!saved || big || active < 0) return false
  const scope = saved.focus === '.enterScene' ? scene : panel
  // A phone can change to desktop navigation while another section is open.
  let target = saved.focus === 'navigation'
    ? ($('#menu').offsetWidth ? $('#menu') : $('#sections [aria-current]'))
    : saved.focus === '.quickExplore' ? quickExplore : scope.querySelector(saved.focus)
  if (saved.focus === '.quickExplore' && !target?.getClientRects().length)
    target = scene.querySelector('.enterScene')
  if (!target || !target.getClientRects().length) return false
  if (saved.item && !noteSource) restoreNote({key:saved.item})
  target.focus({ preventScroll: true })
  page.scrollTop = saved.panel
  window.scrollTo(0, saved.y)
  if (saved.focus !== 'navigation' && (scope === panel || saved.captionVisible || target.matches(':focus-visible')))
    target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  return true
}
function presentPreview() {
  if (history.state?.preview !== 'shot') saveGallery({ preview: 'shot', slide }, true)
  letter.showModal()
}
function restorePreview() {
  if (part < 0 || letter.open || history.state?.preview !== 'shot') return
  slide = history.state.slide
  showPhoto()
}
let dismissing = false
function dismissPreview() {
  if (!history.state?.preview) return closePreview()
  if (dismissing) return
  dismissing = true
  history.back()
}
letter.addEventListener('cancel', e => {
  e.preventDefault()
  dismissPreview()
})
// A portrait article and a landscape article locate the same controls in
// different places. Preserve the scroll unless focus actually went off screen.
function keepReadingTarget(target) {
  if (!target?.matches('#page a, #page button, #catalog button, .enterScene, #scene .pin')) return
  requestAnimationFrame(() => {
    if (document.activeElement !== target || letter.open || !target.isConnected) return
    const {top, bottom, height} = target.getBoundingClientRect()
    const head = document.querySelector('header').getBoundingClientRect().bottom
    const limit = phoneBar() ? $('#switcher').getBoundingClientRect().top : innerHeight
    if (top < head || bottom > limit) {
      // A full-height image may already fill its available space.
      if (height > innerHeight-head && top <= head && bottom >= innerHeight) return
      target.scrollIntoView({block:'nearest',inline:'nearest'})
    }
  })
}
function closePreview() {
  letter.close()
  saveGallery({ slide })
  gallery()
  const target = catalog.querySelector('[data-shot="' + slide + '"]')
  target?.focus({ preventScroll: true })
  keepReadingTarget(target)
}
let pendingBack
window.addEventListener('popstate', () => {
  dismissing = false
  const target = pendingBack?.target
  const generalContact = pendingBack?.generalContact
  pendingBack = null
  // Stored entries belong to this tab. A manually pasted URL still chooses its language.
  if (target) {
    if (currentRoute() !== target) writeRoute(target, true)
    if (generalContact && history.state?.inquiry != null) saveGallery({inquiry:null})
  } else if (history.state) {
    const path = fromPagePath(currentRoute())
    const localized = lang ? path.replace('#', '#en/').replace(/\/explorar(?=\/|$)/, '/explore') : path
    if (currentRoute() !== localized) writeRoute(localized, true)
  }
  // Back and Forward between a project and its image viewer share one URL.
  if (part < 0 || currentRoute() !== address(1, part)) return route()
  if (letter.open && !history.state?.preview) closePreview()
  else restorePreview()
})
// /jlrt stays a link to the second job in the current group. Keep old
// /hoteleria and /japon bookmarks usable for the previous jobs.
function career() {
  const box = panel.querySelector('.copy')
  const picker = document.createElement('div')
  picker.className = 'picker'
  picker.setAttribute('role','group')
  picker.setAttribute('aria-label',q(2))
  picker.innerHTML = [[0,t('Actualidad','Now')],[2,t('Antes','Past')]].map(([i,name])=>
    '<button data-job="'+i+'">'+name+'</button>').join('')
  box.prepend(picker)
  const current = box.querySelectorAll('.job:not(.past)')
  current[1].classList.add('founding')
  current[1].tabIndex = -1
  showJobGroup(false)
}
function showJobGroup(animate) {
  const past = jobID === 2
  panel.querySelectorAll('.picker button').forEach(el=>{
    el.setAttribute('aria-pressed', (+el.dataset.job===2) === past)
  })
  panel.querySelectorAll('.job').forEach(n => {
    n.hidden = n.classList.contains('past') !== past
    if (animate && !n.hidden && !nominal.matches)
      n.animate([{transform:'translateY(9px)',opacity:.1},{transform:'none',opacity:1}],
        {duration:240,easing:'ease-out'})
  })
  page.scrollTop=0
}
function chooseJob(i) {
  foldNote()
  jobID = i
  writeRoute(address(2, -1, i), true)
  showJobGroup(true)
}

function projectIllustration({slug, story, repo}) {
  if (story.steps) {
    const steps = story.steps.map(([path,es,en,ref]) =>
      '<li>'+link(repo+'/'+path,'<b>'+t(es,en)+ic('ArrowUpRight')+'</b><span>'+ref+'</span>',false)+'</li>')
    return '<ol class="qaSteps">'+steps.join('')+'</ol><div class="qaSource">'+
      link(repo, ic('Github')+t('Repositorio','Repository'))+
      link(repo+'/'+story.workflow,t('Flujo de GitHub Actions','GitHub Actions workflow'))+'</div>'
  }
  if (slug === 'agile') {
    const shortcuts = [['F3','Guardar venta','Hold sale'],['F6','Ver guardadas','Held sales'],['Enter','Retomar la última','Resume latest']]
    return '<ul class="keyStrip">'+shortcuts.map(([key,es,en])=>
      '<li><kbd>'+key+'</kbd>'+t(es,en)+'</li>').join('')+'</ul>'
  }
  if (slug === 'calibrar') {
    const count = (n,label) => '<span><b>'+n+'</b>'+label+'</span>'
    return '<div class="stockFlow" aria-hidden="true">'+
      count(6,t('Filtros','Filters'))+ic('ArrowRight')+count(5,t('Borrador','Draft'))+
      '<svg class="fork" viewBox="0 0 32 48" fill="none" stroke="currentColor" stroke-width="1.5">'+
        '<path d="M1 24H9L20 6H30M9 24L20 42H30M25 2L30 6L25 10M25 38L30 42L25 46"/></svg>'+
      '<div>'+count(5,t('Al completar','Completed'))+count(6,t('Al cancelar','Canceled'))+'</div></div>'
  }
  if (slug === 'jidou-navi') {
    return '<div class="photoPin" aria-hidden="true">'+
      '<span>'+img('insects')+'<b>EXIF</b></span>'+
      '<svg viewBox="0 0 160 52" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 38H66L98 12H157"/><path d="M150 6L157 12L150 18"/></svg>'+
      '<span>'+img('logo0')+'PostGIS</span></div>'
  }
  return ''
}
function projectStory(project) {
  const story = project.story
  if (!story) return ''
  const expanded = history.state?.story === project.slug
  return '<details class="projectStory"'+(expanded?' open':'')+'><summary>'+
    '<i aria-hidden="true"></i><span>'+tr(story.title)+'</span>'+ic('ChevronRight')+
    '</summary><div class="storyBody">'+tr(story.body).map(para).join('')+
    projectIllustration(project)+'</div></details>'
}
// Keep one disclosure in the case's own history entry, including a language
// switch or a return from Contact. A disclosure never adds a Back step.
panel.addEventListener('toggle', event => {
  const story = event.target
  if (!story.matches('.projectStory') || part < 0) return
  const id = story.open ? projects[part].slug : null
  if ((history.state?.story || null) === id) return
  saveGallery({story:id})
  if (story.open) story.scrollIntoView({block:'nearest',behavior:nominal.matches?'instant':'smooth'})
},true)
function projectsPage() {
  if (part === -1)
    return (
      '<div class="products">' +
      projects
        .map(
          (p, i) =>
            '<a class="product" href="'+pageURL(address(1, i))+'" data-project="' +
            i +
            '">' +
            logo('logo' + i) +
            '<span><b>' +
            p.title +
            '</b><small>' +
            tr(p.preview || p.summary) + (p.jlrt ? ' · JLRT' : '') +
            '</small></span>' +
            ic('ArrowRight') +
            '</a>',
        )
        .join('') +
      '</div>'
    )
  const p = projects[part], origin = projectReturn()
  const team = !p.jlrt || origin.url === address(2,-1,1) || origin.url === address(2) ? '' :
    ' <span>· <a class="roleLink" href="' + address(2,-1,1) + '">JLRT</a></span>'
  return (
    '<div class="case"><button class="back">' +
    ic('ArrowLeft') +
    origin.label +
    '</button><div class="caseProduct"><div class="heading">' +
    logo('logo' + part) +
    '<h2 tabindex="-1">' + p.title + '</h2></div>' +
    (p.jlrt ? '<small>' + tr(p.summary) + team + '</small>' : '') +
    '</div>' +
    (part === 0 ? machineLine() : '') +
    techLine(toolsByProject[part]) +
    '<p class="contribution"><strong>'+t('Mi aporte','My role')+'</strong> '+tr(p.contribution)+'</p>' +
    tr(p.copy).map(para).join('') +
    projectStory(p) +
    '<div class="actionlinks">' +
    link(p.site, t('Visitar ', 'Visit ') + p.title) +
    (p.extra ? link(p.extra[1], p.extra[0]) : '') +
    (p.jlrt ? '<a class="caseContact" href="'+address(5)+'">'+ic('Mail')+
      (p.inquiryLabel ? tr(p.inquiryLabel) : t('Consultar por ', 'Ask about ') + p.title)+'</a>' : '') +
    '</div></div>'
  )
}
// On phones the skills often start below the fold. Play the cut once
// when it first comes into view, including when a reading view is restored.
const revealSkills = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.replace('waiting','revealed')
    revealSkills.unobserve(entry.target)
  }
})
// One return target. Exploring changes its destination, not its anchor.
const sectionBack = document.createElement('button')
sectionBack.type = 'button'
let projectBack, quickExplore
const phoneBar = () => getComputedStyle($('#switcher')).position === 'fixed'
// Only an overlaid Back button can collide with labels on the scene.
const backBounds = () => sectionBack.parentElement === detail
  ? sectionBack.getBoundingClientRect() : new DOMRect()
function placeSectionBack() {
  if (active < 0) return
  const actions = $('#phoneActions')
  const dock = getComputedStyle(actions).display !== 'none' ? actions : null
  const focused = document.activeElement
  if (part >= 0) {
    sectionBack.remove()
    const dest = dock || panel.querySelector('.case')
    if (projectBack.parentElement !== dest) dest.prepend(projectBack)
    if (focused === projectBack) projectBack.focus({preventScroll:true})
    return
  }
  const heading = panel.querySelector('.heading')
  if (quickExplore) {
    const parent = !big && dock && phoneBar() ? dock : heading
    if (quickExplore.parentElement !== parent) parent.append(quickExplore)
    if (focused === quickExplore && !big)
      (quickExplore.offsetWidth ? quickExplore : scene.querySelector('.enterScene'))?.focus({preventScroll:true})
  }
  const source = !big && contactOrigin()
  sectionBack.className = (big ? 'sceneBack' : 'sectionBack') + ' returnTag'
  sectionBack.dataset.act = big ? 'zoom' : 'overview'
  sectionBack.title = big ? sceneBackLabel() : source
    ? t('Volver a ', 'Back to ') + source.title : t('Volver a los seis lugares','Back to all six places')
  sectionBack.setAttribute('aria-label', sectionBack.title)
  sectionBack.innerHTML = ic('Return') + '<span>' + (source && !dock ? sectionBack.title : t('Volver','Back')) + '</span>'
  const dest = dock || (big || getComputedStyle(detail).display === 'grid' ? detail : heading)
  if (sectionBack.parentElement === dest) return
  dest.prepend(sectionBack)
  if (focused === sectionBack) sectionBack.focus({preventScroll:true})
}
function read() {
  revealSkills.disconnect()
  if (active < 0) return
  const heading = part >= 0 ? '' :
    '<div class="heading"><h2 tabindex="-1">' + q(active) + '</h2>' +
    (active===1 ? link(links.github,ic('Github')+'<span class="sr">GitHub</span>',false) : '') +
    (active===4 ? '' : btn('zoom','Maximize2',t('Explorar','Explore') + ' · ' + where(active),
      '<span>' + t('Explorar','Explore') + '</span>', 'class="quickExplore"')) + '</div>'
  panel.innerHTML = heading + '<div class="copy">' +
    ([profile, projectsPage, experience, education, null, contact][active]?.() || '') +
    '</div>'
  for (const a of panel.querySelectorAll('a[href^="#"]')) a.href = pageURL(a.hash)
  $('#phoneActions').replaceChildren()
  projectBack = panel.querySelector('.case .back')
  quickExplore = panel.querySelector('.quickExplore')
  placeSectionBack()
  if (active === 2) career()
  dressPanel(panel)
  const skills = panel.querySelector('.daily .stack')
  if (skills && !nominal.matches) {
    skills.classList.add('waiting')
    revealSkills.observe(skills)
  }
  page.scrollTop = 0
}
// Camera offsets stay relative to each scene’s cover.
let rotator = 0,
  loaded = new Map(),
  version = 0,
  shown = 0
const projected = (p, angle, width, height) => {
  const camera = CAM[p.key],
    theta = (angle * Math.PI) / 24
  const cos = Math.cos(theta),
    sin = Math.sin(theta),
    span = camera.spans[angle]
  return p.pins.map(([x, y, h, key]) => {
    const u = (x - 0.5) * (camera.oldSpan || camera.spans[0]) + (camera.shiftU || 0)
    const v = ((y - 0.5) * (camera.oldSpan || camera.spans[0]) * 544) / 792
    const z = (v + (h - camera.y) * camera.cos) / camera.sin + (camera.shiftZ || 0)
    const ax = width * (0.5 + (u * cos - z * sin) / span)
    const ay =
      height *
      (0.5 +
        ((((z * cos + u * sin) * camera.sin - (h - (camera.focusY ?? camera.y)) * camera.cos) / span) * 792) /
          544)
    // Let the small Argentine flag on the flask show. Fade the offset
    // around the sides of the desk so the thread doesn't cross the shelf.
    if (key === 'mate') {
      const reach = Math.min(36, width * .091) * Math.max(0,cos)
      return {ax,ay,x:ax-reach,y:ay+reach/3}
    }
    // Keep the sleeve visible and point to the spindle from above it.
    return { ax, ay, x: ax, y: key === 'album' ? ay - Math.max(26, width * .061) : ay }
  })
}
// Push overlapping hit targets apart in CSS pixels, leaving the object anchors intact.
function spacePins(points, width, height, size) {
  const gap = size + 3,
    margin = size / 2 + 1
  const bound = (n, limit) => Math.max(margin, Math.min(limit - margin, n))
  function rows() {
    const sorted = [...points].sort((a,b)=>a.ay-b.ay)
    const split = Math.floor(sorted.length/2)
    for(const [row,line] of [sorted.slice(0,split),sorted.slice(split)].entries()){
      const pitch = Math.min(gap,(width-size)/(line.length-1))
      line.sort((a,b)=>a.ax-b.ax).forEach((p,i)=>{
        p.x=width/2+(i-(line.length-1)/2)*pitch
        p.y=height/2+(row-.5)*gap
      })
    }
    return points
  }
  if (points.length > 4 && height < 3.6 * gap) return rows()
  for (let step = 0; step < 36; step++) {
    let changed = false
    for (let i = 0; i < points.length; i++) {
      const a = points[i]
      a.x = bound(a.x, width)
      a.y = bound(a.y, height)
      for (let j = 0; j < i; j++) {
        const b = points[j],
          dx = a.x - b.x,
          dy = a.y - b.y
        if (Math.max(Math.abs(dx), Math.abs(dy)) >= gap - 0.05) continue
        const axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
        const delta = a[axis] - b[axis],
          amount = ((gap - Math.abs(delta)) / 2) * (Math.sign(delta) || 1)
        a[axis] += amount
        b[axis] -= amount
        changed = true
      }
    }
    if (!changed) break
  }
  if(points.length>=3 && points.some((p,i)=>Math.min(p.x,width-p.x,p.y,height-p.y)<size/2 ||
        points.slice(i+1).some(o=>Math.max(Math.abs(o.x-p.x),Math.abs(o.y-p.y))<size)))return rows()
  return points
}
// Intervals in the 48 local renders. Measured against actual scene depth
// (Iteraciones/ajustes/profundidad.mjs), then checked against the silhouettes.
// A hidden shelf or bike should never point to the back of a wall.
function inSight(key, angle) {
  switch (key) {
    case 'album': return angle <= 7 || angle >= 35
    case 'books': return angle <= 7 || angle >= 34 && angle !== 37
    case 'mate': return angle <= 17 || angle >= 28
    case 'monitor': return angle <= 6 || angle >= 10 && angle <= 31 || angle >= 34
    case 'insects': return angle <= 30 || angle >= 38
    case 'pad': return angle <= 11 || angle >= 27
    case 'straps': return angle <= 17 || angle >= 34
    case 'recep1': return angle <= 15 || angle >= 46
    case 'aibo': return angle <= 13 || angle >= 22 && angle <= 32 || angle >= 45
    case 'bikes': return angle >= 2 && angle <= 10 || angle >= 27 && angle <= 29
    default: return true
  }
}
function positionPins(reveal = noteSource) {
  if (active < 0 || part >= 0 || !big) return
  const model = scene.querySelector('.model')
  if (!model || !model.clientWidth) return
  const p = places[active],
    w = model.clientWidth,
    h = model.clientHeight
  const pins = model.querySelectorAll('.pin')
  if (!pins.length) return
  queueCamera()
  const angle=mod((p.angle || 0) + shown)
  const points=projected(p,angle,w,h).filter((point,i)=>{
    const el=pins[i]
    const visible=inSight(p.pins[i][3],angle)
    if(!visible && el===document.activeElement)model.focus({preventScroll:true})
    el.hidden=!visible
    point.el=el
    return visible
  })
  if(!points.length)return
  const size = points[0].el.offsetWidth/lens.scale
  spacePins(points,w,h,size)
  if (lens.scale > 1) {
    // Keep a visible marker clear of the fixed Back button while panning.
    // Its thread still goes to the original anchor on the artwork.
    const rect = model.getBoundingClientRect()
    const bounds = scene.getBoundingClientRect()
    const back = backBounds()
    const right = (back.right + 6 - rect.left)/lens.scale + size/2
    const lower = (back.bottom + 6 - rect.top)/lens.scale + size/2
    for (const p of points) {
      if (p.x >= right || p.y >= lower || rect.left+p.x*lens.scale < bounds.left ||
          rect.top+p.y*lens.scale < bounds.top) continue
      const free = (x,y) => points.every(other => p === other ||
        Math.max(Math.abs(x-other.x),Math.abs(y-other.y)) >= size)
      if ((right-p.x < lower-p.y || !free(p.x,lower)) && free(right,p.y)) p.x = right
      else if (free(p.x,lower)) p.y = lower
    }
  }
  points.forEach(
    ({ x, y, ax, ay, el }) => {
      // The button is inverse-scaled so it stays the same size. Its leader
      // must still reach the object in the magnified image.
      const r=Math.hypot(ay-y,ax-x)*lens.scale
      el.style.left = (100 * x) / w + '%'
      el.style.top = (100 * y) / h + '%'
      el.style.setProperty('--thread', r > 8 ? r + 'px' : '0px')
      el.style.setProperty('--bearing', Math.atan2(ay - y, ax - x) + 'rad')
    },
  )
  // The note changes the available area. Keep the selected object in view.
  if (reveal?.matches('.pin:not([hidden])')) keepPinVisible(reveal)
  else if (lens.scale > 1 && document.activeElement?.matches('.pin:focus-visible'))
    keepPinVisible(document.activeElement)
  fitLabel()
}
// The desk has tooltips instead of the always-visible pairs of labels.
// Their type stays at screen size even when the camera is zoomed in.
function fitOfficeLabel() {
  const bounds = scene.getBoundingClientRect()
  for (const pin of scene.querySelectorAll('.pin[data-object]:is(:hover,:focus-visible)')) {
    const label = pin.querySelector('span')
    if (!label.offsetWidth) continue
    const rect = pin.getBoundingClientRect()
    const x = rect.left + rect.width / 2, half = label.offsetWidth / 2 + 6
    let center = Math.max(bounds.left+half, Math.min(bounds.right-half, x))
    const back = backBounds()
    if (rect.top-label.offsetHeight < back.bottom+5 && center-half < back.right+8 &&
        back.right+8+2*half <= bounds.right)
      center = back.right+8+half
    const top = center-half < back.right+8 ? Math.max(bounds.top,back.bottom) : bounds.top
    label.style.translate = (center-x) + 'px'
    label.classList.toggle('below', rect.top - label.offsetHeight < top + 5)
  }
}
function fitLabel() {
  const all = scene.querySelectorAll('.pin:not([hidden]) span')
  if (!all.length) return
  const bounds = scene.getBoundingClientRect()
  // A tag belongs to its diamond. A clipped target stays in the tab order
  // so focusing it pans the camera back, without a floating label at the edge.
  const labels = Array.from(all).filter(label => {
    const button = label.parentNode
    let outside = false
    if (lens.scale > 1) {
      const r = button.getBoundingClientRect()
      outside = r.left < bounds.left || r.right > bounds.right ||
        r.top < bounds.top || r.bottom > bounds.bottom
    }
    button.classList.toggle('outside', outside)
    return !outside
  })
  if (!labels.length) return
  if (active === 4) return fitOfficeLabel()
  const place = places[active]
  const frame = mod((place.angle || 0) + shown)
  const model = scene.querySelector('.model').getBoundingClientRect()
  const roof = model.top + (CAM[place.key].top[frame] / 544) * model.height
  const edge = CAM[place.key].bottom[frame]
  const limit = lens.scale > 1 ? bounds.bottom : scene.querySelector('.loc').getBoundingClientRect().top
  const clamp = (x, min, max) => Math.max(min, Math.min(x, max))
  const tags = labels.map(label => {
    const pin = label.parentNode.getBoundingClientRect()
    const x = pin.left + pin.width / 2, y = pin.top + pin.height / 2
    const half = label.offsetWidth / 2
    const center = clamp(x, bounds.left + half + 7, bounds.right - half - 7)
    return { label, pin, x, y, half, center, h: label.offsetHeight }
  }).sort((a,b) => a.x - b.x)

  // A sideways callout can clear a narrow screen, or a vertical pair like
  // the desk and the map in Locus. Use the actual outline of this frame.
  // At some rotations a label lands in the top left, where Back lives.
  // Reserve only its actual footprint so other labels still hug the roof.
  const back = backBounds()
  const behindBack = (left,top) => left < back.right + 9 && top < back.bottom + 9
  const aligned = tags.length === 2 && Math.abs(tags[1].x - tags[0].x) < 23
  const leftEdge = model.left + edge.findIndex(v => v > 0) * model.width / edge.length
  const rightEdge = model.left + (edge.findLastIndex(v => v > 0)+1) * model.width / edge.length
  const needsRoom = lens.scale === 1 && tags.some(t => roof-bounds.top < t.h+14)
  const sideSpace = tags.every(({half},i) =>
    (i ? bounds.right-rightEdge : leftEdge-bounds.left) >= 2*half+24)
  const preferSides = bounds.height < 310 || (needsRoom && sideSpace)
  const column = aligned && lens.scale === 1 &&
    Math.abs(tags[1].y-tags[0].y) >= (tags[0].h+tags[1].h)/2+4
  const widest = Math.max(...tags.map(t => 2*t.half))
  // Slide the two captions apart while each line still meets its own caption.
  if (tags.length === 2) {
    const [a, b] = tags
    const extra = a.half + b.half + 12 - (b.center - a.center)
    const leftRoom = Math.min(a.center - bounds.left - a.half - 7, a.center - a.x + a.half - 6)
    const rightRoom = Math.min(bounds.right - b.half - 7 - b.center, b.x + b.half - 6 - b.center)
    if (extra > 0 && extra <= leftRoom + rightRoom && Math.min(leftRoom,rightRoom) >= 0) {
      const shift = clamp(extra / 2, extra - rightRoom, leftRoom)
      a.center -= shift
      b.center += extra - shift
    }
  }
  // Clear the silhouette at normal scale. When enlarged, keep the caption
  // near its marker. Test both sides against the other diamond and caption.
  const choices = tags.map(tag => {
    const {pin, center, h, half} = tag
    const ceiling = behindBack(center-half, bounds.top) ? back.bottom+9 : bounds.top
    const above = pin.top + pin.height * .05, below = pin.bottom - pin.height * .05
    // A foreground marker can lead out below the base instead of drawing
    // its line across the whole scene. Keep the location caption clear.
    const col = x => clamp(Math.floor((x - model.left) * edge.length / model.width), 0, edge.length - 1)
    const base = Math.max(...edge.slice(col(center-half-3),col(center+half+3)+1))
    const floor = model.top + (base / 544) * model.height
    // If two diamonds line up, take the lower lead down to the base.
    // Otherwise the caption covers the subject, or its line crosses the other pin.
    const stacked = aligned && tag.y === Math.max(...tags.map(t => t.y))
    const front = lens.scale === 1 && (stacked || tag.y > model.top + .64 * model.height)
      && limit - floor >= h + (stacked ? 8 : 14)
    // Each marker can point in its own direction. Score the label and
    // the line together so a long lead can't cross another control.
    const result = []
    function add(cx, top, cost, placement) {
      if (behindBack(cx-half,top)) return
      const line = placement.side
        ? {x:tag.x, y:tag.y, endX:cx + (placement.side==='right' ? -half : half), endY:tag.y}
        : {x:tag.x, y:tag.y, endX:tag.x, endY:top+(placement.bottom ? 0 : h)}
      const crosses = (x,y,w,height) =>
        x+w > Math.min(line.x,line.endX) && x-w < Math.max(line.x,line.endX) &&
        y+height > Math.min(line.y,line.endY) && y-height < Math.max(line.y,line.endY)
      for (const other of tags) {
        if (other === tag) continue
        if (Math.abs(other.x-cx) < half+18 && Math.abs(other.y-top-h/2) < h/2+18) return
        if (crosses(other.x,other.y,15,15)) cost += 500
      }
      result.push({cx,top,cost,crosses,...placement})
    }
    if (tag.y-h/2 >= bounds.top+3 && tag.y+h/2 <= limit-3) {
      for (const right of [true,false]) {
        const space = (right ? bounds.right-tag.x : tag.x-bounds.left)-8
        const reach = (right ? rightEdge-tag.x : tag.x-leftEdge)+16
        const room = space-2*half
        if (room < 21) continue
        const preferred = clamp(reach,21,column ? Math.max(21,space-widest) : room)
        const outer = right === (column ? (tags[0].x+tags[1].x > bounds.left+bounds.right) : tag === tags.at(-1))
        const cost = (column || preferSides ? 0 : 90) + (outer ? 0 : 12)
        for (const gap of new Set([preferred,21,room])) {
          const cx = tag.x + (right ? 1 : -1)*(gap+half)
          add(cx,tag.y-h/2,cost + (gap === preferred ? 0 : 10),{side:right?'right':'left',gap})
        }
      }
    }
    for (const bottom of [false, true]) {
      const room = (bottom ? limit - below : above - ceiling) - h - 8
      if (room < 0) continue
      const dist = bottom ? (front ? floor - below + 8 : 8) : lens.scale > 1 ? 24 : pin.top - roof + 12
      const target = clamp(dist, 0, room)
      for (const lift of [target, 0, room, Math.min(room, target + h + 11)]) {
        const top = bottom ? below + lift : above - lift - h
        const cost = (bottom !== front ? 30 : 0) + Math.abs(target - lift) + (preferSides || column ? 25 : 0)
        add(center,top,cost,{bottom,lift})
      }
    }
    // In extreme crops a diamond alone is preferable to a label that
    // would intercept a different button. Its accessible name remains.
    result.push({hidden:true,cost:10000})
    return result
  })
  // One to three visible labels. Each new candidate must clear every
  // previously placed caption. Prune as soon as the partial cost loses.
  let best, price = Infinity
  const placed = []
  function placeLabels(i, cost) {
    if (i === choices.length) {
      best = placed.slice()
      price = cost
      return
    }
    next: for (const b of choices[i]) {
      let value = cost + b.cost
      if (value >= price) continue
      for (let j=0; j<i && !b.hidden; j++) {
        const a = placed[j]
        if (a.hidden) continue
        const l = tags[j], r = tags[i]
        if (Math.abs(a.cx-b.cx) < l.half+r.half+7 &&
            a.top < b.top+r.h+4 && b.top < a.top+l.h+4) continue next
        if (a.crosses(b.cx,b.top+r.h/2,r.half+2,r.h/2+2) ||
            b.crosses(a.cx,a.top+l.h/2,l.half+2,l.h/2+2)) value += 500
      }
      if (value >= price) continue
      placed.push(b)
      placeLabels(i+1, value)
      placed.pop()
    }
  }
  placeLabels(0, 0)
  tags.forEach(({label, center, x}, i) => {
    const choice = best[i]
    const pin = label.parentNode
    pin.classList.toggle('compact', !!choice.hidden)
    if (choice.hidden) return
    if (choice.side) {
      pin.dataset.side = choice.side
      pin.style.setProperty('--reach',choice.gap+'px')
      label.classList.remove('below')
      label.style.translate = '0 -50%'
      return
    }
    pin.removeAttribute('data-side')
    // With one label above and one below, the upper caption can stay
    // centered over its own lead even on a narrow phone.
    if (tags.length === 2 && lens.scale === 1 && !choice.bottom && best.some(o => o?.bottom) &&
        choice.top + tags[i].h < roof && best.some(o => o?.top > choice.top + tags[i].h + 9)) {
      const pad = tags[i].half + 7
      const target = clamp(x, bounds.left + pad, bounds.right - pad)
      if (!behindBack(target-tags[i].half,choice.top)) center = target
    }
    label.style.translate = (center - x) + 'px'
    label.parentNode.style.setProperty('--lift', Math.round(choice.lift) + 'px')
    label.classList.toggle('below', choice.bottom)
  })
}
const observer = new ResizeObserver(() => {
  updateLens()
  positionPins()
  placeNote()
})
// A detached Image can keep downloading until its source is cleared.
function dropFrame(index, item) {
  loaded.delete(index)
  if (!item.ready) item.pic.removeAttribute('src')
}
// While an angle is decoding, keep only the newest drag target in the queue.
let waitingForSlot = false
function decodeFrame(j, speculative = false) {
  const cache = loaded
  const cached = cache.get(j)
  if (cached) {
    if (!speculative) cached.speculative = false
    return cached
  }
  const pending = [...cache.entries()].filter(([, item]) => !item.ready)
  if (pending.length >= 3) {
    if (speculative || gesture || entering) return null
    // Give a deliberate turn the next slot, even if earlier requests hang.
    const [key, stale] = pending.find(([, item]) => item.speculative) || pending[0]
    dropFrame(key, stale)
  }
  const pic = new Image()
  pic.decoding = 'async'
  const started = performance.now()
  pic.src = A[frameKey(places[active], j)]
  const request = { ready: false, pic, speculative }
  request.done = pic
    .decode()
    .then(
      () => {
        trackFrame(started)
        request.ready = true
        return true
      },
      () => {
        if (cache.get(j) === request) cache.delete(j)
        return false
      },
    )
    .finally(() => {
      if (cache !== loaded || (cache.has(j) && cache.get(j) !== request)) return
      const current = mod(Math.round(offset))
      if (part >= 0 || (j !== shown && j !== current && j !== mod(current - 1) && j !== mod(current + 1)))
        cache.delete(j)
      if (waitingForSlot && part < 0) {
        waitingForSlot = false
        frame(offset)
      }
    })
  cache.set(j, request)
  return request
}
// On pause keep the requested angle. A new room or lighting needs a new cache.
let ringTimer
function discardFrames(all = false) {
  clearTimeout(ringTimer)
  for (const [index, item] of loaded) {
    if (!item.ready && (all || item.speculative)) dropFrame(index, item)
  }
  if (all) loaded = new Map()
}
function pauseScene() {
  // Releasing the pointer in a different tab may never end the drag here.
  if (gesture) {
    holdFrame()
    blockPinClick = true
  }
  // A quick exit can precede the delayed save after a tap or wheel zoom.
  if (big && active >= 0 && currentRoute() === exploreAddress()) rememberCamera()
  if (active >= 0) {
    const scroll = readingPosition()
    const saved = history.state?.scroll
    if (Object.keys(scroll).some(key => scroll[key] !== (saved?.[key] ?? 0))) saveGallery({scroll})
  }
  discardFrames()
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseScene() })
window.addEventListener('pagehide', pauseScene)
// Only warm neighbouring angles while the camera can move. During
// the entrance we already know which way it will turn.
function loadRing(j = 0) {
  if (active < 0 || part >= 0 || document.hidden) return
  if (!big && (!entering || !j)) return discardFrames()
  const keep = new Set([j, mod(j - 1), mod(j + 1), shown])
  for (const [index, item] of loaded) {
    if (!keep.has(index) && (item.ready || item.speculative)) dropFrame(index, item)
  }
  const next = entering ? [mod(j - Math.sign(places[active].coverTurn))] : [mod(j - 1), mod(j + 1)]
  if (!navigator.connection?.saveData)
    for (const side of next) if (side) decodeFrame(side, true)
}
function frame(f, refresh = false, saveTurn = false, intermediate = false) {
  if (active < 0 || part >= 0) return
  clearTimeout(ringTimer)
  offset = f
  const j = mod(Math.round(f)),
    n = ++version,
    p = places[active]
  const current = scene.querySelector('.world')
  if (!current) return
  const draw = (ok = true) => {
    if (n !== version || part >= 0 || active < 0 || !current.isConnected) return
    if (!ok) {
      offset = shown
      announce(
        t(
          'No cargó ese ángulo. Volvé a girar para reintentar.',
          'This angle didn’t load. Turn again to retry.',
        ),
      )
      return
    }
    if (req) {
      // Show the decoded element itself. Assigning the URL again can
      // trigger a second request on devices with a cold or disabled cache.
      req.pic.className = 'world'
      req.pic.alt = ''
      req.pic.draggable = false
      current.replaceWith(req.pic)
    } else {
      const src = sceneSource(frameKey(p, j))
      if (current.getAttribute('src') !== src) {
        if (loaded.get(shown)?.pic === current) loaded.delete(shown)
        current.src = src
      }
    }
    shown = j
    if (!big) hintPins()
    positionPins()
    // Only a successfully displayed destination should survive immediate Back.
    if (saveTurn && big && !gesture && currentRoute() === exploreAddress()) rememberCamera()
    if (noteSource && big) placeNote()
    if (intermediate) return
    // Skip the first pair of neighbours when passing through rooms.
    // A deliberate turn still requests its target immediately.
    if (big && !j && !loaded.size && !document.hidden) {
      ringTimer = setTimeout(() => {
        if (n === version && turnTarget === null && !gesture) loadRing(j)
      }, 250)
    } else loadRing(j)
  }
  // Every resting angle has an inline preview. sceneSource upgrades
  // it once the full frame is ready, without blocking the navigation.
  const needsDecode = (refresh || j !== shown) && j !== 0
  const req = needsDecode ? decodeFrame(j) : null
  waitingForSlot = needsDecode && !req
  if (waitingForSlot) return
  if (!req || req.ready) draw()
  else req.done.then(draw)
}
// Turn from the street to the desk as the Hyatt grows out of the cover.
let entering = false, turnTarget = null
// Keep the frame the visitor actually touched, including during a slow decode.
function holdFrame() {
  cancelAnimationFrame(rotator)
  entering = false
  turnTarget = null
  waitingForSlot = false
  version++
  offset = shown
  if (gesture) {
    const { pin, id } = gesture
    gesture = null
    scene.classList.remove('moving')
    for (const el of [pin, scene]) if (el?.hasPointerCapture(id)) el.releasePointerCapture(id)
  }
  // A tap can stop a turn while the same angle is changing light.
  // Keep that decode alive without moving away from the touched object.
  if (active === officeIndex && shown &&
      scene.querySelector('.world')?.getAttribute('src') !== A[frameKey(places[active], shown)])
    frame(shown, true)
}
function finishEntry() {
  if (!entering) return
  entering = false
  cancelAnimationFrame(rotator)
  frame(0)
}
function spin(steps, kind = 'step') {
  foldNote(noteBox.contains(document.activeElement),true)
  if (active === -1 || part >= 0) return
  cancelAnimationFrame(rotator)
  // Repeated taps advance from the requested angle, not a half-drawn frame.
  // An actual drag, lens change, or selection still takes over immediately.
  const from = offset
  const target = kind === 'step' ? turnTarget ?? Math.round(from) : Math.round(from)
  const to = target + steps
  const entry = kind === 'entry'
  entering = entry
  turnTarget = kind === 'step' ? to : null
  // A cold intermediate frame would arrive after the next angle. Show the
  // warm neighbour immediately and give the final angle the first request.
  if (kind === 'step' && !nominal.matches && limitFrames() && Math.abs(to-from)>1) {
    const near = mod(shown+Math.sign(to-from))
    if (near!==mod(to) && loaded.get(near)?.ready) frame(near,false,false,true)
    turnTarget = null
    frame(to,false,true)
    return
  }
  if (nominal.matches || from === to) {
    entering = false
    turnTarget = null
    frame(to, false, !entry)
    return
  }
  const start = performance.now()
  const length = entry ? 612 : Math.min(335, 135 + Math.abs(to - from) * 31)
  let requested
  function play(ts) {
    const f = Math.max(0, Math.min(1, (ts - start) / length))
    const progress = entry ? f*f*(3-2*f) : 1-(1-f)**2
    // On slow connections reserve bandwidth for the destination. Avoid
    // re-laying out every marker multiple times for an identical angle.
    const angle = from + (to - from) * progress
    if (!entry || f === 1 || !warming.has(frameKey(places[active]))) {
      if (Math.round(angle) !== requested) {
        requested = Math.round(angle)
        frame(angle, false, !entry && requested === to)
      } else if (Math.round(offset) === requested) offset = angle
    }
    if (f < 1) rotator = requestAnimationFrame(play)
    else {
      entering = false
      turnTarget = null
    }
  }
  rotator = requestAnimationFrame(play)
}
const officeSymbols = {
  mate:'Coffee', pad:'Gamepad2', monitor:'Github', insects:'MapPin',
  books:'BookOpen', straps:'Dumbbell', album:'Disc3',
}
function pinLayer() {
  const p = places[active]
  const controls = document.createElement('div')
  controls.className = 'markers'
  controls.innerHTML = p.pins
    .map(([x, y, height, v]) => {
      const object = active === 4
      const label = object
        ? tr(
            {
              insects: ['Expendedoras de Japón', 'Vending machines in Japan'],
              mate: ['Mate y café', 'Mate & coffee'],
              pad: ['Steam', 'Steam'],
              books: ['La biblioteca', 'Bookshelf'],
              album: ['Música', 'Music'],
              straps: ['Entrenamiento', 'Training'],
              monitor: ['GitHub','GitHub'],
            }[v],
          )
        : tr((closeUps[v] || p).noteTitle)
      return (
        '<button class="pin" style="left:' +
        x * 100 +
        '%;top:' +
        y * 100 +
        '%" ' +
        (object ? 'aria-expanded="false" data-object' : 'aria-expanded="false" data-peek') +
        '="' +
        v +
        '" aria-label="' +
        label +
        '"><b aria-hidden="true">' + (object ? ic(officeSymbols[v]) : '') + '</b><span>' +
        label +
        '</span></button>'
      )
    })
    .join('')
  const model = scene.querySelector('.model')
  model.appendChild(controls)
  observer.disconnect()
  observer.observe(model)
  positionPins()
}
function hintPins(){
  const marks=scene.querySelector('.hints')
  if(!marks)return
  const p=places[active],angle=mod((p.angle||0)+shown)
  marks.innerHTML=projected(p,angle,100,100).map(({ax,ay},i)=>{
    if(!inSight(p.pins[i][3],angle))return ''
    return '<i data-key="'+p.pins[i][3]+'" style="left:'+ax+'%;top:'+ay+'%;--delay:'+i*38+'ms"></i>'
  }).join('')
}
// The surrounding button opens the entire place. Carry a nearby
// diamond into the full-size scene if it was directly selected.
function tappedHint(e) {
  if (big || !e.detail || !e.target.closest('.enterScene')) return null
  // Mobile WebKit can send a compatibility mouse click after a touch.
  let result = null, radius = e.pointerType==='touch' || matchMedia('(pointer: coarse)').matches ? 24 : 15
  for (const mark of scene.querySelectorAll('.hints i')) {
    if (Number(getComputedStyle(mark).opacity)<.35) continue
    const r=mark.getBoundingClientRect()
    const distance=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
    if (distance<radius) { radius=distance; result={key:mark.dataset.key} }
  }
  return result
}
function stationFromWork() {
  return active === 0 && fromPage() === '#experiencia/hoteleria'
}
function sceneBackLabel() {
  if (active === 4) {
    if (noteSource) return t('Volver al escritorio', 'Back to my desk')
    return fromPage() && fromPage() !== '#inicio'
      ? t('Volver a la vista anterior', 'Back to previous view') : t('Volver al inicio', 'Back to home')
  }
  return stationFromWork() ? t('Volver a Experiencia', 'Back to Experience') : t('Volver a ', 'Back to ') + q(active)
}
function controls() {
  const model = scene.querySelector('.model')
  const caption = scene.querySelector('.loc')
  model.querySelector('.markers,.hints')?.remove()
  model.removeAttribute('tabindex')
  model.removeAttribute('role')
  model.removeAttribute('aria-label')
  tools.replaceChildren()
  const place = where(active)
  if (!big) {
    model.insertAdjacentHTML('beforeend','<span class="hints" aria-hidden="true"></span>')
    hintPins()
    // The picture and its caption are a single native action.
    caption.innerHTML =
      '<button class="enterScene" data-act="zoom"><span>' +
      place +
      (active === 0 ? '<small>'+t('Encargado de turno', 'Shift Leader')+' · 2021</small>' : '') +
      '</span><strong>' +
      ic('Maximize2') +
      t('Explorar', 'Explore') +
      '</strong></button>'
    return
  }
  caption.textContent = place
  model.tabIndex = 0
  model.setAttribute('role', 'group')
  model.setAttribute('aria-label', place + ' · ' + t('Girá con las flechas', 'Use arrow keys to rotate'))
  pinLayer()
  tools.innerHTML =
    '<div class="controls">' +
    btn('left', 'Orbit', t('Girar a la izquierda', 'Rotate left')) +
    btn('right', 'Orbit', t('Girar a la derecha', 'Rotate right')) +
    '<i></i>' +
    lensTools() +
    '</div>'
  updateLens()
}
function listen() {
  const a = art[active]
  a.querySelector('.pick').outerHTML =
    '<div class="inside"><div class="model">' +
    img(frameKey(places[active],offset), '', 'world') +
    '</div><div class="loc"></div></div>'
  controls()
  frame(offset)
}
function release(k) {
  settling?.cancel()
  settling = null
  const a = art[k],
    p = places[k]
  a.innerHTML =
    '<a class="pick" href="' + pageURL(address(k)) + '" data-go="' +
    k +
    '"><span class="model">' +
    img(coverKey(p), '', 'world') +
    '</span><span class="cap"><b>' +
    q(k) +
    '</b></span></a>'
}
function dims() {
  return art.map((a) => a.querySelector('.world').getBoundingClientRect())
}
const diff = (a, b) =>
  'translate(' +
  (a.left - b.left + (a.width - b.width) / 2) +
  'px,' +
  (a.top - b.top + (a.height - b.height) / 2) +
  'px) scale(' +
  a.width / b.width +
  ')'
let moves = []
let finishTyping
function stopMotion() {
  finishTyping?.()
  for (const anim of moves) anim.cancel()
  moves = []
}
function fly(rects, from, slow = false) {
  if (nominal.matches) return
  let now = dims(),
    speed = slow ? 2.35 : 1,
    focus = active < 0 ? from : active
  const anim = (el, frames, d, delay = 0, easing = 'cubic-bezier(.22,.78,.14,1)') => {
    if (!el) return
    const animation = el.animate(frames, { duration: d * speed, delay: delay * speed, fill: 'backwards', easing })
    if (big && el.matches('.model')) animation.onfinish = fitLabel
    moves.push(animation)
  }
  art.forEach((a, i) => {
    const f = rects[i],
      b = now[i]
    const lead = focus === i
    if (!b.width || !f.width) {
      if (lead && active >= 0 && b.width) anim(a.querySelector('.model'),[
        {transform:'translateX(-6%) scale(.94)',opacity:0},
        {transform:'none',opacity:1}
      ],360)
      return
    }
    let curve = (i % 2 ? -1 : 1) * (lead ? 1.7 : 3)
    const pic = lead && active >= 0 ? a.querySelector('.model') : a.querySelector('.world')
    anim(
      pic,
      [
        { transform: diff(f, b) },
        {
          offset: 0.78,
          transform: 'translateY(-2px) rotate(' + curve + 'deg) scale(' + (lead ? '1.038' : '1.01') + ')',
        },
        { transform: 'none' },
      ],
      lead ? 670 : 525,
      lead ? 0 : (active >= 0 && from === -1 && i < 3 ? 79 : 0) + i * 8,
      'cubic-bezier(.26,.8,.2,1)',
    )
    anim(
      a.querySelector('.cap,.loc'),
      [
        { opacity: 0, transform: 'translateY(-9px)' },
        { opacity: 1, transform: 'none' },
      ],
      210,
      220 + i * 22,
    )
  })
  if (active >= 0) {
    anim(
      panel,
      [
        {
          opacity: 0,
          transform: 'translateX(90px) skew(-4deg)',
          clipPath: 'polygon(12% 0,13% 0,0% 100%,0% 100%)',
        },
        { opacity: 1, transform: 'none', clipPath: 'polygon(0% 0,115% 0,100% 100%,0 100%)' },
      ],
      395,
      130,
    )
    anim(
      panel.querySelector('h2'),
      [{ transform: 'translate(-24px,0) skew(-16deg)' }, { transform: 'none' }],
      290,
      215,
    )
    anim($('.markers'), [{ opacity: 0 }, { opacity: 1 }], 220, 445)
    if (sectionBack.parentElement === detail) anim(sectionBack, [{ opacity:0, translate:'12px 0' },{ opacity:1, translate:'0' }],180,185)
    anim(
      tools,
      [
        { opacity: 0, transform: 'translateY(9px)' },
        { opacity: 1, transform: 'none' },
      ],
      225,
      345,
    )
  }
}
function layout(k, proj, slow = false, init = false, job = 0, localeChanged = false, keepExploring = false, camera = null) {
  foldNote()
  resetLens()
  showCredit(false)
  const oldPart = part
  const wasList = active === 1 && oldPart >= 0 && k === 1 && proj === -1
  jobID = k === 2 ? job : 0
  if (letter.open) letter.close()
  holdFrame()
  let was = active
  const coverTurn = was===-1 && !init && !camera && !nominal.matches ? places[k]?.coverTurn || 0 : 0
  let same = was === k && k !== -1
  let rects = dims()
  stopMotion()
  closeMenu()
  if (!same) {
    observer.disconnect()
    if (was >= 0) release(was)
    active = k
    // Moving a hovered card into the detail view can skip pointerleave.
    // Invalidate its pending preview before restoring the home camera.
    if (was === -1 && k >= 0 && !init) previews.forEach(update => update())
    // The office is the Hobbies section itself. Other places have a reading view.
    big = k === 4 || (big && keepExploring && k >= 0 && proj < 0 && !job)

    // Start on a guaranteed preview. Restore the saved view through
    // frame() so an unavailable angle leaves a usable scene behind.
    offset = coverTurn
    discardFrames(true)
    shown = mod(offset)
    detail.classList.toggle('big', big)
  }
  if (same && big && k !== 4) {
    big = false
    detail.classList.remove('big')
    controls()
    frame(offset)
  }
  part = proj
  const savedSlide = history.state?.slide
  slide = part >= 0 && Number.isInteger(savedSlide) && savedSlide >= 0 && savedSlide < counts[part] ? savedSlide : 0
  document.body.classList.toggle('open', k >= 0)
  home.hidden = k >= 0
  detail.hidden = k < 0
  if (k < 0) {
    sectionBack.remove()
    $('#phoneActions').replaceChildren()
  }
  if (!same) {
    for (const [i, node] of art.entries()) {
      if (k < 0) {
        const pic = node.querySelector('.world')
        const cover = sceneSource(coverKey(places[i]))
        if (pic.getAttribute('src') !== cover) pic.src = cover
      }
      ;(k === -1 ? home : i === k ? scene : rail).appendChild(node)
    }
    if (k !== -1) {
      if (coverTurn) sceneSource(frameKey(places[k]))
      listen()
      if (coverTurn) spin(-coverTurn,'entry')
    }
  }
  gallery(!init && part >= 0 && part !== oldPart ? 'enter' : false)
  markCurrent()
  $('#brand').disabled = k < 0
  if (same && localeChanged) refreshScene()
  else if (same && part === -1) frame(offset)
  updateTitle()
  if (k >= 0) {
    read()
    if (!init) {
      const target = big
        ? scene.querySelector('.model')
        : wasList
          ? panel.querySelector('[data-project="' + oldPart + '"]')
          : part >= 0
            ? projectBack
            : k === 2 && jobID
              ? panel.querySelector(jobID===1 ? '.founding' : '[data-job="2"]')
              : page.querySelector('h2')
      target.focus({ preventScroll: true })
    }
  } else if (was >= 0) art[was].querySelector('.pick').focus({ preventScroll: true })
  if (!init) {
    window.scrollTo(0, 0)
    if (k < 0 && was >= 0) art[was].querySelector('.pick').scrollIntoView({ block: 'nearest' })
    if (wasList || (k === 2 && jobID)) {
      const row = document.activeElement
      if (row.closest('#page')) row.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }
  if (init && active !== -1 && !historyLoad) requestAnimationFrame(() => {
    window.scrollTo(0,0)
    if (active === 2 && jobID === 1) panel.querySelector('.founding')?.scrollIntoView({block:'nearest'})
  })
  if (!init && !same) {
    if (big && k !== 4) animateCut()
    else fly(rects, was, slow)
  }
  if (!init && same && !nominal.matches)
    panel.querySelector('.copy').animate(
      [
        { opacity: 0, transform: 'translateX(13px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 240, easing: 'ease-out' },
    )
}
function updateTitle() {
  if (active === 4) {
    sectionBack.title = sceneBackLabel()
    sectionBack.setAttribute('aria-label', sectionBack.title)
  }
  const item = noteSource?.matches('.pin') ? noteBox.querySelector('h3').textContent : ''
  const key = active < 0 ? 'inicio' : places[active].id + (part < 0 ? '' : '/' + slugs[part])
  const page = byKey.get(key)
  const title = tr(page.titles)
  document.title = item ? item + ' · ' + title : title
  const canonical = site + (key === 'inicio' && location.pathname === '/' ? '/' : page.paths[lang])
  const set = (selector, value) => {
    for (const el of document.head.querySelectorAll(selector)) el.content = value
  }
  document.querySelector('link[rel="canonical"]').href = canonical
  for (const el of document.querySelectorAll('link[hreflang]')) {
    const href = el.hreflang === 'x-default' && key === 'inicio' ? '/' : page.paths[Number(el.hreflang !== 'es')]
    el.href = site + href
  }
  set('[property="og:url"]', canonical)
  set('[property="og:locale"]', t('es_AR','en_US'))
  set('[property="og:locale:alternate"]', t('en_US','es_AR'))
  set('[property="og:title"],[name="twitter:title"]', title)
  set('[name="description"],[property="og:description"],[name="twitter:description"]', tr(page.descriptions))
  set('[property="og:image:alt"],[name="twitter:image:alt"]', tr(imageAlt))
}
const objectPaths = {
  mate:'mate-y-cafe', pad:'steam', monitor:'github', books:'libros', insects:'jidou-navi', album:'american-idiot', straps:'gym',
  tren:'tren', cajan:'caja', medb:'barra', keys:'llaves', lobby:'lobby', island:'isla',
  teppan:'descansos', entrada:'entrada', recep1:'bell-desk', bikes:'bicicletas', aibo:'aibo'
}
function exploreAddress(key = carryNote()?.key) {
  if (active === 4 && !key) return address(4)
  return address(active,-1,jobID) + t('/explorar','/explore') + (objectPaths[key] ? '/'+objectPaths[key] : '')
}
// Only browser history should know the framing. Shared URLs always open
// at a readable angle, including on a device with a different aspect ratio.
let pendingCamera
function rememberCamera() {
  clearTimeout(pendingCamera)
  const {scale, x, y} = lens
  const saved = history.state?.camera
  if (!saved && shown === 0 && scale === 1) return
  const camera = {id:active,angle:shown,scale,x,y,width:innerWidth,height:innerHeight}
  if (!saved || Object.keys(camera).some(key => camera[key] !== saved[key])) saveGallery({camera})
}
// Native Back doesn't pass through visit(). Keep just the final frame in
// the current entry, never an extra history step for each turn or wheel tick.
function queueCamera() {
  clearTimeout(pendingCamera)
  pendingCamera = setTimeout(() => {
    if (big && !gesture && shown === mod(Math.round(offset)) && currentRoute() === exploreAddress()) rememberCamera()
  }, 120)
}
function restoreExploration(selected, camera) {
  sceneTransition = true
  try {
    restoreNote(selected)
    if (camera?.scale > 1 && camera.width === innerWidth && camera.height === innerHeight) {
      Object.assign(lens, {scale:camera.scale, x:camera.x, y:camera.y})
      updateLens()
      positionPins()
      placeNote()
    }
  } finally { sceneTransition = false }
}
function zoom(navigate = true, choice = null, initial = false, camera = null, shortcut = false) {
  if (big && navigate) rememberCamera()
  if (active === 4) {
    if (noteSource) return foldNote(true,true)
    if (history.state?.from != null) return history.back()
    writeRoute(address(-1), true)
    return layout(-1, -1)
  }
  if (big) holdFrame()
  else finishEntry()
  if (navigate && big && stationFromWork()) return backInLanguage(address(2,-1,2))
  const base = address(active,-1,jobID)
  if (navigate && big && fromPage() === base.replace(/^#en\//, '#')) return backInLanguage(base)
  closeMenu()
  const previous = !big && navigate ? carryNote() : null
  if (!big && navigate) {
    rememberReading(shortcut ? '.quickExplore' : '.enterScene', previous?.key)
  }
  const selected = big ? null : choice ?? previous
  if (navigate) writeRoute(big ? base : exploreAddress(selected?.key), big)
  foldNote()
  let before = dims()
  stopMotion()
  resetLens()
  big = !big

  detail.classList.toggle('big', big)
  placeSectionBack()
  controls()
  // A shared link can point behind the current wall. Return to the
  // entrance on that link or when leaving a completely closed façade.
  const place=places[active], angle=mod((place.angle||0)+shown)
  const blocked=selected ? !inSight(selected.key,angle) : !place.pins.some(pin=>inSight(pin[3],angle))
  frame(camera?.angle ?? (blocked ? 0 : offset))
  // On a history load the browser restores the scroll offset inside the note.
  if (!(initial && historyLoad) && (window.innerWidth <= 800 || window.innerHeight <= 520 || innerWidth / innerHeight <= 0.8))
    window.scrollTo(0, 0)
  // Measure the final layout with its selected object already in place.
  if (big) restoreExploration(selected, camera)
  else if (!resumeReading()) {
    page.querySelector('h2')?.focus({ preventScroll: true })
    page.scrollTop = 0
    window.scrollTo(0, 0)
  }
  if (!nominal.matches) {
    let after = dims(),
      k = active
    const n = scene.querySelector('.world')
    moves.push(
      n.animate([{ transform: shortcut ? 'translateY(16px) scale(.93)' : diff(before[k], after[k]) }, { transform: 'none' }], {
        duration: shortcut ? 280 : 420,
        easing: 'cubic-bezier(.2,.8,.18,1)',
      }),
    )
  }
  if (big && !initial) {
    const focus = noteSource ? noteBox.querySelector('[data-act=fold]') : scene.querySelector('.model')
    focus?.focus({ preventScroll: true })
  } else if (big && noteSource && document.activeElement === document.body)
    noteBox.querySelector('h3')?.focus({ preventScroll:true })
  if (selected && big && !nominal.matches) {
    for (const node of [scene.querySelector('.markers'), noteBox]) {
      if (node?.isConnected)
        moves.push(
          node.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 210, duration: 160, fill: 'backwards' }),
        )
    }
  }
}
// Keep the original scene keys internally. Only camera, tab and pin state
// belongs in the fragment. The file-based artwork export uses fragments alone.
function pageURL(value) {
  if (location.protocol === 'file:') return value
  const english = value.startsWith('#en/')
  const key = value.slice(english ? 4 : 1)
  const page = byKey.get(key) || byKey.get(key.split('/')[0])
  if (!page) return '/' + value
  const detail = key.slice(page.key.length + 1)
  return page.paths[Number(english)] + (detail ? '#' + detail : '')
}
function currentRoute(url = location) {
  const page = byPath.get(url.pathname)
  if (!page) return url.hash
  const prefix = page.paths[1] === url.pathname ? '#en/' : '#'
  return prefix + page.key + (url.hash ? '/' + url.hash.slice(1) : '')
}
const jobsInURL = ['', 'jlrt', 'hoteleria']
function address(id, index = -1, job = 0) {
  return (
    '#' +
    (lang ? 'en/' : '') +
    (places[id]?.id || 'inicio') +
    (index !== -1 ? '/' + slugs[index] : id === 2 && job ? '/' + jobsInURL[job] : '')
  )
}
function writeRoute(value, replace) {
  const url = pageURL(value)
  try {
    const state = !replace ? { from: currentRoute() }
      : fromPagePath(value) === fromPagePath(currentRoute()) ? history.state : { from: history.state?.from }
    history[replace ? 'replaceState' : 'pushState'](state, '', url)
  } catch {
    if (replace) location.replace(url)
    else location.assign(url)
  }
}
function fromPage() {
  return fromPagePath(history.state?.from)
}
function fromPagePath(hash) {
  if (hash === '' || hash === '#en' || hash === '#en/') return '#inicio'
  return hash?.replace(/^#en\//, '#')
    .replace(/^#experiencia\/japon(?=\/|$)/, '#experiencia/hoteleria')
    .replace('/explore/', '/explorar/').replace(/\/explore$/, '/explorar')
}
function backInLanguage(target, generalContact = false) {
  // A previous entry can change in place (for example, switching
  // experience tabs before going Forward). Honor the visible return label.
  pendingBack = {target,generalContact}
  history.back()
}
function projectReturn() {
  const from = fromPage()
  if (from==='#sobre-mi') return {url:address(0), label:q(0), reuse:true}
  if (from==='#experiencia') return {url:address(2),label:q(2),reuse:true}
  if (from==='#experiencia/jlrt') return {url:address(2,-1,1), label:'JLRT Software', reuse:true}
  if (from==='#hobbies/explorar/jidou-navi') return {
    url:address(4)+t('/explorar/','/explore/')+'jidou-navi', label:tr(places[4].place), reuse:true
  }
  return {url:address(1),label:t('Todos los proyectos', 'All projects'),reuse:from==='#proyectos'}
}
// Only the explicit inquiry link carries a project. The global Contact link stays general.
function contactOrigin() {
  const i = history.state?.inquiry
  if (active === 5 && projects[i]?.jlrt && fromPage() === '#proyectos/' + slugs[i]) return projects[i]
}
function returnToOverview() {
  if (contactOrigin()) return backInLanguage(address(1, history.state.inquiry))
  if (fromPage() === '#inicio') return backInLanguage(address(-1))
  visit(-1)
}
function leaveProject() {
  const dest = projectReturn()
  if (dest.reuse) return backInLanguage(dest.url)
  // After closing a lightbox, replacing its parent would leave an orphan
  // on Forward. Keep the direct case as the previous entry instead.
  writeRoute(address(1),history.state?.slide == null)
  layout(1,-1)
}
function visit(id, project = -1, slow = false, keepExploring = false) {
  if (active === id && big && project < 0 && !stationFromWork()) {
    closeMenu()
    if (id === 5 && fromPage() === fromPagePath(address(5))) {
      rememberCamera()
      return backInLanguage(address(5),true)
    }
    if (id !== 4) return zoom()
    foldNote(false,true)
    scene.querySelector('.model')?.focus({preventScroll:true})
    return
  }
  const keep = big && keepExploring
  const url = address(id, project) + (keep && id !== 4 ? t('/explorar','/explore') : '')
  if (active === id && id === 5 && !big && contactOrigin()) saveGallery({inquiry:null})
  if (currentRoute() !== url) {
    if (big) rememberCamera()
    // Section changes leave a reader at the article they actually saw,
    // even if they opened the room or changed the shelf earlier in this visit.
    if (active >= 0 && !big && project < 0 &&
        (window.scrollY || page.scrollTop || noteSource || history.state?.reading))
      rememberReading('navigation', carryNote()?.key)
    writeRoute(url, false)
  }
  layout(id, project, slow, false, 0, false, keep)
}
// Links shared from the previous portfolio used English fragments. Explicit
// scene links keep their language even when the browser preference differs.
function resolveEntry() {
  const key = currentRoute().slice(1).replace(/\/+$/, '')
  const sections = {home:'inicio',about:'sobre-mi',experience:'experiencia',projects:'proyectos',education:'educacion',contact:'contacto'}
  const target = Object.hasOwn(sections,key) ? sections[key] :
    slugs.includes(key) ? 'proyectos/' + key : ''
  if (key && !target) {
    if (key !== currentRoute().slice(1) || location.pathname === '/') writeRoute('#' + key, true)
    return '#' + key
  }
  let locale
  try { locale = localStorage.getItem('portfolio-lang') } catch { /* Storage can be disabled. */ }
  if (locale !== 'es' && locale !== 'en') locale = navigator.language.startsWith('es') ? 'es' : 'en'
  const entry = '#' + (locale === 'en' ? 'en/' : '') + (target || 'inicio')
  // Keep x-default and incoming query parameters intact on a direct visit.
  if (target) writeRoute(entry, true)
  return entry
}
function route(init = false) {
  const keys = resolveEntry().slice(1).split('/')
  const previousLocale = lang
  lang = keys[0] === 'en' ? 1 : 0
  if (lang) keys.shift()
  const id = places.findIndex((p) => p.id === keys[0])
  const pos = keys.findIndex(key=>key==='explorar'||key==='explore')
  const explore = id === 4 || (id >= 0 && pos>0)
  let selection = null
  if (pos>0 && id>=0) {
    const pin=places[id].pins.find(row=>objectPaths[row[3]]===keys[pos+1])
    if(pin) selection={key:pin[3]}
    keys.splice(pos)
  }
  const returningToMachine = !init && active === 1 && part === 0 && selection?.key === 'insects'
  const saved = history.state?.camera
  const camera = (!init || historyLoad) && explore && saved?.id === id &&
    (!selection || inSight(selection.key,mod((places[id].angle||0)+saved.angle))) ? saved : null
  // Preserve links shared while the tab was still called Japan.
  const jobSlug = keys[1] === 'japon' ? 'hoteleria' : keys[1]
  const job = id === 2 ? Math.max(0,jobsInURL.indexOf(jobSlug)) : 0
  if (!init && active === id && id >= 0 && job === jobID && previousLocale === lang &&
      part === -1 && slugs.indexOf(keys[1]) === -1 && big !== explore) {
    closeMenu()
    // The hidden contact panel may have been built on an exploration
    // entry without the referring project. Read the restored entry first.
    if (id === 5 && !explore) read()
    zoom(false,selection,false,camera)
    return
  }
  header()
  layout(
    id,
    id === 1 ? slugs.indexOf(keys[1]) : -1,
    false,
    init,
    job,
    previousLocale !== lang,
    false,
    camera,
  )
  if (id === 4) {
    if (camera) frame(camera.angle)
    else if (selection && !inSight(selection.key,mod((places[4].angle || 0) + shown))) frame(0)
    restoreExploration(selection, camera)
    if (returningToMachine) {
      const opener = noteBox.querySelector('.toMachine')
      opener?.focus({preventScroll:true})
      opener?.scrollIntoView({block:'nearest', inline:'nearest'})
    }
    // Hobbies opens directly, so shared links don't go through zoom().
    if (init && noteSource && document.activeElement === document.body)
      noteBox.querySelector('#noteTitle')?.focus({preventScroll:true})
  } else if (explore && part === -1 && !big) zoom(false,selection,init,camera)
  if (!init && !resumeReading() && part >= 0) {
    // Firefox can restore a previous gallery scroll one frame after the
    // route changes. Keep keyboard focus clear of the sticky header.
    const target = document.activeElement
    requestAnimationFrame(() => keepReadingTarget(target))
  }
  restorePreview()
}
function closeMenu() {
  $('#index').hidden = true
  $('#menu').setAttribute('aria-expanded', 'false')
}
// Keep the same part of a zoomed screenshot in view across orientation
// changes. An axis that temporarily fits in full retains its last focus.
let photoFocus
function centerPhoto(view) {
  const {clientWidth:w, clientHeight:h} = view
  view.scrollTo(photoFocus.x * view.scrollWidth - w/2, photoFocus.y * view.scrollHeight - h/2)
  Object.assign(photoFocus, {w, h, left:view.scrollLeft, top:view.scrollTop})
}
letter.addEventListener('scroll', e => {
  const view = e.target, point = photoFocus
  if (!point || !view.matches('.photoScroll') || view.clientWidth !== point.w || view.clientHeight !== point.h) return
  const {scrollLeft:left, scrollTop:top} = view
  if (left !== point.left && view.scrollWidth > point.w) point.x = (left + point.w/2) / view.scrollWidth
  if (top !== point.top && view.scrollHeight > point.h) point.y = (top + point.h/2) / view.scrollHeight
  point.left = left
  point.top = top
}, true)
function resetMagnify() {
  photoFocus = null
  const scroll = letter.querySelector('.photoScroll')
  letter.classList.remove('magnified')
  scroll.scrollLeft = scroll.scrollTop = 0
  const button = letter.querySelector('[data-act="magnify"]')
  button.setAttribute('aria-label', t('Acercar', 'Zoom in'))
  button.title = button.getAttribute('aria-label')
  button.innerHTML = ic('ZoomIn')
}
function magnify(point) {
  if (letter.classList.contains('magnified')) return resetMagnify()
  letter.classList.add('magnified')
  const button = letter.querySelector('[data-act="magnify"]')
  button.innerHTML = ic('ZoomOut')
  button.setAttribute('aria-label', t('Alejar', 'Zoom out'))
  button.title = button.getAttribute('aria-label')
  const scroller = letter.querySelector('.photoScroll')
  scroller.focus({ preventScroll: true })
  // The checkout total is on the right. The next screenshot shows
  // a search result on the left. A tap on the image chooses its own center.
  const [x,y] = point ?? (part === 0 ? [.5,0] :
    part === 3 && slide === 0 ? [.8,.64] :
    part === 3 && slide === 1 ? [.24,.15] : [.5,.5])
  photoFocus = {x,y}
  centerPhoto(scroller)
}
// A tap zooms where it lands. Drags and swipes never toggle zoom.
let pressPhoto
letter.addEventListener('click', e => {
  const start = pressPhoto
  pressPhoto = null
  if (!start || start.slide !== slide || !start.view.contains(e.target) ||
      Math.hypot(e.clientX-start.x,e.clientY-start.y)>6 ||
      start.view.scrollLeft!==start.left || start.view.scrollTop!==start.top) return
  const pic = start.view.querySelector('img').getBoundingClientRect()
  if (!pic.width || !pic.height || e.clientX < pic.left || e.clientX > pic.right ||
      e.clientY < pic.top || e.clientY > pic.bottom) return
  magnify([(e.clientX-pic.left)/pic.width,(e.clientY-pic.top)/pic.height])
})
// Grab magnified screenshots with a mouse. Touch and keyboard panning stay native.
letter.addEventListener('pointerdown', e => {
  const view = e.target.closest('.shot .photoScroll')
  pressPhoto = view && e.isPrimary && e.button===0 ?
    {view, slide, x:e.clientX, y:e.clientY, left:view.scrollLeft, top:view.scrollTop} : null
  if (!view || !letter.classList.contains('magnified') || e.pointerType !== 'mouse' || e.button !== 0) return
  view.setPointerCapture(e.pointerId)
  const x = e.clientX + view.scrollLeft
  const y = e.clientY + view.scrollTop
  const move = event => {
    if (event.pointerId === e.pointerId) view.scrollTo(x - event.clientX, y - event.clientY)
  }
  view.addEventListener('pointermove', move)
  view.addEventListener('lostpointercapture', () => view.removeEventListener('pointermove', move), { once: true })
})
// Once magnified, leave horizontal swipes to native image panning.
let swipeOrigin = null
letter.addEventListener('touchstart', e => {
  swipeOrigin = !pageZoomed() && e.touches.length === 1 && e.target.closest('.shot:not(.magnified) .photoScroll')
    ? e.touches[0] : null
}, { passive: true })
letter.addEventListener('touchcancel', () => { swipeOrigin = null })
letter.addEventListener('touchend', e => {
  const start = swipeOrigin
  swipeOrigin = null
  if (!start || e.touches.length || pageZoomed() || !letter.open || letter.classList.contains('magnified')) return
  const end = e.changedTouches[0]
  const dx = end.clientX - start.clientX
  if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY) * 1.5))
    setSlide(slide + (dx < 0 ? 1 : -1))
}, { passive: true })
function showPhoto() {
  photoFocus = null
  letter.setAttribute('aria-labelledby', 'letterTitle')
  letter.className = part === 0 ? 'shot mobileCapture' : 'shot'
  letter.dataset.project = slugs[part]
  letter.innerHTML =
    btn('dismiss', 'X', t('Cerrar', 'Close')) +
    '<h2 id="letterTitle" class="sr">' +
        projects[part].title +
        t(' · Capturas', ' · Screenshots') +
        '</h2>' +
        '<div class="photoScroll" tabindex="0">' +
        img(productKey(slide), caption(slide)) +
        '</div>' +
        '<div class="caption" role="status">' +
        caption(slide) +
        '</div><div class="lighttools">' +
        btn('prev', 'ArrowLeft', t('Anterior', 'Previous')) +
        '<span class="nums">' +
        (slide + 1) +
        ' / ' +
        counts[part] +
        '</span>' +
        btn('next', 'ArrowRight', t('Siguiente', 'Next')) +
        btn('magnify', 'ZoomIn', t('Acercar', 'Zoom in')) +
        '</div>'
  previewShot(letter.querySelector('.photoScroll img'))
  presentPreview()
}
let copyRequest = 0, copyReset
async function copyMail(button) {
  const request = ++copyRequest
  clearTimeout(copyReset)
  announce('')
  // The Contact panel can stay mounted behind Home or an expanded room
  // while a browser clipboard prompt is still pending.
  const current = () => request === copyRequest && button.getClientRects().length > 0
  const reset = () => {
    button.innerHTML = ic('Copy')
    button.classList.remove('yes')
  }
  if (button.classList.contains('yes')) reset()
  try {
    await navigator.clipboard.writeText(links.email)
  } catch {
    if (!current()) return
    const range = new Range()
    // Selecting the entire flex link also copies a line break in WebKit.
    range.selectNodeContents(button.closest('.mail').querySelector('a span'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    announce(t('Correo seleccionado', 'Email selected'))
    return
  }
  if (!current()) return
  button.innerHTML = ic('Check')
  button.classList.add('yes')
  announce(t('Correo copiado', 'Email copied'))
  copyReset = setTimeout(reset, 1500)
}
function refreshScene() {
  controls()
  frame(offset)
}
// Translated text wraps differently. The document, desktop article and
// open note can each own the scroll, depending on the layout.
function readingProgress(el) {
  if (!el?.scrollTop) return 0
  const range = el.scrollHeight - el.clientHeight
  return range > 0 ? Math.min(1, Math.max(0, el.scrollTop / range)) : 0
}
function restoreProgress(el, progress) {
  if (el) el.scrollTop = progress ? progress * (el.scrollHeight - el.clientHeight) : 0
}
function readingPosition() {
  return {
    article: readingProgress(page),
    note: readingProgress(noteBox.querySelector('.noteBody')),
    viewport: readingProgress(document.scrollingElement),
  }
}
function restorePosition(scroll) {
  restoreProgress(noteBox.querySelector('.noteBody'), scroll.note)
  restoreProgress(page, scroll.article)
  restoreProgress(document.scrollingElement, scroll.viewport)
}
function toggleLang() {
  if (big) holdFrame()
  const selection = carryNote()
  const scroll = readingPosition()
  const story = part >= 0 && panel.querySelector('.projectStory[open]')?.getBoundingClientRect()
  foldNote()
  stopMotion()
  lang = 1 - lang
  try { localStorage.setItem('portfolio-lang', lang ? 'en' : 'es') } catch { /* Use the URL alone. */ }
  writeRoute(big ? exploreAddress(selection?.key) : address(active, part, jobID), true)
  header()
  if (active !== -1) {
    read()
    gallery()
    refreshScene()
    sceneTransition = true
    try { restoreNote(selection) } finally { sceneTransition = false }
    restorePosition(scroll)
    // Different line breaks can push the last row under the phone controls.
    // Only follow the note when it was in view before switching languages.
    if (story && story.top >= 0 && story.bottom <= innerHeight + 1)
      panel.querySelector('.projectStory[open]')?.scrollIntoView({block:'nearest',behavior:'instant'})
  }
  updateTitle()
  $('#nav .language').focus({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  if (e.target.closest('.menuShade')) {
    closeMenu()
    $('#menu').focus({preventScroll:true})
    return
  }
  const internal = e.target.closest('#panel a:is(.roleLink,.caseContact,.stationShift)')
  if (internal && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
    e.preventDefault()
    rememberReading('.'+internal.classList[0])
    writeRoute(currentRoute(internal), false)
    if (internal.classList.contains('caseContact')) saveGallery({inquiry: part})
    return route()
  }
  const linkToProject = e.target.closest('a[data-case]')
  if (linkToProject) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
    e.preventDefault()
    rememberReading('[data-case="' + Number(linkToProject.dataset.case) + '"]')
    return visit(1, Number(linkToProject.dataset.case))
  }
  const b = e.target.closest('button, a[data-go], a[data-project]')
  if (b?.matches('a')) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
    e.preventDefault()
  }
  if (!e.target.closest('#index,#menu')) closeMenu()
  if (e.target === letter) {
    const r = letter.getBoundingClientRect()
    if (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom) dismissPreview()
  }
  if (!noteBox.contains(e.target) && !b && !e.target.closest('a,#scene,#switcher')) foldNote(false,true)
  if (!b) return
  let d = b.dataset
  if (d.object) return openObject(d.object, b)
  if (d.peek !== undefined) return pinNote(b, d.peek)
  if (d.act === 'overview') return returnToOverview()
  if (d.act === 'fold') return foldNote(true,true)
  if (d.act === 'prevNote' || d.act === 'nextNote') return stepNote(d.act === 'nextNote' ? 1 : -1,d.act)
  if (d.shot !== undefined) {
    slide = +d.shot
    showPhoto()
    return
  }
  if (d.slide !== undefined) return setSlide(+d.slide)
  if (d.act === 'prev' || d.act === 'next') return setSlide(slide + (d.act === 'next' ? 1 : -1), d.act)
  if (d.job !== undefined) return chooseJob(+d.job)
  if (d.shelf !== undefined) return changeShelf(d.shelf)
  if (d.brew) return changeBrew(b)
  if (d.press !== undefined) return benchPress(b)
  if (d.member !== undefined){
    featuredMember=(featuredMember+1)%members.length
    b.innerHTML=communityMember()
    return
  }
  if (d.drawMachine !== undefined) return drawMachine()
  if (b.classList.contains('back')) return leaveProject()
  if (d.go !== undefined) return visit(+d.go, -1, e.shiftKey)
  if (d.project !== undefined) {
    if (panel.contains(b)) rememberReading('[data-project="' + Number(d.project) + '"]')
    else if (!history.state) saveGallery({})
    return visit(1, +d.project)
  }
  switch (d.act) {
    case 'menu':
      if ($('#index').hidden && phoneBar()) fillSectionImages()
      $('#index').hidden = !$('#index').hidden
      $('#menu').setAttribute('aria-expanded', String(!$('#index').hidden))
      break
    case 'magnify':
      magnify()
      break
    case 'dismiss':
      dismissPreview()
      break
    case 'lang':
      toggleLang()
      break
    case 'copy':
      copyMail(b)
      break
    case 'left':
      spin(-4)
      break
    case 'right':
      spin(4)
      break
    case 'nearer':
      stepLens(1)
      break
    case 'farther':
      stepLens(-1)
      break
    case 'zoom':
      zoom(true,tappedHint(e),false,null,b.classList.contains('quickExplore'))
      break
  }
})
document.addEventListener('keydown', (e) => {
  if(e.repeat && e.key==='Enter' && e.target.matches?.('[data-press]')){
    e.preventDefault()
    return
  }
  if (e.key === 'Escape' && !credit.hidden) {
    e.preventDefault()
    return showCredit(false)
  }
  if (e.metaKey || e.altKey || e.ctrlKey) return
  if (
    letter.open &&
    letter.classList.contains('shot') &&
    !letter.classList.contains('magnified') &&
    ['ArrowLeft', 'ArrowRight'].includes(e.key)
  ) {
    e.preventDefault()
    setSlide(slide + (e.key === 'ArrowRight' ? 1 : -1))
    return
  }
  if (noteSource && $('#index').hidden && e.key === 'Escape') {
    e.preventDefault()
    foldNote(true,true)
    return
  }
  if (letter.open) return
  // A link inside the note can keep focus after a visit to another tab.
  // Keep section shortcuts, and leave ordinary arrows to the reader.
  const changeSection = e.shiftKey && ['ArrowLeft','ArrowRight'].includes(e.key)
  if (noteBox.contains(e.target) && !e.target.matches('#noteTitle,[data-act="fold"]') &&
      !(changeSection && e.target.closest('a,button'))) return
  if (!$('#index').hidden) {
    const options = [...document.querySelectorAll('#index button')]
    const at = options.indexOf(document.activeElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      closeMenu()
      $('#menu').focus()
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
      e.preventDefault()
      const dir = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1
      const vertical = e.key==='ArrowDown' || e.key==='ArrowUp'
      // In the two-column menu the first row (Home) spans both columns.
      if (vertical && at>=0 && options[1].offsetTop===options[2].offsetTop) {
        const to = at===0 ? (dir>0 ? 1 : options.length-1) : at+2*dir
        options[to>0 && to<options.length ? to : 0].focus()
        return
      }
      const next =
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? options.length - 1
            : at === -1
              ? dir > 0
                ? 0
                : options.length - 1
              : (at + dir + options.length) % options.length
      options[next].focus()
    }
    return
  }
  if (e.key === 'Escape') {
    const story = panel.querySelector('.projectStory[open]')
    if (part >= 0 && story) {
      story.open = false
      story.querySelector('summary').focus()
      return
    }
    if (part >= 0) return leaveProject()
    else if (big) zoom()
    else if (active >= 0) returnToOverview()
  }
  if (big && ['+', '-', '='].includes(e.key) && (e.target === document.body || e.target.closest('#scene,#tools'))) {
    stepLens(e.key === '-' ? -1 : 1)
    e.preventDefault()
    return
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    if (!e.shiftKey && !e.target.closest('#studio,#home') && e.target !== document.body) return
    let step = e.key === 'ArrowRight' ? 1 : -1
    if (active === -1 || e.shiftKey) {
      const k = art.findIndex((x) => x.contains(document.activeElement))
      if (active >= 0) visit((active + step + 6) % 6, -1, false, true)
      else art[k < 0 ? 0 : (k + step + 6) % 6].querySelector('.pick').focus()
    } else if (part >= 0) {
      if (part !== 0) setSlide(Number(e.target.closest('[data-slide]')?.dataset.slide ?? slide) + step)
      else {
        slide = (Number(e.target.closest('[data-shot]')?.dataset.shot ?? slide) + step + 3) % 3
        const shot = catalog.querySelector('[data-shot="' + slide + '"]')
        shot.focus({ preventScroll: true })
        keepReadingTarget(shot)
      }
    } else if (big) spin(step * 3)
    else return
    e.preventDefault()
  }
  if (/^[1-6]$/.test(e.key) && (e.target === document.body || e.target.closest('#home,#nav')))
    visit(+e.key - 1)
})
scene.addEventListener('wheel', wheelLens, { passive: false })
let blockPinClick = false
scene.addEventListener(
  'click',
  (e) => {
    if (blockPinClick && e.detail > 0 && e.target.closest('.pin')) {
      e.preventDefault()
      e.stopPropagation()
      blockPinClick = false
    }
  },
  true,
)
scene.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' && !e.isPrimary && gesture) {
    holdFrame()
    // Hand a pinch to the browser, preserving the last visible frame
    // even when the drag's history timer expired during a pause.
    rememberCamera()
    blockPinClick = true
    return
  }
  blockPinClick = false
  if (e.pointerType === 'touch' && pageZoomed()) return
  if (!big || !e.isPrimary || e.button !== 0 || !e.target.closest('.model')) return
  holdFrame()
  gesture = {
    touch: e.pointerType === 'touch',
    x: e.clientX,
    y: e.clientY,
    t: performance.now(),
    a: offset,
    id: e.pointerId,
    start: e.clientX,
    startY: e.clientY,
    panX: lens.x,
    panY: lens.y,
    pan: big && lens.scale > 1,
    pin: e.target.closest('.pin'),
    v: 0,
    moved: false,
  }
  // Give taps to the button unless the pointer turns into a drag.
  ;(gesture.pin || scene).setPointerCapture(e.pointerId)
})
scene.addEventListener('pointermove', (e) => {
  if (!gesture || gesture.id !== e.pointerId) return
  let g = gesture,
    dx = e.clientX - g.start,
    now = performance.now()
  if (!g.moved) {
    const dy = Math.abs(e.clientY - g.startY)
    // A thumb often rolls a little before lifting, especially over a pin.
    const threshold = g.touch ? 10 : 5
    if (Math.abs(dx) < threshold && (!g.pan || dy < threshold)) return
    // A nearly vertical swipe scrolls the page. Wait for horizontal
    // intent before closing a note or capturing a pin for rotation.
    if (!g.pan && e.pointerType === 'touch' && Math.abs(dx) <= dy) return
    // Rotation can move a marker under a finger that started on empty
    // space. The synthetic click on release still belongs to the drag.
    blockPinClick = true
    if (g.pin) scene.setPointerCapture(e.pointerId)
    foldNote(false,true)
    g.moved = true
    scene.classList.add('moving')
  }
  if (g.pan) {
    lens.x = g.panX + dx
    lens.y = g.panY + e.clientY - g.startY
    updateLens()
    positionPins()
    return
  }
  const unit = g.touch ? Math.max(11, scene.clientWidth / 32) : Math.max(7, scene.clientWidth / 51)
  frame(g.a - dx / unit)
  g.v = 0.42 * g.v + (0.58 * (g.x - e.clientX)) / Math.max(8, now - g.t) / unit
  g.x = e.clientX
  g.t = now
})
function endDrag(e) {
  if (!gesture || e.pointerId !== gesture.id) return
  let g = gesture
  gesture = null
  scene.classList.remove('moving')
  // A press with no movement can still stop a glide at a new angle.
  if (!g.moved || g.pan) {
    if (!g.moved && e.type === 'pointerup' && !g.pin) foldNote(false,true)
    rememberCamera()
    return
  }
  const glide = g.touch ? 3 : 7
  spin(
    nominal.matches || e.type === 'pointercancel' || performance.now() - g.t > 80
      ? 0
      : Math.max(-glide, Math.min(glide, Math.round(g.v * 64))),
    'glide',
  )
}
scene.addEventListener('pointerup', endDrag)
scene.addEventListener('pointercancel', endDrag)
function keepPinVisible(pin) {
  if (lens.scale === 1) return
  const r = pin.getBoundingClientRect(),
    bounds = scene.getBoundingClientRect()
  const shift = (min, max, start, end) => Math.max(0, start + 6 - min) + Math.min(0, end - 6 - max)
  let left=r.left, right=r.right, top=r.top, bottom=r.bottom
  if(pin.dataset.object) {
    const model=pin.closest('.model').getBoundingClientRect()
    const p=places[active],i=p.pins.findIndex(v=>v[3]===pin.dataset.object)
    const {ax,ay}=projected(p,mod((p.angle||0)+shown),model.width,model.height)[i]
    const extent={album:.098,books:.072,pad:.033,monitor:.075,insects:.033,straps:.035,mate:.032}
    const width=Math.min(bounds.width*.33,model.width*(extent[pin.dataset.object] ?? .04))
    const height=Math.min(bounds.height*.25,model.width*.058)
    left=Math.min(left,model.left+ax-width)
    right=Math.max(right,model.left+ax+width)
    top=Math.min(top,model.top+ay-height)
    bottom=Math.max(bottom,model.top+ay+height)
  }
  const dx = shift(left,right,bounds.left,bounds.right)
  const back = backBounds()
  const ceiling = r.left+dx < back.right+6 ? Math.max(bounds.top,back.bottom) : bounds.top
  const dy = shift(top,bottom,ceiling,bounds.bottom)
  if (!dx && !dy) return
  lens.x += dx
  lens.y += dy
  updateLens()
}
// Tab can land on an object beyond a zoomed camera's clipped edges.
scene.addEventListener('focusin', (e) => {
  if (!big || !e.target.matches('.pin:focus-visible')) return
  if (lens.scale > 1) {
    if (noteSource && noteSource !== e.target) foldNote(false,true)
    keepPinVisible(e.target)
  }
  fitLabel()
})
scene.addEventListener('pointerover', e => {
  if (big && active === 4 && e.target.closest('.pin')) fitOfficeLabel()
})
let focusedSection = null
document.addEventListener('focusin', (e) => {
  focusedSection = e.target.closest('#menu,#nav [data-go]')
  if (!e.target.closest('#menu,#index')) closeMenu()
})
document.addEventListener('focusout', (e) => {
  // A button hidden by the breakpoint may blur before ResizeObserver runs.
  // Only carry that focus across, never one that the visitor already left.
  if (e.target === focusedSection && e.target.offsetWidth) focusedSection = null
})
// Allow Tab and restored links to clear the real header height at large text sizes.
new ResizeObserver(([entry]) => {
  const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.target.offsetHeight
  document.documentElement.style.setProperty('--mast-height', Math.ceil(height) + 'px')
}).observe($('header'))
// Resizing or enlarging text can replace the entire menu while it has focus.
new ResizeObserver(() => {
  const menu = $('#menu')
  if (!menu || active < 0) return
  if (!menu.offsetWidth && (!$('#index').hidden || focusedSection === menu)) {
    const key = focusedSection?.dataset.go ?? active
    closeMenu()
    $('#sections [data-go="' + key + '"]')?.focus({ preventScroll: true })
  } else if (menu.offsetWidth && focusedSection?.isConnected &&
      focusedSection.closest('#sections') && !focusedSection.offsetWidth) {
    menu.focus({ preventScroll: true })
  }
}).observe($('#nav'))
panel.addEventListener(
  'toggle',
  (e) => {
    if (e.target.matches('.tactics[open]')) e.target.scrollIntoView({ block: 'nearest' })
  },
  true,
)
nominal.addEventListener('change', () => {
  syncSnapshotMotion()
  if (!nominal.matches) return
  stopMotion()
  previews.forEach(update => update())
  const stillAngle = entering ? 0 : turnTarget ?? shown
  holdFrame()
  for (const anim of document.getAnimations()) anim.cancel()
  if (active >= 0) frame(stillAngle)
})
let viewWidth = innerWidth, viewHeight = innerHeight
window.addEventListener('resize', () => {
  if (viewWidth === innerWidth && viewHeight === innerHeight) return
  const widthChanged = viewWidth !== innerWidth
  viewWidth = innerWidth
  viewHeight = innerHeight
  if (!credit.hidden) showCredit(false)
  stopMotion()
  placeSectionBack()
  if (!$('#index').hidden && phoneBar()) fillSectionImages()
  if (letter.open && photoFocus) centerPhoto(letter.querySelector('.photoScroll'))
  if (document.activeElement.matches('#index button'))
    document.activeElement.scrollIntoView({ block:'nearest', inline:'nearest' })
  if (widthChanged && !big && !letter.open) keepReadingTarget(document.activeElement)
  // On portrait phones a note scrolls with the whole page. After rotation
  // its links live in a separate scroll area beside the model.
  if (widthChanged && noteSource?.matches('.pin')) {
    const focus = document.activeElement
    if (noteBox.offsetLeft >= scene.offsetLeft + scene.offsetWidth - 2) window.scrollTo(0,0)
    if (noteBox.contains(focus) && focus.matches('a, button')) {
      requestAnimationFrame(() => {
        if (document.activeElement === focus)
          focus.scrollIntoView({ block:'nearest', inline:'nearest' })
      })
    }
  }
})
// The opening and the drawing sequence use one clock, including when skipped.
function arrive() {
  if (nominal.matches || active !== -1 || historyLoad) return
  const origin = $('#origin')
  const headline = $('#originText')
  const sentence = headline.textContent
  // One accessible sentence. The invisible suffix reserves the line breaks,
  // including the second line on mobile, while the gold caret advances.
  const source = document.createElement('span')
  source.className = 'introSource'
  source.textContent = sentence
  const line = document.createElement('span')
  line.className = 'introLine'
  line.setAttribute('aria-hidden','true')
  const ink = document.createElement('span')
  const tail = document.createElement('i')
  line.append(ink,tail)
  tail.dataset.tail = sentence
  line.dataset.rest = sentence
  headline.replaceChildren(source,line)
  origin.insertAdjacentHTML('beforeend',tr(greetings))
  document.body.classList.add('arrival','opening')
  const skip = document.createElement('button')
  skip.type = 'button'
  skip.id = 'skipIntro'
  skip.textContent = t('Saltar intro','Skip intro')
  skip.insertAdjacentHTML('beforeend',ic('ChevronRight')+ic('ChevronRight'))
  document.body.prepend(skip)
  const welcome = origin.querySelector('.welcome')
  const ticks = []
  const welcomeIn = 420, welcomeOut = 165
  let end = welcomeIn + 60
  for (const char of sentence) {
    ticks.push(end)
    end += char === '.' ? 145 : char === ',' ? 86 : char === ' ' ? 14 : 18
  }
  const written = ticks.at(-1)
  const moveAt = written + 150, glide = 350, revealAt = moveAt + glide + 16
  const fadeIn = 165, stagger = 54, duration = 850, interval = 460
  // The first fill starts on the last ink stroke.
  const start = revealAt + (art.length - 1) * stagger + sketchDuration
  const finished = start + interval * (art.length - 1) + duration

  // The sentence itself settles above the drawings. Measure its resting slot
  // first, so wrapping on a phone never changes the position of any drawing.
  const slot = origin.getBoundingClientRect()
  const title = welcome.getBoundingClientRect()
  const scale = Math.min(1.22, innerWidth * .9 / slot.width)
  const center = slot.top + slot.height/2
  const shift = innerHeight/2 - center + (slot.top - title.top)*scale/2
  moves.push(
    welcome.querySelector('path').animate([
      {opacity:0,easing:'ease-in-out'},
      {opacity:1,offset:welcomeIn/(written+welcomeOut)},
      {opacity:1,offset:written/(written+welcomeOut)},
      {opacity:0}
    ],{duration:written+welcomeOut,fill:'both'}),
    sceneInfo.animate([{opacity:0},{opacity:1}],
      {delay:revealAt,duration:200,easing:'ease-out',fill:'backwards'}),
    origin.animate([{transform:'translateY('+shift+'px) scale('+scale+')'},{transform:'none'}],
      {delay:moveAt,duration:glide,easing:'cubic-bezier(.4,0,.18,1)',fill:'backwards'})
  )
  for (const part of [$('header'),home,$('footer')]) {
    moves.push(part.animate([{opacity:0},{opacity:1}],
      {delay:revealAt,duration:fadeIn,easing:'ease-out',fill:'backwards'}))
  }
  const plans = []
  let clock
  art.forEach((el,i) => {
    const image = el.querySelector('.world')
    const outline = document.createElement('span')
    outline.className = 'outline'
    outline.setAttribute('aria-hidden','true')
    drawPlace(coverKey(places[i]).replace(/^day-/, ''), outline, revealAt + stagger*i)
    image.before(outline)
    plans.push(outline)
    const timing = {delay:start+i*interval, duration, fill:'backwards', easing:'cubic-bezier(.35,.1,.45,.94)'}
    clock = image.animate([
      {maskPosition:'0% 0%',opacity:0},
      {opacity:1,offset:.14},
      {maskPosition:'0% 100%',opacity:1}
    ],timing)
    moves.push(clock,
      outline.animate([{maskPosition:'0% 0%'},{maskPosition:'0% 100%'}],timing),
      el.querySelector('.cap').animate([{opacity:.7},{opacity:1}],timing)
    )
  })
  const gate = new AbortController()
  const gateOptions = {capture:true, signal:gate.signal}
  // During the title, a tap only skips. Once the drawings are visible,
  // the same click can open a destination without a second tap.
  document.addEventListener('click', stopMotion, gateOptions)
  document.addEventListener('keydown', stopMotion, gateOptions)
  let count = 0, frameId, opened = false, filled = 0
  // The outline gates both the CSS hover treatment and the camera preview.
  function revealNext() {
    const i = filled++
    plans[i].remove()
    previews[i]()
  }
  finishTyping = () => {
    cancelAnimationFrame(frameId)
    gate.abort()
    while (filled < plans.length) revealNext()
    skip.remove()
    welcome.remove()
    if (line.isConnected) headline.textContent = sentence
    document.body.classList.remove('arrival','opening')
    finishTyping = null
  }
  function type() {
    const elapsed = Math.round(clock.currentTime || 0)
    if (elapsed >= finished) return stopMotion()
    if (!opened && elapsed >= revealAt) {
      document.body.classList.remove('opening')
      opened = true
    }
    while (filled < plans.length && elapsed >= start + filled * interval + duration) revealNext()
    if (elapsed >= ticks[count]) {
      while (count < ticks.length && elapsed >= ticks[count]) count++
      ink.dataset.ink = sentence.slice(0,count)
      tail.dataset.tail = sentence.slice(count)
      line.dataset.rest = tail.dataset.tail
      if (count === sentence.length) {
        line.style.visibility = 'hidden'
        source.style.opacity = '1'
      }
    }
    frameId = requestAnimationFrame(type)
  }
  type()
}
// Hover uses the two renders adjacent to the resting camera. Remember the
// pointer while a place is drawing so it can respond when the fill ends.
const previews = art.map((node,i) => {
  let desired = 0, requested = 0, revision = 0
  function update(refresh = false) {
    if (!refresh && node.querySelector('.outline')) return
    if (active !== -1) desired = 0
    const turn = nominal.matches ? 0 : desired
    if (!refresh && turn === requested) return
    requested = turn
    const ticket = ++revision
    if (active !== -1) return
    const pic = node.querySelector('.world')
    const key = coverKey(places[i],turn)
    if (!turn) {
      pic.src = sceneSource(key)
      return
    }
    const next = new Image()
    next.src = A[key]
    next.decode().then(() => {
      if (ticket === revision && active === -1 && pic.isConnected) pic.src = next.src
    }).catch(() => {
      if (ticket === revision) requested = 0
    })
  }
  function previewAt(e) {
    if (e.pointerType !== 'mouse' || active !== -1 || nominal.matches) return
    const box = node.getBoundingClientRect()
    const x = (e.clientX-box.left)/box.width
    desired = x < .34 ? -1 : x > .66 ? 1 : 0
    update()
  }
  node.addEventListener('pointerenter', previewAt)
  node.addEventListener('pointermove', previewAt)
  node.addEventListener('pointerleave', () => {
    desired = 0
    update()
  })
  return update
})
// No polling. Only recheck at the next boundary or when a suspended tab
// becomes visible. Swap the current angle without touching the lens or note.
function syncOfficeLight() {
  clearTimeout(lightTimer)
  if (document.hidden) return
  const now = Date.now()
  const {day, next} = officeLightAt(now)
  lightTimer = setTimeout(syncOfficeLight, Math.ceil(next - now) + 1)
  if (day === officeDay) return
  officeDay = day
  if (active === -1) previews[officeIndex](true)
  if (active === officeIndex) {
    discardFrames(true)
    frame(offset, true)
  }
}
document.addEventListener('visibilitychange', syncOfficeLight)
window.addEventListener('pageshow', syncOfficeLight)
syncOfficeLight()
contours()
// Mark the first entry too, so the initial deep link keeps the selected language on Back.
if (!history.state) saveGallery({})
route(true)
// Native restoration can skip a scrolling article. Let the first layout
// position the note and measure the sticky header before restoring the reader.
if (historyLoad && history.state?.scroll) {
  const hash = currentRoute()
  const {scroll} = history.state
  const resume = () => {
    if (currentRoute() === hash) restorePosition(scroll)
  }
  window.addEventListener('pageshow', () => {
    requestAnimationFrame(() => requestAnimationFrame(resume))
  }, {once:true})
}
arrive()

})()
