# waruinduati.com

The website for Warui Nduati, a brand strategist and creative director in Nairobi.

A static site with no build step, hosted on GitHub Pages at https://www.waruinduati.com.

## Structure

- `index.html` is the homepage: hero (with the avatar), about, practice, approach, Tale of Craft (portfolio preview and a link to Substack), endorsements, and conversations I welcome.
- `assets/img/warui-avatar.png` is the illustrated avatar at the centre of the hero.
- `assets/img/volume-5/` holds the twelve pages shown in the portfolio preview.
- `docs/tale-of-craft-volume-5.pdf` is the full portfolio, opened by the "Read the full volume" button. When Volume 6 is out, replace it and the preview pages.
- `assets/css/site.css` holds the WN brand system (palette, Cheroly and Satoshi, spacing).
- `assets/js/site.js` runs the mobile menu, the contact form, and the draft switch described below.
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

When a new volume of Tale of Craft is ready, add the PDF to `docs/`, render the preview pages to `assets/img/`, and update the slides, the file size label, and the chapter list in `index.html`.

## Contact form

Messages go to the studio inbox through FormSubmit (formsubmit.co). The first message sent from the live site triggers a one-time activation email to that inbox. Click the link in it, and every message after that arrives normally.

## Fonts

Headings use Cheroly by MarvaDesign (Light and Regular), supplied by Warui and self-hosted in `assets/fonts/`; it is a commercial typeface, so its web use depends on Warui's licence. Body text uses Satoshi by Indian Type Foundry (Fontshare), as one variable file for upright and one for italic, covering weights 300 to 900; the site uses Regular for body text and Medium and SemiBold for emphasis and labels. Satoshi is distributed under the ITF Free Font License (https://fontshare.com/terms).

Fallbacks: Newsreader (headings) and Plus Jakarta Sans (body) sit second in each font stack, self-hosted as variable files in `assets/fonts/`. Browsers only download them if Cheroly or Satoshi can't be used. Both are planned for the 2027 brand update, and both are open source under the SIL Open Font License (licence texts alongside the font files). To make them the main fonts later, move them to the front of `--serif` and `--sans` in `assets/css/site.css`, update the preloads in `index.html`, and remove the extra heading word spacing that was added for Cheroly.
