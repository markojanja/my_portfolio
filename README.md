# my_portfolio

My portfolio site. I'm Marko Janjic, a full-stack developer in Belgrade. The site shows my projects, the tools I use, and a contact form.

Live site: [TODO: add the URL after the first Vercel deploy]

## Status

The public site is built: the hero with a mock API client panel, the project list, the about section, and the contact form.

The contact form sends its data to a Server Action, which validates it with zod. A valid message is only logged on the server for now. It isn't emailed or saved yet.

Planned next:

- PostgreSQL with Prisma, to store projects and contact messages
- Better Auth for logging in
- An admin dashboard for adding and editing projects

Until the database is in place, project data lives in `lib/projects.ts` and the skill list in `lib/skills.ts`.

## Stack

- Next.js 16 (App Router) with the React Compiler and Cache Components enabled
- React 19 and TypeScript
- Tailwind CSS 4
- shadcn/ui components built on Base UI
- next-themes for light and dark mode
- zod for form validation
- lucide-react and react-icons for icons
- Bricolage Grotesque and IBM Plex Mono, loaded with `next/font`

## Running it locally

You need Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/markojanja/my_portfolio.git
cd my_portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

No environment variables are needed yet.

The CV download links point to `public/Marko-Janjic-CV.pdf`. [TODO: add the PDF to `public/`.]

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds for production |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Project structure

```
app/
  (public)/          public pages, with the shared header and footer layout
  actions/           Server Actions (contact form)
components/
  sections/          page sections: hero, projects, about, contact
  layout/            header, footer, theme toggle
  ui/                shadcn/ui components
  icons/             skill icon lookup
lib/
  projects.ts        project data (until the database is added)
  skills.ts          skills and their categories
  validation/        zod schemas
```
