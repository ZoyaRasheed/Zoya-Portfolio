<div align="center">

# Zoya Rasheed

**Backend developer and tutor**

My personal portfolio: a 3D, scroll-driven website built with Next.js, Three.js and GSAP.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=gsap&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[LinkedIn](https://linkedin.com/in/zoya-rasheed-b09156266) · [GitHub](https://github.com/zoyarasheed) · [Email](mailto:zoyaa4840@gmail.com)

<img src="docs/images/hero.png" alt="Portfolio hero: Zoya Rasheed turns messy data into calm software" width="100%">

</div>

## Features

- **3D particles** that change shape as you scroll: braces, a database, an atom, containers and the letter Z
- **Two complete designs**, switched with one line of config
- **Config-driven content**: text, projects, jobs and colours live in one folder
- **SEO ready**: metadata, structured data, sitemap, robots.txt and a share image
- **Works for everyone**: mobile layout, reduced-motion support, and a fallback when 3D is not available

## The second design

<img src="docs/images/pink-balloons.png" alt="Pink design with 3D balloon letters that spell ZOYA" width="100%">

## Getting started

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Check the code |

## Project structure

```
├── docs/            Guides and images
└── src/
    ├── app/         Page, metadata, sitemap, icon, share image
    ├── components/  Components used by both designs
    ├── config/      Text, colours, links and SEO
    ├── designs/     The two designs, one folder each
    └── lib/         Shared helpers
```

## Documentation

- [Architecture](docs/architecture.md)
- [Changing the content](docs/content-guide.md)
- [Deployment](docs/deployment.md)
