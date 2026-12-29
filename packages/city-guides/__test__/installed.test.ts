import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { builtDir, install, okfit, project, validate } from "./okfit.js";

const PLUGIN = '[plugins.city-guides]\npackage = "@okfit/city-guides"\n';
const PAGE = `---
type: Restaurant
title: The Corner
description: A small room with four tables.
status: draft
generated:
  by: okfit/claude-code
  at: 2026-12-28T00:00:00Z
neighbourhood: anywhere
price-range: free
cuisine: grill
---

# The Corner

## Description

Four tables, one cook and a short list on the wall. It opens when the cook arrives and closes when the food is gone, which is often before nine.
`;

describe("the published package, installed", () => {
	it("needs no other package, so okfit can download it", () => {
		const manifest = JSON.parse(readFileSync(join(builtDir, "package.json"), "utf8"));
		expect(manifest.dependencies ?? {}).toEqual({});
		expect(manifest.peerDependencies ?? {}).toEqual({});
		expect(readFileSync(join(builtDir, "index.js"), "utf8")).not.toMatch(/^(import|export .* from)\b/m);
		expect(readFileSync(join(builtDir, "index.d.ts"), "utf8")).not.toContain("@okfit/");
	});

	it("gives a project its profile", () => {
		const root = project({
			"okfit.toml": `${PLUGIN}\n[bundle]\npath = "okf"\nprofile = "city-guides/city-guide"\n`,
			"okf/index.md":
				'---\nokf_version: "0.3"\n---\n\n# Restaurant\n\n* [The Corner](corner.md) - A small room with four tables.\n',
			"okf/corner.md": PAGE,
		});
		install(root);
		const { diagnostics } = validate(root);
		expect(diagnostics.map(({ code, file }) => [code, file])).toEqual([["field-value-unknown", "corner.md"]]);
		expect(diagnostics[0]?.message).toContain("free");
	});

	it("gives a project a guide to mount read-only", () => {
		const root = project({
			"okfit.toml": `${PLUGIN}\n[bundles.port-ellery]\npath = "node_modules/@okfit/city-guides/guides/port-ellery"\naccess = "read"\n`,
		});
		install(root);
		expect(validate(root).diagnostics).toEqual([]);
		const listed = okfit(root, "query", "list", "--type", "Hotel");
		expect(listed.output).toContain("the-ropewalk");
	});
});
