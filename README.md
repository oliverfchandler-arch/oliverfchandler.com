# Portfolio site

To preview, open `index.html` in a browser. Nothing needs installing.

## Where things go

| To change | Edit |
|---|---|
| About text, email, social links, contact form | `js/config.js` |
| Pages | `index.html` (home: name and links), `projects.html`, `project.html` (every project), `about.html`, `contact.html` |
| Projects, their text, captions and image order | `js/projects.js` |
| Project images | `images/<project-slug>/` (for example `images/activated-thresholds/cover.jpg`) |
| Look and layout | `css/style.css` |

Anything not filled in yet shows on the page as a **red underlined note**. A missing image shows as a **hatched box** with the exact file path it expects.

## Adding images

1. Export each image as JPG (photos, renders) or PNG (line drawings), roughly 2400px on the long edge.
2. Put the files in `images/<project-slug>/`.
3. List them in that project's `sections` in `js/projects.js`, with a caption for each. Set `wide: true` on long sections and large drawings.
4. Run `py tools\image_sizes.py` from the Project 1 folder. It records each image's size so pages don't jump while images load and contents links land in the right place. (Images still show without this step, just with some jumping.)

## Contact form

1. Create a free form at https://formspree.io and copy its endpoint (`https://formspree.io/f/...`).
2. Paste it into `formEndpoint` in `js/config.js`.

Until you do, the form opens the visitor's own email app, provided `email` is set.

## Publishing

The whole `site` folder can be uploaded as-is to Netlify (drag and drop at https://app.netlify.com/drop), GitHub Pages or Cloudflare Pages.
