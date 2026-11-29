import { GITHUB_USER, LISTENBRAINZ_USER } from '$app/env/private';

import { getGitHubOrgs, getGitHubRepos } from '#lib/api/github.ts';
import { getListenBrainzRecentTracks, getListenBrainzTopTracks } from '#lib/api/listenbrainz.ts';

import type { PageServerLoad } from './$types';

export const load = (async () => {
  return {
    orgs: getGitHubOrgs(GITHUB_USER),
    repos: getGitHubRepos(GITHUB_USER),
    tracksRecent: getListenBrainzRecentTracks(LISTENBRAINZ_USER),
    tracksTop: getListenBrainzTopTracks(LISTENBRAINZ_USER)
  };
}) satisfies PageServerLoad;
