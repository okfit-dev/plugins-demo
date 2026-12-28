import { Preset } from "@savvy-web/silk/lint";

/** okfit lints the Markdown, all of it, and changes nothing: a commit never rewrites a file it does not hold. */
export default Preset.silk({
	markdown: false,
	custom: { "**/*.md": () => "pnpm run lint:md" },
});
