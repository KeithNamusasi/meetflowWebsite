# MeetFlow

Official marketing website for MeetFlow, a meeting intelligence product concept. The website presents the intended workflow and product direction; it does not connect to audio processing, an AI model, or a CRM.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

## Routes

- `/` - Product story, intended workflow, audience, and trust principles.
- `/about` - Mission, vision, and product philosophy.
- `/product` - Planned capabilities and conceptual product preview.
- `/how-it-works` - Five intended workflow stages.
- `/solutions` - Use cases for six business audiences.
- `/security` - Intended privacy and security principles, with current limitations stated.
- `/contact` - Contact form preview; no company contact channel has been published.
- `/early-access` - Disabled registration form preview; no details are sent or stored.

## Before launch

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin. Until set, the app emits `noindex` metadata, disallows crawling in `robots.txt`, and returns an empty sitemap. Replace the value with the verified company domain before deployment.

The contact and early access forms are intentionally disabled because no submission service is connected. Do not enable them or advertise registrations as accepted until a secure backend and privacy notice are in place. Do not present conceptual UI as a live product, and do not claim AI transcription, CRM integrations, security certifications, customers, or business results that have not been implemented and verified.