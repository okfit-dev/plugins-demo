import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { onTestFinished } from "vitest";

export const packageDir = resolve(import.meta.dirname, "..");
/** What npm publishes. `pnpm test` builds it first. */
export const builtDir = join(packageDir, "dist", "prod", "npm", "pkg");
const bin = resolve(packageDir, "..", "..", "node_modules", ".bin", "okfit");

export interface Report {
	readonly bundles: ReadonlyArray<{ readonly name: string; readonly concepts?: number }>;
	readonly diagnostics: ReadonlyArray<{
		readonly code: string;
		readonly file?: string;
		readonly message: string;
		readonly severity: string;
	}>;
}

export const okfit = (cwd: string, ...args: ReadonlyArray<string>) => {
	const run = spawnSync(bin, args, { cwd, encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } });
	return { status: run.status, stdout: run.stdout, output: `${run.stdout}${run.stderr}` };
};

export const validate = (cwd: string): Report =>
	JSON.parse(okfit(cwd, "validate", "--skip-provenance", "--format", "json").stdout) as Report;

/** A new project with these files, removed when the test ends. */
export const project = (files: Readonly<Record<string, string>>): string => {
	const root = realpathSync(mkdtempSync(join(tmpdir(), "city-guides-")));
	// okfit looks for a plugin's package up to the top of the git repository.
	spawnSync("git", ["init", "-q"], { cwd: root });
	onTestFinished(() => rmSync(root, { recursive: true, force: true }));
	for (const [name, text] of Object.entries(files)) {
		mkdirSync(dirname(join(root, name)), { recursive: true });
		writeFileSync(join(root, name), text);
	}
	return root;
};

/** The built package, placed where a package manager puts it. */
export const install = (root: string): void =>
	cpSync(builtDir, join(root, "node_modules", "@okfit", "city-guides"), { recursive: true });

/** The guides in a project that may change them, with the package they name installed. */
export const copyGuides = (root: string): void => {
	install(root);
	cpSync(join(packageDir, "guides"), join(root, "guides"), { recursive: true });
};
