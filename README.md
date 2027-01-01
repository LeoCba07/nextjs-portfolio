# Leandro Trabucco

[Portfolio in English](https://leandrotrabucco.me/en) · [En español](https://leandrotrabucco.me/es) · [Résumé](public/Leandro_Trabucco_Resume.pdf) · [CV en español](public/Leandro_Trabucco_Curriculum.pdf) · [LinkedIn](https://www.linkedin.com/in/leandro-trabucco/)

Hey, I’m Leo. I’m a full-stack developer and QA specialist at Communities.Tech. I also co-founded [JLRT Software](https://jlrt-software.com.ar) in Córdoba, Argentina.

I’ve worked at a gas station in Argentina, at hotels and restaurants in Japan, and at the desk in my apartment. I rebuilt six of those places from maps, public photos and memory. They’re how you get around my portfolio.

[![Six places, from the YPF station to my home office. Each miniature opens a different part of the portfolio.](public/images/projects/portfolio-1.png)](https://leandrotrabucco.me/en)

## Take a look around

[About me](https://leandrotrabucco.me/en/about) · [Projects](https://leandrotrabucco.me/en/projects) · [Experience](https://leandrotrabucco.me/en/experience) · [Education](https://leandrotrabucco.me/en/education) · [Hobbies](https://leandrotrabucco.me/en/hobbies) · [Contact](https://leandrotrabucco.me/en/contact)

At YPF, the sound of the morning train meant I was almost done with my shift. You can see it go by in [the station scene](https://leandrotrabucco.me/en/about#explore/tren). In [my office](https://leandrotrabucco.me/en/hobbies), the [controller](https://leandrotrabucco.me/en/hobbies#explore/steam) shows what I’ve been playing, the [monitor](https://leandrotrabucco.me/en/hobbies#explore/github) opens my GitHub activity and the books open my reading list.

| [YPF · About me](public/images/projects/portfolio-2.png) | [Café Med · Projects](public/images/projects/portfolio-3.png) | [My desk · Bookshelf](public/images/projects/portfolio-4.png) |
| --- | --- | --- |
| [![YPF at night beside my introduction and tech stack](public/images/projects/portfolio-2.png)](public/images/projects/portfolio-2.png) | [![Café Med in Tokyo beside the project list](public/images/projects/portfolio-3.png)](public/images/projects/portfolio-3.png) | [![The bookshelf selected in my office, with the covers of my current read and favorites](public/images/projects/portfolio-4.png)](public/images/projects/portfolio-4.png) |

## Selected projects

- **[Jidou Navi](https://jidou-navi.vercel.app)** · A community map of vending machines in Japan, with check-ins and a passport of places you’ve visited. [Google Play](https://play.google.com/store/apps/details?id=com.jidounavi.app)
- **[El Alto](https://www.complejoelalto.com.ar)** · A new visual identity and website for a cabin complex in Córdoba, with cabin photos, seasonal rates and booking inquiries.
- **[Calibr.ar](https://calibrar.vercel.app)** · A CRM for auto repair shops, from estimates and repair orders to inventory and invoicing.
- **[Agile](https://agile-arg.vercel.app)** · A point of sale and store management system with offline checkout.

## How the scenes work

Each place has 48 pre-rendered camera angles. The browser loads nearby views as you rotate. The markers follow their objects and disappear when a wall blocks the view. My office window follows daylight in Córdoba, Argentina.

Try [stepping out of the elevator in Ginza](https://leandrotrabucco.me/en/contact#explore/bell-desk). Each first-person clip loads when you open its marker. Tap to pause or replay it. With reduced motion enabled, you’ll see a still from the same scene. The WebP frames, silent MP4 clips, artwork and browser code are in [public/escenas](public/escenas).

Next.js builds [static pages](src/portfolio/pages.mjs) for each section and project in Spanish and English. Each URL has its own metadata and language links. Earlier links with fragments still work. The [GitHub and Steam routes](src/app/api) fetch public activity when you open the corresponding objects. They work without account keys. The page reuses recent results when you switch objects or languages and refreshes them while the profile is open. The original 3D models and reference photos stay outside this repository.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Select **Explore** to rotate a room by dragging or using the arrow keys. The mouse wheel and zoom controls bring the details closer. Press **Esc** to step back.

On a phone, **Back** and **Sections** stay within reach as you scroll. Look for them at the bottom in portrait or in the header in the two-column landscape view. Tap **Sections** to switch places. Tap **Explore** or the room itself to look around. **Hobbies** opens directly at the desk. Tap a diamond for a detail, then swipe across it or use the arrows beside its title to see another one.

- With the local server running, use `npm run check:portfolio` in a second terminal. It checks the sitemap, localized pages, navigation, camera controls, mobile gestures, the gallery and day/night transitions in both languages. Profile tests use simulated responses. Set `PORTFOLIO_LOCAL_PORT` if you changed the port.
- For a check that never launches a browser, run `npm run check:portfolio -- --http-only` against the local server. It checks the localized HTML, project links, metadata, sitemap, error page and intro artwork.
- `npm run lint` and `npm run build` check the code and create a production build.
- `npm run export:portfolio` recreates the README screenshots, share card and LinkedIn artwork from the checked-in scenes.
- `npm run export:phone-decks` renders the four project previews in phone and browser frames.

The image exporters use Puppeteer. The share card and README images live in [public/images](public/images). The additional social images stay in the local `screenshots/` folder.

[Band and company logo credits](public/escenas/credits.txt)
