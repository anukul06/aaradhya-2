# Aaradhya Travel Services

Phase 1 of the website redesign, based on the existing Next.js App Router project. The site builds as a static export.

## Local development

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [the local website](http://localhost:3000). Run `npm run build` to create the deployable `out/` directory.

## Pages and behaviour

- Home opens with a muted, looping Koh Larn film. It has a still poster, a pause/play control, a smaller mobile file, and an opt-in play control for visitors with reduced motion enabled.
- Holiday includes International, Domestic and a general travel-document checklist. The existing domestic and international catalogues remain accessible from that page.
- Cruise, Charter, Destination Weddings & Events and Corporate Events each have an enquiry link that preselects the service.
- The redesigned contact form uses the original Formspree endpoint in `app/lib/formspree.ts`. Phone, email and WhatsApp links use the details from the previous website. Confirm delivery and recipient access before a public launch.
- Popular destination browsing, package filters and the interactive map use code carried over from the previous site. Map imagery loads from the original third-party tile service.

## Design and media

The supplied Aaradhya logo is used in the header and footer. Photography and the hero film are held in `public/media/`. See [media credits](MEDIA-CREDITS.md) for sources. Bebas Neue and DM Sans are open-license Phase 1 stand-ins for the condensed headlines and sans-serif body type seen in the Black Tomato reference. Their licence files are in `public/type/`.
