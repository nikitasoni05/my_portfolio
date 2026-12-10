# Nikita Soni portfolio

A responsive frontend developer portfolio for Nikita Soni, built with React, TypeScript, Vite, and React Router. Profile, skills, work history, education, and contact details are based on the provided resume.

## Pages

- `/` — profile introduction, followed by all portfolio sections
- `/work` — redirect to `/projects` for older links
- `/about` — profile and introduction
- `/approach` — development process and toolkit
- `/education` — education history and certificate
- `/skills` — technical skills
- `/projects` — professional and academic projects
- `/experience` — professional work history
- `/contact` — email, phone, and location

## Project structure

```text
src/
  components/
    layout/       Shared site header, footer, and layout
    portfolio/    Project cards, artwork, ticker, and process steps
    ui/           Small reusable interface components
  data/           Portfolio project content
  pages/          Route-level page components
  styles/         Site-wide component and page styles
  types/          Shared TypeScript types
  App.tsx         Route configuration
  main.tsx        React entry point
```

## Update profile content

- `src/data/experience.ts` contains work history.
- `src/data/projects.ts` contains professional and academic project summaries.
- `src/data/skills.ts` contains technical skills and strengths.
- `src/data/education.ts` contains education history.
- `src/pages/ContactPage.tsx` contains the public email, phone, and city.

The decorative project previews are illustrative UI artwork, not screenshots of deployed products. Replace them with real screenshots if available.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and check source formatting with `npm run lint`.
