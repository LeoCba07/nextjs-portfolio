import { mkdir, copyFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer'

const root = fileURLToPath(new URL('..', import.meta.url))
const output = path.join(root, 'screenshots/linkedin')
const images = path.join(root, 'public/images')
const source = process.argv[2]
if (!source) throw new Error('Pass the path to the built diorama directory containing index.html.')
const url = pathToFileURL(path.resolve(source, 'index.html')).href
await mkdir(output, { recursive: true })
const browser = await puppeteer.launch({ headless: true })
const routes = [
  ['01-home', 'inicio'],
  ['02-about', 'sobre-mi'],
  ['03-projects', 'proyectos'],
  ['04-office', 'hobbies/explore/libros'],
]
async function view(hash, width, height) {
  const page = await browser.newPage()
  await page.setViewport({ width, height })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.goto(url + '#en/' + hash, { waitUntil: 'load' })
  await page.waitForFunction(() => {
    const scenes = Array.from(document.querySelectorAll('.world')).filter(el => el.offsetWidth > 0)
    return scenes.length && scenes.every(el => !el.src.startsWith('data:') && el.naturalWidth > 200)
  }, { timeout: 8000 })
  await ready(page)
  return page
}

async function ready(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].filter(el => el.offsetWidth > 0).map(im => im.decode()))
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

// Use the live home page's lettering, contour lines, fonts and camera angles.
async function artwork(banner) {
  const page = await view('inicio', banner ? 1584 : 1200, banner ? 396 : 630)
  await page.addStyleTag({ path: path.join(root, 'scripts/share-art.css') })
  await page.evaluate(wide => {
    const scenes = [...document.querySelectorAll('#home .world')]
    const canvas = document.createElement('div')
    canvas.id = wide ? 'banner' : 'card'
    const signature = document.querySelector('#brand .name')
    const mark = document.querySelector('#brand .lt-corner')
    const art = document.createElement('div')
    art.className = 'art'
    for (const i of wide ? [0, 1, 4] : [4]) {
      const scene = scenes[i].cloneNode()
      scene.className = 'model-' + i
      art.appendChild(scene)
    }
    const name = document.createElement('div')
    name.className = 'byline'
    name.innerHTML = '<div class="wordmark"></div><div class="job">Full-stack developer &amp; QA</div><div class="company">Co-founder at JLRT Software</div><div class="domain">leandrotrabucco.me</div>'
    if (wide) name.firstChild.append(mark, signature)
    else {
      name.firstChild.innerHTML = '<strong>Leandro</strong><strong>Trabucco</strong>'
      name.lastChild.prepend(mark)
    }
    canvas.append(art, name)
    document.body.replaceChildren(document.querySelector('.paper'), canvas)
  }, banner)
  await ready(page)
  const file = path.join(output, banner ? 'profile-banner.png' : 'featured.png')
  await page.screenshot({ path: file })
  if (!banner) {
    await copyFile(file, path.join(images, 'og-image.png'))
    await page.setViewport({ width: 1280, height: 640 })
    await page.screenshot({ path: path.join(root, 'screenshots/github-social.png') })
  }
  await page.close()
}

async function projectGallery() {
  const gallery = path.join(output, 'projects')
  await mkdir(gallery, { recursive: true })
  const items = [
    ['jidou-navi', 'Jidou Navi', 'Vending machines in Japan', 0, 'product0.webp', 'product0x1.webp', 'product0x2.webp'],
    ['el-alto-01', 'El Alto', 'Cabins in Córdoba', 1, 'product1.jpg'],
    ['el-alto-02', 'El Alto', 'Availability', 1, 'product1x1.jpg'],
    ['el-alto-03', 'El Alto', 'Inside the cabins', 1, 'product1x2.jpg'],
    ['el-alto-04', 'El Alto', 'Seasonal rates', 1, 'product1x3.jpg'],
    ['calibrar', 'Calibr.ar', 'Repair orders', 2, 'product2.webp'],
    ['agile', 'Agile', 'Point of sale', 3, 'product3.webp'],
  ]
  const page = await view('inicio', 1440, 1000)
  await page.addStyleTag({ path: path.join(root, 'scripts/share-art.css') })
  await page.evaluate(() => {
    const frame = document.createElement('div')
    frame.id = 'projectArt'
    frame.innerHTML = '<div class="mast"><img><strong></strong><span></span></div><div class="prints"></div>'
    frame.firstChild.append(document.querySelector('#brand .lt-corner'), document.querySelector('#brand .name'))
    document.body.replaceChildren(document.querySelector('.paper'), frame)
  })
  for (const [file, ...data] of items) {
    await page.evaluate(([name, caption, icon, ...screens]) => {
      document.querySelector('.mast img').src = 'a/logo' + icon + '.webp'
      document.querySelector('.mast strong').textContent = name
      document.querySelector('.mast span').textContent = caption
      document.querySelector('.prints').replaceChildren(...screens.map(source => {
        const image = new Image()
        image.src = 'a/' + source
        return image
      }))
    }, data)
    await ready(page)
    await page.screenshot({ path: path.join(gallery, file + '.png') })
  }
  await page.close()
}

try {
  await artwork(false)
  await artwork(true)
  if (!process.argv.includes('--art-only')) {
    await projectGallery()
    for (const [i, [name, hash]] of routes.entries()) {
      const page = await view(hash, 1560, 980)
      const file = path.join(output, name + '.png')
      console.log(name, await page.title())
      await page.screenshot({ path: file })
      if (i < 3) await copyFile(file, path.join(images, 'projects', 'portfolio-' + (i + 1) + '.png'))
      await page.close()
    }
  }
} finally {
  await browser.close()
}
