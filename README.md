# matthew-elliott.co.uk

Personal site and portfolio. Built with [Astro](https://astro.build), hosted on GitHub Pages.

## Run it locally

Needs Node.js 22.23.4 or later.

    npm install
    npm run dev

Drafts are visible locally, marked "Draft". They are never in the published build.

## Add something

| Folder | Appears at |
|---|---|
| `src/content/work/` | `/work/` |
| `src/content/blog/` | `/blog/` |

Each file starts with:

    ---
    title: My title
    summary: One or two sentences.
    date: 2027-01-15
    draft: true
    ---

Work also needs `kind` (Research, Code or App) and `piece` (0 to 34, the scrap of paper
shown with it, from `public/paper/corner/`). `note` adds a handwritten note, and `links` adds links.

Set `draft: false` to publish. For a new project or app, copy one of the files in `src/content/work/` and set `kind` to `Research`, `Code` or `App`.

Blog posts are files in `src/content/blog/`. Copy `first-post.md`, write underneath, and set `draft: false`. Blog appears in the menu once there is a published post. The Substack link at the top of the Blog page is `substack` in `src/site.ts`.

The About photo is `public/me.jpg`.

The headline is in `src/pages/index.astro`, the bio in `src/pages/about.astro`, and your email
and profile links in `src/site.ts`.

## Publish it

1. On GitHub, create an empty public repository named `mattyell-cmd.github.io`.
2. In this folder:

       git init -b main
       git add .
       git commit -m "First version"
       git remote add origin https://github.com/mattyell-cmd/mattyell-cmd.github.io.git
       git push -u origin main

3. In the repository, open Settings > Pages and set Source to **GitHub Actions**.
4. Open the Actions tab and re-run the "Deploy to GitHub Pages" workflow if the first run failed.
5. In Settings > Pages, set Custom domain to `www.matthew-elliott.co.uk`.
6. In the domain's DNS settings, add a CNAME record: name `www`, value `mattyell-cmd.github.io`.
   To make the address work without the www too, add four A records with the name `@`:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   Leave the MX and TXT records alone, because they run your email.
7. When GitHub's DNS check passes, tick **Enforce HTTPS**.

After that, every push to `main` updates the site.

A public repository means anyone can read your drafts on GitHub, even though they aren't on the site.
