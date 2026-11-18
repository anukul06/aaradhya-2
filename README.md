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
- The Holiday navigation dropdown links directly to the Domestic and International pages. The Holiday overview includes a travel-document checklist.
- Cruise, Charter, Destination Weddings & Events and Corporate Events each have an enquiry link that preselects the service.
- The redesigned contact form uses the original Formspree endpoint in `app/lib/formspree.ts`. Phone, email and WhatsApp links use the details from the previous website. Confirm delivery and recipient access before a public launch.
- The homepage includes alternating experience stories, Google reviews and the original Instagram widget. Domestic and International use the same searchable, filterable catalogue layout with 45 destinations each. Each destination has its own photograph and attribution links. Package filters are available on the Holiday overview.

## Design and media

The supplied Aaradhya logo is used in the header and footer. Photography and the hero film are held in `public/media/`. See [media credits](MEDIA-CREDITS.md) for sources. The type scale follows the Black Tomato homepage. League Gothic and Cabin are bundled under their open licences in `public/type/`. They are the fallbacks in Black Tomato’s display and body font stacks.
