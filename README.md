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
