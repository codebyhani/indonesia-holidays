# Maintainer notes

Code by Hani maintains this package. The public API is stable for 0.1.x: adding a year is a minor change, and changing a shipped date is a patch only when an official amendment requires it. Say so in the changelog note you add with that release.

## Versioning

npm and PyPI versions are independent. Bump only the package that changed. A shared dataset change usually means bumping each package to its own next version. If the two new versions differ, publish separate `npm-v…` and `python-v…` releases. Use one shared `vX.Y.Z` release only when both packages go out on the same version.

### Release tags

| Tag | Publishes |
| --- | --- |
| `npm-v0.1.2` | npm only (`package.json` must be `0.1.2`) |
| `python-v0.1.1` | PyPI only (`python/pyproject.toml` must be `0.1.1`) |
| `v0.2.0` or `release-…` | **all** packages, each at the version in its own version file |

Shared tags do not force every language onto the same number. If a version is already on that registry, that publisher skips.

Title single-language notes like `Indonesia Holidays v0.1.2` / `Indonesia Holidays (Python) v0.1.1`, and shared notes however you like (for example `Indonesia Holidays release-2026-11-09`).

## Before an npm-only release

1. Re-read the SKB annex PDFs linked from `data/YYYY.json`. Confirm `amendments` is still complete.
2. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
3. Run `npm pack --dry-run`. The tarball should contain `dist/`, `data/2026.json`, `data/2027.json`, `README.md`, `LICENSE`, `CONTRIBUTING.md`, and `MAINTAINERS.md`. It should not contain `tests/` or `src/`.
4. Check the export map. `types` points at `dist/index.d.ts`, `import` at `dist/index.js`, and `require` at `dist/index.cjs`.
5. Bump `package.json` `version` on `main` only when you intend to publish.
6. Create a published GitHub release whose tag is `npm-v` plus that version, for example `npm-v0.1.2`. The `Publish to npm` workflow then publishes with trusted publishing.

Do not commit long-lived npm tokens. Trusted publishing is configured on the package settings page for `indonesia-holidays`, with workflow filename `publish.yml`.

## Before a PyPI-only release

1. Re-read the SKB annex PDFs linked from `data/YYYY.json`. Confirm `amendments` is still complete.
2. In `python/`, run the lint, typecheck, test, and build checks from `CONTRIBUTING.md`.
3. Bump `python/pyproject.toml` `version` on `main` only when you intend to publish.
4. Create a published GitHub release whose tag is `python-v` plus that version, for example `python-v0.1.1`. The `Publish to PyPI` workflow then publishes with trusted publishing.

Do not commit long-lived PyPI tokens. Trusted publishing is configured for project `indonesia-holidays`, with workflow filename `publish-python.yml`.

## Before a shared release

1. Bump every package that should ship (`package.json`, `python/pyproject.toml`, and later language files).
2. Run the checks for each bumped package.
3. Create one published GitHub release with a shared tag (`v0.2.0` or `release-2026-11-09`). Both publish workflows run; each registry uses its own version file and skips versions that already exist.

## Yearly data update

Each year's holidays come from a new SKB 3 Menteri. The 2026 decree was signed on 19 September 2025 and the 2027 decree on 15 September 2026, so expect the next one around September.

The `Holiday data check` workflow (`.github/workflows/holiday-data-check.yml`) keeps this from being missed:

| When (UTC) | Checks | Opens |
| --- | --- | --- |
| 1st and 15th, September to December | `data/<next year>.json` is missing | `data(year): add <next year> holidays`, with a checklist |
| 2 January | `data/<this year>.json` exists | `data(year): check <this year> for amendments` |

It only opens an issue when no open issue has the same title, and it never edits data. Leave an issue open while the decree is not out yet. You can run it by hand from the Actions tab (`Run workflow`), choosing the check and, optionally, a year.

When the decree is out:

1. Follow "Add a year" in `CONTRIBUTING.md` to add `data/YYYY.json`, the import, and the expected tests in both languages.
2. Update the README: the data table, the source paragraph, the `listSupportedYears()` example, and the coverage lines under "Limitations". Update `python/README.md` the same way.
3. Bump both packages a minor version (a new year is a minor change). If both land on the same version (for example `0.2.0`), publish one shared `vX.Y.Z` release, as in "Before a shared release". If they differ, publish separate `npm-v…` and `python-v…` releases, as in "Before an npm-only release" and "Before a PyPI-only release". Reference the issue in the PR so it closes on merge.
4. Update the Notion project page: covered years, versions, and a dated internal note.

## When a decree changes

Record the new instrument in `amendments` with its URL, issue date, and a short summary of the date changes. Update the holiday rows and `tests/expected.ts` in the same change. Keep the original decree numbers on the source so a reader can see what was amended.

If the new instrument replaces the year's decision entirely, keep the old source identifiable in `notes` or as the amendment's summary. Do not drop the previous URL.

## What this package will not do

Do not add a network fetch, a database, or a generated calendar for years without an SKB. Do not calculate Idulfitri, Iduladha, or 1 Ramadan. The decree already says those dates are set by Keputusan Menteri Agama, and the annex is the list this package copies.

Cuti bersama stays opt-in for `isHoliday`, `getNextHoliday`, and `getWorkingDays`. Changing that default would treat an employer-specific leave day as a public holiday.

## Support window

`listSupportedYears()` is the contract for coverage. Callers who need a year that is not listed should catch `UnsupportedYearError` and wait for a dataset update. Do not advise them to treat the error as an ordinary working day without saying that holiday data is missing.
