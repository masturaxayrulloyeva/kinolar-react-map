import React from 'react'

function Card({ kino }) {
  return (
    <>
      <div className="card h-100 rounded-xl overflow-hidden p-5 bg-white shadow-md shadow-blue-500/50 hover:shadow-xl transition-shadow duration-300">
        <img className='w-full h-65 object-cover overflow-hidden rounded-t-xl' src={kino.poster} alt={kino.title} />
        <h3 className='truncate w-full font-bold text-[18px]   '>Nomi: {kino.title}</h3>
        <p className='text-'><span className='font-bold'>Yili:</span> {kino.year}</p>
        <p className="flex items-center gap-1 text-yellow-600 font-semibold">
          <span className='font-bold text-black'>Reytingi:</span> <span>⭐</span> {kino.rating}
        </p>
        <p className='truncate w-full'><span className='font-bold'>Janri: </span>{kino.genres.join(', ')}</p>
      </div>
    </>
  )
}

export default Card