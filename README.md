# IGNITE Corporate Wellness — Next.js

Next.js App Router conversion of the supplied corporatewellnessme.com HTML website. The original nine pages, imagery, brand colours, copy, service descriptions, logo collections and testimonials are kept in a maintainable React project. No old HTML pages or global DOM-manipulation scripts are required.

## 1. Start locally

Use Node.js 24 LTS (Node.js 22 or newer is supported). Open a terminal in this folder.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

To run the production build locally:

```bash
npm run build
npm start
```

## 2. Project structure

```text
corporatewellness-nextjs/
├── public/
│   └── assets/                # Original local images (year/month paths retained)
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── page.jsx            # Home
│   │   ├── about-us/
│   │   ├── biometric-screening/
│   │   ├── corporates/
│   │   ├── brokers/
│   │   ├── freetoolkit/
│   │   ├── clients/
│   │   ├── our-work/
│   │   ├── contact/
│   │   ├── api/enquiries/route.js
│   │   ├── layout.jsx          # Header, footer and floating actions
│   │   ├── not-found.jsx
│   │   ├── robots.js
│   │   └── sitemap.js
│   ├── components/
│   │   ├── layout/             # Header, Footer, FloatingActions
│   │   ├── ui/                 # Section, SectionHeading, SiteImage
│   │   ├── sections/           # Heroes, cards, CTA, logos, testimonials
│   │   └── forms/              # Reusable enquiry form
│   ├── data/                   # Site config, SEO, services, clients, forms, content
│   ├── lib/                    # Shared metadata helper
│   └── styles/                 # Styles grouped by concern, imported in layout
├── scripts/                   # Project and HTTP smoke checks
├── .env.example
├── .node-version
├── next.config.mjs
├── jsconfig.json
├── package.json
└── package-lock.json
```

## 3. Edit common content

| To change                                                      | File                                                      |
| -------------------------------------------------------------- | --------------------------------------------------------- |
| Company details, navigation, contact links and social profiles | `src/data/site.js`                                        |
| Header / footer                                                | `src/components/layout/Header.jsx`, `Footer.jsx`          |
| Hero appearance and layouts                                    | `src/components/sections/Hero.jsx`, `src/styles/hero.css` |
| Titles and SEO descriptions                                    | `src/data/pages.js`                                       |
| Services and modal descriptions                                | `src/data/services.js`                                    |
| Corporate service chips                                        | `src/data/corporate-services.js`                          |
| Client logos                                                   | `src/data/clients.js`                                     |
| Testimonials                                                   | `src/data/testimonials.js`                                |
| Our Work cards                                                 | `src/data/portfolio.js`                                   |
| Form labels and options                                        | `src/data/forms.js`                                       |
| Site colours, fonts and spacing                                | `src/styles/base.css`                                     |
| Responsive and accessibility refinements                       | `src/styles/responsive.css`, `refinements.css`            |

All pages are server components by default. Interactive components (navigation, service dialogs, testimonials, enquiry forms and back-to-top action) use local React state and client-side hooks. Local fonts are bundled, so the website does not need a Google Fonts request. Image optimization uses Next.js for content images with known dimensions; original brand and client logos keep their native files.

## 4. Configure enquiry forms

The original HTML only displayed a fake success message; no backend was supplied. This conversion adds a real server route for both the Contact and Biometric Screening forms. It sends plain-text enquiry emails through SendGrid, with validation and error handling. It does not store any enquiry in a database.

Copy the example environment file:

```bash
cp .env.example .env.local
```

Set:

```dotenv
SENDGRID_API_KEY=your_sendgrid_api_key
ENQUIRY_FROM_EMAIL=your_verified_sendgrid_sender
ENQUIRY_TO_EMAIL=info@ignite.ae
```

Use a verified SendGrid sender address. Restart the app after changing the variables. Never commit the actual key or use a NEXT_PUBLIC_ prefix. The forms display an explicit error if email delivery is not configured or fails, and only show success when SendGrid accepts the message. Test with a real enquiry after configuring the provider. Add deployment-level spam/rate limiting or CAPTCHA before public launch if needed.

## 5. Deploy (e.g. Render)

1. Upload this folder to a new GitHub repository (exclude node_modules, .next and .env.local).
2. Create a Node Web Service connected to the repository.
3. Set build command to `npm ci && npm run build`.
4. Set start command to `npm start`.
5. Add the three enquiry environment variables.
6. Add your custom domain `corporatewellnessme.com` and follow your hosting provider's DNS instructions.

The API needs a Node.js server; do not use static export. The old .html URLs automatically issue permanent redirects to the clean routes. SEO metadata, social previews, sitemap.xml and robots.txt are included. Existing SEO copy and source claims are preserved; review them before publishing.

## 6. Verify

```bash
npm run check
npm run build
npm run smoke
```

The HTTP smoke test checks all nine routes, old .html redirects, sitemap, robots, the 404 and invalid enquiry validation. It never sends a valid email. Use `npm run format` to format source files.

## Source material notes

- The supplied export contained a placeholder image instead of actual Instagram thumbnails. The footer preserves the real post links with labelled placeholders; replace them with owned thumbnails if desired.
- No downloadable toolkit PDF was included. The Free Wellness Toolkit page has a request CTA linking to the contact page; add an actual download when the PDF is available.
- Testimonial photos and three portfolio thumbnails point to the same external URLs supplied in the original. Testimonial avatars fall back to initials when the remote image fails. The three known YouTube IDs link to their videos; the other portfolio cards remain image/title entries because no video destinations were supplied.
- The original contact-page Google Maps embed remains in the project. A live third-party resource may be unavailable if the user's network blocks it.
- The site has not been published or connected to the live domain; use the deployment steps above.

## Conversion verification

The production build and included project/HTTP smoke checks completed successfully. Asset paths were verified. A live browser visual/interaction check could not be completed because the browser executable was unavailable in the conversion environment. Verify mobile and desktop appearance in your local browser before deployment. Real email delivery was not tested because no SendGrid credentials were supplied.
