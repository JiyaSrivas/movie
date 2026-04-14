import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('movies');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'Start adding movies!', watchedStatus: false }
    ];
  });
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  function handleAdd() {
    if (input.trim() === '') return;
    setMovies([{ id: crypto.randomUUID(), title: input, watchedStatus: false }, ...movies]);
    setInput('');
  }

  function handleDelete(id) {
    setMovies(movies.filter(m => m.id !== id));
  }

  return (
    <div className="container">
      <header>
        <h1>Movie Watchlist</h1>
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search movies..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      <main>
        <div className="input-group">
          <input 
            type="text" 
            placeholder="Add a movie..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        <ul className="movie-list">
          {filteredMovies.map(movie => (
            <li key={movie.id} className="movie-item">
              <span>{movie.title}</span>
              <button className="del-btn" onClick={() => handleDelete(movie.id)}>✕</button>
            </li>
          ))}
          {filteredMovies.length === 0 && (
            <p className="empty">No movies found.</p>
          )}
        </ul>
      </main>
    </div>
  );
}