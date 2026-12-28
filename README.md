<div align="center">
  <img src="public/favicon-h-v2.svg" width="48" alt="Hiel Saraiva" />
  <h1>Project CV</h1>
  <p><strong>Hiel Saraiva’s interactive software engineering portfolio</strong></p>
  <p>
    <a href="https://hiel.dev/en/"><strong>Explore in English</strong></a> ·
    <a href="https://hiel.dev/pt/"><strong>Explorar em português</strong></a>
  </p>
  <p>
    <a href="#case-studies">Case studies</a> ·
    <a href="#architecture">Architecture</a> ·
    <a href="#running-locally">Running locally</a> ·
    <a href="#updating-the-portfolio">Updating the portfolio</a> ·
    <a href="#deployment">Deployment</a>
  </p>
</div>

[![Hiel Saraiva’s electronics workbench with an ESP32 controller, breadboard and oscilloscope](public/social-en.jpg)](https://hiel.dev/)

## Project overview

I built [hiel.dev](https://hiel.dev/) to show how my projects work and why I made specific engineering decisions. The main page follows my path from early hardware experiments to professional software development. Each case study pairs a browser simulation with the original project’s source code, recordings, and design decisions.

For a quick overview, open **Recruiter view** to see my experience, education, skills, and résumé. To explore from the keyboard, press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> and type `help`. Try `skills`, `cd chronoair`, or `flux`. The terminal recognizes a fixed set of commands and keeps its history in memory for the current page.

## Case studies

| Project | What to try | Original implementation |
| --- | --- | --- |
| [**ChronoAir**](https://hiel.dev/en/projetos/chronoair/) | Trace a scheduled command from Django to an ESP32. Switch to manual control, then toggle the infrared filter to compare the signals. | [Python, Django, Celery, RabbitMQ, MQTT, ESP32](https://github.com/HielSaraiva/project-chronoair) |
| [**ReSource**](https://hiel.dev/en/projetos/resource/) | Follow a donation from proposal to receipt. Watch how a reservation changes the available inventory and inspect how the transactional outbox handles notifications. | [Java, Spring Boot, PostgreSQL, RabbitMQ](https://github.com/HielSaraiva/project-re-source) |
| [**Java × libGDX**](https://hiel.dev/en/projetos/jogo/) | Change direction after a shot is fired. Compare a fixed trajectory with a guided projectile, then step through the collision frame by frame. | [Java, libGDX](https://github.com/HielSaraiva/project-supernintendo-style-game) |

[![ChronoAir ESP32 prototype in its open enclosure](public/media/chronoair-montagem.webp)](https://hiel.dev/en/projetos/chronoair/)

*The ChronoAir prototype. Open the [interactive board](https://hiel.dev/en/projetos/chronoair/) to identify the infrared receiver, RGB status LED, and capacitor I added to reduce interference.*

The simulations run locally in the browser. They model selected behaviors without sending MQTT messages, controlling physical devices, or reserving real inventory. The game uses a simplified model of targeting and collision detection.

## Architecture

Astro generates static HTML for both languages. TypeScript adds interaction where visitors need it, including the circuit explorer, simulations, media galleries, and PDF viewer. Switching languages on the main page preserves the current chapter.

| Layer | Technologies | Responsibility |
| --- | --- | --- |
| Content and routing | Astro, TypeScript | Generate bilingual pages, project routes, and a shared career timeline. |
| Interactive graphics | Canvas 2D, SVG, CSS, GSAP | Render trajectories, signal traces, and pixel art with keyboard, touch, and reduced motion support. |
| Media | WebP, HTML video, PDF | Display project recordings and load document previews one page at a time. |
| Repository activity | GitHub REST API, Node.js | Capture the five most recently pushed public repositories and up to three languages per repository. |
| Delivery | GitHub Actions, Docker, GHCR, Nginx, Oracle Cloud Infrastructure | Test, package, and deploy versioned static builds. |

The [GitHub activity script](scripts/github.mjs) refreshes cached data at development startup and every 24 hours during development. The build checks the same cache before generating the site. Visitors see the snapshot from the last deployment and make no requests to the GitHub API.

## Running locally

Use **Node.js 22.23.4 or later** and npm. No application server, database, or connected hardware is required.

```sh
git clone https://github.com/HielSaraiva/project-cv.git
cd project-cv
npm ci
npm run dev
```

Open [English](http://localhost:4321/en/) or [Portuguese](http://localhost:4321/pt/) on the default Astro port. If that port is busy, use the address printed in the terminal.

### Verification and build

| Command | Purpose |
| --- | --- |
| `npm run check` | Run Astro and TypeScript diagnostics. |
| `npm test` | Run the automated tests with the Node.js test runner. |
| `npm run github` | Refresh the public repository snapshot immediately. |
| `npm run build` | Generate the production site in `dist/`. |
| `npm run preview` | Serve the most recent build locally. |

## Updating the portfolio

### Career and résumé

Edit [career.ts](src/content/career.ts) to update the main page and recruiter view together. Use `YYYY-MM` dates and provide translated text as `{ pt: '...', en: '...' }`. The file includes examples for new entries.

- **Changing jobs** — Set the previous role’s `end` month and add a `work` entry with `end: null`. The most recently started active role supplies the headline. Concurrent roles can remain open.
- **Starting a degree** — Add an `education` entry with `end: null`. Set the end month when the program is complete. Omitting `end` entirely creates a single milestone.
- **Adding a certification** — Add a `certification` entry with the issuer and issue month. Include a credential URL, expiration month, and official badge when available. The section stays hidden until the first entry is added.
- **Updating skills and contact details** — Review `technologies`, `summary`, and `paragraphs` on each entry. Use `skillGroups` for project references and `identity` for contact links, availability, and résumé paths.
- **Replacing résumés** — Update both PDFs in [public/cv](public/cv/). Changes to the timeline do not regenerate these files.

### Case studies and media

The route `/[lang]/projetos/[slug]/` reads from [src/content/projects](src/content/projects/). Bilingual pairs store Portuguese first and English second. Each engineering decision includes both titles, both explanations, and a source path.

Keep `revision` pinned to the commit reviewed. When changing it, verify file paths and line numbers against the node order in [Architecture.astro](src/components/Architecture.astro). For ChronoAir, also check the manual action in `views.py` and the percentage coordinates in [BoardExplorer.astro](src/components/BoardExplorer.astro) if the prototype photo changes.

Store photos and videos in [public/media](public/media/). The [PDF viewer](src/components/PdfViewer.astro) takes the original PDF and an ordered list of preview images. See [ChapterMedia.astro](src/components/ChapterMedia.astro) for the ReSource example.

## Deployment

The [CI workflow](.github/workflows/ci.yml) checks the application, runs tests, and validates the Docker build. An annotated release tag on the current `main` commit triggers the [production workflow](.github/workflows/deploy.yml).

1. GitHub Actions validates the tag, runs the checks again, and builds the static site.
2. Docker packages `dist/` in an Nginx image and publishes it to GitHub Container Registry.
3. The [deployment helper](scripts/deploy-release.sh) verifies the image digest and revision, checks the Nginx configuration, and updates the container on Oracle Cloud.
4. Health checks and HTTPS probes verify both languages. If validation fails after promotion, the helper restores the previous configuration.

Cloudflare proxies [hiel.dev](https://hiel.dev/) and redirects from `www` preserve the path and query. Each language has its own canonical URLs, alternate links, and sharing images. The [sitemap](https://hiel.dev/sitemap.xml) lists the home pages and case studies.

## Documentation

- [Branching and release process](docs/gitflow.md)
- [Infrastructure, diagnostics, and rollback](infra/README.md)
- [Automated tests](tests/)

---

[Hiel Saraiva](https://hiel.dev/) · [LinkedIn](https://www.linkedin.com/in/hielsaraiva/) · [GitHub](https://github.com/HielSaraiva)
