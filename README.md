# [Leandro Trabucco](https://leandrotrabucco.me)

I’m a full-stack developer and QA specialist at Communities.Tech and a co-founder of [JLRT Software](https://jlrt-software.com.ar). My portfolio is available in English and Spanish.

## Six places I’ve worked

I rebuilt six places in Argentina and Japan from maps, public photos and memory. Each one opens a section of the portfolio. Café Med in Tokyo takes you to my projects. On my desk, the books open my reading list and the controller shows what I’ve been playing.

[![Six miniature scenes, from the YPF station in Argentina to Café Med in Tokyo and my home office](public/images/projects/portfolio-1.png)](public/images/projects/portfolio-1.png)

| About me | Projects |
| --- | --- |
| [![About me beside the YPF station](public/images/projects/portfolio-2.png)](public/images/projects/portfolio-2.png) | [![Four projects beside Café Med](public/images/projects/portfolio-3.png)](public/images/projects/portfolio-3.png) |

[English](https://leandrotrabucco.me/#en/inicio) · [Español](https://leandrotrabucco.me/#inicio)

## Selected projects

- [Jidou Navi](https://jidou-navi.vercel.app) · A community map of vending machines in Japan, with check-ins and a passport of places you’ve visited.
- [El Alto](https://www.complejoelalto.com.ar) · A new visual identity and website for a cabin complex in Córdoba, with cabin photos, seasonal rates and booking inquiries.
- [Calibr.ar](https://calibrar.vercel.app) · A CRM for auto repair shops, from estimates and repair orders to inventory and invoicing.
- [Agile](https://agile-arg.vercel.app) · A point of sale and store management system with offline checkout.

## Run the site

This repository uses Next.js, TypeScript and Tailwind CSS. The image exporter requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before releasing.

Next.js serves the scene document from `src/portfolio/index.html` at the root. The artwork and browser scripts live in `public/escenas`. Two server routes fetch public GitHub and Steam activity when you open the monitor or controller. No account keys are required.

## Refresh the images

- `npm run export:phone-decks` renders the four project previews from the local export pages.
- `npm run export:portfolio -- /path/to/sitio` refreshes the share card, README screenshots and LinkedIn artwork from a local build of the diorama edition. The scene source and original reference photos are kept separately.

Both commands use Puppeteer. The share card and README screenshots live in [public/images](public/images). Social exports stay in the local `screenshots/` directory.

[Website](https://leandrotrabucco.me) · [LinkedIn](https://www.linkedin.com/in/leandro-trabucco/) · [Résumé](public/Leandro_Trabucco_Resume.pdf) · [CV en español](public/Leandro_Trabucco_Curriculum.pdf)
