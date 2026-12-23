# Home page of downloads.openflexo.org

The page served at the root of [downloads.openflexo.org](https://downloads.openflexo.org/). It is not
part of the Docusaurus site (nothing here is built or published by the `website` job): three static
files, with no dependency, copied by hand to the root of the download server.

| File | Role |
|---|---|
| `index.html` | The page: navigation bar, left menu, introduction and footer in the style of openflexo.org |
| `downloads.css` | The colours and fonts of openflexo.org (`src/css/custom.css`), restated without Infima |
| `downloads.js` | Lists the builds by reading the directory listings of the server itself |

## How it finds the builds

The publication jobs write every build as

    /<product directory>/<version>/<yyyy-MM-dd>/{Linux,Mac,Windows}/<files> + SHA256SUMS

and Apache lists every directory (`mod_autoindex`). The script reads those listings from the same
origin, so the page never needs an update when a build is published. A menu on the left gives an introduction and one view per product,
shown for its anchor (`#formose`) and read from the server the first time it is shown. For each product it shows:

* each **featured version** (the current release, the current continuous build): its latest build
  in a table, one row per package and one column per platform, then its earlier builds;
* every other version found on the server, most recent first, folded, read only when opened.

The products, their featured versions and the packages recognised in file names are the `PRODUCTS`
constant at the top of `downloads.js`. Edit it when:

* a product gets a new directory on the server (add an entry; its `id` is the anchor used by the
  site, e.g. `https://downloads.openflexo.org/#formose`);
* a release is published or a new continuous line starts (change `featured`: the former version
  then moves to the older versions by itself);
* a package is added to a product (add it to `packages`; a file that matches none is still listed,
  under "Other files").

A product whose files run on every platform (the VS Code extensions of `FML-VSCode`, the Eclipse plug-in of `FML-Eclipse`) has them in the dated
folder itself, `/<product directory>/<version>/<yyyy-MM-dd>/<files>`, and declares `platformIndependent: true`:
they fill the same table, in one "All platforms" column. `FML-Eclipse/<version>/` also holds `update-site/`, read by Eclipse at a fixed
address: the page shows the dated folders only.

After editing `downloads.css` or `downloads.js`, run `python3 scripts/stamp_downloads_page.py`: `index.html` references them
with the hash of their content (`/downloads.js?v=...`). The server sends them without `Cache-Control`, so a browser that has
seen the page keeps its copy for a while; a new URL makes it fetch the new file. `scripts/check_site.py` fails when a stamp
does not match its file.

Each product has its page on the website (`docs/downloads/`), which says what it is and how to install it; `page` in `PRODUCTS` links to
it. A product added here gets a page there, and a card in `src/components/Downloads/index.js`.

The website links to the anchors `#openflexo`, `#fml-vscode`, `#fml-eclipse`, `#formose`, `#pamela-editor` and `#cta`
(`docs/downloads/`): keep them stable.

## Deploying

Nothing to do by hand: the page follows the site.

1. The Jenkins job `website` (the test site, built from `master`) also copies this directory to a
   staging directory of the server, outside the published sites: `website-staging/downloads-server/`
   in the home of the `jenkins` account of openflexo.org.
2. The job `website-production` (promotion of the test site) then copies the three files to
   `~/downloads/` of that same account, the root of downloads.openflexo.org (openflexo.org and
   downloads.openflexo.org are the same machine; the publication jobs write the installers there too).

So the page in production is always the one of the commit that the production site was promoted
from. A first run of `website-production` before any run of `website` fails on its last line (nothing
staged yet), after the site itself has been promoted.

## Trying it locally

The page reads relative URLs, so opening `index.html` as a file shows nothing. Serve the three files
from a local HTTP server that forwards every other path to `https://downloads.openflexo.org`
(directory listings) and redirects file downloads there.
