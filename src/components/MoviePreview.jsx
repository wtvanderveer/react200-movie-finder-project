import { useNavigate } from 'react-router-dom';

const PLACEHOLDER = 'https://placehold.co/300x445/faf6ee/737373?text=No+Poster';

const MoviePreview = ({ movie }) => {
  const navigate = useNavigate();
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER;

  return (
    <div className='flex flex-col overflow-hidden rounded-xl border border-stone-300 bg-transparent transition hover:border-neutral-900'>
      <img
        src={poster}
        alt={`${movie.Title} poster`}
        loading='lazy'
        className='aspect-[2/3] w-full border-b border-stone-300 object-cover'
      />
      <div className='flex flex-1 flex-col p-4'>
        <h2 className='text-lg font-bold leading-tight'>{movie.Title}</h2>
        <p className='mt-1 text-sm text-neutral-500'>
          {movie.Year} · <span className='capitalize'>{movie.Type}</span>
        </p>
        <div className='mt-auto pt-4'>
          <button
            type='button'
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
            className='w-full rounded-xl bg-neutral-900 px-4 py-2 font-semibold text-[#faf6ee] transition hover:bg-neutral-700'
          >
            More Information
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoviePreview;
