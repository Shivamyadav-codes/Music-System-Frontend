import React, { useState, useEffect } from 'react';

export default function App() {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [playNext, setPlayNext] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem('favorites')) || [];
    const savedQueue = JSON.parse(localStorage.getItem('playNext')) || [];
    setFavorites(savedFavs);
    setPlayNext(savedQueue);
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save play next to localStorage
  useEffect(() => {
    localStorage.setItem('playNext', JSON.stringify(playNext));
  }, [playNext]);

  const handleAddFavorite = () => {
    if (!title.trim() || !artist.trim() || !genre.trim()) return;
    const newTrack = { title, artist, genre };
    setFavorites([...favorites, newTrack]);
    setTitle('');
    setArtist('');
    setGenre('');
  };

  const handleAddToPlayNext = () => {
    if (!title.trim() || !artist.trim() || !genre.trim()) return;
    const newTrack = { title, artist, genre };
    setPlayNext([...playNext, newTrack]);
    setTitle('');
    setArtist('');
    setGenre('');
  };

  const removeFavorite = (index) => {
    const updated = [...favorites];
    updated.splice(index, 1);
    setFavorites(updated);
  };

  const removePlayNext = (index) => {
    const updated = [...playNext];
    updated.splice(index, 1);
    setPlayNext(updated);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-500 flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
            My Music List
          </h1>
          <p className="text-gray-400 mt-2">Add your favorite tracks and plan what to play next!</p>
        </header>

        {/* Input Form */}
        <section className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">Add New Track</h2>
          <div className="flex flex-wrap gap-4 mb-4">
            <input
              type="text"
              placeholder="Song Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-grow px-4 py-2 rounded-md bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Artist"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              className="flex-grow px-4 py-2 rounded-md bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="flex-grow px-4 py-2 rounded-md bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddFavorite}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition"
            >
              Add to Favorites
            </button>
            <button
              onClick={handleAddToPlayNext}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition"
            >
              Add to Play Next
            </button>
          </div>
        </section>

        {/* Favorite Tracks */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-green-400">❤️ Favorite Tracks</h2>
          {favorites.length === 0 ? (
            <p className="text-gray-400 italic">No favorite tracks yet.</p>
          ) : (
            <ul className="space-y-3">
              {favorites.map((track, index) => (
                <li key={index} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <strong>{track.title}</strong> by <em>{track.artist}</em> ({track.genre})
                  </div>
                  <button
                    onClick={() => removeFavorite(index)}
                    className="text-red-400 hover:text-red-300 transition"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Play Next Queue */}
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-blue-400">▶️ Play Next</h2>
          {playNext.length === 0 ? (
            <p className="text-gray-400 italic">No tracks queued up next.</p>
          ) : (
            <ul className="space-y-3">
              {playNext.map((track, index) => (
                <li key={index} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <strong>{track.title}</strong> by <em>{track.artist}</em> ({track.genre})
                  </div>
                  <button
                    onClick={() => removePlayNext(index)}
                    className="text-red-400 hover:text-red-300 transition"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Music List App | Built with React & TailwindCSS</p>
        </footer>
      </div>
    </div>
  );
}
