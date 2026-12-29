# Sri Charan Veeramalla — Portfolio

Static portfolio site for Sri Charan Veeramalla, Senior Data Engineer (Atlanta, GA).
Plain HTML/CSS/JS with no build step, no external fonts, and no CDNs, so it can be
hosted as-is on GitHub Pages.

- Email: charanveeramalla@gmail.com
- LinkedIn: https://www.linkedin.com/in/-sri-charan-v/
- GitHub: https://github.com/charanvmus

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content: about, skills, experience, projects, education, contact |
| `styles.css` | All styling; light/dark via `prefers-color-scheme` plus a manual toggle |
| `script.js` | Theme toggle, footer year, and rendering projects from `projects.json` |
| `projects.json` | Project data (currently 3 entries: Lakehouse Quality Gate, Cited Answer Engine, and Pipeline Operations Console, all built and verified locally 2026-12-28; their GitHub repo links are not live yet) |
| `favicon.svg` | Site icon |

## Run locally

The projects section loads `projects.json` with `fetch`, so serve the folder over
HTTP instead of opening `index.html` as a `file://` URL:

```bash
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000/
```

Any static file server works. There is nothing to install or build.

## Add a project

Projects are data-driven: add one object to the array in `projects.json` and the
page renders it. No HTML edit needed. Only add a project after its build is
complete and verified. The Lakehouse Quality Gate, Cited Answer Engine, and
Pipeline Operations Console entries were added after local verification on
2026-12-28, before publishing; their repo links
(https://github.com/charanvmus/lakehouse-quality-gate,
https://github.com/charanvmus/cited-answer-engine, and
https://github.com/charanvmus/pipeline-operations-console) are the planned repo names
and are not live until the repositories are created and pushed with approval.
Do not share the portfolio publicly until those links resolve.

### Schema

```json
[
  {
    "id": "example-project",
    "title": "Example Project",
    "summary": "One or two honest sentences about what it does and why.",
    "tech": ["Python", "dbt"],
    "highlights": [
      "A concrete, verifiable thing it does",
      "Another concrete, verifiable thing it does"
    ],
    "links": {
      "repo": "https://github.com/charanvmus/example-project",
      "demo": "https://example.com/demo",
      "writeup": "https://example.com/writeup"
    }
  }
]
```

Field rules:

- `id` (required): unique kebab-case slug; becomes the card's anchor id.
- `title` (required): project name.
- `summary` (required): short description. Entries missing `title` or `summary`
  are skipped by the renderer.
- `tech` (optional): array of technology names, shown as tags.
- `highlights` (optional): array of short bullet strings.
- `links` (optional): any of `repo`, `demo`, `writeup`. Only `http(s)` URLs are
  rendered; omit a key instead of leaving a placeholder.

When the array is empty (or the file fails to load), the section shows an honest
empty state saying write-ups are added as each build is completed and verified.

After editing, validate the JSON before committing:

```bash
python3 -m json.tool projects.json
```

## Publish to GitHub Pages (not yet published)

This site is built locally and has **not** been published yet. When ready:

1. Create a public repository named `charanvmus.github.io` under the
   `charanvmus` GitHub account. The repository name must match the username
   exactly for a user site.
2. Push this folder's contents to the repository's default branch (`main`).
   `index.html` must sit at the repository root.
3. In the repository, open **Settings → Pages** and confirm the source is
   **Deploy from a branch**, branch `main`, folder `/ (root)`. For a
   `*.github.io` user site this is usually enabled automatically.
4. Wait for the Pages build to finish (Actions tab / Settings → Pages shows the
   status), then verify https://charanvmus.github.io/ loads, the projects
   section renders, and every link works before sharing the URL.

Notes:

- No build step or GitHub Actions workflow is required; Pages serves the files
  as committed.
- Relative paths are used throughout (`styles.css`, `script.js`,
  `projects.json`), so the site also works from a project subpath if it is ever
  moved.
- To use a custom domain later, add it under **Settings → Pages → Custom
  domain** and configure DNS with the registrar; not needed for launch.
