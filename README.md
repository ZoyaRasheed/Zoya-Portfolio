<div align="center">

# Zoya Rasheed

**Full stack developer · Freelancer · Tutor**

### From messy data to smooth orbit.

My personal portfolio: a 3D, space-themed website that tells the story of a backend developer as you scroll.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=gsap&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[LinkedIn](https://linkedin.com/in/zoya-rasheed-b09156266) · [GitHub](https://github.com/zoyarasheed) · [Email](mailto:zoyaa4840@gmail.com)

<img src="docs/images/hero.png" alt="Portfolio hero: a 3D server rack in space with Node.js, PostgreSQL, Docker and Python circling it" width="100%">

</div>

## Features

- **3D server rack** in the hero, with Node.js, PostgreSQL, Docker, Express and Python in orbit around it
- **Scroll into space**: the camera flies through the headline and out into the stars
- **Space junk becomes a satellite**: loose parts, `null` and `404` snap together into a working system
- **3D particles** that change shape as you scroll: braces, a database, an atom, containers and the letter Z
- **Two complete designs**, switched with one line of config
- **Config-driven content**: text, projects, jobs and colours live in one folder
- **SEO ready**: metadata, structured data, sitemap, robots.txt and a share image
- **Works for everyone**: mobile layout, reduced-motion support, and a fallback when 3D is not available

## Scattered pieces, working system

<img src="docs/images/satellite.png" alt="A finished 3D satellite with parts labelled API, Database, Auth and Server" width="100%">

## On mobile

<p align="center">
  <img src="docs/images/mobile.png" alt="The portfolio hero on a phone" width="300">
</p>

## The second design

<img src="docs/images/pink-balloons.png" alt="Pink design with 3D balloon letters that spell ZOYA" width="100%">

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

**1. Get the code**

```bash
git clone https://github.com/ZoyaRasheed/Zoya-Portfolio.git
cd Zoya-Portfolio
```

**2. Install the packages**

```bash
npm install
```

**3. Create your settings file**

```bash
cp .env.example .env.local
```

**4. Start the website**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Check the code |

## Make it yours

| To change | Edit |
| --- | --- |
| Name, links and SEO | `src/config/site.js` |
| Text, projects and jobs | `src/config/content/` |
| Which design is live | `src/config/design.js` |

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
