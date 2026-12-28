# CLAUDE.md

A demo okfit profile and two guides written with it, published as `@okfit/city-guides`. People copy from it, so keep it small and plain.

- The root is a private workspace that holds the tools. Everything published is in `packages/city-guides/`: `okfit-profile.toml`, `guides/` and one small module, `src/index.ts`.
- The profile is data only. Never add a code module to it: that would need each user's permission to run.
- The cities and every place in them are invented. Never use a real one.
- The profile must not name a neighbourhood. Each guide's own `okfit.toml` lists those of its city.
- `effected package build` copies the profile and the guides into the package as they are (`effected.toml`). Never set `"private": false` in a source `package.json`.
- Every command and message in a README is one okfit really printed. Run it again when you change it.
- Commits are conventional, DCO signed off and signed, and never on `main`. Only a human runs `okfit verify`.

```bash
pnpm build       # build the package
pnpm test        # build, then the tests: the guides, the README's steps, the package as installed
pnpm typecheck
pnpm lint        # Biome
pnpm lint:md     # okfit over the Markdown, markdownlint-cli2 over .changeset/
pnpm okf:check   # okfit validate over both guides
```
