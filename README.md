# Portfolio site

The portfolio of Oliver Chandler, live at https://oliverfchandler.com. A plain static site:
HTML, CSS and JavaScript, with no build step.

To preview locally, run `py tools\dev_server.py` from the Project 1 folder and open
http://localhost:8000 (it reloads as files change). The font, Neue Haas Unica, comes from Adobe Fonts
(kit `hjp8krn`); after changing the kit, bump the `?v=` on its link in every page.

## Where things go

| To change | Edit |
|---|---|
| Name, About intro, education, work experience, email, social links | `js/config.js` |
| Projects: order, cover, text, sections, captions, images, videos | `js/projects.js` |
| Pages | `index.html` (home), `projects.html` (card deck), `project.html` (every project), `about.html`, `contact.html` |
| Project images | `images/<project-slug>/` |
| About photo | `images/about/` |
| Look and layout | `css/style.css` |
| Search engines | `robots.txt`, `sitemap.xml` (update when projects are added or renamed) |

In a project's `sections`, each item is either an image (`{ src, caption }`) or a YouTube
video (`{ youtube: "<video id>", caption }`). Add `wide: true` to span the full width.
Section letters and figure numbers (A.01, A.02 …) follow the order in the file.

When previewing locally, anything not filled in shows as a red underlined note and a
missing image as a hatched box with the path it expects. Neither appears on the live site.

## Adding images

Project drawings are cut straight from the PDFs with `tools/place_images.py` and a
manifest in `tools/manifests/`. For images added by hand:

1. Export as JPG, roughly 2400px on the long edge, into `images/<project-slug>/`.
2. List them in that project's `sections` in `js/projects.js`, each with a caption.
3. Run `py tools\image_sizes.py` from the Project 1 folder so pages don't jump while images load.

## Contact form

The form opens the visitor's own email app with the message ready to send. To deliver
messages directly instead, create a form at https://formspree.io and paste its endpoint
into `formEndpoint` in `js/config.js`.

## Publishing

This folder is a git repository published by GitHub Pages
(`oliverfchandler-arch/oliverfchandler.com`, branch `main`) to the custom domain in
`CNAME`. Committing and pushing to `main` updates the live site within about a minute.
