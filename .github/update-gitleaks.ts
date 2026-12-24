import { writeFile } from 'node:fs/promises';
import { rsort, valid } from 'semver';

import packageJson from '../package.json' with { type: 'json' };

const GITLEAKS_LATEST_RELEASE_URL = 'https://api.github.com/repos/gitleaks/gitleaks/releases/latest';
const PACKAGE_JSON_URL = new URL('../package.json', import.meta.url);

const { GH_TOKEN } = process.env;
const response = await fetch(GITLEAKS_LATEST_RELEASE_URL, {
  headers: GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {},
  signal: AbortSignal.timeout(30_000),
});
if (!response.ok) {
  throw new Error(`GitHub API returned HTTP ${response.status.toString()} for the latest Gitleaks release.`);
}

const release: unknown = await response.json();
if (
  typeof release !== 'object' ||
  release === null ||
  !('tag_name' in release) ||
  typeof release.tag_name !== 'string'
) {
  throw new Error('The latest Gitleaks release did not include a tag_name.');
}
const latestGitleaksVersion = valid(release.tag_name);
if (latestGitleaksVersion === null) {
  throw new Error('The latest Gitleaks release tag is not a valid version.');
}

const { version } = packageJson;
const [libraryGitleaksVersion = ''] = version.split('-', 1);
const [updateToVersion = ''] = rsort([latestGitleaksVersion, libraryGitleaksVersion]);

if (updateToVersion === libraryGitleaksVersion || release.tag_name.includes('-')) {
  // oxlint-disable-next-line unicorn/no-process-exit
  process.exit(0);
}

await writeFile(
  PACKAGE_JSON_URL,
  `${JSON.stringify({ ...packageJson, version: `${updateToVersion}-v.0` }, undefined, 2)}\n`,
  'utf8',
);
