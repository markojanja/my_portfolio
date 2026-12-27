# my_portfolio

My portfolio site. I'm Marko Janjic, a full-stack developer in Belgrade. The site shows my projects and the tools I use, and it has a contact form. I manage the content from a private dashboard.

Live site: [www.mjanjic.com](https://www.mjanjic.com)

## What it does

The public site is one page: a hero with a mock API client panel, the projects, an about section and the contact form. Projects, skills and my availability come from PostgreSQL and are cached. Saving a change in the dashboard refreshes that cache. The `/cv` route opens my current CV.

The contact form submits to a Server Action, which:

1. validates the input with zod
2. checks a rate limit in Upstash Redis
3. saves the message to the database
4. emails me through Resend after the response has been sent, so a failed email doesn't affect the visitor

The dashboard is behind a login, and sign-up is disabled. From there I can:

- read contact messages and mark them as answered
- add, edit and delete projects and skills
- upload project screenshots and my CV to Cloudinary
- change my availability and password

Every dashboard query, and every action that changes data, checks the session in the database. Sign-in attempts are rate limited, and the public Better Auth sign-in endpoint is turned off so it can't be used to skip that limit.

## Stack

- Next.js 16 (App Router) with the React Compiler and Cache Components enabled
- React 19 and TypeScript
- Tailwind CSS 4
- shadcn/ui components built on Base UI
- next-themes for light and dark mode
- Motion for animations
- zod for form validation
- PostgreSQL on Neon, with Prisma 7 and the Neon driver adapter
- Better Auth for the dashboard login
- Upstash Redis for rate limiting
- Cloudinary for screenshots and the CV
- Resend for contact form emails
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

Create a `.env` file in the project root:

```bash
# PostgreSQL
DATABASE_URL='postgresql://...'         # direct connection, used by the Prisma CLI
DATABASE_URL_POOLED='postgresql://...'  # pooled connection, used by the app

# Better Auth
BETTER_AUTH_SECRET=''
BETTER_AUTH_URL='http://localhost:3000'

# Cloudinary
CLOUDINARY_CLOUD_NAME=''
CLOUDINARY_API_KEY=''
CLOUDINARY_API_SECRET=''
CLOUDINARY_FOLDER=''                    # uploads go into this folder

# Upstash Redis
UPSTASH_REDIS_REST_URL=''
UPSTASH_REDIS_REST_TOKEN=''

# Resend
RESEND_API_KEY=''
CONTACT_EMAIL_TO=''                     # where contact messages are sent
CONTACT_EMAIL_FROM=''                   # e.g. "Portfolio <onboarding@resend.dev>"
```

If the Resend variables are missing, messages are still saved and the email is skipped.

Apply the migrations and start the dev server:

```bash
npx prisma migrate dev
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

A new database is empty, so the site has no projects or skills until you add them. The script that creates the dashboard user (`npm run create-admin`) isn't in the repo.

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
  (public)/          public page, with the shared header and footer layout
  (auth)/login/      sign-in page
  (admin)/dashboard/ messages, projects, skills and settings
  actions/           contact form Server Action
  api/auth/          Better Auth route handler
  cv/                redirects to the current CV
components/
  sections/          page sections and their animations
  dashboard/         dashboard components
  layout/            header, footer, mobile menu, theme toggle
  providers/         theme and motion providers
  ui/                shadcn/ui components
  icons/             skill icon lookup
lib/
  queries/           cached queries for the public site
  admin/queries/     uncached queries for the dashboard
  validation/        zod schemas
  auth.ts            Better Auth config
  email.ts           contact form notification
  rate-limit.ts      sign-in and contact form limits
prisma/
  schema.prisma      database models
  migrations/        SQL migration history
proxy.ts             redirects for /dashboard and /login
```
