import { GITHUB_USER, LISTENBRAINZ_USER } from '$app/env/private';

import { getGitHubOrgs, getGitHubRepos } from '#lib/api/github.ts';
import { getListenBrainzRecentTracks, getListenBrainzTopTracks } from '#lib/api/listenbrainz.ts';

import type { PageServerLoad } from './$types';

export const load = (async () => {
  return {
    listenBrainzUser: LISTENBRAINZ_USER,
    orgs: getGitHubOrgs(GITHUB_USER),
    repos: getGitHubRepos(GITHUB_USER),
    tracksrecent: getListenBrainzRecentTracks(LISTENBRAINZ_USER),
    trackstop: getListenBrainzTopTracks(LISTENBRAINZ_USER)
  };
}) satisfies PageServerLoad;
