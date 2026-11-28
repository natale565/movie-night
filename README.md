# Group Project One: Movie Night

## Description

- Movie search directory to find movies by name or genre along with a description and where to stream.
- When a user opens the page, they will have the option to search by movie title or genre.
- When user searches by movie title, they will be presented with the movie poster, description, rotten tomatoes score, year the movie was released, and a button to see where to stream the movie.
- When a user clicks the search by genre button, they will be presented with a modal to pick which genre they would like to search by.
- Once a genre is selected, a list of movies with the movie poster, description, rotten tomatoes score, year the movie was released, and a button to see where to stream the movie.
- All past searches are saved to localStorage for user to go back to and are saved if page is closed.

### Tasks completed

- Use of bootstrap for styling page.
- Includes two server-side APIs.
- Uses a modal when searching by genre.
- Past searches are saved to localStorage to revist and will be saved if page is closed.
- Interactive page that will accept and respond to user input.

# Running locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and add your own API keys:
   - `OMDB_API_KEY` from [OMDb](https://www.omdbapi.com/apikey.aspx)
   - `RAPIDAPI_KEY` from [RapidAPI](https://rapidapi.com/)
3. Start the dev server: `npm run dev`

## How the API keys stay private

The browser never calls OMDb or RapidAPI directly. It calls this app's own serverless functions in `/api`:

- `GET /api/movie?title=Inception` looks up a movie on OMDb
- `GET /api/genre?id=28&page=1` lists popular movies for a genre
- `GET /api/streaming?title=Inception` finds where a movie is streaming

Those functions read the keys from server environment variables and forward the request, so the keys never reach the browser. During `npm run dev`, a small Vite plugin in `vite.config.js` runs the same functions locally.

## Deploying to Vercel

1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new). Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
2. Under **Settings > Environment Variables**, add `OMDB_API_KEY` and `RAPIDAPI_KEY`.
3. Deploy. Every push to `main` redeploys automatically.

# Live webpage

Live link coming soon (deploying to Vercel).

## Built with

- HTML
- CSS
- JavaScript
- Bootstrap
- Vite
- Vercel serverless functions
- Server-side APIs

# API's used

- [OMDb API](https://www.omdbapi.com/)
- [Rapid API Advanced Movie Search](https://rapidapi.com/search?term%3Dadvanced%2520movie%2520search%26sortBy%3DByRelevance)
- [Rapid API Streaming Availability](https://rapidapi.com/movie-of-the-night-movie-of-the-night-default/api/streaming-availability/playground/apiendpoint_14b2f4b9-8801-499a-bcb7-698e550f9253)


# Screenshots of web page

![homepage](assets/Images/homepage.png)

![modal](assets/Images/modalBox.png)

![results_title](assets/Images/TitleSearch.png)

![results_genre](assets/Images/GenreSearch.png)

![streaming results](assets/Images/streaming.png)