# Portfolio Website

A premium personal portfolio built with **Next.js 15**, **Tailwind CSS**, and **Sanity** (a free headless CMS).
Every piece of content (profile, resume, projects, skills, experience and more) can be edited from a dashboard at `/studio`. You never have to touch code to update it.

The site ships with **dummy content**, so it works right away with zero setup.

---

## 1. Run it locally

You need [Node.js 20+](https://nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:3000. You'll see the site filled with dummy content for "Alex Morgan".

> Until you connect Sanity, all content comes from `lib/fallback-data.ts`.

Useful scripts:

| Command                           | What it does                                    |
| --------------------------------- | ----------------------------------------------- |
| `npm run dev`                     | Start the dev server                            |
| `npm run build`                   | Production build                                |
| `npm run lint` / `npm run format` | ESLint / Prettier                               |
| `npm run seed`                    | Upload the dummy content to your Sanity project |

---

## 2. Create a free Sanity project

1. Sign up at https://www.sanity.io (the free plan is enough).
2. Go to https://www.sanity.io/manage and click **Create new project**. Name it, and pick the dataset `production`.
3. Copy the **Project ID**.
4. In the project, open **API → Tokens → Add API token**. Name it `website`, set permissions to **Editor**, and copy the token.
5. In this folder, copy the env file:

   ```bash
   cp .env.example .env.local
   ```

   Fill in at least:

   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_editor_token
   SANITY_REVALIDATE_SECRET=any-long-random-string
   ```

6. **Add CORS origins.** Go to **API → CORS origins → Add origin** and add:
   - `http://localhost:3000`, with **Allow credentials** ticked
   - your live URL later (e.g. `https://your-site.vercel.app`), also with **Allow credentials** ticked

## 3. Seed the dummy content (optional, but recommended)

```bash
npm run seed
```

This uploads every dummy item, its images and a sample resume PDF to Sanity. Then you can edit real documents instead of starting from blank ones. You can run it again safely: it overwrites the same documents.

## 4. Edit content in /studio

Restart `npm run dev`, then open http://localhost:3000/studio and log in with your Sanity account.

- **Profile**: your name, roles, bio, photo, email, social links, About numbers, journey timeline and **resume**
- **Site Settings**: SEO, accent colours, hero background images, hero floating icons (pick a built-in logo or upload your own), “Available for work”, and toggles for the Services and Blog sections
- **Projects** (tick “Own project” to list it under Own Projects), **Experience (with impact metrics and per-company projects), Skills (with brand logos), Services, Education, Certifications, FAQ, Blog Posts**

Click **Publish** to make a change live. The **Presentation** tab shows a live preview of the site while you edit, including unpublished drafts.

> If a list is empty in Sanity (for example, no services yet), the site shows the dummy items for that section. Add your own items to replace them.

## 5. Upload your resume

Studio → **Profile** → **Resume (PDF)** → upload your PDF → **Publish**.
Every “Download Resume” button, and the `/resume` page, use this file automatically. To update it, upload a new PDF.

## 6. Contact form

The contact form uses [Resend](https://resend.com) (free tier):

1. Create a Resend account and an API key.
2. Set `RESEND_API_KEY` and `CONTACT_EMAIL` (the inbox that receives messages) in `.env.local`.

To use [Formspree](https://formspree.io) instead, leave `RESEND_API_KEY` empty and set `FORMSPREE_FORM_ID`.
In development without either, messages are printed to the terminal.

## 7. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On https://vercel.com, choose **Add New → Project** and import the repo.
3. Under **Environment Variables**, add everything from your `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to your live URL.
4. Click **Deploy**.
5. Add your live URL to Sanity's **CORS origins**, with credentials allowed (see step 2.6).

## 8. Instant updates with a webhook

Pages are cached for speed and refresh every hour. To make published changes appear within seconds:

1. Sanity → **API → Webhooks → Create webhook**
2. Fill it in:
   - **URL**: `https://your-site.vercel.app/api/revalidate`
   - **Dataset**: `production`
   - **Trigger on**: Create, Update, Delete
   - **Projection**: `{_type, "slug": slug.current}`
   - **HTTP method**: POST
   - **Secret**: the same value as `SANITY_REVALIDATE_SECRET`
3. Save. Every time you publish, the affected pages rebuild automatically.

---

## Project structure

```
app/(site)/          Public pages: home, /projects, /blog, /resume
app/studio/          Embedded Sanity Studio
app/api/             contact, revalidate, draft-mode
components/sections  Home page sections
components/ui        Buttons, inputs, images, icons…
sanity/              Schemas, desk structure, client
lib/                 Data fetching, types, dummy data
scripts/seed.ts      Seeds Sanity with the dummy content
```

See `PROJECT_NOTES.md` for a technical overview.
