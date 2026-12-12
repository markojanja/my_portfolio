import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "btcalculator",
    name: "BTCalculator",
    excerpt:
      "A task board and trading calculators for a customer support team.",
    description:
      "Agents move tickets across a Kanban board, write rich-text notes with pasted images, and get live notifications when a task is assigned or commented on. Admins, managers and support staff each see different things. Calculators for PIP, profit and loss, margin and swap sit next to the board.",
    skills: [
      "react",
      "tailwind",
      "express",
      "prisma",
      "postgresql",
      "socketio",
    ],
    repoUrl: "https://github.com/markojanja/btcalculator",
    liveUrl: "https://btccalculator.netlify.app/",
    imageUrl: null,
    startedAt: new Date("2025-01"),
    endedAt: new Date("2026-12"),
    sortOrder: 1,
  },
  {
    slug: "file-uploader",
    name: "File Uploader",
    excerpt: "Cloud storage with folders and share links that expire.",
    description:
      "You upload files into folders you create. A share link opens a public download page until its expiry date. Sessions are stored in PostgreSQL through Prisma, so people stay logged in after a server restart.",
    skills: ["express", "prisma", "postgresql", "passport"],
    repoUrl: "https://github.com/markojanja/file_uploader",
    liveUrl: null,
    imageUrl: null,
    startedAt: new Date("2024-10"),
    endedAt: new Date("2025-01"),
    sortOrder: 2,
  },
  {
    slug: "inventory-app",
    name: "Inventory App",
    excerpt:
      "Products and categories, with filters for low, high and out-of-stock items.",
    description:
      "I wrote every query in plain SQL with node-postgres, without an ORM. Only admins can delete products or categories, and express-validator checks every form before anything reaches the database.",
    skills: ["express", "postgresql", "passport"],
    repoUrl: "https://github.com/markojanja/Inventory_app",
    liveUrl: null,
    imageUrl: null,
    startedAt: new Date("2024-09"),
    endedAt: new Date("2024-10"),
    sortOrder: 3,
  },
  {
    slug: "bookstore",
    name: "Bookstore",
    excerpt: "An online bookstore with a React frontend and an Express API.",
    description:
      "Users sign in with JWT authentication, and the books live in MongoDB through Mongoose. This was my first project with a separate frontend and backend.",
    skills: ["react", "tailwind", "express", "mongodb"],
    repoUrl: "https://github.com/markojanja/bookstore_app",
    liveUrl: null,
    imageUrl: null,
    startedAt: new Date("2024-06"),
    endedAt: new Date("2024-08"),
    sortOrder: 4,
  },
  {
    slug: "portfolio",
    name: "This site",
    excerpt: "My portfolio and its admin dashboard.",
    description:
      "The site you're on. Next.js renders the public pages and serves the API. A password-protected dashboard lets me add projects and read contact messages without touching the code.",
    skills: ["nextjs", "typescript", "postgresql"],
    repoUrl: null,
    liveUrl: null,
    imageUrl: null,
    startedAt: new Date("2026-12"),
    endedAt: null,
    sortOrder: 5,
  },
];
