import { useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MovieContext, { actions } from '../context/MovieContext';

// The call request should be to '/api/movie/{movie-id}'
const omdb_endpoint = '/api/movie';

const PLACEHOLDER = 'https://placehold.co/300x445/faf6ee/737373?text=No+Poster';

const hasValue = (value) => value && value !== 'N/A';

const Stat = ({ label, value }) => (
  <div className='rounded-xl border border-stone-300 bg-transparent p-3 text-center'>
    <p className='text-xs uppercase tracking-wide text-neutral-500'>{label}</p>
    <p className='mt-1 text-lg font-semibold'>{hasValue(value) ? value : '—'}</p>
  </div>
);

const Detail = ({ label, value }) =>
  hasValue(value) ? (
    <p>
      <span className='font-semibold'>{label}: </span>
      <span className='text-neutral-600'>{value}</span>
    </p>
  ) : null;

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useContext(MovieContext);
  const { movie, loading, error } = state;

  useEffect(() => {
    const fetchMovie = async () => {
      dispatch({ type: actions.FETCH_START });
      try {
        const response = await fetch(`${omdb_endpoint}/${encodeURIComponent(id)}`);
        const data = await response.json();

        if (!response.ok || data.error) {
          throw new Error(data.error || 'Failed to fetch movie details');
        }
        if (data.Response === 'False') {
          throw new Error(data.Error || 'Movie not found');
        }

        dispatch({ type: actions.MOVIE_SUCCESS, payload: data });
      } catch (err) {
        dispatch({ type: actions.FETCH_ERROR, payload: err.message });
      }
    };
    fetchMovie();
  }, [id, dispatch]);

  const shell = (content) => (
    <div className='min-h-screen bg-[#faf6ee] px-4 py-10 text-neutral-900'>
      <div className='mx-auto w-full max-w-4xl rounded-3xl border border-stone-300 bg-transparent p-6 sm:p-8'>
        <button
          type='button'
          onClick={() => navigate(-1)}
          className='mb-6 rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-neutral-900'
        >
          ← Back to search
        </button>
        {content}
      </div>
    </div>
  );

  if (loading) {
    return shell(
      <div className='flex items-center justify-center gap-3 py-10 text-neutral-600' role='status'>
        <span className='h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900' />
        <p>Loading...</p>
      </div>
    );
  }

  // Handle errors
  if (error) {
    return shell(
      <p className='rounded-xl border border-neutral-900 p-4 text-center text-neutral-900' role='alert'>
        Error: {error}
      </p>
    );
  }

  // Handle movie being undefined (or a stale movie from a previous visit)
  if (!movie || movie.imdbID !== id) {
    return shell(<p className='py-8 text-center text-neutral-600'>No movie details available.</p>);
  }

  const poster = hasValue(movie.Poster) ? movie.Poster : PLACEHOLDER;

  return shell(
    <section className='flex flex-col gap-8 md:flex-row'>
      <img
        src={poster}
        alt={`${movie.Title} poster`}
        className='mx-auto w-full max-w-xs self-start rounded-xl border border-stone-300 object-cover md:mx-0'
      />
      <div className='flex-1'>
        <h2 className='text-3xl font-bold sm:text-4xl'>{movie.Title}</h2>
        <p className='mt-1 text-neutral-500'>
          {[movie.Year, movie.Rated, movie.Runtime].filter(hasValue).join(' · ')}
        </p>

        {hasValue(movie.Genre) && (
          <div className='mt-4 flex flex-wrap gap-2'>
            {movie.Genre.split(', ').map((genre) => (
              <span key={genre} className='rounded-full border border-stone-300 px-3 py-1 text-xs'>
                {genre}
              </span>
            ))}
          </div>
        )}

        {hasValue(movie.Plot) && <p className='mt-6 leading-relaxed'>{movie.Plot}</p>}

        <div className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4'>
          <Stat label='IMDb' value={hasValue(movie.imdbRating) ? `${movie.imdbRating}/10` : null} />
          <Stat label='Metascore' value={movie.Metascore} />
          <Stat label='Released' value={movie.Released} />
          <Stat label='Box Office' value={movie.BoxOffice} />
        </div>

        <div className='mt-6 space-y-2'>
          <Detail label='Director' value={movie.Director} />
          <Detail label='Writer' value={movie.Writer} />
          <Detail label='Actors' value={movie.Actors} />
          <Detail label='Language' value={movie.Language} />
          <Detail label='Awards' value={movie.Awards} />
        </div>
      </div>
    </section>
  );
};

export default MovieDetails;
