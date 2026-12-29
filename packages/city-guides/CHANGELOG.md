# @okfit/city-guides

## 0.1.0

### Features

- An okfit plugin for city guides, and two example guides written with it. It needs okfit 0.29.0 or newer.

- The plugin defines three types, `Restaurant`, `Sightseeing` and `Hotel`, with the fields and sections each must have, and the profile `city-guide`. Declare the package under `[plugins.city-guides]`, and write `profile = "city-guides/city-guide"` under `[bundle]`.

- The package has no dependencies, so `okfit plugins install` can download it.

- The guides are to Port Ellery and Calder Falls, two invented cities. A project can mount either from `node_modules/@okfit/city-guides/guides/`. [#1][#1]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#1]: https://github.com/okfit-dev/plugins-demo/pull/1
