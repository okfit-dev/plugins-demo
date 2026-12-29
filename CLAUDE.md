# CLAUDE.md

Demo okfit plugins, each published to npm as its own package. The first is `@okfit/city-guides`: a plugin, and two guides written with it. People copy from it, so keep it small and plain.

- The root is a private workspace that holds the tools. Everything published is in `packages/city-guides/`: the plugin, `src/index.ts`, and `guides/`.
- The plugin only describes types, tags and one profile. A demo of a check belongs in a plugin of its own.
- The published module is one file that imports nothing (`bundleNodeModules` in `effected.toml`): okfit downloads no package that has dependencies. `@okfit/sdk` stays in `devDependencies`.
- The guides declare the plugin by its package name, as a user does. The root links the built package, so build before you run `okfit` by hand. The scripts below build first.
- The cities and every place in them are invented. Never use a real one.
- The plugin must not name a neighbourhood. Each guide's own `okfit.toml` lists those of its city.
- `effected package build` copies the guides into the package as they are (`effected.toml`). Never set `"private": false` in a source `package.json`.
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
