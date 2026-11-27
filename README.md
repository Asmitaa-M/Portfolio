# Asmitaa - Developer Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide.
Dark by default, with a working light/dark toggle (saved in the browser).

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

Requires Node 18.18+ (Node 20 or 22 recommended).

## Edit your content

Everything lives in **`data/portfolio.ts`**:

| What | Where in the file |
| --- | --- |
| LinkedIn URL | `links.linkedin` (currently `null`) |
| Email | `links.email` (currently `null`) |
| Resume file name | `links.resumePath` |
| Projects, repo and live-demo URLs, status | `projects` |
| Hackathons / offers | `experience` |
| Certificates and their links | `certifications` (`certificateUrl`) |

A value of `null` shows a clearly disabled item (never a fake link). Set a live
demo URL only when it really works: the "Live Demo" button appears automatically.

## Resume PDF

1. Export your resume as a PDF.
2. Name it exactly **`Asmitaa_Resume.pdf`**.
3. Put it at **`public/resume/Asmitaa_Resume.pdf`**.
4. Commit it before deploying (`git add public/resume/Asmitaa_Resume.pdf`).

The "Download Resume" buttons switch from disabled to active automatically
when the file exists at build time. Different file name? Change `links.resumePath`.

## Upload to GitHub

Create an **empty** repository on GitHub first (no README/license), e.g. `portfolio`, then:

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/AsmitaaHub/portfolio.git
git push -u origin main
```

## Deploy free on Vercel

1. Go to https://vercel.com and sign up with **Continue with GitHub** (Hobby plan is free).
2. **Add New... -> Project**, then import your `portfolio` repository.
3. Settings (Vercel auto-detects all of these):
   - Framework Preset: **Next.js**
   - Build Command: `next build` (default)
   - Output Directory: leave default
   - Install Command: `npm install` (default)
4. Click **Deploy**. When finished, your public URL is shown on the project
   dashboard, normally `https://<project-name>.vercel.app`.
5. Set **Settings -> Environment Variables -> `NEXT_PUBLIC_SITE_URL`** to that URL
   and redeploy (used for SEO metadata, sitemap, robots).

Every `git push` to `main` redeploys automatically.

### Custom domain later

Project -> **Settings -> Domains -> Add**, enter your domain, then create the DNS
records Vercel displays at your domain registrar. Update `NEXT_PUBLIC_SITE_URL`
to the new domain and redeploy.

## Structure

```
app/            layout (SEO, fonts, theme script), page, robots, sitemap, icon
components/     Navbar, Hero, About, Skills, Projects, Experience, Learning,
                Education, Contact, Footer, ThemeToggle, HeroVisual
components/ui/  LinkButton, Reveal (scroll animation), Section
data/           portfolio.ts  <- all editable content
lib/            helpers (resume check, site URL, cn)
public/resume/  put your resume PDF here
```
