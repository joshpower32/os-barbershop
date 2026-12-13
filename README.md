# O'S Barbershop — Demo Site

Prospect demo built on the PowerStudio **barbershop** framework, using O's own Google Maps photos (`assets/`).

## Preview

```bash
python3 -m http.server 5520   # then open http://localhost:5520
```

## Before sending / going live

Everything editable is at the top of `app.js`:

- Address, phone, hours, services, reviews and socials are filled in from O'S Google listing (3 Lockport Way, Stoney Creek, (289) 649-0707)
- `HOURS`: Saturday close is 5 PM per Google; the Instagram bio says 6 PM, so confirm with O'S
- `SERVICES`: service names are O'S real list; prices are placeholders until they share their menu
- `CONFIG.ownerEmail`: blank (no public email); add it if they give you one
- `CONFIG.demoMode`: `true` shows the "Concept website" ribbon and a preview message on booking. Set it to `false` for the live site, then add a Web3Forms key (`CONFIG.web3formsKey`) registered to O's email.

## Changes from the base framework

- Red / white / blue palette taken from O's logo, with an animated barber-pole stripe
- Carousel replaced with a tile grid + lightbox (the Maps photos are only ~215px wide, so large slides would look blurry)
- "Our Barbers" replaced with "The Shop" interior mosaic (no barber names/photos yet)
- Services, hours and photo lists are data arrays in `app.js`; today's hours are highlighted automatically
- Storefront photo + "Get Directions" link in the Visit section

## Photos

The `assets/` images are Google Maps thumbnails. For the live build, get the originals from O's (or their Instagram) so the gallery can go full-size.

## Legal pages, consent & accessibility (PowerStudio compliance kit)

Settings live in `site.json`. After editing it, rebuild the legal pages:

```bash
python3 ../../Frameworks/_compliance-kit/build.py .
```

- **Pages:** `privacy.html`, `terms.html`, `cookies.html`, `booking-policy.html`, `accessibility.html`, all linked in the footer with a **Cookie settings** button.
- **Cookie consent:** an opt-in banner where "Reject" is as prominent as "Accept", plus a preferences dialog (`consent.js`).
- **Forms:** every form has a required, unticked privacy-consent checkbox (added by `form-consent.js`). Each submission email includes the consent and its timestamp, which is your record of consent.
- **Modals and drawers** (`dialog-a11y.js`): focus moves in when they open, Tab stays inside, Esc closes them, focus returns to where you were, and the page behind can't be reached.
- **Accessibility:** passes an automated axe scan (WCAG 2.2 AA + best practices) with 0 violations, on desktop and mobile, on the home page and every legal page.

**Before going live:** the client must read and approve every policy (they're plain-language templates, not legal advice). Replace the placeholder business details and any sample testimonials. Set `"demo"` correctly in `site.json`, then rebuild.
