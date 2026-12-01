import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import Home from './components/Home';
import MovieDetails from './components/MovieDetails';

const App = () => {
  return (
    <MovieProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/movie/:id' element={<MovieDetails />} />
        </Routes>
      </Router>
    </MovieProvider>
  );
};

export default App;
