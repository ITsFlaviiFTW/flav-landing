# flavstudios.dev

Portfolio site for **Flavius Porumbiel**, IT Coordinator (Cambridge, ON).
Plain HTML, CSS and a little JavaScript: no framework, no build step.

Live at **https://flavstudios.dev**

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: hero, skills, experience, projects, credentials, contact |
| `styles.css` | All styling, light and dark themes |
| `main.js` | Role links, theme toggle, scroll effects (the page works without it) |
| `resume/Flavius_Porumbiel_Resume.pdf` | The résumé the buttons open |
| `404.html` | "Page not found" page |
| `favicon.svg`, `robots.txt`, `sitemap.xml` | Icon and search engine files |
| `CNAME` | Tells GitHub Pages to serve this repo at flavstudios.dev |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Role links

Add `?role=` to the link you put in an application. The headline changes and the
skill cards reorder to match the job, the same way the tailored résumés do.

| Link | Best for |
| --- | --- |
| `https://flavstudios.dev` | General (default) |
| `https://flavstudios.dev/?role=sysadmin` | Systems administrator, infrastructure |
| `https://flavstudios.dev/?role=m365` | Microsoft 365 / Intune administrator |
| `https://flavstudios.dev/?role=itops` | IT operations, service desk, incident management |
| `https://flavstudios.dev/?role=desktop` | Desktop support, Tier 1/2, endpoint/client support |
| `https://flavstudios.dev/?role=identity` | Identity & access management, IT + dev hybrid roles |
| `https://flavstudios.dev/?role=security` | Junior security / endpoint security roles |

The wording for each lives at the top of `main.js`.

## Editing

- **Update your résumé:** replace `resume/Flavius_Porumbiel_Resume.pdf` (keep the same file name).
- **New job or bullet:** edit the Experience section in `index.html`.
- **Add a project:** copy one `<article class="card project">` block in `index.html`.
- **Colours and fonts:** the variables at the top of `styles.css`.

Preview locally from this folder:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Hosting (GitHub Pages)

1. Repo **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, branch **master**, folder **/ (root)**.
2. **Custom domain:** `flavstudios.dev`, then tick **Enforce HTTPS** once the certificate is issued.
3. **DNS** at the domain registrar:
   - `A` records for `flavstudios.dev`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www`: `itsflaviiftw.github.io`
   - Leave records for other subdomains as they are.

The previous Next.js version of this site is still on the `dev` branch and in the commit history.
