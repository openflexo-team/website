# Fixed defects — website

Same identifiers as `KNOWN_DEFECTS.md`.

## WEB-D-9 — the 3.0 downloads of the packages table were dead, and its contents out of date  ·  `DONE`

**GitHub:** [openflexo-team/website#55](https://github.com/openflexo-team/website/issues/55)

**Status:** DONE (2026-12-23)

**Symptom.** The 13 links of 3.0 in "Packages and versions" answered 404, and the table listed GINA but not CSV, Markdown nor MCP.

**Cause.** The links pointed to the build of 2026-10-24, and the download server keeps the last few builds only. The contents of the packages
have changed since (GINA removed; CSV, Markdown and MCP added). `scripts/check_site.py` also reported differences that were not: it knew
neither CSV and MCP nor the extensions of FreeModellingEditor that bring Diagram and PowerPoint.

**Fix.** The packages of 3.0 link to the latest build on downloads.openflexo.org, without a date (`latestBuild` in `downloads.json`); the lists
match `openflexo-packaging`; `check_site.py` knows the missing adapters and extensions, and refuses a link to a dated snapshot.
`docs/develop/repository-map.md` is regenerated.
