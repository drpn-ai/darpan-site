# drpn.ai

The code of [drpn.ai](https://drpn.ai), Darpan's website. It is TanStack Start, React and Vite, and every page is built to plain HTML. Netlify publishes each push to `main`.

**This repository is public, comments and commit messages included.** It holds only what the site needs to build. Plans, drafts, briefs, sources for a claim, and anything about a customer are kept in a private repository.

## Work on it

Node 22, the version Netlify builds with.

    npm ci
    npm run dev      # http://localhost:3000
    npm run build
    npm run check    # the built pages: titles, links, wording, unused styles
    npm test

If the build hangs on a Mac, run it with `NODE_OPTIONS=--dns-result-order=ipv4first`.

An article goes live once its text is in `src/data/writing-content.tsx` and its entry is in `src/data/writing-entries.ts`. `sitemap.xml` takes each page's date from the last commit that touched it.
