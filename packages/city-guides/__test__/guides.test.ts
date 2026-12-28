import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { guides } from "../src/index.js";
import { copyGuides, okfit, packageDir, project, validate } from "./okfit.js";

const CONFIG = '[bundles.port-ellery]\npath = "guides/port-ellery"\n';
const NEW_PLACE = ["new", "Restaurant", "--set", "title=The Bell", "--set", "description=A pub by the wall."];
const FACTS = ["--set", "price-range=budget", "--set", "cuisine=grill"];

describe("the guides", () => {
	it("are the directories the module names", () => {
		expect(readdirSync(join(packageDir, "guides")).sort()).toEqual([...guides]);
	});

	it("have no finding", () => {
		const root = project({
			"okfit.toml": guides.map((name) => `[bundles.${name}]\npath = "guides/${name}"\n`).join("\n"),
		});
		copyGuides(root);
		const report = validate(root);
		expect(report.bundles.map(({ name }) => name).sort()).toEqual([...guides]);
		expect(report.diagnostics).toEqual([]);
	});
});

describe("the walk through the README", () => {
	it("makes a page with the sections and fields its type asks for", () => {
		const root = project({ "okfit.toml": CONFIG });
		copyGuides(root);
		const made = okfit(root, ...NEW_PLACE, "--set", "neighbourhood=old-town", ...FACTS);
		expect(made.status, made.output).toBe(0);
		const text = readFileSync(join(root, "guides/port-ellery/restaurants/the-bell.md"), "utf8");
		expect(text).toContain("neighbourhood: old-town");
		expect(text).toContain("## Description");
	});

	it("refuses a new page in a neighbourhood the city does not have", () => {
		const root = project({ "okfit.toml": CONFIG });
		copyGuides(root);
		const made = okfit(root, ...NEW_PLACE, "--set", "neighbourhood=mill-row", ...FACTS);
		expect(made.status).not.toBe(0);
		expect(made.output).toContain("lantern-quarter");
	});

	it("reports a wrong neighbourhood and a missing description", () => {
		const root = project({ "okfit.toml": CONFIG });
		copyGuides(root);
		const file = join(root, "guides/port-ellery/hotels/the-ropewalk.md");
		const text = readFileSync(file, "utf8");
		writeFileSync(file, text.replace("old-town", "mill-row").replace("## Description", "## About"));
		const codes = validate(root).diagnostics.map(({ code }) => code);
		expect(codes).toContain("field-value-unknown");
		expect(codes).toContain("shape-section-missing");
	});
});
