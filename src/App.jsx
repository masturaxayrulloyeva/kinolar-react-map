import React, { Fragment, useState } from 'react'
import Header from './components/Kinolar/Header'
import Card from './components/Kinolar/Card'
import { movies as allMovies } from './components/Kinolar/kinolar';


function App() {

  const [movies, setMovies] = useState(allMovies)
  const saralash = () => {
    const sorted = [...movies].sort((a, b) => b.rating - a.rating)
    setMovies(sorted)
  }
  const saralashSara = () => {
    const filtered = allMovies.filter(kino => kino.rating >= 8.5);
    setMovies(filtered);
  }
  const resetMovies = () => {
    setMovies(allMovies);
  };
  // Modal uchun
  const [showJoke, setShowJoke] = useState(false);

  const openJokeModal = () => setShowJoke(true);
  const closeJokeModal = () => setShowJoke(false);

  return (
    <div className="bg-gray-400 pb-5">
      <Header onSortLatest={saralash} onSortBest={saralashSara} onSort={saralash} onReset={resetMovies} onShowError={openJokeModal} />

      {/* Cardlarim */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-8 m-auto max-w-6xl pt-10">
        {movies.map((props) => (
          <Card key={props.id} kino={props} />
        ))}
      </div>
      {showJoke && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl max-w-md text-center shadow-2xl transform animate-bounce">
            <h2 className="text-6xl font-bold text-red-500 mb-4">404</h2>
            <h3 className="text-2xl font-semibold mb-2">Voy! Bu yerda hech narsa yo'q-ku! 🫣</h3>
            <p className="text-gray-600 mb-6">
              Kinolarni ko'rish pullik ekanini aytmaganmidik? Hazil! Shunchaki dasturchi charchab, bu tugmani ulashni unutib qo'ygan... yoki ataylab qilgan. 🤫
            </p>
            <button
              onClick={closeJokeModal}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Xo'p, kechirdim, qaytamiz!
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App