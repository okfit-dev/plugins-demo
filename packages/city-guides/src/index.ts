/**
 * The names of the guides in this package. The files of each are under `@okfit/city-guides/guides/<name>/`.
 *
 * @packageDocumentation
 */

/**
 * The name of every guide, which is also the name of its directory.
 *
 * @public
 */
export const guides = ["calder-falls", "port-ellery"] as const;

/**
 * The name of a guide.
 *
 * @public
 */
export type Guide = (typeof guides)[number];
