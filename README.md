# Garvit Gupta, GenAI Engineer

Source code for my personal portfolio.

**Live site:** https://garvit586.github.io

I'm a GenAI engineer at Capgemini in Gurugram. I build production AI systems: multimodal RAG, LLM fine-tuning, agentic pipelines and synthetic data generation. The site covers my experience, selected projects and the tools I work with.

## Contact

- Email: guptagarvit009@gmail.com
- LinkedIn: [garvit-gupta-7020341b3](https://www.linkedin.com/in/garvit-gupta-7020341b3/)
- GitHub: [garvit586](https://github.com/garvit586)

## Tech

- [Astro](https://astro.build) generates a static site with no client-side framework.
- Plain CSS with the Geist and Geist Mono typefaces.
- GitHub Actions builds the site and deploys it to GitHub Pages on every push to `main`.

## Run locally

Requires Node.js 22.23 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Project structure

```
src/
  data/content.ts     All site text: profile, experience, projects, skills
  components/         Page sections (hero, experience, projects, stack, contact)
  layouts/Base.astro  HTML head, SEO and social preview tags
  styles/global.css   Colours, type scale and shared styles
public/               Resume, favicon, preview image and project media
.github/workflows/    Deployment to GitHub Pages
```

To update the content, edit `src/data/content.ts`.
