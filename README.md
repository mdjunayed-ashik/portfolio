# Portfolio (static website)

Pure HTML + CSS + JavaScript. No build step, no backend. Works on GitHub Pages.

## Files
- `content.js` : **all your text and links. This is the only file you normally edit.**
- `index.html`, `style.css`, `script.js` : design and logic (no need to touch).
- `assets/images/profile.png` + `profile.webp` : your cutout photo. To change it, replace BOTH files (same names).
- `assets/documents/Junayed-CV.pdf` : your CV. Replace with the same file name.
- `assets/projects/` : project screenshots. `assets/certificates/` : certificate images.

## How to update (edit `content.js`)
Keep every quote `"..."` and comma `,` in place. An empty `""` hides that item.

- **Add a project:** copy the whole `{ ... }` block inside `projects: [ ]`, put a comma between blocks, change the text. Save the screenshot in `assets/projects/` and set `image: "assets/projects/my-shot.jpg"`. Empty `github`/`demo` hides those buttons.
- **Add a research paper:** inside `research: [ ]` add `{ title:"", topic:"", authors:"", conference:"", year:"", contribution:"", status:"", link:"" }` (copy the existing paper block).
- **Add a certificate:** put the image in `assets/certificates/`, then inside `achievements.items` add `{ category:"Online Course Certificates", title:"...", issuer:"...", date:"...", image:"assets/certificates/name.jpg", link:"" }`. The category must match one in `categories`. Clicking opens a large preview.
- **Experience:** fill `duration`, `responsibilities`, `tasks`, `skills`, `outcomes` for each entry (lists use `["one", "two"]`).
- **Leadership:** add `{ name:"", role:"", period:"", description:"" }` inside `leadership: [ ]`.
- **Email, phone, social links:** `contact` section.
- **Homepage extras:** `person.roles` (typing words under your name), `person.brand` (menu logo text), `stats` (numbers strip; values starting with @ count automatically), and `featured: true` on a research paper shows it as the highlight card under the hero.
- **Red color:** in `style.css` change `--red:#E50914;` at the top.

## Publish on GitHub Pages
1. Create a GitHub account (you have one) and click **New repository**. Name it e.g. `portfolio`, set **Public**.
2. Click **uploading an existing file**, drag in ALL files and the `assets` folder from this project (`index.html` must be at the top level, not inside another folder). Click **Commit changes**.
3. Go to **Settings > Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
4. After 1 to 2 minutes your site is live at `https://YOUR-USERNAME.github.io/portfolio/`.
   (Name the repository `YOUR-USERNAME.github.io` to get the shorter address `https://YOUR-USERNAME.github.io/`.)
5. To update later: edit `content.js` on GitHub (pencil icon) or upload new files, then commit.

## Notes
- Fonts (Anton, Manrope) load from Google Fonts; if offline, the site falls back to Impact/system fonts.
- The contact form opens the visitor's email app (a static site cannot send mail by itself).
- The page title and description in `index.html` use your name for search engines; change them there if needed.
