# SAARTHI LOGISTICS – Website (React front end)

React 18 + Vite. Front end only, no backend.

## Run

```bash
npm install      # first time only
npm run dev      # development server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, cPanel, S3, etc.).

## Structure

```
src/
  main.jsx              entry point
  App.jsx               page layout + shared "selected vehicle" state
  components/           one file per section (Header, Hero, Services, Industries, QuoteForm, ...)
  data/content.js       text, services, industries, contact details – edit content here
  styles/fonts.css      self-hosted Inter + Space Grotesk
  styles/global.css     all styles (desktop first, tablet/mobile media queries at the end)
  assets/images, fonts
```

## Analytics (Google Tag Manager `GTM-KF9CBCH4`)

Loaded in `index.html`. Custom events pushed to `dataLayer` (use as "Custom Event" triggers in GTM):

| Event | When |
| --- | --- |
| `generate_lead` | Quote form submitted (`vehicle_requirement`, `frequency`) |
| `whatsapp_click` | Any WhatsApp link/button clicked |
| `phone_click` | Any phone number clicked |
| `email_click` | Any email address clicked |

## SEO

- `npm run build` pre-renders the full page into `dist/index.html` (crawlers see all content without JavaScript).
- Meta tags, Open Graph / Twitter cards, canonical URL and JSON-LD (LocalBusiness) are in `index.html`.
- `public/` holds `robots.txt`, `sitemap.xml`, favicons, `og-image.jpg` and `site.webmanifest`.
- The domain is set to `https://saarthilogistics.in` – change it in `index.html`, `robots.txt` and `sitemap.xml` if different.

## Notes

- The quote form shows the "Thank you" message but does not send data anywhere yet.
  Connect it to a backend or form service in `src/components/QuoteForm.jsx` (`handleSubmit`).
- Testimonials are placeholders – replace them in `src/components/Testimonials.jsx`.
- The 4th service card ("Mini truck / tempo photo") has no photo yet – add an image in `src/data/content.js`.
