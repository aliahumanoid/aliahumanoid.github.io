# Alia – Humanoid Design | Website

Source of https://aliahumanoid.com: a dated record of what we have shown on the bench and in simulation, with the conditions and the limits of each result.

## Deploy

GitHub Pages builds the site from the `main` branch with Jekyll (no plugins). A push to `main` deploys it. `CNAME` keeps the custom domain.

## Structure

- `_data/status.yml`: the living status (parts table, «Next», «Not shown yet»); Home and Status render from it
- `_data/media.yml`, `_data/licences.yml`, `_data/nav.yml`: captions and alts, the licence table, the navigation
- `_posts/`: dated entries (what we tested, conditions, what we measured, what did not work)
- `_layouts/`, `_includes/`: page templates; `index.html`, `status/`, `updates/`, `project/`, `notes/`: pages
- `notes/deterministic-boot-offset-reconstruction.html`: the July 2026 technical note, kept as published
- `assets/css/site.css`, `assets/js/site.js`, `assets/media/`, `assets/fonts/`
- `feed.xml`, `sitemap.xml`: own templates (entries dated to the month never get an invented day)

## Design

- Fonts self-hosted, SIL OFL: IBM Plex Sans and Mono; Inter for the July 2026 note only
- No cookies, no analytics, no third-party requests before a YouTube video is played

## Licences

See the licence table on https://aliahumanoid.com/project/#licences.

---

**Alia – Humanoid Design** • *Mechanics. Form. Motion.*
