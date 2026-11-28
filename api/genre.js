// GET /api/genre?id=28&page=1
// Lists popular movies for a genre from RapidAPI. The API key stays on the server.
const RAPIDAPI_HOST = 'advanced-movie-search.p.rapidapi.com';

export default {
  async fetch(request) {
    if (request.method !== 'GET') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const apiKey = process.env.RAPIDAPI_KEY;
    if (!apiKey) {
      return Response.json({ error: 'Server is missing RAPIDAPI_KEY' }, { status: 500 });
    }

    const params = new URL(request.url).searchParams;
    const genreId = params.get('id');
    const page = params.get('page') || '1';
    if (!/^\d+$/.test(genreId || '') || !/^\d+$/.test(page)) {
      return Response.json({ error: 'Missing or invalid "id" or "page" query parameter' }, { status: 400 });
    }

    try {
      const upstream = await fetch(
        `https://${RAPIDAPI_HOST}/discover/movie?with_genres=${genreId}&page=${page}`,
        { headers: { 'x-rapidapi-key': apiKey, 'x-rapidapi-host': RAPIDAPI_HOST } }
      );
      if (!upstream.ok) {
        return Response.json({ error: 'Genre request failed' }, { status: 502 });
      }

      const data = await upstream.json();
      return Response.json(
        { results: data.results || [], page: data.page, total_pages: data.total_pages },
        { headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate' } }
      );
    } catch (error) {
      console.error('RapidAPI error:', error);
      return Response.json({ error: 'Could not reach the movie service' }, { status: 502 });
    }
  },
};
