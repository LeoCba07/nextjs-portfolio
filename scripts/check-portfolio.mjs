import assert from 'node:assert/strict'
import { pages } from '../src/portfolio/pages.mjs'
import { projects } from '../src/portfolio/projects.mjs'

function expectedURL(hash) {
  const key = hash.replace(/^en\//, '')
  const page = pages.find(p => p.key === key) || pages.find(p => key.startsWith(p.key + '/'))
  const suffix = key.slice(page.key.length + 1)
  return page.paths[Number(hash.startsWith('en/'))] + (suffix ? '#' + suffix : '')
}

// Exercise the real static document in the local Next server. Keep profile
// services and external links out of layout and navigation checks.
const port = Number(process.env.PORTFOLIO_LOCAL_PORT || 3000)
assert(Number.isInteger(port) && port > 0 && port < 65536)
const base = 'http://127.0.0.1:' + port + '/'

async function checkIndex() {
  const site = 'https://leandrotrabucco.me'
  const get = async path => {
    const res = await fetch(new URL(path, base), {redirect:'manual'})
    assert.equal(res.status, 200, path)
    assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex/i)
    return res.text()
  }
  const sitemap = await get('/sitemap.xml')
  assert.ok((await get('/robots.txt')).includes('Sitemap: ' + site + '/sitemap.xml'))
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  const paths = ['/', ...pages.flatMap(p => p.paths)]
  assert.deepEqual(urls.sort(), paths.map(path => site + path).sort())
  for (const path of paths) {
    const page = path === '/' ? pages[0] : pages.find(p => p.paths.includes(path))
    const en = path.startsWith('/en')
    const html = await get(path)
    assert.ok(html.includes('<html lang="' + (en ? 'en' : 'es-AR') + '">'), path)
    assert.ok(html.includes('rel="canonical" href="' + site + path + '"'), path)
    assert.ok(html.includes('property="og:url" content="' + site + path + '"'), path)
    assert.doesNotMatch(html, /noindex|<!--(data|metadata|plain)-->/i)
    for (const [i, code] of ['es','en'].entries()) {
      assert.ok(html.includes('hreflang="' + code + '" href="' + site + page.paths[i] + '"'), path)
    }
    const description = page.descriptions[Number(en)]
    for (const key of ['description','og:description','twitter:description']) {
      assert.ok(html.includes('"' + key + '" content="' + description + '"'), path)
    }
    const fallback = html.match(/<article id="plain">([\s\S]+?)<\/article>/)?.[1] || ''
    for (const other of pages) assert.ok(fallback.includes('href="' + other.paths[Number(en)] + '"'), path)
    const project = projects.find(p => page.key === 'proyectos/' + p.slug)
    for (const url of [project?.site, project?.extra?.[1]].filter(Boolean))
      assert.ok(fallback.includes('href="' + url.replaceAll('&','&amp;') + '"'), path)
  }
  const missing = await fetch(base + 'en/projects/no-such-project')
  assert.equal(missing.status,404)
  const recovery = await missing.text()
  assert.match(recovery, /name="robots" content="noindex/)
  assert.doesNotMatch(recovery, /rel="canonical"/)
  for (const lang of ['es','en']) assert.ok(recovery.includes('href="/'+lang+'"'))
  const data = await get('/escenas/datos.js')
  const outlines = [...data.matchAll(/"(\/escenas\/a\/outline-\w+\.webp)"/g)]
  assert.equal(outlines.length,6)
  for (const [,path] of outlines) {
    const asset = await fetch(new URL(path,base))
    assert.equal(asset.status,200,path)
    assert.equal(Buffer.from(await asset.arrayBuffer()).toString('ascii',8,12),'WEBP',path)
  }
  console.log('Passed', paths.length, 'localized pages and entry points, fallback links, sitemap, metadata, 404 and intro assets.')
}
await checkIndex()
if (process.argv.includes('--http-only')) process.exit(0)
const { default: puppeteer } = await import('puppeteer')
// Exercise history restores even when the phone has evicted the previous page.
const browser = await puppeteer.launch({ headless: true, args: ['--disable-back-forward-cache'] })
const errors = []
let views = 0

try {
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  page.on('pageerror', e => errors.push(e.message))
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.setRequestInterception(true)
  let failedFrame = ''
  let blocked = 0
  let profileRequests
  let holdVideo = false
  page.on('request', r => {
    if (profileRequests && r.url().startsWith(base + 'api/')) {
      profileRequests.push(r)
      return
    }
    if (holdVideo && r.url().endsWith('.mp4')) return
    if (failedFrame && r.url().endsWith('/' + failedFrame)) {
      blocked++
      return r.abort()
    }
    const local = r.url().startsWith(base) && !r.url().startsWith(base + 'api/')
    return local || /^(data|blob):/.test(r.url()) ? r.continue() : r.abort()
  })
  const settle = () => page.evaluate(async () => {
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
  async function open(hash, width, height) {
    await page.setViewport({width, height, hasTouch:true})
    await page.goto(base + '#' + hash)
    await page.waitForSelector('#nav .language')
    await settle()
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      true, 'Horizontal overflow on ' + hash + ' at ' + width)
    views++
  }
  async function click(selector) {
    await page.click(selector)
    await settle()
  }
  async function at(hash) {
    await page.waitForFunction(url => location.pathname + location.hash === url, {}, expectedURL(hash))
    await settle()
  }
  // The URL overrides the stored language. Going Back keeps an explicit
  // language switch, and reloads must resolve without a fragment.
  await page.goto(base + 'en/projects')
  await page.waitForSelector('a[href="/en/projects/el-alto"]')
  await click('.product[href="/en/projects/el-alto"]')
  await at('en/proyectos/el-alto')
  await click('#nav .language')
  await at('proyectos/el-alto')
  assert.equal(await page.$eval('link[rel="canonical"]', el => el.href), 'https://leandrotrabucco.me/es/proyectos/el-alto')
  await page.goBack()
  await at('proyectos')
  await page.goForward()
  await at('proyectos/el-alto')
  await page.reload()
  await page.waitForSelector('.case')
  assert.equal(await page.evaluate(() => document.title), 'El Alto · Leandro Trabucco')
  // A project note belongs to the current case, even across a language switch.
  // Reading one must not create an extra navigation step or open a modal.
  for (const [slug,width,height,illustration] of [
    ['agile',1440,900,'.keyStrip'], ['el-alto',320,568,'.qaSteps'],
    ['calibrar',390,844,'.stockFlow'], ['jidou-navi',390,664,'.photoPin'],
  ]) {
    const route = 'proyectos/' + slug
    await open(route,width,height)
    assert.equal(await page.$('#skipIntro, .projectStory[open]'), null)
    assert.equal(await page.$eval('.case .contribution strong', el => el.textContent), 'Mi aporte')
    const length = await page.evaluate(() => history.length)
    if (width < 500) await page.tap('.projectStory summary')
    else {
      await page.focus('.projectStory summary')
      await page.keyboard.press('Enter')
    }
    await page.waitForFunction(slug => history.state?.story === slug, {}, slug)
    await settle()
    assert.ok(await page.$eval('.projectStory[open] ' + illustration, el => {
      const r = el.getBoundingClientRect()
      return r.width && r.top > 0 && r.bottom <= innerHeight && el.scrollWidth <= el.clientWidth + 1
    }), 'Clipped story on ' + slug)
    assert.equal(await page.$('dialog[open]'), null)
    if (slug === 'agile') assert.deepEqual(await page.$$eval('.keyStrip kbd', els => els.map(e => e.textContent)), ['F3','F6','Enter'])
    if (slug === 'el-alto') {
      const links = await page.$$eval('.qaSteps a', els => els.map(el => el.href))
      assert.equal(links.length,4)
      assert.ok(links.every((url,i) => url.startsWith('https://github.com/LeoCba07/el-alto-website/' + ['issues/','blob/','pull/','actions/runs/'][i])))
    }
    await click('#nav .language')
    await at('en/' + route)
    assert.equal(await page.$eval('.case .contribution strong', el => el.textContent), 'My role')
    assert.ok(await page.$('.projectStory[open] ' + illustration))
    if (width < 500) assert.ok(await page.$eval('.storyBody', el =>
      el.getBoundingClientRect().bottom <= document.querySelector('#phoneActions .back').getBoundingClientRect().top
    ), 'Phone controls cover the translated note on ' + slug)
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => !history.state?.story && document.activeElement.matches('.projectStory summary'))
    await at('en/' + route)
    assert.equal(await page.evaluate(() => history.length), length)
  }
  await open('contacto',390,844)
  assert.match(await page.$eval('.contact .available', el => el.textContent), /remotas/)
  await open('inicio',390,844)
  assert.equal(await page.$('#skipIntro, body.arrival'),null)
  async function checkCamera(route) {
    const occluded = await page.evaluate(() => {
      const controls = [...document.querySelectorAll('#tools .controls button')]
      const pins = [...document.querySelectorAll('#scene .pin:not([hidden])')]
      if (!pins.length || !controls.length) return ['missing markers or controls']
      return [...controls, ...pins].filter(button => {
        const icon = button.querySelector('b') || button
        const box = icon.getBoundingClientRect()
        const hit = document.elementFromPoint(box.x + box.width/2, box.y + box.height/2)
        return !box.width || !button.contains(hit)
      }).map(el => el.dataset.peek || el.dataset.object || el.dataset.act)
    })
    assert.deepEqual(occluded, [], 'Obscured camera targets on ' + route)
  }
  // Back from another document should keep an explored view and the
  // reading position on a long case. A newly shared link still starts fresh.
  const leaveAndReturn = async hash => {
    await page.goto('about:blank')
    await page.goBack()
    await at(hash)
    assert.equal(await page.evaluate(() => performance.getEntriesByType('navigation')[0].type), 'back_forward')
  }
  await open('en/hobbies', 390, 844)
  const drag = await page.touchscreen.touchStart(270, 330)
  await drag.move(220, 330)
  await page.waitForFunction(() => document.querySelector('#scene .world')?.src.endsWith('/me1r4.webp'))
  assert.ok(await page.$('#scene.moving'))
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', {persisted:true})))
  assert.ok(await page.evaluate(() => !document.querySelector('#scene.moving') && history.state?.camera?.angle === 4))
  await drag.end()
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true})))
  await page.tap('#tools [data-act=nearer]')
  // Leave immediately, before the normal camera save timer runs.
  await leaveAndReturn('en/hobbies')
  assert.equal(await page.$eval('.lensTools output', el => el.textContent), '1.45×')
  await page.waitForFunction(() => document.querySelector('#scene .world')?.src.endsWith('/me1r4.webp'))
  await open('educacion', 390, 844)
  await page.tap('#phoneActions .quickExplore')
  await at('educacion/explorar')
  await page.tap('#tools [data-act=nearer]')
  await page.goBack()
  await at('educacion')
  await page.goForward()
  await at('educacion/explorar')
  assert.equal(await page.$eval('.lensTools output', el => el.textContent), '1.45×')
  for (const [hash, width, height, container] of [
    ['en/proyectos/calibrar',390,720,'html'], ['sobre-mi/explorar/tren',320,568,'html'],
    ['en/proyectos/el-alto',1024,550,'#page'], ['hobbies/explorar/gym',568,320,'html'],
  ]) {
    await open(hash, width, height)
    await page.$eval(container, el => { el.scrollTop = 90 })
    await settle()
    const readingY = await page.$eval(container, el => el.scrollTop)
    assert.ok(readingY > 0)
    await leaveAndReturn(hash)
    assert.ok(Math.abs(await page.$eval(container, el => el.scrollTop) - readingY) < 2, 'Lost position on Back to ' + hash)
  }

  for (const lang of ['', 'en/']) {
    const explore = lang ? '/explore/' : '/explorar/'
    await open(lang + 'hobbies' + explore + 'gym', 568, 256)
    await checkCamera('Short landscape training ' + lang)
    for (const [width,height] of [[1470,780],[1024,768],[912,540],[768,1024],[390,844],[320,720]]) {
      await open(lang + 'hobbies', width, height)
      const separate = await page.evaluate(() => {
        const title = document.querySelector('#panel h2').getBoundingClientRect()
        const back = document.querySelector('.sceneBack').getBoundingClientRect()
        return back.width && (!title.width || back.top >= title.bottom + 8)
      })
      assert.ok(separate, 'Back overlaps Hobbies at ' + width)
    }
    for (const [width,height] of [[480,320],[568,320],[640,360],[844,390],[912,540]]) {
      const lobby = lang + 'experiencia' + explore
      await open(lobby.slice(0,-1), width, height)
      await checkCamera('Hotel Locus ' + width)
      await page.tap('[data-peek=lobby] b')
      await at(lobby + 'lobby')
      await open(lang + 'hobbies' + explore + 'libros', width, height)
      await checkCamera('Bookshelf ' + width)
      assert.equal(await page.$$eval('.volumes .bookFace', els => els.length), 4)
      assert.equal(await page.$('.volumes a'), null)
    }
    await open(lang + 'hobbies' + explore + 'gym', 480, 320)
    assert.ok(await page.$eval('#noteTitle', el => {
      const r = el.getBoundingClientRect()
      return r.top >= 0 && r.bottom <= innerHeight
    }), 'Note title below the fold')
    await page.keyboard.press('Escape')
    await at(lang + 'hobbies')
    await page.focus('[data-act=nearer]')
    for (let i=0; i<3; i++) await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement.dataset.act), 'nearer')
  }

  for (const [width,height] of [[1440,900],[390,844],[320,568]]) {
    await open('proyectos/calibrar/', width, height)
    await click('#catalog [data-shot]')
    await page.waitForSelector('dialog[open]')
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog[open]', { hidden:true })
    await click('.caseContact')
    await click('.enterScene')
    await click('#nav .language')
    await click('.sceneBack')
    await at('en/contacto')
    const mail = await page.$eval('#panel a[href^="mailto:"]', a => a.href)
    assert.equal(new URL(mail).searchParams.get('subject'), 'Question about Calibr.ar')
    assert.ok(await page.$eval('.sectionBack', el => {
      const b = el.getBoundingClientRect()
      return el.contains(document.elementFromPoint(b.x + b.width/2, b.y + b.height/2))
    }), 'Contact return covered by the header')
    await click('.sectionBack')
    await at('en/proyectos/calibrar')

    await open('experiencia/jlrt', width, height)
    await click('[data-case="1"]')
    await page.goBack()
    await at('experiencia/jlrt')
    await click('[data-job="2"]')
    await page.goForward()
    await at('proyectos/el-alto')
    await click('.case .back, #phoneActions .back')
    await at('experiencia/jlrt')
    assert.ok(await page.$eval('.founding', el => !el.hidden))
  }
  // Reflow from two menu columns to one, then to desktop navigation.
  await open('en/proyectos', 600, 320)
  await page.focus('#menu')
  await page.keyboard.press('Enter')
  await page.keyboard.press('End')
  await page.setViewport({width:540, height:320, hasTouch:true})
  await settle()
  assert.ok(await page.evaluate(() => {
    const button = document.activeElement
    const box = button.getBoundingClientRect()
    return button.dataset.go === '5' && box.bottom <= innerHeight &&
      button.contains(document.elementFromPoint(box.x + box.width/2, box.y + box.height/2))
  }), 'The focused section scrolled out of the compact menu')
  await page.keyboard.press('Escape')
  await page.setViewport({width:1300, height:800, hasTouch:true})
  await settle()
  assert.equal(await page.evaluate(() => document.activeElement.dataset.go), '1', 'Lost focus on desktop navigation')

  // A large text setting must leave independent hit targets for the phone
  // actions, including the longer Spanish return link on a project.
  await open('experiencia', 320, 568)
  const fontRule = await page.evaluate(() => {
    const sheet = document.styleSheets[0]
    return sheet.insertRule('#switcher, #switcher button { font-size:26px !important }', sheet.cssRules.length)
  })
  const checkPhoneTargets = async selector => {
    await settle()
    assert.ok(await page.$$eval(selector, controls => controls.length > 1 && controls.every(el => {
      const r = el.getBoundingClientRect()
      return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth &&
        r.top >= 0 && r.bottom <= innerHeight && el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    })), 'Phone controls clipped with enlarged text on ' + selector)
  }
  await checkPhoneTargets('#phoneActions button, #menu')
  await page.tap('#menu')
  await checkPhoneTargets('#index button')
  await page.tap('#index [data-go="1"]')
  await at('proyectos')
  await page.tap('[data-project="2"]')
  await at('proyectos/calibrar')
  await checkPhoneTargets('#phoneActions .back, #menu')
  await page.evaluate(index => document.styleSheets[0].deleteRule(index), fontRule)

  // The tablet header, Back and Explore should still be usable after a long article.
  for (const [hash,w,h] of [['en/sobre-mi',800,525], ['experiencia',1024,640], ['proyectos',801,525]]) {
    await open(hash, w, h)
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await settle()
    assert.ok(await page.$eval('#studio', el => {
      const box = el.getBoundingClientRect()
      return box.top >= document.querySelector('header').getBoundingClientRect().bottom && box.bottom <= innerHeight + 1
    }), 'The diorama scrolled behind the tablet header on ' + hash)
    assert.ok(await page.$$eval('#menu, .language, .sectionBack, .enterScene', controls =>
      controls.length === 4 && controls.every(el => {
        const b = el.getBoundingClientRect()
        return b.width && el.contains(document.elementFromPoint(b.x + b.width/2, b.y + b.height/2))
      })), 'Tablet navigation scrolled out of reach on ' + hash)
  }

  // At exactly 4:5, only the stacked layout should size the diorama.
  await open('experiencia', 1024, 1280)
  assert.ok(await page.$eval('#studio', el => el.offsetHeight < innerHeight / 2),
    'A desktop-sized stage pushed the portrait tablet page down')
  await open('proyectos/agile', 834, 1112)
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  await settle()
  assert.ok(await page.$eval('#menu', el => {
    const r = el.getBoundingClientRect()
    return r.width && r.top >= 0 && el.contains(document.elementFromPoint(r.x + r.width/2, r.y + r.height/2))
  }), 'The section menu disappeared at the end of a tablet article')

  // Rotate from a notched phone to landscape and open the full-size viewer.
  const session = await page.createCDPSession()
  const insets = values => session.send('Emulation.setSafeAreaInsetsOverride', {insets: values})
  const checkInset = async (selector, top, right, bottom, left) => {
    const safe = await page.$$eval(selector, (els, t, r, b, l) => els.length > 0 && els.every(el => {
      const rect = el.getBoundingClientRect()
      return rect.width > 0 && rect.left >= l && rect.top >= t &&
        rect.right <= innerWidth - r && rect.bottom <= innerHeight - b
    }), top, right, bottom, left)
    assert.ok(safe, 'Controls extend into a screen cutout or gesture area on ' + selector)
  }
  await insets({top:47, bottom:34})
  await open('en/inicio', 390, 844)
  await checkInset('#brand, #nav .language, footer a', 47, 0, 34, 0)

  // The phone bar stays on screen while reading. The sheet must consume
  // the outside tap, even when a project link is directly underneath it.
  await open('en/proyectos', 390, 844)
  assert.equal(await page.$$eval('#phoneActions button', els => els.length), 2)
  await checkInset('#phoneActions button, #menu', 47, 0, 34, 0)
  await page.tap('#menu')
  await settle()
  assert.ok(await page.$$eval('#index button img', async images => {
    await Promise.all(images.map(img => img.decode()))
    return images.length === 6 && images.every(img => img.offsetWidth && img.naturalWidth)
  }), 'Missing section previews')
  await checkInset('#index button', 47, 0, 34, 0)
  await page.touchscreen.tap(54, 218)
  await settle()
  assert.ok(await page.$eval('#index', el => el.hidden && location.pathname === '/en/projects'))
  await page.tap('#menu')
  await page.tap('#index [data-go="4"]')
  await at('en/hobbies')
  await page.tap('#scene [data-object=album] b')
  await at('en/hobbies/explore/american-idiot')
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  await settle()
  await checkInset('#phoneActions .sceneBack, #menu', 47, 0, 34, 0)
  await page.touchscreen.tap(185, 782)
  await settle()
  assert.equal(await page.evaluate(() => location.pathname + location.hash), '/en/hobbies#explore/american-idiot')
  await page.tap('#phoneActions .sceneBack')
  await at('en/hobbies')

  // Long stories and project pages share the header in short landscape.
  // Test the actual hit points before an automation click can auto-scroll.
  await insets({})
  for (const route of ['en/hobbies/explore/american-idiot', 'proyectos/calibrar']) {
    await open(route, 568, 320)
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
    await settle()
    assert.ok(await page.$$eval('#phoneActions button, #menu', buttons =>
      buttons.length === 2 && buttons.every(el => {
        const box = el.getBoundingClientRect()
        return box.top >= 0 && box.height >= 44 &&
          el.contains(document.elementFromPoint(box.x + box.width/2, box.y + box.height/2))
      })), 'Navigation scrolled off ' + route)
  }

  await insets({left:47, right:47, bottom:21})
  await open('en/hobbies', 844, 390)
  await checkInset('.sceneBack, #nav .language, #tools .controls button', 0, 47, 21, 47)
  await open('en/proyectos/calibrar', 844, 390)
  await click('#catalog .screen')
  await click('dialog [data-act=magnify]')
  await checkInset('dialog button', 0, 47, 21, 47)
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog[open]', {hidden:true})
  await insets({})
  await session.detach()

  // A delayed clipboard denial must not select text in a hidden panel
  // or replace the announcement for the room the visitor is exploring.
  await open('en/contacto', 390, 844)
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    configurable:true, value:{writeText:() => new Promise((_, reject) => { window.rejectCopy = reject })}
  }))
  await page.tap('.mail button')
  await page.tap('#phoneActions .quickExplore')
  await at('en/contacto/explore')
  await page.tap('[data-peek=bikes] b')
  await at('en/contacto/explore/bicicletas')
  await page.evaluate(() => window.rejectCopy())
  await settle()
  assert.equal(await page.$eval('#announce', el => el.textContent), 'Bicycles')
  await page.tap('.sceneBack')
  await at('en/contacto')
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {value:undefined}))
  await page.tap('.mail button')
  await settle()
  assert.ok(await page.$eval('.mail a span', el => String(getSelection()) === el.textContent))
  await page.evaluate(() => { delete navigator.clipboard })

  // Translated text above the room can grow while Explore is open.
  // Return to the visible button even on touch, where focus rings stay off.
  await open('en/experiencia', 390, 844)
  await page.$eval('.enterScene', el => el.scrollIntoView({block:'nearest'}))
  await page.tap('.enterScene')
  await at('en/experiencia/explore')
  await page.tap('#nav .language')
  await at('experiencia/explorar')
  await page.tap('.sceneBack')
  await at('experiencia')
  assert.ok(await page.$eval('.enterScene', el => {
    const box = el.getBoundingClientRect()
    return document.activeElement === el && box.top >= document.querySelector('header').getBoundingClientRect().bottom &&
      box.bottom <= innerHeight + 1 && el.contains(document.elementFromPoint(box.x + box.width/2, box.y + box.height/2))
  }), 'Explore clipped on return after changing language')

  // Changing languages can wrap a project onto several extra lines. Keep
  // the same reading progress in both the stacked and side-by-side layouts.
  for (const [width,height,container] of [[320,568,'html'],[844,390,'html'],[1024,550,'#page']]) {
    await open('en/proyectos/el-alto', width, height)
    for (const fraction of [0.5,1]) {
      await page.$eval(container, (el, f) => { el.scrollTop = f * (el.scrollHeight - el.clientHeight) }, fraction)
      await settle()
      for (const prefix of ['', 'en/']) {
        // Some engines round fractional CSS pixels when scrolling.
        const before = await page.$eval(container, el => el.scrollTop / (el.scrollHeight - el.clientHeight))
        assert.ok(before > 0 && before <= 1)
        await page.tap('#nav .language')
        await at(prefix + 'proyectos/el-alto')
        const delta = await page.$eval(container, (el, f) =>
          Math.abs(el.scrollTop - f * (el.scrollHeight - el.clientHeight)), before)
        assert.ok(delta < 2, 'Lost reading position at ' + width + 'px by ' + delta + 'px')
      }
    }
  }

  // A failed large image should reuse its own filmstrip preview and retry
  // at full resolution on a later visit, even after closing the dialog.
  await open('en/proyectos/agile', 390, 844)
  await click('#catalog .screen')
  failedFrame = 'product3x5.webp'
  await click('dialog [data-act=next]')
  const preview = await page.$eval('[data-slide="1"] img', el => el.src)
  const expectShot = (selector, src) => page.waitForFunction((selector, src) => {
    const image = document.querySelector(selector)
    return image?.currentSrc === src && image.naturalWidth > 0 && image.width >= 300
  }, {}, selector, src)
  await expectShot('dialog .photoScroll img', preview)
  await click('dialog [data-act=dismiss]')
  await expectShot('#catalog .screen img', preview)
  failedFrame = ''
  blocked = 0
  await click('#catalog .screen')
  await expectShot('dialog .photoScroll img', base + 'escenas/a/product3x5.webp')
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog[open]', { hidden:true })

  // Jidou Navi uses localized phone captures and has no visible filmstrip.
  failedFrame = 'product0x1es.webp'
  await open('proyectos/jidou-navi', 390, 844)
  await click('#catalog [data-shot="1"]')
  await expectShot('dialog .photoScroll img', base + 'escenas/a/thumbproduct0x1es.webp')
  failedFrame = ''
  blocked = 0
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog[open]', { hidden:true })

  // A person tapping the same spot repeatedly should not have to chase
  // the Next button when screenshots have different aspect ratios.
  for (const [slug, width, height] of [['agile',1440,900], ['calibrar',2560,1440]]) {
    await open('en/proyectos/' + slug, width, height)
    await click('#catalog .screen')
    const nextButton = async () => {
      await page.$eval('dialog[open] .photoScroll img', img => img.decode())
      return page.$eval('dialog[open] [data-act=next]', el => {
        const r = el.getBoundingClientRect()
        return [Math.round(r.x + r.width/2), Math.round(r.y + r.height/2)]
      })
    }
    const point = await nextButton()
    for (let step = 0; step < 5; step++) {
      const previous = await page.$eval('dialog .nums', el => el.textContent)
      await page.mouse.click(...point)
      await settle()
      assert.deepEqual(await nextButton(), point, 'Moving gallery controls in ' + slug)
      assert.notEqual(await page.$eval('dialog .nums', el => el.textContent), previous)
    }
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog[open]', { hidden:true })
  }

  // A phone screenshot fits horizontally in landscape. Turning back to
  // portrait should restore the part of the picture that was being read.
  await open('en/proyectos/jidou-navi', 390, 844)
  await click('#catalog .screen')
  await page.$eval('dialog img', img => img.decode())
  await click('dialog [data-act=magnify]')
  await page.$eval('.photoScroll', el => el.scrollTo(el.scrollWidth, el.scrollHeight))
  await settle()
  const pan = () => page.$eval('.photoScroll', el => [el.scrollLeft, el.scrollTop])
  const corner = await pan()
  assert.ok(corner.every(n => n > 0))
  for (const [width,height] of [[844,390],[390,844]]) {
    await page.setViewport({width, height, hasTouch:true})
    await settle()
  }
  assert.ok((await pan()).every((n,i) => Math.abs(n - corner[i]) <= 2), 'Lost screenshot position on rotation')
  await click('dialog [data-act=dismiss]')
  await page.waitForSelector('dialog[open]', { hidden:true })

  // Enter a room without scrolling past the article. The animated image
  // and its transparent sky must share the same bounds on short phones.
  await open('proyectos', 507, 804)
  await open('en/proyectos', 420, 760)
  await page.tap('.quickExplore')
  await at('en/proyectos/explore')
  const roomHistory = await page.evaluate(() => history.length)
  await page.tap('[data-peek=keys] b')
  await at('en/proyectos/explore/llaves')
  const frameCenter = () => page.$eval('#annotation .snapshot', async img => {
    await img.decode()
    const r = img.getBoundingClientRect()
    if (Math.abs(r.width - r.height * img.naturalWidth / img.naturalHeight) > 1)
      throw Error('Letterboxing around the scene image')
    return [Math.round(r.x + r.width/2), Math.round(r.y + r.height/2)]
  })
  await frameCenter()
  assert.ok(await page.$eval('#annotation .noteBody', el => el.getBoundingClientRect().bottom <= innerHeight))
  await page.tap('[data-act=prevNote]')
  await at('en/proyectos/explore/barra')
  for (const [width,height,dx,dest] of [
    [420,760,-85,'llaves'], [568,320,85,'barra'], [420,760,-85,'llaves'],
  ]) {
    await page.setViewport({width, height, hasTouch:true})
    await settle()
    const [x,y] = await frameCenter()
    const swipe = await page.touchscreen.touchStart(x, y)
    await swipe.move(x + dx, y + 3)
    await swipe.end()
    await at('en/proyectos/explore/' + dest)
    await frameCenter()
    if (width > height) assert.ok(await page.$eval('#annotation .noteBody',
      el => el.scrollHeight <= el.clientHeight + 1), 'Caption cut off in landscape')
  }
  assert.equal(await page.evaluate(() => history.length), roomHistory)
  await page.tap('.sceneBack')
  await at('en/proyectos')
  assert.ok(await page.evaluate(() => !scrollY && document.activeElement.matches('.quickExplore')))

  // A 12px thumb movement should turn the room by one frame. Only a
  // new deliberate tap should open a note.
  await open('hobbies', 390, 844)
  const finger = await page.touchscreen.touchStart(275, 330)
  await finger.move(287, 330)
  await page.waitForFunction(() => document.querySelector('#scene .world')?.src.endsWith('/me1r47.webp'))
  await finger.end()
  await settle()
  assert.equal(await page.evaluate(() => location.pathname + location.hash), '/es/hobbies')
  await page.tap('#scene [data-object=books] b')
  await at('hobbies/explorar/libros')
  await page.tap('[data-act=nextNote]')
  await at('hobbies/explorar/american-idiot')
  await page.tap('[data-act=prevNote]')
  await at('hobbies/explorar/libros')
  // Covers are illustrations. A tap stays put, a swipe switches notes.
  const cover = '#annotation .favorite .cover img'
  await page.tap(cover)
  await settle()
  await at('hobbies/explorar/libros')
  const book = await page.$eval(cover, el => {
    const r = el.getBoundingClientRect()
    return [Math.round(r.x + r.width/2), Math.round(r.y + r.height/2)]
  })
  const overCover = await page.touchscreen.touchStart(...book)
  await overCover.move(book[0] + 100, book[1] - 2)
  await overCover.end()
  await at('hobbies/explorar/jidou-navi')
  const handles = new Set()
  for (let i = 0; i < 5; i++) {
    await page.$eval('[data-member] img', img => img.decode())
    handles.add(await page.$eval('[data-member] b', el => el.textContent))
    await page.tap('[data-member]')
  }
  assert.equal(handles.size, 5)

  for (const [w,h] of [[1440,900],[1280,720],[390,844],[568,320]]) {
    await open('en/hobbies/explore/american-idiot', w, h)
    await page.waitForFunction(() => [...document.querySelectorAll('.music img')].every(img => img.naturalWidth))
    assert.equal(await page.$$eval('.bands img', logos => logos.length), 7)
    assert.ok(await page.$eval('.item-album .noteBody', el =>
      el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1
    ), 'Music should fit without a private scroll area at ' + w)
  }
  await open('hobbies/explorar/gym',390,844)
  for (const [rep,taps] of [3,3,4,4,5,5].entries()) {
    for (let tap=0; tap<taps; tap++) {
      assert.equal(await page.$('.pressSet .workouts'), null)
      assert.equal(await page.$eval('.repCount strong', el => Number(el.textContent)), rep)
      await page.tap('[data-press]')
    }
  }
  await page.waitForSelector('.pressSet .workouts')
  assert.equal(await page.$('[data-press]'), null)
  assert.match(await page.$eval('.pressSet', el => el.textContent), /100 kg.*3 series de 6/)

  // Switching objects while zoomed should not hide the last object when
  // the desk expands after closing the detail.
  await page.goto('about:blank')
  await open('en/hobbies', 390, 844)
  for (let i = 0; i < 3; i++) await page.tap('#tools [data-act=nearer]')
  await page.tap('[data-object=pad] b')
  await at('en/hobbies/explore/steam')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/jidou-navi')
  await page.tap('#annotation [data-act=fold]')
  await at('en/hobbies')
  assert.ok(await page.$eval('[data-object=insects]', el => {
    const r = el.getBoundingClientRect()
    return el.contains(document.elementFromPoint(r.x + r.width/2, r.y + r.height/2))
  }), 'Closed note lost its marker at high zoom')

  // Hold local responses until the profile link is already on screen.
  // Navigating between desk objects must not clear a still-fresh result.
  await page.goto('about:blank')
  profileRequests = []
  const upcoming = kind => page.waitForRequest(base + 'api/' + kind)
  const reply = async (pending, data) => {
    await (await pending).respond({status:200, contentType:'application/json', body:JSON.stringify(data)})
    await page.waitForSelector('.activity:not([aria-busy])')
    await settle()
  }
  const initial = upcoming('github')
  await open('en/hobbies/explore/github', 390, 844)
  await page.waitForSelector('.waitGrid')
  assert.equal(await page.$eval('.profileWait', el => el.innerText.trim()), 'Loading contributions…')
  assert.equal(await page.$eval('.profileWait', el => el.getAnimations({subtree:true}).length),0)
  const profile = '.profileView > a'
  const profilePoint = await page.$eval(profile, el => {
    const r = el.getBoundingClientRect()
    return [r.x + 12, r.y + r.height/2]
  })
  const checked = Date.now()
  const activity = {
    days:Array.from({length:91}, (_, i) => [new Date(checked - (90-i)*86400000).toISOString().slice(0,10), 1, 1]),
    contributions:91, checkedAt:new Date(checked).toISOString(),
    commit:{repo:'local/sample',title:'Newer commit',additions:18,deletions:2,url:base}
  }
  await reply(initial, activity)
  assert.equal(await page.$('.waitLabel'),null)
  assert.ok(await page.$eval(profile, (el, [x, y]) => el.contains(document.elementFromPoint(x,y)), profilePoint),
    'The profile moved out from under the finger while loading')
  assert.ok(await page.$eval('.item-monitor .noteBody', el => el.scrollHeight <= el.clientHeight + 1))
  const chart = await page.$('.heat')
  const refresh = upcoming('github')
  await page.evaluate(() => window.dispatchEvent(new Event('online')))
  await refresh
  assert.ok(await page.$('.activity[aria-busy]'))
  assert.equal(await page.$('.waitGrid'),null)
  await reply(refresh, {...activity, checkedAt:new Date(checked-42000).toISOString(),
    commit:{...activity.commit,title:'Old commit'}})
  assert.equal(await page.$eval('.lastPush > span', el => el.textContent), 'Newer commit')
  assert.equal(await page.$eval(profile, el => el.href), 'https://github.com/LeoCba07')
  assert.match(await page.$eval(profile, el => el.textContent), /Follow me on GitHub/)
  await page.focus('.lastPush')
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.commitAside')).opacity === '1')
  assert.ok(await chart.evaluate(el => el.isConnected))
  const controller = upcoming('steam')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/mate-y-cafe')
  for (const [kind, packs] of [['yerba',['nobleza','barbacua','rosamonte']],['coffee',['pike','lion','cincoHispanos']]]) {
    const selector = '[data-brew='+kind+']'
    const point = await page.$eval(selector, el => {
      const r=el.getBoundingClientRect()
      return [r.x+r.width/2,r.y+r.height/2]
    })
    for (const pack of packs) {
      await page.touchscreen.tap(...point)
      await page.waitForFunction((s, name) => {
        const image=document.querySelector(s+' img')
        return image.src.endsWith('/'+name+'.svg') && image.complete && image.naturalWidth
      }, {}, selector, pack)
    }
  }
  assert.ok(await page.$eval('.item-mate .noteBody', async el => {
    const pack=el.querySelector('[data-brew=coffee]')
    for(let i=0;i<12;i++){
      pack.click()
      await new Promise(resolve => requestAnimationFrame(resolve))
      if(el.scrollHeight>el.clientHeight+1 || el.scrollWidth>el.clientWidth+1)return false
    }
    return true
  }), 'Changing coffee opened a nested scroll area')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/steam')
  await page.waitForSelector('.waitGame')
  // Leaving while Steam is still pending must not discard the response
  // or start a second request when we return.
  await page.tap('[data-act=prevNote]')
  await at('en/hobbies/explore/mate-y-cafe')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/steam')
  await page.waitForSelector('.waitGame')
  assert.equal(profileRequests.length, 3)
  await reply(controller, {recent:[{name:'Test',hours:'12.5'}],checkedAt:new Date().toISOString()})
  assert.equal(await page.$('.waitGame'),null)
  await page.tap('[data-act=prevNote]')
  await at('en/hobbies/explore/mate-y-cafe')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/steam')
  await page.tap('#nav .language')
  await at('hobbies/explorar/steam')
  assert.match(await page.$eval('.steamIdentity', el=>el.textContent), /Agregame en Steam/)
  assert.equal(await page.$eval('.playedGame span:last-child', el => el.textContent), '12,5 h')
  assert.equal(profileRequests.length, 3, 'An immediate return to Steam triggered another request')
  await page.setViewport({width:568, height:320, hasTouch:true})
  await settle()
  assert.ok(await page.$eval('#annotation .noteBody', el => getComputedStyle(el).overflowY === 'visible'),
    'A short phone has a second scrolling surface within the profile')
  // Simulate a suspended tab. Returning to the desk must not renew the
  // original deadline or leave the old hours visible during a slow refresh.
  const resumed = upcoming('steam')
  await page.evaluate(() => {
    const later = Date.now() + 126000
    Date.now = () => later
    window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true}))
  })
  assert.equal(await page.$('.playedGame'), null)
  await reply(resumed, {recent:[{name:'Test',hours:'13.5'}],checkedAt:new Date(Date.now()+126000).toISOString()})
  assert.equal(await page.$eval('.playedGame span:last-child', el => el.textContent), '13,5 h')
  profileRequests = null

  // Switch rooms and turn in one task. The requested angle should load
  // without competing with neighbours of either room's starting view.
  await page.goto('about:blank')
  await page.setCacheEnabled(false)
  await open('educacion', 390, 844)
  const angles = []
  const trackAngle = request => {
    const file = request.url().split('/').pop()
    if (/^(y1r(15|17)|me1r(1|47|4))\.webp$/.test(file)) angles.push(file)
  }
  page.on('request', trackAngle)
  await page.evaluate(() => {
    document.querySelector('.quickExplore').click()
    document.body.dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowRight', shiftKey:true, bubbles:true}))
    document.querySelector('#tools [data-act=right]').click()
  })
  await page.waitForFunction(() => document.querySelector('#scene .world')?.src.endsWith('/me1r4.webp'))
  page.off('request', trackAngle)
  assert.deepEqual(angles, ['me1r4.webp'], 'Speculative downloads delayed the first turn')
  await page.goBack()
  await at('educacion/explorar')
  await page.goForward()
  await at('hobbies')
  assert.equal(await page.evaluate(() => history.state?.camera?.angle), 4, 'Turn lost on immediate Back')
  await page.waitForFunction(() => document.querySelector('#scene .world')?.src.endsWith('/me1r4.webp'))

  // Restore a rotated room from history while its image is unavailable.
  // The resting view and its matching markers must remain usable.
  await page.goto('about:blank')
  await open('hobbies', 1280, 800)
  await click('#tools [data-act=right]')
  const turned = () => page.waitForFunction(() => {
    const img = document.querySelector('#scene .world')
    return img?.src.endsWith('/me1r4.webp') && img.naturalWidth > 0
  })
  await turned()
  await click('#scene [data-object=books]')
  await at('hobbies/explorar/libros')
  await page.keyboard.down('Shift')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.up('Shift')
  await at('contacto/explorar')
  failedFrame = 'me1r4.webp'
  const failed = page.waitForRequest(r => r.url().endsWith('/' + failedFrame))
  await page.goBack()
  await failed
  await at('hobbies/explorar/libros')
  await page.waitForFunction(() => document.querySelector('#scene .world')?.naturalWidth > 0)
  assert.ok(blocked > 0)
  assert.ok(await page.$eval('#scene [data-object=books]', el => !el.hidden))
  failedFrame = ''
  await click('#tools [data-act=right]')
  await turned()

  // A visitor in Tokyo should still see the sun over Oncativo. At the
  // same hour, 7 a.m. there, January is light and July is still dark.
  await click('#scene [data-object=books]')
  await at('hobbies/explorar/libros')
  await page.emulateTimezone('Asia/Tokyo')
  for (const [date, daytime] of [['2026-07-05', false], ['2026-01-05', true], ['2026-07-05', false]]) {
    await page.evaluate(timestamp => {
      Date.now = () => timestamp
      document.dispatchEvent(new Event('visibilitychange'))
    }, Date.parse(date + 'T10:00:00Z'))
    await page.waitForFunction(day => {
      const img = document.querySelector('#scene .world')
      const path = day ? '/a/day/me1r4.webp' : '/a/me1r4.webp'
      return img?.src.endsWith(path) && img.complete && img.naturalWidth > 0
    }, {}, daytime)
    await at('hobbies/explorar/libros')
    assert.ok(await page.$eval('#scene [data-object=books]', el => el.getAttribute('aria-expanded') === 'true'))
  }

  // Motion preferences can change with an object open. Keep the same
  // note and its keyboard focus when switching the looping train to a still.
  await page.goto('about:blank')
  await open('en/sobre-mi/explore/tren', 390, 844)
  await page.focus('#annotation [data-act=fold]')
  for (const [value, file] of [['no-preference','tren.webp'], ['reduce','paso.webp']]) {
    await page.emulateMediaFeatures([{ name:'prefers-reduced-motion', value }])
    await page.waitForFunction(file => {
      const img = document.querySelector('#annotation .snapshot')
      return img?.currentSrc.endsWith('/' + file) && img.complete && img.naturalWidth > 0
    }, {}, file)
    assert.equal(await page.evaluate(() => document.activeElement.dataset.act), 'fold')
  }

  // Skip must not cover the last destination or send its tap there.
  await page.goto('about:blank')
  await page.emulateMediaFeatures([{ name:'prefers-reduced-motion', value:'no-preference' }])
  for (const [w,h] of [[320,568],[568,320]]) {
    await open('inicio',w,h)
    assert.ok(await page.$eval('#skipIntro', el => {
      const r = el.getBoundingClientRect()
      const last = document.querySelector('#home [data-index="5"] .cap').getBoundingClientRect()
      return r.bottom <= innerHeight && last.bottom <= r.top &&
        document.querySelectorAll('.outline .detailInk path').length >= 6
    }), 'Skip overlaps a place at ' + w)
    await page.tap('#skipIntro')
    await at('inicio')
    assert.equal(await page.$('#skipIntro, body.arrival, .outline'),null)
    await page.goto('about:blank')
  }
  // A card may never receive pointerleave when it becomes the main scene.
  await open('en/inicio', 1440, 900)
  assert.ok(await page.$('body.arrival'))
  assert.equal(await page.$eval('#skipIntro', el => el.textContent),'Skip intro')
  const inkGap=await page.evaluate(()=>{
    const ink=[...document.querySelectorAll('#home .detailInk')].flatMap(el=>el.getAnimations())
    const fills=[...document.querySelectorAll('#home .world')].flatMap(el=>el.getAnimations())
    return Math.min(...fills.map(a=>a.effect.getTiming().delay)) -
      Math.max(...ink.map(a=>a.effect.getComputedTiming().endTime))
  })
  assert.equal(inkGap,0,'Color should start as the last outline finishes')
  await page.keyboard.press('Escape')
  await leaveAndReturn('en/inicio')
  assert.equal(await page.$('body.arrival'), null, 'Intro replayed when returning home')
  const card = '#home [data-index="0"]'
  const box = await page.$eval(card, el => el.getBoundingClientRect().toJSON())
  const hover = async x => {
    await page.mouse.move(box.x + box.width*x, box.y + box.height*.55)
    await page.waitForFunction(selector => document.querySelector(selector + ' .world')?.src.endsWith('/yp1r1.webp'), {}, card)
  }
  await hover(.8)
  await page.mouse.down()
  await page.mouse.up()
  await at('en/sobre-mi')
  await page.keyboard.press('Escape')
  await at('en/inicio')
  await page.waitForFunction(() => document.getAnimations().length === 0)
  await hover(.75)

  // One press lifts only part of the weight. If the player stops, the
  // fill and the bar must return to the starting position together.
  await open('hobbies/explorar/gym',390,844)
  await page.waitForFunction(() => !document.getAnimations().length)
  const gauge = '.effort'
  await page.tap(gauge)
  await page.waitForFunction(s => parseFloat(document.querySelector(s).style.getPropertyValue('--load')) > 15, {}, gauge)
  await page.waitForFunction(s => parseFloat(document.querySelector(s).style.getPropertyValue('--load')) === 0, {}, gauge)
  assert.equal(await page.$eval('.repCount strong', el=>el.textContent),'0')
  assert.equal(await page.$eval('.liftFilm', el=>el.style.backgroundPositionY),'0%')
  await page.$eval('[data-press]', button=>{for(let i=0;i<3;i++)button.click()})
  await page.waitForFunction(() => document.querySelector('.repCount strong').textContent==='1')
  await open('hobbies/explorar/mate-y-cafe',1440,740)
  await page.waitForFunction(() => !document.getAnimations().length)
  assert.ok(await page.$eval('.item-mate .noteBody', async box => {
    const pack=box.querySelector('[data-brew=coffee]')
    for(let i=0;i<12;i++){
      pack.click()
      await new Promise(resolve=>requestAnimationFrame(resolve))
      if(pack.querySelector('img').getAnimations().length>1 || box.scrollHeight>box.clientHeight+1)return false
    }
    return true
  }), 'Coffee swaps stacked animations or added a scrollbar')
  await open('hobbies/explorar/american-idiot',1440,800)
  assert.ok(await page.$eval('.record .snapshot', img => !img.getAnimations().length && getComputedStyle(img).transform!=='none'))

  // Walking shots are local to a single pin. Nothing should start downloading
  // during the intro, on entering Explore or with reduced motion enabled.
  const requested = new Set()
  page.on('request', r => {
    if (r.url().endsWith('.mp4')) requested.add(r.url().split('/').pop())
  })
  await open('contacto/explorar', 390, 844)
  assert.equal(requested.size, 0)
  const playing = () => page.waitForFunction(() => {
    const v = document.querySelector('#annotation video')
    return v?.closest('.walkthrough.ready') && v.muted && v.playsInline && v.videoWidth && v.currentTime > 0 && !v.paused
  })
  // Simulate a slow connection without relying on an external video service.
  holdVideo = true
  const held = page.waitForRequest(r => r.url().endsWith('/recep1Motion.mp4'))
  await open('en/contacto/explore/bell-desk',390,844)
  const videoRequest = await held
  await page.waitForSelector('.walkWait:not(:empty)')
  assert.equal(await page.$eval('.walkWait', el => el.textContent), 'Loading video…')
  await page.tap('.walkthrough button')
  await page.waitForSelector('.walkWait:empty')
  await page.tap('.walkthrough button')
  await page.waitForSelector('.walkWait:not(:empty)')
  holdVideo = false
  await videoRequest.continue()
  await playing()
  assert.equal(await page.$('.walkWait:not(:empty)'),null)
  for (const [path, file, w, h] of [
    ['contacto/explorar/bell-desk','recep1',390,844],
    ['contacto/explorar/aibo','aibo',390,844],
    ['en/contacto/explore/bicicletas','bikes',1440,900],
    ['sobre-mi/explorar/caja','cajan',375,812],
    ['en/proyectos/explore/llaves','keys',568,320],
    ['proyectos/explorar/barra','medb',390,844],
    ['en/experiencia/explore/lobby','lobby',1440,900],
    ['experiencia/explorar/isla','island',844,390],
    ['en/educacion/explore/descansos','teppan',390,844],
    ['educacion/explorar/entrada','entrada',1440,900],
  ]) {
    requested.clear()
    await open(path,w,h)
    await playing()
    assert.deepEqual([...requested], [file+'Motion.mp4'], path)
    const box = await page.$eval('#annotation video', el => {
      const {width,height} = el.getBoundingClientRect()
      return {width,height}
    })
    assert.ok(box.width > 100 && Math.abs(box.width - box.height * 792 / 544) < 2, path+JSON.stringify(box))
  }
  const toggle = '#annotation .walkthrough button'
  await page.waitForFunction(() => !document.getAnimations().length)
  await click(toggle)
  assert.ok(await page.$eval('#annotation video', v => v.paused))
  await click(toggle)
  await playing()
  await page.$eval('#annotation video', v => { v.currentTime = v.duration - .05 })
  await page.waitForSelector('.walkthrough.ended')
  await click(toggle)
  await playing()
  assert.ok(await page.$eval('#annotation video', v => v.currentTime < 1))
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}])
  await expectShot('#annotation img.snapshot', base + 'escenas/a/entrada.webp')
  assert.equal(await page.$('#annotation video'), null)
  requested.clear()
  await open('contacto/explorar/bicicletas',390,844)
  await expectShot('#annotation img.snapshot', base + 'escenas/a/bikes.webp')
  assert.equal(requested.size, 0)
  // A dropped video request should leave the marker usable. A swipe across
  // that fallback and a second swipe over a playing video both change pins.
  failedFrame = 'bikesMotion.mp4'
  const failures = blocked
  await page.setCacheEnabled(false)
  await Promise.all([
    page.waitForRequest(r => r.url().endsWith('/' + failedFrame)),
    page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]),
  ])
  await page.waitForFunction(() => !document.querySelector('#annotation video'))
  await expectShot('#annotation img.snapshot', base + 'escenas/a/bikes.webp')
  assert.ok(blocked > failures)
  failedFrame = ''
  for (const [distance, destination] of [[80, 'bell-desk'],[-80, 'bicicletas'],[-80, 'aibo'],[-80, 'bell-desk']]) {
    await page.waitForFunction(() => !document.getAnimations().length)
    const point = await page.$eval('#annotation .snapshot', el => {
      const box = el.getBoundingClientRect()
      return [Math.round(box.x + box.width/2), Math.round(box.y + box.height/2)]
    })
    const swipe = await page.touchscreen.touchStart(...point)
    await swipe.move(point[0] + distance, point[1])
    await swipe.end()
    await at('contacto/explorar/' + destination)
    await playing()
  }
  // Native pinch zoom changes the visual viewport, unlike the scene controls.
  // Verify a pan actually moves it, as well as keeping the selection intact.
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}])
  await page.setViewport({width:375,height:667,isMobile:true,hasTouch:true})
  const pinch = await page.createCDPSession()
  for (const [path,y] of [['es/proyectos/calibrar',307],['es/hobbies#explorar/libros',354],['es/hobbies',240]]) {
    await page.goto('about:blank')
    await page.goto(base+path)
    await page.waitForSelector('#nav .language')
    if (path.includes('calibrar')) await page.tap('[data-shot]')
    await settle()
    const selection = () => page.evaluate(() => [
      location.href, document.querySelector('dialog[open] .nums')?.textContent,
      history.state?.camera?.angle || 0
    ])
    const before = await selection()
    await pinch.send('Emulation.setPageScaleFactor',{pageScaleFactor:1.75})
    await page.waitForSelector('html.pageZoomed')
    await settle()
    const pan = await page.touchscreen.touchStart(180,y)
    for (let step=1;step<=8;step++) await pan.move(180-step*15,y)
    await pan.end()
    await page.waitForFunction(() => visualViewport.offsetLeft>15)
    assert.deepEqual(await selection(),before,'Pinch zoom pan changed the selection on '+path)
    await pinch.send('Emulation.setPageScaleFactor',{pageScaleFactor:1})
  }
  await pinch.detach()
  // Losing only the scene manifest must leave the text page usable.
  failedFrame = 'datos.js'
  await page.goto(base + 'es/contacto')
  await page.waitForSelector('#plain a[href^="mailto:"]',{visible:true})
  assert.deepEqual(errors, [])
  console.log('Passed', views, 'local views plus touch, focus, gallery, inquiry, profile, history, walkthrough and day/night checks.')
} finally {
  await browser.close()
}
