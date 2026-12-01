import { useContext, useState } from 'react';
import MovieContext, { actions } from '../context/MovieContext';
import MoviePreview from './MoviePreview';

const omdb_endpoint = '/api/search';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { state, dispatch } = useContext(MovieContext);
  const { movies, loading, error } = state;

  const handleSearch = async (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;

    dispatch({ type: actions.FETCH_START });
    try {
      const response = await fetch(`${omdb_endpoint}?query=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to fetch movies');
      }
      if (data.Response === 'False') {
        // OMDb reports "no results" (and bad API keys) this way.
        throw new Error(data.Error || 'No movies found');
      }

      dispatch({ type: actions.SEARCH_SUCCESS, payload: data.Search });
    } catch (err) {
      dispatch({ type: actions.FETCH_ERROR, payload: err.message });
    }
  };

  return (
    <div className='min-h-screen bg-[#faf6ee] px-4 py-10 text-neutral-900'>
      <div className='mx-auto w-full max-w-6xl rounded-3xl border border-stone-300 bg-transparent p-6 sm:p-8'>
        <h1 className='mb-6 text-center text-3xl font-bold sm:text-4xl'>Movie Finder</h1>

        <form onSubmit={handleSearch} className='mx-auto mb-8 flex max-w-xl flex-col gap-3 sm:flex-row'>
          <label htmlFor='search' className='sr-only'>Movie title</label>
          <input
            id='search'
            type='text'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='Enter a movie title'
            className='flex-1 rounded-xl border border-stone-300 bg-transparent px-4 py-3 text-neutral-900 placeholder-neutral-500 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900'
          />
          <button
            type='submit'
            disabled={loading || !searchTerm.trim()}
            className='rounded-xl bg-neutral-900 px-6 py-3 font-semibold text-[#faf6ee] transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40'
          >
            Search
          </button>
        </form>

        {loading && (
          <div className='flex items-center justify-center gap-3 py-10 text-neutral-600' role='status'>
            <span className='h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900' />
            <p>Loading...</p>
          </div>
        )}

        {!loading && error && (
          <p className='mx-auto max-w-xl rounded-xl border border-neutral-900 p-4 text-center text-neutral-900' role='alert'>
            Error: {error}
          </p>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className='py-8 text-center text-neutral-600'>Please search for a movie to display results.</p>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {movies.map((movie) => (
              <MoviePreview key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
