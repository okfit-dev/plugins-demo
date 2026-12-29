# @okfit/city-guides

An [okfit](https://github.com/okfit-dev/okfit) plugin for city guides, and two example guides written with it in the [Open Knowledge Format](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md). Both cities are invented. Use the plugin to write a guide to your own city, or read [its source](https://github.com/okfit-dev/plugins-demo/blob/main/packages/city-guides/src/index.ts) to learn how to write a plugin for another subject. It needs okfit 0.29.0 or newer.

## Write a guide to your city

```bash
npm install --save-dev @okfit/plugin @okfit/city-guides
```

Declare the plugin in `okfit.toml`, choose its profile for your guide, and list the neighbourhoods of your city:

```toml
[plugins.city-guides]
package = "@okfit/city-guides"

[bundle]
path = "my-city"
profile = "city-guides/city-guide"

[actors]
agent = "me/notes"

[types.Restaurant.fields.neighbourhood]
description = "The part of my city it is in."

[types.Restaurant.fields.neighbourhood.values]
riverside = "The streets along the river."
hilltop = "The old town above it."
```

Declaring a plugin is trusting it: okfit runs its code with your permissions. This one only describes pages, and has no checks of its own.

`Sightseeing` and `Hotel` have a `neighbourhood` too. Give each its own list in the same way. A type with no list accepts any neighbourhood.

Create `my-city/index.md`:

```markdown
---
okf_version: '0.3'
---
```

Then add a restaurant:

```bash
npx okfit new Restaurant --set title="The Bell" --set description="A pub by the river." --set neighbourhood=riverside --set price-range=budget --set cuisine=grill
```

okfit writes `my-city/restaurants/the-bell.md` with those facts and an empty Description section. A neighbourhood that is not on your list is refused:

```text
error: Cannot make a Restaurant: the option "neighbourhood" is "harbour", which is not one of "riverside", "hilltop"
```

`npx okfit sync` writes the index of each directory. `npx okfit validate` finds the same mistake in a page that exists, and a section with nothing in it:

```text
restaurants/the-bell.md:6:16 error field-value-unknown Value "harbour" for "neighbourhood" is not one of: riverside, hilltop
restaurants/the-bell.md:16:1 warning shape-section-content Section "Description" is empty
```

## Without `node_modules`

A project with no `package.json` can use the plugin too. Add the exact version of the package to the plugin's table, such as `version = "0.1.0"`, and let okfit download it into its own cache:

```bash
okfit plugins install
```

## What a page holds

| Type | Must give | Sections |
| --- | --- | --- |
| `Restaurant` | `neighbourhood`, `price-range`, `cuisine` | Description, and a Menu if you like |
| `Sightseeing` | `neighbourhood` | Description, and Prepare for your trip if you like |
| `Hotel` | `neighbourhood`, `price-range` | Description, and Nearby if you like |

Every page also has a `title` and a `description`. A Description section has at least 25 words. The tags are `kid-friendly`, `takeaway`, `outdoor` and `step-free`. `okfit context` prints all of it, with the values each field accepts.

## Read a guide from your project

A project that has the package in `node_modules` can mount one of the guides and read it beside its own pages. The guide uses the plugin, so okfit loads it only when your project declares it too:

```toml
[plugins.city-guides]
package = "@okfit/city-guides"

[bundles.port-ellery]
path = "node_modules/@okfit/city-guides/guides/port-ellery"
access = "read"
```

```bash
npx okfit query list --type Hotel
```

The guides are `calder-falls` and `port-ellery`. The package exports the plugin as its default, and `guides`, the list of their names.

## License

[MIT](LICENSE)
