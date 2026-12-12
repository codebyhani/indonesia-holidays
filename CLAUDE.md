# Working on this repository

## Notion is the tracker

Notion is where this project's status lives. Treat both steps below as part of every task, not as optional follow-up.

**Before starting any work**, open the project page in Notion and read its current status (Activity, Release, Stage, Notes, "Where it is now", "What's next"), plus any related task page:

- Project page: https://app.notion.com/p/42a9fd65e17181a78ab7da24fad276ed (Plans / Work / Portfolio / Indonesia Holidays)
- Resource pages linked from it: source code, npm package, Python package

**After finishing any work** (code change, merged PR, release, data update), update Notion in the same session:

- "Where it is now": current npm and PyPI versions and covered years.
- "What's next": tick off or add items.
- The `Notes` property and, when relevant, the npm or Python package resource pages.
- A dated line in the "Internal notes" toggle saying what changed, with the PR or release link.

A task is not done until Notion matches what is on GitHub, npm, and PyPI.

## Releases

Follow `MAINTAINERS.md` for release tags (`npm-v…`, `python-v…`, shared `v…`). npm and PyPI versions are independent.

When npm and PyPI ship different versions, publish separate releases (`npm-vX.Y.Z` and `python-vX.Y.Z`). Use a shared `vX.Y.Z` release only for a big change where both packages go out on the same version.

Write release notes in the style of the earlier releases (`v0.1.0`, `v0.1.1`, `python-v0.1.0`):

- Heading `## Indonesia Holidays vX.Y.Z` (or `## Indonesia Holidays (Python) vX.Y.Z`).
- One plain sentence on what the release is.
- A short `**Changes**` or `**Features**` list (Python notes use `### Changes` / `### Installation`).
- The install command (`npm install indonesia-holidays` or `pip install indonesia-holidays`).
- End with `Maintained by Hani.`

## Commit messages

Use Conventional Commits, all lowercase, always with a scope: `type(scope): summary`.

- `ci(workflow): add node 24 to test matrix`
- `docs(readme): add working-day example`
- `chore(release): bump npm 0.1.2 and pypi 0.1.1`

PR titles follow the same format, because squash merges use the PR title as the commit message.
