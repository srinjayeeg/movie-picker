import { useState } from 'react';
import GenrePicker from './components/Genrepicker';
import ResultsList from './components/Results';
import { useMovies } from './hooks/moviesuse';
import './App.css';

type Screen = 'pick' | 'results';

export default function App() {
  const [screen, setScreen] = useState<Screen>('pick');
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const { movies, loading, error, fetchByGenres } = useMovies();

  const toggleGenre = (id: number) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (next.size < 5) next.add(id);
      return next;
    });
  };

  const handleSubmit = async () => {
    await fetchByGenres([...selected]);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => setScreen('pick');
  const handleClear = () => setSelected(new Set());

  return (
    <main>
      {screen === 'pick' && (
        <GenrePicker
          selected={selected}
          onChange={toggleGenre}
          onSubmit={handleSubmit}
          onClear={handleClear}
        />
      )}
      {screen === 'results' && (
        loading ? <p className="status-msg">Finding movies...</p> :
        error ? <p className="status-msg">{error}</p> :
        <ResultsList
          movies={movies}
          selectedGenreIds={[...selected]}
          onBack={handleBack}
        />
      )}
    </main>
  );
}