# Movie Finder

A React app for searching movies and viewing their details. It uses an Express backend that gets its data from the OMDb API.

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Get a free API key from https://www.omdbapi.com/apikey.aspx

3. Create a `.env` file in the project root:

   ```
   OMDB_API_KEY=your_api_key_here
   ```

4. Start the frontend and backend together:

   ```
   npm run dev
   ```

The frontend runs on Vite's dev server. The backend runs on port 5000, or on `PORT` if you set it. Vite forwards every request that starts with `/api` to the backend.

## API

The backend keeps the OMDb API key on the server so it is never sent to the browser.

### Search movies

```
GET /api/search?query=<title>
```

Example: `/api/search?query=batman`

This returns OMDb's search response. Matching movies are in the `Search` array. Each one has `Title`, `Year`, `imdbID`, `Type` and `Poster`.

### Get movie details

```
GET /api/movie/:id
```

Example: `/api/movie/tt0372784`

This returns the full details for one movie, looked up by its IMDb ID. The details include the plot, the cast, the ratings and more.

### Errors

- If the request to OMDb fails, the backend returns status `500` with `{ "error": "..." }`.
- If OMDb finds no results or the API key is invalid, the response has status `200` and contains `"Response": "False"` and an `"Error"` message.

## Scripts

- `npm run dev`: starts the frontend and backend
- `npm run build`: builds the frontend for production
- `npm run lint`: runs ESLint
- `npm test`: runs the Vitest tests
