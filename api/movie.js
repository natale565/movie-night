// GET /api/movie?title=Inception
// Looks up one movie on OMDb. The API key stays on the server.
export default {
  async fetch(request) {
    if (request.method !== 'GET') {
      return Response.json({ error: 'Method not allowed' }, { status: 405 });
    }

    const apiKey = process.env.OMDB_API_KEY;
    if (!apiKey) {
      return Response.json({ error: 'Server is missing OMDB_API_KEY' }, { status: 500 });
    }

    const title = new URL(request.url).searchParams.get('title')?.trim();
    if (!title) {
      return Response.json({ error: 'Missing "title" query parameter' }, { status: 400 });
    }

    try {
      const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(title)}`;
      const upstream = await fetch(url);
      if (!upstream.ok) {
        return Response.json({ error: 'OMDb request failed' }, { status: 502 });
      }

      const data = await upstream.json();
      if (data.Response === 'False') {
        const notFound = /not found/i.test(data.Error || '');
        return Response.json({ error: data.Error || 'Movie not found' }, { status: notFound ? 404 : 502 });
      }

      return Response.json(data, {
        headers: { 'Cache-Control': 's-maxage=86400, stale-while-revalidate' },
      });
    } catch (error) {
      console.error('OMDb error:', error);
      return Response.json({ error: 'Could not reach OMDb' }, { status: 502 });
    }
  },
};
