/**
 * Which source repositories are public. The one list for every GitHub link
 * the site renders from data (product hubs, `llms.txt`).
 *
 * A product names its repository in `products.mts` (`repo`). The link renders
 * only when that name is listed here, so a private or not-yet-public repo never
 * reaches a page. `scripts/check-public-tree.mjs` fails the export on any link
 * to a repository of the org that is not listed here.
 *
 * Add a name only once the repository is public and its default branch holds
 * what the docs link to.
 *
 * Keep this file free of imports and of non-erasable TypeScript: scripts load
 * it directly with Node.
 */

export const GITHUB_ORG = 'Nocturne-Standards'

export const PUBLIC_REPOS: readonly string[] = ['atlas', 'docs', 'knot']

export const isPublicRepo = (name: string): boolean => PUBLIC_REPOS.includes(name)

/** The repository URL when the repository is public, otherwise undefined. */
export const publicRepoUrl = (name: string | undefined): string | undefined =>
  name && isPublicRepo(name) ? `https://github.com/${GITHUB_ORG}/${name}` : undefined
