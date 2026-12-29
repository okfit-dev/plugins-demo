# plugins-demo

Demo plugins for [okfit](https://github.com/okfit-dev/okfit), each published to npm as its own package. The first is `@okfit/city-guides`: a plugin for city guides, and two example guides written with it in the [Open Knowledge Format](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md). Both cities are invented.

It shows how to teach okfit about a subject that is not software: which kinds of page there are, which facts each one must give, and which values those facts may take. A plugin is one module, written with [`@okfit/sdk`](https://www.npmjs.com/package/@okfit/sdk).

| Path | What it is |
| --- | --- |
| [`packages/city-guides`](packages/city-guides) | The npm package `@okfit/city-guides`. Its README is the place to start. |
| [`packages/city-guides/src/index.ts`](packages/city-guides/src/index.ts) | The plugin: the types `Restaurant`, `Sightseeing` and `Hotel`, and the profile `city-guide`. |
| [`packages/city-guides/guides`](packages/city-guides/guides) | The guides, Port Ellery and Calder Falls. Each has its own `okfit.toml`. |

The root of the repository is a private workspace that holds the tools.

## Try it here

```bash
pnpm install
pnpm build
pnpm exec okfit query list --type Restaurant
pnpm exec okfit new Restaurant --bundle port-ellery --set title="The Bell" --set description="A pub by the wall." --set neighbourhood=old-town --set price-range=budget --set cuisine=grill
pnpm exec okfit validate
```

Change `neighbourhood` in a page to a place the city does not have, and run `okfit validate` again to see what it says.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). The license is [MIT](LICENSE).
