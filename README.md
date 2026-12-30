# SkillMatch frontend

The website of SkillMatch, which helps students and fresh graduates find jobs and learning resources that fit their skills (SDG 8).

**Built with:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Redux Toolkit.

## Run it

You need Node.js 20.9 or newer, and the backend running (`backend` folder, port 5000).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start for development |
| `npm run build`, then `npm start` | Build and run for production |
| `npm run lint` | Check code style |
| `npm run typecheck` | Check TypeScript types |

## Settings (`.env.local`)

| Name | Meaning |
|---|---|
| `NEXT_PUBLIC_API_URL` | Address of the backend |
| `NEXT_PUBLIC_SITE_URL` | Public address of this website, used for SEO links and the sitemap |

Never put a secret key in a `NEXT_PUBLIC_` setting. Everyone can read it in the browser.

## Folders

| Folder | What is inside |
|---|---|
| `src/app` | Pages. The folder name is the web address |
| `src/components` | Parts of the pages, grouped by topic |
| `src/lib/guides.ts` | Text of the career guides |
| `src/lib/i18n` | The two languages: `bn.ts` has the Bangla texts |
| `src/hooks` | Saving the profile, loading the matches |
| `src/lib/data.ts` | Reads jobs and resources on the server (good for SEO) |
| `src/lib/api.ts` | Calls from the browser: login, profile, roadmap, skill gap, CareerBot, CV |
| `src/app/globals.css` | Colours and the shared button, field and panel styles |
| `src/store` | Redux, used only for login |
