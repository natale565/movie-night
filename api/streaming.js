// GET /api/streaming?title=Inception
// Finds where a movie is streaming in the US (RapidAPI Streaming Availability).
// The API key stays on the server.
const STREAMING_API_HOST = 'streaming-availability.p.rapidapi.com';

export default {
  async fetch(request) {
    if (request.method !== 'GET') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const apiKey = process.env.RAPIDAPI_KEY;
    if (!apiKey) {
      return Response.json({ error: 'Server is missing RAPIDAPI_KEY' }, { status: 500 });
    }

    const title = new URL(request.url).searchParams.get('title')?.trim();
    if (!title) {
      return Response.json({ error: 'Missing "title" query parameter' }, { status: 400 });
    }

    const url = new URL(`https://${STREAMING_API_HOST}/shows/search/title`);
    url.searchParams.set('country', 'us');
    url.searchParams.set('title', title);
    url.searchParams.set('series_granularity', 'show');
    url.searchParams.set('show_type', 'movie');
    url.searchParams.set('output_language', 'en');

    try {
      const upstream = await fetch(url, {
        headers: { 'x-rapidapi-key': apiKey, 'x-rapidapi-host': STREAMING_API_HOST },
      });
      if (!upstream.ok) {
        return Response.json({ error: 'Streaming request failed' }, { status: 502 });
      }

      const data = await upstream.json();
      return Response.json(data, {
        headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate' },
      });
    } catch (error) {
      console.error('Streaming API error:', error);
      return Response.json({ error: 'Could not reach the streaming service' }, { status: 502 });
    }
  },
};
