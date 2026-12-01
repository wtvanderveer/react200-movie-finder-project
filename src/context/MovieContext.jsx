import { createContext, useReducer } from 'react';

const MovieContext = createContext();

export const initialState = {
  movies: [],
  movie: null,
  loading: false,
  error: null,
};

export const actions = {
  FETCH_START: 'FETCH_START',
  SEARCH_SUCCESS: 'SEARCH_SUCCESS',
  MOVIE_SUCCESS: 'MOVIE_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
};

export const movieReducer = (state, action) => {
  switch (action.type) {
    case actions.FETCH_START:
      return { ...state, loading: true, error: null };
    case actions.SEARCH_SUCCESS:
      return { ...state, loading: false, movies: action.payload };
    case actions.MOVIE_SUCCESS:
      return { ...state, loading: false, movie: action.payload };
    case actions.FETCH_ERROR:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export const MovieProvider = ({ children }) => {
  const [state, dispatch] = useReducer(movieReducer, initialState);

  return (
    <MovieContext.Provider value={{ state, dispatch }}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContext;
