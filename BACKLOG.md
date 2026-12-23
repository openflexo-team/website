# Backlog — website

Prefix `WEB-F-<n>`, never reused. Status: `TODO` · `IN PROGRESS` · `BLOCKED` · `DONE` · `DEFERRED`.

## WEB-F-1 — write the Oneway research project page  ·  `TODO`

**GitHub:** [openflexo-team/website#34](https://github.com/openflexo-team/website/issues/34)

**Status:** TODO

`docs/research/projects/oneway.md` was deleted when the site was reorganised: it only held a
placeholder ("Some text") and nothing else in the site's sources describes the project. Needs a
problem statement, the contribution and links, in the same shape as `docs/research/projects/cta.md`.

## WEB-F-2 — write the Formose research project page  ·  `DONE`

**GitHub:** [openflexo-team/website#35](https://github.com/openflexo-team/website/issues/35)

**Status:** DONE

Formose used to only exist as two footer links (project site, prototype download). It now has
`docs/research/projects/formose.md`, in the same shape as `cta.md`, and the footer links to it
instead of pointing straight at the project site. Added alongside three other project pages
(`augment.md`, `edt.md`, `modes.md`) covering AUGMENT, Engineering Digital Twins (EDT) and MODES.

## WEB-F-3 — technology adapter registry, version table, Components page warning  ·  `DONE`

**GitHub:** [openflexo-team/website#36](https://github.com/openflexo-team/website/issues/36)

**Status:** DONE

* `src/data/technology-adapters.json`: one registry of the technology adapters (id, name,
  description, logo, repository, status). `docs/develop/components.md` renders from it, grouped by
  status (see WEB-F-19). `downloads.json` stays hand-maintained; the check script (WEB-F-4)
  cross-references it against the registry.
* `scripts/generate_version_table.py`: regenerates `docs/develop/component-versions.md` from the
  `buildconfig` of `openflexo-buildplugin`, one column per release branch (Python standard library
  only, nothing runs at site build time). Re-run it when a branch's `buildconfig` changes or a
  release branch is added.
* The Components page warns that the per-component mini-sites date from 2023–2024. Only the seven
  adapters that ever had a mini-site (Diagram, EMF, OWL, HTTP, JDBC, PDF, Kafka) link to one; every
  other card links to its GitHub repository.

## WEB-F-4 — local check script  ·  `DONE`

**GitHub:** [openflexo-team/website#37](https://github.com/openflexo-team/website/issues/37)

**Status:** DONE

`python3 scripts/check_site.py` (standard library only, `--offline` to skip the network) exits with
status 1 on any error. It checks: internal links, static assets and the redirect map against the
routes the build really produces; every external URL, download URLs included; the registry (fields,
statuses, logos); technology adapters used by `downloads.json` against the registry and, for 2.99,
each package's modules and adapters against `openflexo-packaging`; the snapshot date (consistent in
`downloads.json`, and warning when a newer one is published); that the two generated pages are what
their generators would write today; leftover placeholder text and empty sections; number prefixes in
file names and duplicate sidebar positions. The packaging and generated-page checks need
`openflexo-packaging`, `openflexo-buildplugin` and `openflexo-dev` cloned next to this repository
(`--workspace` to point elsewhere) and are skipped with a warning otherwise.

## WEB-F-9 — run the check in the Jenkins `website` job  ·  `DEFERRED`

**GitHub:** [openflexo-team/website#38](https://github.com/openflexo-team/website/issues/38)

**Status:** DEFERRED

The job only checks out this repository, so it could run `--offline` as is; the packaging and
generated-page checks need the sibling clones.

## WEB-F-10 — XX and DSL are archetypes, not adapters  ·  `DONE`

**GitHub:** [openflexo-team/website#39](https://github.com/openflexo-team/website/issues/39)

**Status:** DONE

`XX` and `DSL` are templates to copy when writing an adapter. They are shipped by the Maintainer
package but appear nowhere on the site: removed from `downloads.json`, and ignored by the check
when it compares packages with `openflexo-packaging`.

## WEB-F-5 — Discover and Get started content  ·  `DONE`

**GitHub:** [openflexo-team/website#40](https://github.com/openflexo-team/website/issues/40)

**Status:** DONE (2026-12-23)

* Batch 1 (done): Discover — what Openflexo is, model federation (terminology fixed), vocabulary,
  what you can build, the tools; FAQ corrected.
* Batch 2 (done): Discover — is Openflexo for me, maturity/licensing/support (dual GPLv3 or EUPL,
  best-effort support), roadmap (2.99 then 3.0), FAQ entries.
* Batch 3 (done): Get started — landing, download and install (with the choice of package), quickstart
  "first free model" (condensed from tutorial 1, not re-run on 2.99), choose your track. Caution banners
  added to the two tutorials written for 1.x.
* Batch 3b (postponed by the maintainers, to resume later — needs a current 2.99 Headless package to run
  against): quickstart "federate a spreadsheet" and quickstart "run an FML script from the command
  line". Both need to be written from a run on the current 2.99 packages: the spreadsheet tutorial is
  a 1.x tutorial (Viewpoint, ViewPointModeller) and the CLI has not been verified.
* Batch 4 (done): home page — slider kept, hero ("Federate, don't transform") with Download and Get
  started, latest release read from `downloads.json` (the version flagged `expanded`), three doors, the
  problem in one diagram, "See it at work", partners strip. Not done: latest news (the blog plugin is
  already used for the Downloads page, see below).
* Waiting for input: comparison with other tools, and the case studies (only the MULTI Process
  Challenge and the Cyber Threat Application have a page today).

**Resolution.** Batches 1 to 4 are published. Batch 3b (the two quickstarts), the comparison with other tools and the case
studies move to `WEB-F-30`; the news are `WEB-F-12`.

## WEB-F-6 — where the user documentation of an adapter lives  ·  `BLOCKED`

**GitHub:** [openflexo-team/website#41](https://github.com/openflexo-team/website/issues/41)

**Status:** BLOCKED (open decision)

A catalogue on the main site, or everything in each adapter's own mini-site. Affects the technology
adapter section of the user guide once mini-sites are rebuilt.

## WEB-F-7 — confirm the status of the ODT adapter  ·  `TODO`

**GitHub:** [openflexo-team/website#42](https://github.com/openflexo-team/website/issues/42)

**Status:** TODO

`openflexo-odt` was not classified by the architecture board review of 2026-04-03: it is marked
`unclassified` in `src/data/technology-adapters.json` until its status is confirmed.

## WEB-F-8 — repository map  ·  `DONE`

**GitHub:** [openflexo-team/website#43](https://github.com/openflexo-team/website/issues/43)

**Status:** DONE

`docs/develop/repository-map.md` lists every repository with a one-line description, its GitHub
link and its status. It is generated by `scripts/generate_repository_map.py` from the committed
`settings.gradle` of `openflexo-dev` (grouping) and `src/data/technology-adapters.json` (adapter
descriptions and statuses); descriptions of all other repositories live in the script. The script
fails on a repository it has no description for.

## WEB-F-11 — switch the site when 2.99 is released  ·  `DONE`

**GitHub:** [openflexo-team/website#44](https://github.com/openflexo-team/website/issues/44)

**Status:** DONE

2.99 becomes the stable version, 2.0.1 moves to history, snapshots of 3.0 appear. One pass over:
`src/data/downloads.json` (labels, `expanded`, new 3.0 version, snapshot date),
`docs/discover/roadmap.md`, `docs/discover/faq.md`, `docs/discover/maturity-licensing-support.md`,
`docs/discover/is-openflexo-for-me.md` (Java statements), `scripts/generate_version_table.py`
(notes, `JAVA_VERSIONS`), then regenerate the two generated pages and run
`python3 scripts/check_site.py`.

**Resolution (checked 2026-12-23).** 2.99, released on 2026-10-16, is the stable version of the downloads, 2.0.1 the previous one, and 3.0 is shown as
continuous builds; the roadmap, the FAQ and the Java statements are up to date, and `scripts/check_site.py --offline` reports no error.

## WEB-F-12 — news / blog  ·  `TODO`

**GitHub:** [openflexo-team/website#45](https://github.com/openflexo-team/website/issues/45)

**Status:** TODO — needs a decision

The site has no news, so nothing shows the project is alive. The single blog plugin instance is
configured as `blogTitle: 'Downloads'` in `docusaurus.config.js`. A real news feed needs either a
second blog instance with its own id and route, or moving Downloads off the blog plugin.

## WEB-F-13 — update the list of partners  ·  `TODO`

**GitHub:** [openflexo-team/website#46](https://github.com/openflexo-team/website/issues/46)

**Status:** TODO — needs the current list

The list dates from the early years of the project. The page is `docs/community/partners.md` (see
WEB-F-19), a plain text list; `src/data/partners.json` and the logos under `static/img/partners/`
are no longer read by anything, kept only as the record of the old list and its logos. Replace the
list with the partners of today, as a paragraph or a new table — no need to revive the JSON file or
the logos unless a card layout is wanted back.

## WEB-F-14 — rebuild the tutorials for 3.0  ·  `TODO`

**GitHub:** [openflexo-team/website#47](https://github.com/openflexo-team/website/issues/47)

**Status:** TODO

The tutorials show the interface of Openflexo 1.x and 2.0.x. Rebuild them for 3.0, starting with
tutorial 1, then 2 and 3; the spreadsheet and synchronisation tutorials must be rewritten, not only
re-illustrated (they still speak of Viewpoints). Screenshots: one window size, one theme, one
version (3.0, Java 17+), sequential PNG files per tutorial, together with the list of actions
performed. Illustrations are then cropped, annotated and named consistently, and the text rewritten
around them.

## WEB-F-15 — research section  ·  `IN PROGRESS`

**GitHub:** [openflexo-team/website#48](https://github.com/openflexo-team/website/issues/48)

**Status:** IN PROGRESS

* Done: publications synchronised from HAL (`python3 scripts/update_publications.py` regenerates
  `src/publis/*.bib`, which the build turns into `src/data/papers.js` (`write_papers.js`), and that
  file itself; 20 documents, 2013–2026; two HAL records are excluded on purpose, listed with
  their reason in the script); the publications page shows PDF, DOI and BibTeX links and awards;
  contributions by theme; how to cite; reading guide of the overview updated.
* Publication thumbnails: page and script done (`update_publication_thumbnails.py`, process in
  `scripts/README.md`); all 23 thumbnails are done. HAL blocks scripts with an anti-robot check, so the PDFs of new
  publications are added by hand (see `scripts/README.md`).
* Project pages: `docs/research/projects/` now has AUGMENT, Engineering Digital Twins (EDT), MODES
  and Formose, alongside the pre-existing Cyber Threat Application.
* To do: publications grouped by theme as well as by year; the Oneway project page (WEB-F-1); the ESA
  secure systems engineering framework and the Brest Métropole free-modeling project pages; the five
  use cases of the MODELS 2024 experience report as case studies; theses, internships and open
  positions; reproducibility (artefacts, datasets); teaching material. Needs input from the team.

## WEB-F-16 — Develop section  ·  `IN PROGRESS`

**GitHub:** [openflexo-team/website#49](https://github.com/openflexo-team/website/issues/49)

**Status:** IN PROGRESS

* Done: architecture overview, build and test (the commands and the `Results:` summary were run on
  `connie`), repository map, component versions, setup, code standards.
* Postponed: the technology adapter guides. There will be several, one per kind of adapter: the
  document adapters (the file is parsed into an object tree, `load` and `save` symmetric) and the
  service adapters (the resource only holds a connection, data is queried live), and within them the
  typed or metamodel-based, native PAMELA, office read/write and small document cases, each with its
  reference adapter. `docs/develop/guides/write-a-technology-adapter.md` stays the introduction and
  will link to them.
* The PAMELA guide belongs to the PAMELA mini-site, not to this section.
* To do later: the testing strategy page (unit and UI tests, the `.fmlscript` methodology with its
  `AutomatedTests` runner and test resource centers, the use-case projects and how to add one).
* To do, from the content plan: continuous integration, contribution workflow and a
  first-contribution walkthrough (need the real channels and starter issues), guides for Connie, Gina,
  Diana and for adding a construct to FML, API reference.

## WEB-F-17 — user guide: core concepts and the FML language  ·  `DONE`

**GitHub:** [openflexo-team/website#50](https://github.com/openflexo-team/website/issues/50)

**Status:** DONE (2026-12-23)

The user guide only had one concept page, the cookbook and the tutorials. It gains a section on
the FML language (`docs/guide/fml/`) and the core concepts, written in reviewable batches. Every
model and script shown is a test of the platform that runs each `assert` (in `openflexo-core` for
examples without a technology adapter, in the repository of the adapter for one adapter, in
`openflexo-integration-tests` for several).

* Batch 1 (written, under review): the section index, "FML in ten minutes", the language tour (file
  structure, namespaces, imports, typing space, name resolution) and the concept page "Virtual models
  and concepts". Pages must not present `extends` between virtual models before `CORE-D-15` of
  `openflexo-core` is fixed.
* Batch 2 (written, under review): "Declaring models and concepts", "Properties", "Behaviours".
* Batch 3 (written, under review): "Control flow and instructions".
* Batch 4 (written, under review): "Queries with select" and "Matching and synchronisation" (with its
  limits; the page follows `CORE-D-1`, `CORE-D-12` and `CORE-F-2` of `openflexo-core`, and needs revising
  when they are fixed; revised for `CORE-D-2`, fixed: `unmatched:` calls the behaviour named, and is optional).
* Batch 5 (written, under review): "Expressions", and a correction of "Behaviours" on `new` inside a concept.
* Batch 6 (written, under review): "Annotations".
* Batch 7 (written, under review): "FML-script".
* Batch 8 (written, under review): `docs/guide/index.md`, the section's overview page — replaces
  "Virtual models and concepts" as the page the "User guide" navbar entry opens.
* Migrating `.fml.xml` to textual FML 2.99 is dropped from this section's scope: deprecated
  serialization, not documentation for someone writing FML today.
* Later, no priority: a grammar reference generated from the grammar, an error catalogue, a style
  guide.

**Resolution.** The eight batches are published. The matching page will be revised with `CORE-D-1`, `CORE-D-12` and `CORE-F-2`
of `openflexo-core`. The grammar reference exists: appendix A of the FML specification. The error catalogue and the style guide,
without priority, are not tracked by another entry.

## WEB-F-19 — Components, Partners and People converted from pages to docs  ·  `DONE`

**GitHub:** [openflexo-team/website#51](https://github.com/openflexo-team/website/issues/51)

**Status:** DONE

`src/pages/docs/components.js`, `src/pages/partners.js` and `src/pages/contributors.js` were plain
Docusaurus pages, wrapped only in `<Layout>`: no left sidebar, no right table of contents, unlike
every doc. `sidebars.js` still listed them as `{type: 'link', …}` entries inside the Develop,
Research and Community sidebars, so clicking through from a doc lost the sidebar entirely — the
inconsistency this entry fixes.

* Each is now a thin `.md` doc that imports its existing widget as an MDX component, the same
  pattern as `docs/research/publications.md` importing `Publications`: `docs/develop/components.md`
  (position 7) imports the three exports of the new `src/components/Components` (generic
  frameworks, core components, technology adapters by status, reading `components.json` and
  `technology-adapters.json` at build time, unchanged from the deleted page);
  `docs/community/partners.md` (position 2) imports the existing `src/components/Partners`;
  `docs/research/people.md` (position 7) imports the existing `src/components/Contributors` for the
  core team, with the secondary contributors kept as plain text (that half was never a component).
  Since renamed and moved to `docs/community/contributors.md` (position 3, title "Contributors"),
  alongside `get-involved.md` and `partners.md`; the footer's "Contributors" link and the
  `/contributors` and `/docs/research/people` redirects follow it.
* The three old page files are deleted; `src/components/Components` is new (extracted from the
  deleted `src/pages/docs/components.js`), `src/components/Partners` and `src/components/Contributors`
  are unchanged, just imported from a doc instead of a page now.
* `sidebars.js` no longer needs the `{type: 'link', …}` entries: the three pages now appear in
  their sidebar through the ordinary `autogenerated` mechanism, and get its left sidebar and right
  table of contents like any other doc.
* Redirects added for the three old URLs (`/docs/components`, `/partners`, `/contributors`); the
  footer's "Contributors" and "Partners" links point at the new doc paths directly.

## WEB-F-20 — a home page for downloads.openflexo.org  ·  `DONE`

**GitHub:** [openflexo-team/website#52](https://github.com/openflexo-team/website/issues/52)

**Status:** DONE

The root of downloads.openflexo.org was a one-line page of 2018 pointing to `/openflexo` only: the
Formose, PAMELA Editor and CTA directories, the continuous builds and the releases were reachable
only by browsing raw Apache listings, and the site's footer pointed to `/openflexo/` alone.

* `downloads-server/` holds the new page (README there): the look of openflexo.org, one section per
  product (Openflexo, Formose, PAMELA Editor, CTA), the current release and continuous build of each
  shown as a table of packages by platform with their sizes and checksums, earlier builds and older
  versions folded. It reads the server's own listings, so a published build appears without any
  change to the page.
* The Downloads page of the site opens with a box linking to every product of that page; the
  footer's "Continuous/nightly builds" becomes "All downloads and continuous builds" (the page) and
  the Community column gains "Downloads"; the Formose and CTA project pages and the release
  engineering page link to it.

* Deployment follows the site: the `website` job stages `downloads-server/` on the server, and
  `website-production` copies it to the root of downloads.openflexo.org (`downloads-server/README.md`).
* Online since 2026-12-17 (Jenkins `website` #1502, `website-production` #73): every product read
  from the server, the site's Downloads box and footer point to it.

## WEB-F-21 — downloads.openflexo.org lists the FML extension for VS Code and the language-server bundles  ·  `DONE`

**GitHub:** [openflexo-team/website#53](https://github.com/openflexo-team/website/issues/53)

**Status:** DONE

The snapshots of the FML extension for VS Code and of its adapter extensions (`.vsix`), and the bundles of jars of the technology
adapters for the FML language server (`lsp-bundle` zips, for editors other than VS Code), are to be published in a dated folder of
downloads.openflexo.org by the Jenkins job `openflexo-vscode-3.0` (parameter `PUBLISH`) (`VSCODE-F-4` in openflexo-vscode, decided with the user on 2026-12-17). The home
page of the download server shows only the products of the `PRODUCTS` constant of `downloads-server/downloads.js`.

* Add the product to `PRODUCTS` (its directory `FML-VSCode/`, chosen with `VSCODE-F-4` on 2026-12-18; the patterns of the `.vsix` and of the bundles,
  which have no platform and appear under "Other files"; an anchor).
* Link it from the `AllDownloads` box of `src/pages/downloads.js`, and say there that the extension needs a Java 17 or later.

Acceptance: after the first publication, the home page shows the latest snapshot of the extension and of the bundles, with sizes and
checksums, and the Downloads page of the site links to it.

Progress (2026-12-18): done in the repository, not deployed yet. `PRODUCTS` of `downloads-server/downloads.js` gains **FML for VS Code**
(`#fml-vscode`, directory `FML-VSCode`, featured `3.0-SNAPSHOT`, packages FML (OpenFlexo), FML JSON, CSV, DocX, OWL and the adapter
bundles); a product can declare `platformIndependent: true`, its files (at the root of the dated folder) then fill the same table in one
"All platforms" column, a `.vsix` shown as "VS Code extension (.vsix)" and a bundle as "json-ta bundle (.zip)". The `AllDownloads` box of
`src/pages/downloads.js` links to it; the README of `downloads-server` and the introduction of the page describe the files at the root of a
dated folder. Checked with the page served locally against the listings of the server: the first publication of 2026-12-18 (5 `.vsix`, 4
bundles, `SHA256SUMS`) is shown as expected, the other products unchanged, no error in the console. `scripts/check_site.py --offline` has
the same 18 errors with and without the change (an existing drift of `downloads.json` against openflexo-packaging, and
`repository-map.md` to regenerate).

Resolution (2026-12-18): deployed by `website` #1503 (revision `4dbeabe`) and `website-production` #74. Online: the home page of
downloads.openflexo.org shows FML for VS Code with the publication of 2026-12-18 in its "All platforms" table, and the Downloads page of
the site links to it.

Found after the deployment (2026-12-18): a browser that had seen the page the day before kept its copy of `downloads.js` (the server sends
the three files without `Cache-Control`, only `Last-Modified` and `ETag`), so the new product did not show until a forced reload. Decided
with the user: `index.html` references `downloads.css` and `downloads.js` with the hash of their content (`?v=<10 hexadecimal digits of
the SHA-256>`), written by `scripts/stamp_downloads_page.py` and committed; `check_site.py` (check `downloads-page`) fails when a stamp does
not match its file. Deployed by `website` #1504 (revision `f37616a`) and `website-production` #75: the page online references
`downloads.css?v=2ce4f972e3` and `downloads.js?v=503aea590d`, which match the files served.

## WEB-F-22 — an FML playground on openflexo.org, backed by the FML language server  ·  `TODO`

**GitHub:** [openflexo-team/website#54](https://github.com/openflexo-team/website/issues/54)

**Status:** TODO

**Idea (2026-12-18, from the user).** A page of openflexo.org where FML is written in the browser and analysed as in VS Code: syntax
errors, unresolved types, validation issues, completion, hover. It would let a reader try the examples of the user guide (`WEB-F-17`)
without installing anything.

**Options (not decided).**
- **Monaco + monaco-languageclient** (TypeFox) in a page of the site, talking by WebSocket to a small relay that starts one FML language
  server (`fml-lsp` over stdio, `CORE-F-34`) per session. The relay may run the adapter bundles too (`BUILD-F-10`, `FML_LSP_CLASSPATH`).
- **CodeMirror 6** with a community LSP client: lighter, with a less complete client.
- Not a playground but simpler: **code-server / openvscode-server** with the `.vsix` of `openflexo-vscode` (`VSCODE-F-2`), no code to
  write; a whole VS Code in the browser rather than a page of the site.

**Points to settle.**
- The server analyses units of resource centers on disk: a temporary folder per session, and a document analysed without a workspace
  folder (not tried yet).
- `fml-lsp --port` listens on the loopback interface for one client: the browser needs a WebSocket relay.
- One JVM per session (about 512 MB, 0.5-1 s to start): a limit of sessions, an idle timeout, and where it runs (the openflexo.org host,
  or the Docker image of the Server).
- The examples offered in the page (the FML of the user guide), and saving or sharing a playground.

**Acceptance criteria (to refine once an option is chosen).** On a page of openflexo.org, a unit typed in the browser shows its errors
at their place within seconds, with no installation.

## WEB-F-23 — downloads.openflexo.org lists the FML plug-in for Eclipse  ·  `DONE`

**GitHub:** [openflexo-team/website#56](https://github.com/openflexo-team/website/issues/56)

**Status:** DONE

The Jenkins job `openflexo-eclipse-3.0` publishes the plug-in in `FML-Eclipse/` (`ECLIPSE-F-3` in openflexo-eclipse): a zip in a dated folder,
and an update site at a fixed address.

Done in the repository (2026-12-23): **FML for Eclipse** in `PRODUCTS` (`#fml-eclipse`), with the address of the update site and the install steps
(among them, uncheck "Contact all update sites"), and a link in the `AllDownloads` box of the Downloads page. Deployed the same day by `website` #1505 and
`website-production` #76.

## WEB-F-24 — a page per product for the downloads, with a menu on the left  ·  `DONE`

**GitHub:** [openflexo-team/website#57](https://github.com/openflexo-team/website/issues/57)

**Status:** DONE (2026-12-23)

The Downloads page of the site was one long React page without a menu, and downloads.openflexo.org showed all the products one after the
other.

Done in the repository (2026-12-23):

* **The site**: a section `docs/downloads/` with its own sidebar: an introduction that puts Openflexo first (the packages of the release)
  and shows the other products as tiles, Openflexo (packages and versions,
  installing 2.99, continuous builds of 3.0, Server), FML for VS Code, FML for Eclipse, Formose, PAMELA Editor, Cyber Threat Application. The
  table of the packages is a component (`src/components/Downloads`). `/downloads` and its anchors `#install`, `#server` and `#snapshot` redirect
  to the new pages (`anchors` of the local redirects plugin).
* **downloads.openflexo.org**: the same menu, one product shown at a time, at the same anchors as before.
* The site says what a product is and how to install it, the download server lists its files; each links to the other, product by product.

Online on both sites since 2026-12-23, checked there.

## WEB-F-25 — tutorial 1, getting started with the FreeModellingEditor, for 3.0  ·  `TODO`

**GitHub:** [openflexo-team/website#58](https://github.com/openflexo-team/website/issues/58)

**Status:** TODO

Part of `WEB-F-14`. `docs/guide/tutorials/first-free-model.md` was written for Openflexo 2.0.x, and part of its 23 illustrations are older still. First of the tutorials to rebuild.

**To do.**
- Run the tutorial again on 3.0: create a project, create a free model from scratch and from a PowerPoint slide, declare concepts and instances, use the new
  editor.
- Replace the illustrations and rewrite the text around them; the prerequisites point to the Downloads pages of the site.
- Bring `docs/get-started/quickstart-free-model.md`, condensed from this tutorial, in line with it.

Screenshots: the rules of `WEB-F-14` (one window size, one theme, version 3.0, sequential PNG files, with the list of actions performed).

**Where to start.** Install Openflexo Designer from the latest build of 3.0 (https://downloads.openflexo.org/#openflexo) and follow the page as it is, noting
what differs. The text is `docs/guide/tutorials/first-free-model.md`, its illustrations are in `static/images/tutorials/Tutorial1-StartingWithFreeModelingEditor/`.

**Acceptance criteria.** A reader follows the tutorial from start to end on the packages of 3.0 and gets the result it announces, with the screens it shows.

## WEB-F-26 — tutorial 2, a diagram editor without code, for 3.0  ·  `TODO`

**GitHub:** [openflexo-team/website#59](https://github.com/openflexo-team/website/issues/59)

**Status:** TODO

Part of `WEB-F-14`. `docs/guide/tutorials/diagram-editor-without-code.md` recommends Openflexo 2.0.1 and shows its interface (21 illustrations). To rebuild after tutorial 1.

**To do.**
- Run the tutorial again on 3.0: create a free model, draw an example diagram, declare the concepts, finish the editor and use it.
- Replace the illustrations and rewrite the text around them.
- Provide the finished project of its last step, made with 3.0.

Screenshots: the rules of `WEB-F-14` (one window size, one theme, version 3.0, sequential PNG files, with the list of actions performed).

**Where to start.** Install Openflexo Designer from the latest build of 3.0 (https://downloads.openflexo.org/#openflexo) and follow the page as it is, noting
what differs. The text is `docs/guide/tutorials/diagram-editor-without-code.md`, its illustrations are in `static/images/tutorials/Tutorial2-CreateDiagramEditorUsingFreeModellingEditor/`.

**Acceptance criteria.** A reader follows the tutorial from start to end on the packages of 3.0 and gets the result it announces, with the screens it shows.

## WEB-F-27 — tutorial 4, a Petri net language, checked on 3.0  ·  `TODO`

**GitHub:** [openflexo-team/website#60](https://github.com/openflexo-team/website/issues/60)

**Status:** TODO

Part of `WEB-F-14`. `docs/guide/tutorials/petri-net-editor.md` was written in October 2026 for 2.99 (37 illustrations): it is to be checked rather than rebuilt.

**To do.**
- Run its 18 steps on 3.0, the FML of the behaviours included, and correct what differs.
- Replace only the illustrations that no longer show what the user sees.
- "Before you start" asks for 2.99 and links to `https://www.openflexo.org/download.html`, which answers 404: point to the Downloads pages of the site.
- The links to the finished project `PetriNet.prj` lead to the `2.99` branch of openflexo-integration-tests: check the project on 3.0 and link to that branch.

Screenshots: the rules of `WEB-F-14` (one window size, one theme, version 3.0, sequential PNG files, with the list of actions performed).

**Where to start.** Install Openflexo Designer from the latest build of 3.0 (https://downloads.openflexo.org/#openflexo) and follow the page as it is, noting
what differs. The text is `docs/guide/tutorials/petri-net-editor.md`, its illustrations are in `static/images/tutorials/Tutorial4-CreatePetriModelEditorUsingFreeModellingEditor/`.

**Acceptance criteria.** A reader follows the tutorial from start to end on the packages of 3.0 and gets the result it announces, with the screens it shows.

## WEB-F-28 — tutorial 5, federating Excel documents, rewritten for 3.0  ·  `TODO`

**GitHub:** [openflexo-team/website#61](https://github.com/openflexo-team/website/issues/61)

**Status:** TODO

Part of `WEB-F-14`. `docs/guide/tutorials/federating-spreadsheets.md` was written for Openflexo 1.x, as its banner says: it speaks of ViewPoints and shows the former interface (71
illustrations). It must be rewritten, not only re-illustrated.

**To do.**
- Decide what is kept of its parts: the project setup, working with one Excel workbook, federating several, the advanced features.
- Write the federation with VirtualModels and textual FML, on 3.0, with the example workbooks.
- New illustrations; remove the banner.

Screenshots: the rules of `WEB-F-14` (one window size, one theme, version 3.0, sequential PNG files, with the list of actions performed).

**Where to start.** Install Openflexo Designer from the latest build of 3.0 (https://downloads.openflexo.org/#openflexo) and follow the page as it is, noting
what differs. The text is `docs/guide/tutorials/federating-spreadsheets.md`, its illustrations are in `static/images/tutorials/Tutorial5-FederatingExcelDocuments/`.

**Acceptance criteria.** A reader follows the tutorial from start to end on the packages of 3.0 and gets the result it announces, with the screens it shows.

## WEB-F-29 — tutorial 7, model mapping and synchronisation, rewritten for 3.0  ·  `TODO`

**GitHub:** [openflexo-team/website#62](https://github.com/openflexo-team/website/issues/62)

**Status:** TODO

Part of `WEB-F-14`. `docs/guide/tutorials/model-mapping-and-sync.md` was written for Openflexo 1.x, as its banner says: it speaks of ViewPoints and shows the former interface (39
illustrations). It must be rewritten, not only re-illustrated.

**To do.**
- Start from the city mapping use case as it is today in openflexo-integration-tests (`city-mapping`), in textual FML.
- Follow the same path on 3.0: understand the mapping, instantiate an example, synchronise, build a diagram above the virtual model.
- New illustrations; remove the banner.

Screenshots: the rules of `WEB-F-14` (one window size, one theme, version 3.0, sequential PNG files, with the list of actions performed).

**Where to start.** Install Openflexo Designer from the latest build of 3.0 (https://downloads.openflexo.org/#openflexo) and follow the page as it is, noting
what differs. The text is `docs/guide/tutorials/model-mapping-and-sync.md`, its illustrations are in `static/images/tutorials/Tutorial7-WorkingOnModelMapping/`.

**Acceptance criteria.** A reader follows the tutorial from start to end on the packages of 3.0 and gets the result it announces, with the screens it shows.

## WEB-F-30 — Quickstarts (spreadsheet, FML command line), comparison and case studies  ·  `TODO`

**GitHub:** [openflexo-team/website#63](https://github.com/openflexo-team/website/issues/63)

**Status:** TODO

What is left of `WEB-F-5` (Discover and Get started content), whose batches 1 to 4 are published.

**To do.**
- Quickstart "federate a spreadsheet". The full tutorial is `WEB-F-28`; this is the short version for the Get started section.
- Quickstart "run an FML script from the command line", with Openflexo Headless. The command line has not been verified yet.
- Comparison with other tools: waiting for input.
- Case studies: waiting for input. Only the MULTI Process Challenge and the Cyber Threat Application have a page today.

Both quickstarts were postponed by the maintainers: they must be written from a run on the current packages, not from the 1.x tutorial.

**Acceptance criteria.** A reader follows each quickstart from start to end on the current packages and gets the result it
announces; the comparison and the case studies are published, or dropped with the reason.
