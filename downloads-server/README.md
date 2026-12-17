# Home page of downloads.openflexo.org

The page served at the root of [downloads.openflexo.org](https://downloads.openflexo.org/). It is not
part of the Docusaurus site (nothing here is built or published by the `website` job): three static
files, with no dependency, copied by hand to the root of the download server.

| File | Role |
|---|---|
| `index.html` | The page: navigation bar, banner and footer in the style of openflexo.org |
| `downloads.css` | The colours and fonts of openflexo.org (`src/css/custom.css`), restated without Infima |
| `downloads.js` | Lists the builds by reading the directory listings of the server itself |

## How it finds the builds

The publication jobs write every build as

    /<product directory>/<version>/<yyyy-MM-dd>/{Linux,Mac,Windows}/<files> + SHA256SUMS

and Apache lists every directory (`mod_autoindex`). The script reads those listings from the same
origin, so the page never needs an update when a build is published. For each product it shows:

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

The website links to the anchors `#openflexo`, `#formose`, `#pamela-editor` and `#cta`
(`src/pages/downloads.js`, `docs/research/projects/`): keep them stable.

## Deploying

The root of the server is the `downloads` directory of the account that the publication jobs use
(`DOWNLOAD_ROOT` of `openflexo-packaging/tools/publish-installers.sh` is `~/downloads/openflexo`).
It replaces the former one-line `index.html` of that directory:

```bash
scp index.html downloads.css downloads.js <user>@downloads.openflexo.org:downloads/
```

## Trying it locally

The page reads relative URLs, so opening `index.html` as a file shows nothing. Serve the three files
from a local HTTP server that forwards every other path to `https://downloads.openflexo.org`
(directory listings) and redirects file downloads there.
