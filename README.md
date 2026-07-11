# Yukta Baid — Portfolio

Dark, bold, modern portfolio built with Next.js 14 + Tailwind CSS.

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev
# → Open http://localhost:3000

# 3. Build for production
npm run build
```

## Deploy to Vercel (Free)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Click Deploy — done!

## Customization

### Update project GitHub/live links
Edit `src/app/data.ts` → update `github` and `live` fields for each project:
```ts
github: 'https://github.com/yukta2505/your-repo',
live: 'https://your-live-url.vercel.app',
```

### Add a new project
Add a new object to the `projects` array in `src/app/data.ts`.

### Update skills
Edit the `skills` array in `src/app/data.ts`. Set `hot: true` for skills you're currently learning.

## File Structure

```
src/
├── app/
│   ├── data.ts         ← All your content lives here
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── About.tsx
    ├── Skills.tsx
    ├── Projects.tsx    ← GitHub + Live Demo links here
    ├── Achievements.tsx
    └── Contact.tsx
```
