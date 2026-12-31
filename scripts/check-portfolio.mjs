import assert from 'node:assert/strict'
import puppeteer from 'puppeteer'

// Exercise the real static document in the local Next server. Keep profile
// services and external links out of layout and navigation checks.
const port = Number(process.env.PORTFOLIO_LOCAL_PORT || 3000)
assert(Number.isInteger(port) && port > 0 && port < 65536)
const base = 'http://127.0.0.1:' + port + '/'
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
  page.on('request', r => {
    if (profileRequests && r.url().startsWith(base + 'api/')) {
      profileRequests.push(r)
      return
    }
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
    await page.waitForFunction(h => location.hash === '#' + h, {}, hash)
    await settle()
  }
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
  assert.ok(await page.$eval('#index', el => el.hidden && location.hash === '#en/proyectos'))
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
  assert.equal(await page.evaluate(() => location.hash), '#en/hobbies/explore/american-idiot')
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
  assert.equal(await page.evaluate(() => location.hash), '#hobbies')
  await page.tap('#scene [data-object=books] b')
  await at('hobbies/explorar/libros')
  await page.tap('[data-act=nextNote]')
  await at('hobbies/explorar/american-idiot')
  await page.tap('[data-act=prevNote]')
  await at('hobbies/explorar/libros')
  // Most of the shelf consists of links. Taps still belong to the
  // book, but swiping over a cover must not open another site.
  await page.evaluate(() => {
    window.bookClicks = 0
    document.querySelector('#annotation .favorite a').addEventListener('click', e => {
      e.preventDefault()
      window.bookClicks++
    })
  })
  const cover = '#annotation .favorite a img'
  await page.tap(cover)
  await settle()
  assert.equal(await page.evaluate(() => window.bookClicks), 1)
  const book = await page.$eval(cover, el => {
    const r = el.getBoundingClientRect()
    return [Math.round(r.x + r.width/2), Math.round(r.y + r.height/2)]
  })
  const overCover = await page.touchscreen.touchStart(...book)
  await overCover.move(book[0] + 100, book[1] - 2)
  await overCover.end()
  await at('hobbies/explorar/jidou-navi')
  assert.equal(await page.evaluate(() => window.bookClicks), 1)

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
  assert.ok(await page.$eval(profile, (el, [x, y]) => el.contains(document.elementFromPoint(x,y)), profilePoint),
    'The profile moved out from under the finger while loading')
  const chart = await page.$('.heat')
  const refresh = upcoming('github')
  await page.evaluate(() => window.dispatchEvent(new Event('online')))
  await reply(refresh, {...activity, checkedAt:new Date(checked-42000).toISOString(),
    commit:{...activity.commit,title:'Old commit'}})
  assert.equal(await page.$eval('.lastPush > span', el => el.textContent), 'Newer commit')
  assert.ok(await chart.evaluate(el => el.isConnected))
  const controller = upcoming('steam')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/mate-y-cafe')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/steam')
  await reply(controller, {recent:[{name:'Test',hours:'12.5'}],checkedAt:new Date().toISOString()})
  await page.tap('[data-act=prevNote]')
  await at('en/hobbies/explore/mate-y-cafe')
  await page.tap('[data-act=nextNote]')
  await at('en/hobbies/explore/steam')
  await page.tap('#nav .language')
  await at('hobbies/explorar/steam')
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

  // A card may never receive pointerleave when it becomes the main scene.
  await page.goto('about:blank')
  await page.emulateMediaFeatures([{ name:'prefers-reduced-motion', value:'no-preference' }])
  await open('en/inicio', 1440, 900)
  assert.ok(await page.$('body.arrival'))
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
  assert.deepEqual(errors, [])
  console.log('Passed', views, 'local views plus touch, focus, gallery, inquiry, profile, history and day/night checks.')
} finally {
  await browser.close()
}
