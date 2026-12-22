# The studio's public pages

Meta (Facebook and Instagram) needs three things the studio itself can't provide, because it runs
on your own PC:

| Page | Why |
| --- | --- |
| `oauth/meta/` | Meta only returns sign-ins to an `https://` address. This page receives the sign-in and passes it on, in your browser, to the studio at `http://127.0.0.1:<port>/oauth/callback/meta`. |
| `privacy/` | Meta's app settings need a privacy-policy address before the app can go Live. TikTok asks for one too. |
| `terms/`, `data-deletion/` | Asked for in the same settings. |

The pages are static: no server code, no cookies, no analytics, no outside scripts or fonts.
They contain no personal details. Questions and deletion requests go to the public repository's
GitHub Issues (`github.com/adampopma/studio-site/issues`), which the privacy and deletion pages link to.
The icon in `brand/` comes from `tools/make_branding.py`; don't edit it by hand.

## How the return page works

- The studio starts every sign-in with a `state` of the form `<port>.<random>`. The page reads the
  port from it (1024–65535; otherwise 8765), so it works whatever port the studio runs on.
- It forwards only `code`, `state` and Meta's error fields, removes them from its own address and
  history, and goes to `http://127.0.0.1:<port>/oauth/callback/meta`.
- The studio accepts that only with a `state` it issued itself in the last 10 minutes, once. A
  link someone else makes can't connect their account to your studio, or yours to theirs.
- Browsers allow an `https://` page to send you on to `http://127.0.0.1`. At worst, Chrome asks
  once whether the site may reach devices on your local network; allow it.

## Putting it online (GitHub Pages)

Publishing makes these pages public, so it's your call when to do it. A separate small public
repository keeps the rest of the project private:

1. Create a new, empty, **public** repository on GitHub named `studio-site` (no README).
2. Run `.venv\Scripts\python.exe tools\publish_site.py --yes` from the project folder. It pushes
   the committed contents of this folder as a fresh commit: no history or commit messages from the
   private repository, and the GitHub no-reply address instead of your email. Without `--yes` it
   only says what it would do. Run it again after changing the pages; it publishes only when
   something changed.
3. First time only, in the repository: **Settings → Pages → Build and deployment → Deploy from a
   branch**, branch `main`, folder `/ (root)`.
4. After a minute the pages are at `https://<your-username>.github.io/studio-site/`.
   `.nojekyll` tells GitHub to serve the files as they are.

Then:

- In the studio, **Accounts → Developer apps → Meta → Change**, set **Return page** to
  `https://<your-username>.github.io/studio-site/oauth/meta/` (with the final slash).
- In the Meta app, **Facebook Login for Business → Settings → Valid OAuth Redirect URIs**: add the
  same address, exactly.
- In **App settings → Basic**: Privacy Policy URL `…/studio-site/privacy/`, Terms of Service URL
  `…/studio-site/terms/`, User data deletion → Data deletion instructions URL
  `…/studio-site/data-deletion/`.
- The TikTok app's terms and privacy links can point to the same two pages.

Until the pages are online, Meta sign-in still works while the Meta app is in **development mode**,
through `http://localhost:<port>/oauth/callback/meta` (the studio uses that address when no return
page is set).
