# Hilal Ahmad · AI Automation Portfolio

A client-facing portfolio for Hilal Ahmad’s AI agents, CRM automation, and business workflows. The site includes case studies, a revenue estimator, and links to book a consultation or send an email.

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). On Windows PowerShell, use `npm.cmd` if script execution is disabled.

Run `npm run build` to create the static site in `out/`.

## Deploy from GitHub

Connect the Vercel project to `EngrHashim160/hilal-portfolio`, use `main` as the production branch, and leave the root directory at the repository root. The checked-in `vercel.json` runs `npm ci` and `npm run build` and serves the static export in `out/`.

If Vercel reports a successful deployment but the homepage returns 404, check the repository and commit shown under **Source**. A deployment sourced from `ghl-crm-pipeline-automation` needs to be reconnected to the portfolio repository before redeploying.

## Update the site

- Edit homepage sections in `src/app/page.tsx` and featured case studies in `src/app/resources/showcase.ts`. The project library reads every case study from its MDX metadata.
- Update the bio, booking link, and social links in `src/app/resources/content.js`.
- Add project case studies in `src/app/work/projects/` and articles in `src/app/blog/posts/`.
- Update `baseURL` in `src/app/resources/config.js` if the domain changes. The homepage uses it for the canonical URL and social preview.
- The social share image is `public/images/portfolio-social.png`.

The case-study and article pages use Next.js, MDX, and the [Once UI Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template.
