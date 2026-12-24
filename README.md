# Balaji Mallepalli, portfolio

![Balaji Mallepalli: AI/ML engineer and full-stack developer](app/opengraph-image.jpg)

**Live site: https://balaji-mallepalli.vercel.app**

An F1-themed portfolio. A 3D McLaren MP4/5 sits parked on a race-track photo; drag it to spin it, and it springs back to its parked angle. Built with Next.js 14 and React Three Fiber, deployed on Vercel.

## What's on the site

1. **Home**: name, role and the parked car.
2. **About**: a short summary, experience and education.
3. **Projects**: seven projects with filters. Featured projects with a screenshot of the live app get a wide card.
4. **Skills**: languages, ML and deep learning, frontend, backend, CS fundamentals and tools, grouped by area.
5. **Contact**: email, GitHub, LinkedIn and LeetCode, plus a form that emails messages through Resend.

## Built with

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **3D:** three.js with React Three Fiber
- **Styling and motion:** Tailwind CSS, Framer Motion
- **State:** Zustand
- **Contact form:** React Hook Form and Zod on the page, Resend on the server
- **Type:** Archivo Expanded for headings, Titillium Web for text, JetBrains Mono for figures. All self-hosted with Fontsource, all under the SIL Open Font License.
- **Hosting:** Vercel, with Vercel Analytics and Speed Insights

## Editing the content

The text lives in `content/`, separate from the components:

| File | What it holds |
| --- | --- |
| `content/projects.ts` | Projects: title, summary, points, tags, links, screenshot and whether it's featured |
| `content/stats.ts` | Experience and education |
| `content/skills.ts` | Skill groups |
| `content/contact.ts` | Email, location and profile links |

Section names and order are in `SECTORS` in `lib/constants.ts`.

## Run locally

```bash
npm install
npm run dev                   # http://localhost:3000
npm run build && npm start    # production build
```

Copy `.env.example` to `.env.local` to test the contact form with a real key. Without a key, development prints messages to the server log instead of sending them.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run optimize:images` | Turns project screenshots into web-sized WebP images (see below) |
| `npm run optimize:model` | Shrinks the source car model into `public/models/mclaren_mp45_web.glb` (1024 px WebP textures, meshopt geometry) |
| `npx tsx scripts/generate-icons.ts` | Rebuilds the favicon, Apple icon and the `app/opengraph-image.jpg` share card |

The source car model and source photos are kept outside this repository, in the folder above it. Only the web-ready versions are committed.

## Project screenshots

Project cards show a real screenshot when there is one; otherwise the card is text only.

1. Save a screenshot as `../images/screenshots/<id>.png` (or `.jpg`), next to this repository, where `<id>` is the project's `id` in `content/projects.ts`, for example `insightx.png`. A 1440 px-wide browser capture works well. The top of the image is what shows on the card.
2. Run `npm run optimize:images`. This writes `public/images/projects/<id>.webp`.
3. In `content/projects.ts`, set that project's `thumbnail: '/images/projects/<id>.webp'`. A featured project with a screenshot gets a full-width card.

## How the hero works

- `public/track-bg.jpg` is the background photo (2000×1120). Portrait phones load `public/track-bg-portrait.jpg` instead, a centre crop at the same sharpness.
- The 3D camera in `components/canvas/CameraRig.tsx` is matched to the photo's horizon (`HORIZON_FRAC`), so the car sits on the road. If you change the photo, re-tune `PHOTO_W`, `PHOTO_H`, `HORIZON_FRAC` and the `HERO_*` values.
- The canvas draws only while the car moves (`frameloop="demand"`), and three.js loads only when the scene is shown. The car's shaders are compiled in the background while the start lights are showing, so the first frame doesn't freeze the page.
- Phones (under 768 px) and visitors with reduced motion get `public/images/car-still.webp` instead of the 3D scene.
- After changing the photo or the car still, run `npx tsx scripts/generate-icons.ts` to rebuild the share card.

## Design notes

- Colours are CSS variables in `app/globals.css`: graphite surfaces and one accent, the MP4/5 livery red.
- The one F1 shape is a corner cut at top right and bottom left. `.chamfer` is used on the primary button and `.chamfer-card` on large cards, with the outline drawn along the cut.

## Deployment

The site deploys from this repository's `main` branch on Vercel: every push to `main` goes live within a couple of minutes.

- **Environment variables** (Vercel → Settings → Environment Variables):
  - `RESEND_API_KEY`: from resend.com. Without it, the contact form shows an error and asks people to email directly.
  - `CONTACT_EMAIL`: the inbox for messages. With the default sender `onboarding@resend.dev`, Resend only delivers to the address the Resend account was created with. To send to any address, verify a domain in Resend and change `from` in `app/api/contact/route.ts`.
- **Domain:** `app/layout.tsx` sets `metadataBase` to `https://balaji-mallepalli.vercel.app`. If you add a custom domain, update `metadataBase` and `openGraph.url` there, or share previews will point at the old address.
