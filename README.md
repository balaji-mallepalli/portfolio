# Balaji Mallepalli, portfolio

Next.js 14 (App Router) site with a parked 3D McLaren MP4/5 over a race-track photo. Visitors can drag the car to spin it, and it springs back to its parked angle.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

Copy `.env.example` to `.env.local` to test the contact form with a real key. Without a key, development prints messages to the server log instead of sending them.

## How the hero works

- `public/track-bg.jpg` is the photo (2000×1120). Its source is `../images/track-bg-hd-source.webp`; `../images/track-bg-hd-clean.png` is the same image with two corner marks patched out. Portrait phones load `public/track-bg-portrait.jpg` instead, a centre crop at the same sharpness.
- The 3D camera in `components/canvas/CameraRig.tsx` is matched to the photo's horizon (`HORIZON_FRAC`). If you change the photo, re-tune `PHOTO_W`, `PHOTO_H`, `HORIZON_FRAC` and the `HERO_*` values.
- The canvas renders only while the car moves (`frameloop="demand"`), and three.js is loaded only when the scene is shown.
- Phones (under 768 px) and visitors with reduced motion get `public/images/car-still.webp` instead of the 3D scene.
- After changing the photo or the car still, run `npx tsx scripts/generate-icons.ts` to rebuild the favicon, Apple icon and `app/opengraph-image.jpg` share card.

## Project screenshots

Project cards show a real screenshot when there is one; otherwise the card is text only.

1. Save a screenshot as `../images/screenshots/<id>.png` (or `.jpg`), where `<id>` is the project's `id` in `content/projects.ts`, for example `insightx.png`. A 1440 px-wide browser capture works well. The top of the image is what shows on the card.
2. Run `npm run optimize:images`. This writes `public/images/projects/<id>.webp`.
3. In `content/projects.ts`, set that project's `thumbnail: '/images/projects/<id>.webp'`. A featured project with a screenshot gets a full-width card.

## Deploy checklist (Vercel)

1. The code is on GitHub at `balaji-mallepalli/portfolio`. Once the Vercel project is linked to it, every push to `main` deploys.
2. On vercel.com, choose **Add New → Project** and import the repo. The defaults (Next.js, `npm run build`) are correct.
3. Under **Settings → Environment Variables**, set:
   - `RESEND_API_KEY`: from resend.com. Without it, the live contact form shows an error and asks people to email directly.
   - `CONTACT_EMAIL`: the inbox for messages. With the default sender `onboarding@resend.dev`, Resend only delivers to the address the Resend account was created with. To send to any address, verify a domain in Resend and change `from` in `app/api/contact/route.ts`.
4. Domain: `app/layout.tsx` sets `metadataBase` to `https://balaji-mallepalli.vercel.app`. If the project gets a different URL or a custom domain, update `metadataBase` and `openGraph.url` there, or share previews will point at the wrong site.
5. After the first deploy:
   - Send a test message through the contact form.
   - Paste the URL into a share-preview checker to confirm the share card.
   - In the Vercel dashboard, turn on Analytics and Speed Insights. The site already includes both scripts; locally they return 404, which is expected.
