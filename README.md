# waruinduati.com

The website for Warui Nduati, a brand strategist and creative director in Nairobi.

A static site with no build step, hosted on GitHub Pages at https://www.waruinduati.com.

## Structure

- `index.html` is the homepage: hero (the name at full size, with the avatar on Oxblood), about, practice, approach, Tale of Craft (portfolio preview and a link to Substack), endorsements, conversations I welcome, and the contact band.
- `assets/img/warui-avatar.png` is the illustrated avatar in the hero.
- `assets/img/volume-5/` holds the twelve pages shown in the portfolio preview.
- `docs/tale-of-craft-volume-5.pdf` is the full portfolio, opened by the "Read the full volume" button. When Volume 6 is out, replace it and the preview pages.
- `assets/css/site.css` holds the WN 2027 brand system (Oxblood, Espresso, and Camel on Ivory; Evening and Plus Jakarta Sans; spacing).
- `assets/js/site.js` runs the mobile menu, the portfolio preview, the word-by-word fill on the About statement, the contact form, and the draft switch described below.
- `thanks.html` and `404.html` are the confirmation and not-found pages.
- `CNAME` tells GitHub Pages to serve the site on www.waruinduati.com.

## Endorsements are drafts

The "In others' words" section carries placeholder quotes and names. It is marked `data-draft`, so it is hidden on www.waruinduati.com and only shows in previews. To launch it:

1. Replace each quote, name, and role with a real endorsement, in the person's own words and with their approval.
2. Delete the three "Ask:" lines and the draft banner.
3. Remove `data-draft` from the section.

## Substack

The Tale of Craft section ends with a single link to Warui's thoughts on Substack, at https://waruinduati.substack.com/. The link carries `data-substack`.

## Updating the portfolio

When a new volume of Tale of Craft is ready, add the PDF to `docs/`, render the preview pages to `assets/img/`, and update the slides in `index.html` and the "Latest volume" line in the hero.

## Contact form

Messages go to the studio inbox through FormSubmit (formsubmit.co). The first message sent from the live site triggers a one-time activation email to that inbox. Click the link in it, and every message after that arrives normally.

## Fonts

Titles use Evening by Bryce Wilner (https://github.com/brycewilner/Evening), a single-weight display face under the SIL Open Font License. It is fine and light by design, so it is only used at large sizes: the name, the section statements, the practice titles, the step numerals, and the email in the contact band. Everything else is Plus Jakarta Sans (variable, SIL Open Font License): Regular for body text, Medium for labels, SemiBold for small headings. Both are self-hosted in `assets/fonts/`, with their licences alongside.

## Colour

The 2027 palette from the Warui Nduati Brand Book: Ivory #F4F1EC leads, Oxblood #4E1F25 carries headings and the hero and contact grounds, Espresso #3F2F22 is the Tale of Craft panel, Stone #E3DFD4 the approach panel, and Camel #9E7858 the accent. Two small Camel tints keep text readable: #A88261 behind button text and #93704F for the numerals on Stone.
