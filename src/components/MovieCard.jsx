import React from 'react'
import StarRating from './StarRating'

export default function MovieCard({ movie, onOpen, userRating, avgOverride, onRate }) {
  const displayAvg = userRating ? Number(userRating) : (avgOverride ?? movie.avgRating ?? 0)
  const poster = movie.poster || '/placeholder-poster.png'
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <div className="relative w-full aspect-[2/3] bg-gray-100">
        <img src={poster} alt={movie.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" onError={(e)=>{e.target.onerror=null; e.target.src='/placeholder-poster.png'}} />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-grow">
        <div>
          <h3 className="font-semibold text-lg truncate">{movie.title}</h3>
          <p className="text-sm text-slate-500">{movie.year} • {movie.genres.join(', ')}</p>
        </div>
        <div className="mt-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StarRating movieId={movie.id} initialRating={displayAvg} readOnly />
              <span className="text-sm text-slate-700">{Number(displayAvg).toFixed(1)}</span>
            </div>
            <button onClick={onOpen} className="px-3 py-1 rounded-full bg-indigo-600 text-white text-sm">Details</button>
          </div>
          <div className="mt-3">
            <StarRating movieId={movie.id} initialRating={userRating} onChange={onRate} />
          </div>
        </div>
      </div>
    </div>
  )
}
