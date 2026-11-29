type Recording = {
  artist_name: string;
  recording_mbid?: null | string;
  track_name: string;
};

type Listen = {
  track_metadata: Recording & {
    additional_info?: { recording_mbid?: string };
    mbid_mapping?: { recording_mbid?: string };
  };
};

const BASE_URL = 'https://api.listenbrainz.org/1';

const toTrack = ({ artist_name, recording_mbid, track_name }: Recording) => ({
  artist: artist_name,
  name: track_name,
  url: recording_mbid
    ? `https://musicbrainz.org/recording/${encodeURIComponent(recording_mbid)}`
    : `https://musicbrainz.org/search?${new URLSearchParams({
        method: 'direct',
        query: `${track_name} ${artist_name}`,
        type: 'recording'
      })}`
});

export const getListenBrainzRecentTracks = async (username: string) => {
  const response = await fetch(`${BASE_URL}/user/${encodeURIComponent(username)}/listens?count=5`);
  if (!response.ok) throw new Error(`ListenBrainz listens request failed (${response.status})`);

  const { payload }: { payload: { listens: Listen[] } } = await response.json();
  return payload.listens.map(({ track_metadata: metadata }) =>
    toTrack({
      artist_name: metadata.artist_name,
      recording_mbid:
        metadata.mbid_mapping?.recording_mbid || metadata.additional_info?.recording_mbid,
      track_name: metadata.track_name
    })
  );
};

export const getListenBrainzTopTracks = async (username: string) => {
  const response = await fetch(
    `${BASE_URL}/stats/user/${encodeURIComponent(username)}/recordings?count=5&range=week`
  );
  if (response.status === 204) return [];
  if (!response.ok) throw new Error(`ListenBrainz recordings request failed (${response.status})`);

  const { payload }: { payload: { recordings: Recording[] } } = await response.json();
  return payload.recordings.map(toTrack);
};
