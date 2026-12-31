export const projects = [
  {
    slug: 'jidou-navi',
    descriptions: [
      'Jidou Navi es un mapa colaborativo de expendedoras en Japón. Desarrollé el mapa, las búsquedas y el registro de visitas de la app para Android.',
      'Jidou Navi is a community map of vending machines in Japan. I built the Android map, search, check-ins and the PostgreSQL queries behind them.',
    ],
    title: 'Jidou Navi',
    site: 'https://jidou-navi.vercel.app',
    extra: ['Google Play', 'https://play.google.com/store/apps/details?id=com.jidounavi.app'],
    summary: ["Mapa colaborativo de expendedoras en Japón","Community map of vending machines in Japan"],
    contribution: [
      'Desarrollé la mayor parte de la app para Android, incluido el mapa, las búsquedas, el registro de visitas y las consultas en PostgreSQL.',
      'I built most of the Android app, including the map, search, check-ins and the PostgreSQL queries behind them.',
    ],
    story: {
      title: ['De la foto al mapa', 'From a photo to a pin on the map'],
      body: [
        [
          'Le sacaste una foto a una expendedora en Japón y recién te acordaste de subirla cuando volviste a casa. ¿Cómo hacés para encontrar esa esquina otra vez?',
          'Si la foto guarda las coordenadas en los datos EXIF, las leemos y te mostramos el punto en el mapa. Con PostGIS guardamos la ubicación que confirmás y buscamos otras máquinas cercanas.',
        ],
        [
          'You took a photo of a vending machine in Japan and only remembered to upload it once you got home. How do you find that street corner again?',
          'If the photo has GPS coordinates in its EXIF data, we suggest that spot on the map. We use PostGIS to store the point you confirm and find other machines nearby.',
        ],
      ],
    },
    copy: [
      [
        'Empecé Jidou Navi con un amigo de Le Wagon. Siempre que alguien venía a Japón me preguntaba dónde estaban las expendedoras raras que veía en redes. Queríamos que cualquiera pudiera encontrarlas en un mapa.',
        'La comunidad suma máquinas con fotos, vota sus favoritas y ayuda a mantener el mapa actualizado. Al visitarlas, podés juntar sellos, puntos e insignias.',
      ],
      [
        'Friends visiting Japan kept asking where to find the unusual vending machines they’d seen online. A friend from Le Wagon and I started Jidou Navi to put them on a map.',
        'People add machines with photos, vote for their favorites and help keep the map up to date. Visiting a machine earns you passport stamps, points and badges.',
      ],
    ],
  },
  {
    slug: 'el-alto',
    descriptions: [
      'En JLRT renovamos la identidad y el sitio de El Alto, un complejo de cabañas en Córdoba. Automaticé las pruebas con Playwright y GitHub Actions.',
      'At JLRT we redesigned the brand and website for El Alto, a cabin resort in Argentina. I automated tests with Playwright and GitHub Actions.',
    ],
    title: 'El Alto',
    inquiryLabel: ['Consultar por un sitio web', 'Ask about a website'],
    inquiry: ['¿Querés renovar tu sitio como hicimos con El Alto? Contame qué tenés en mente.', 'Thinking about a redesign like El Alto’s? Tell me about your site.'],
    site: 'https://www.complejoelalto.com.ar',
    repo: 'https://github.com/LeoCba07/el-alto-website',
    contribution: [
      'En JLRT renovamos la identidad visual, el logo y el sitio completo. Yo automaticé las pruebas con Playwright y GitHub Actions.',
      'At JLRT we redesigned the visual identity, logo and website. I automated testing with Playwright and GitHub Actions.',
    ],
    story: {
      title: ['QA · El bug de la fecha de salida', 'QA · The check-out date bug'],
      body: [
        [
          'Probando el sitio dejé la fecha de entrada en blanco y puse ayer como fecha de salida. El formulario me dejó pasar a WhatsApp.',
          'Lo reporté, corregí la validación y dejé tres pruebas en Playwright para ese caso. Con la entrada en blanco, el formulario rechaza ayer y hoy, y acepta mañana. Las tres corren en cada pull request.',
        ],
        [
          'While testing the site, I left the check-in date blank and chose yesterday as my check-out date. The form let me go straight to WhatsApp.',
          'I reported it, fixed the validation and added three Playwright tests. With check-in blank, the form rejects yesterday and today but accepts tomorrow. All three tests run on every pull request.',
        ],
      ],
      steps: [
        ['issues/21', 'Reporte', 'Report', '#21'],
        ['blob/fe90e4fd5039cda5f071edd659be5726c074c971/e2e/home-widget.spec.ts#L97-L143', 'Pruebas', 'Tests', 'Playwright'],
        ['pull/24', 'Corrección', 'Fix', 'PR #24'],
        ['actions/runs/41067454792', 'Resultado', 'Test run', 'CI'],
      ],
      workflow: 'blob/main/.github/workflows/playwright.yml',
    },
    jlrt: true,
    summary: ["Identidad visual y sitio web para un complejo de cabañas","Visual identity and website for a cabin resort"],
    copy: [
      [
        'El Alto es un complejo familiar de 12 cabañas en Tanti, Córdoba. Los huéspedes pueden comparar las cabañas, ver fotos y tarifas por temporada y consultar disponibilidad por WhatsApp.',
        'Los dueños actualizan el contenido del sitio desde Sanity.',
      ],
      [
        'El Alto is a family-run resort in Córdoba, Argentina. Guests can compare all 12 cabins, browse photos and seasonal rates, and ask about availability on WhatsApp.',
        'The owners update the site themselves using Sanity.',
      ],
    ],
  },
  {
    slug: 'calibrar',
    descriptions: [
      'Calibr.ar es un CRM para talleres mecánicos. Diseñé la interfaz y desarrollé la lógica de turnos en PostgreSQL y las pruebas de concurrencia.',
      'Calibr.ar is a CRM for repair shops. I designed the interface and built scheduling logic in PostgreSQL and tests for concurrent bookings.',
    ],
    title: 'Calibr.ar',
    inquiry: ['¿Te interesa Calibr.ar para tu taller? Contame cómo se organizan hoy.', 'Interested in Calibr.ar for your repair shop? Tell me how you run it today.'],
    site: 'https://calibrar.vercel.app',
    jlrt: true,
    summary: ["CRM y gestión integral para talleres mecánicos","CRM and operations software for auto repair shops"],
    contribution: [
      'Definí el sistema de diseño y desarrollé buena parte de la interfaz, la lógica de turnos en PostgreSQL y las pruebas de concurrencia.',
      'I created the design system, built much of the interface and wrote the scheduling logic in PostgreSQL and the concurrency tests.',
    ],
    story: {
      title: ['Por qué un borrador descuenta stock', 'Why a draft changes stock levels'],
      body: [
        [
          'Un taller nos pidió que descontáramos los repuestos desde el borrador. La orden podía seguir abierta varios días y el filtro ya estaba puesto en el auto.',
          'El desafío era evitar que el mismo filtro se descontara dos veces. Al editar la orden, aplicamos solo la diferencia y registramos el movimiento en una sola transacción de PostgreSQL. Al cerrar la orden, el stock queda igual. Al cancelarla, se devuelve lo descontado.',
        ],
        [
          'A repair shop asked us to deduct parts as soon as a draft was saved. A work order could stay open for days with the new filter already in the car.',
          'We had to make sure the same filter never came out of stock twice. On each edit, we apply just the difference and log the change in one PostgreSQL transaction. Closing the order leaves stock unchanged. Canceling it returns the parts to inventory.',
        ],
      ],
    },
    copy: [
      [
        'Calibr.ar reúne la relación con cada cliente y el historial de sus vehículos en un solo lugar. El taller gestiona turnos, presupuestos y órdenes de reparación desde que entra el auto hasta que se entrega.',
        'También incluye inventario de repuestos, facturación electrónica con ARCA, cuentas corrientes, pagos y cheques.',
      ],
      [
        'Calibr.ar is a CRM for auto repair shops. It connects each customer to their vehicles and service history, from the first appointment and estimate through the work order and pickup.',
        'Shops also manage parts inventory, electronic invoicing, customer balances, payments and checks.',
      ],
    ],
  },
  {
    slug: 'agile',
    descriptions: [
      'Agile es un punto de venta que funciona sin internet. Trabajé en la caja, el panel de administración y la sincronización de pagos.',
      'Agile is a point-of-sale system that works offline. I worked on checkout, the admin dashboard, payment sync and PostgreSQL migrations.',
    ],
    title: 'Agile',
    inquiry: ['¿Te interesa Agile para tu comercio? Contame cómo manejás las ventas y el stock.', 'Considering Agile for your store? Tell me how you handle sales and inventory.'],
    site: 'https://agile-arg.vercel.app',
    jlrt: true,
    summary: ['Punto de venta y gestión de comercios','POS and store management'],
    contribution: [
      'Desarrollé gran parte de la caja y del panel de administración. También trabajé en la sincronización de pagos, las migraciones de PostgreSQL y las pruebas de cada versión.',
      'I built much of the checkout and admin dashboard. I also worked on payment sync, PostgreSQL migrations and release testing.',
    ],
    story: {
      title: ['Lo que me traje de la caja de YPF', 'What I learned working the register at YPF'],
      body: [
        [
          'Diseñé varios atajos de Agile pensando en los que más cómodos me resultaban cuando trabajaba en YPF.',
          'Un cliente se acuerda de que le falta algo o se queda sin señal justo cuando va a pagar con QR. Mientras tanto, el de atrás quiere pagar e irse. Podés guardar la venta, cobrarle al que sigue y retomar la primera con todo cargado.',
          'Hasta hoy, es una de las funciones que más me agradecen.',
        ],
        [
          'I based several of Agile’s keyboard shortcuts on the ones I found easiest to use when I worked the register at a YPF gas station in Argentina.',
          'Someone goes back for one more thing, or their phone loses signal just as they’re about to pay by QR code. You can put their sale on hold, ring up the next person and pick up right where you left off.',
          'Cashiers still thank me for that one.',
        ],
      ],
    },
    copy: [
      [
        'Agile es un punto de venta que sigue funcionando sin internet. Las cajas se sincronizan cuando vuelve la conexión y el dueño puede administrar el comercio desde el celular.',
        'Incluye ventas minoristas y mayoristas, stock, precios, vencimientos, fiado y tesorería. Ahora estamos desarrollando la tienda online.',
      ],
      [
        'Agile is a point-of-sale system that works offline. Registers sync when the connection returns, and owners can manage the store from their phones.',
        'It covers retail and wholesale sales, inventory, pricing, expiration dates, customer tabs and cash flow. We’re now building the online store.',
      ],
    ],
  },
]
