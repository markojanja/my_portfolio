# my_portfolio

My portfolio site. I'm Marko Janjic, a full-stack developer in Belgrade. The site shows my projects, the tools I use, and a contact form.

Live site: [mjanjic.com](https://mjanjic.com)

## Status

The public site is built: the hero with a mock API client panel, the project list, the about section, and the contact form.

The contact form sends its data to a Server Action. The action validates it with zod and saves the message to PostgreSQL (hosted on Neon) through Prisma.

Planned next:

- Better Auth for logging in
- An admin dashboard for reading messages and editing projects
- Resend for email
- Contentful for images and the CV

Project data still lives in `lib/projects.ts` and the skill list in `lib/skills.ts`.

## Stack

- Next.js 16 (App Router) with the React Compiler and Cache Components enabled
- React 19 and TypeScript
- Tailwind CSS 4
- shadcn/ui components built on Base UI
- next-themes for light and dark mode
- zod for form validation
- PostgreSQL on Neon, with Prisma 7 and the Neon driver adapter
- lucide-react and react-icons for icons
- Bricolage Grotesque and IBM Plex Mono, loaded with `next/font`

## Running it locally

You need Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/markojanja/my_portfolio.git
cd my_portfolio
npm install
```

`npm install` also runs `prisma generate`, which writes the Prisma client to `lib/generated/prisma`.

Create a `.env` file in the project root with two PostgreSQL connection strings:

```bash
DATABASE_URL='postgresql://...'         # direct connection, used by the Prisma CLI
DATABASE_URL_POOLED='postgresql://...'  # pooled connection, used by the app
```

Apply the migrations and start the dev server:

```bash
npx prisma migrate dev
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The CV download links point to `public/Marko-Janjic-CV.pdf`, which isn't in the repo yet. [TODO: update once the CV is served from Contentful.]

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
prisma/
  schema.prisma      database models
  migrations/        SQL migration history
components/
  sections/          page sections: hero, projects, about, contact
  layout/            header, footer, theme toggle
  ui/                shadcn/ui components
  icons/             skill icon lookup
lib/
  prisma.ts          shared Prisma client
  projects.ts        project data (until it moves to the database)
  skills.ts          skills and their categories
  validation/        zod schemas
```
