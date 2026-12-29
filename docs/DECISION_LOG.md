# Decisions

1. **Astro without React.** Pages are static. Interactive parts are small custom elements, which keeps pages light.
2. **Numbers in prose are computed.** Lessons contain placeholders, and the build stops if one is unknown.
3. **One file per kind of content** (lessons, question bank, formulas, glossary, YAML libraries) instead of the suggested folder tree, which would have been mostly empty.
4. **Three workflows instead of nineteen.** See AUTOMATION_STATUS.md.
5. **SQL uses SQLite**, served from this site (0.7 MB), rather than DuckDB (over 30 MB).
6. **localStorage instead of IndexedDB.** The whole record is a few hundred kilobytes.
7. **No certificates.** Progress is not verified, so a certificate would claim too much.
8. **No race data.** The US states source includes a racial-composition column. No lesson needs it, so it was left out.
9. **GitHub Pages under `/bodh-foundry/`**, with no custom domain and no link from the main Sahil Lab site, as instructed.
