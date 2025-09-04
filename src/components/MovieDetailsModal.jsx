import React from 'react'
import StarRating from './StarRating'

export default function MovieDetailsModal({ movie, onClose, userRating, onRate, avgOverride }) {
  const poster = movie.poster || '/placeholder-poster.png'
  const displayAvg = userRating ? Number(userRating) : (avgOverride ?? movie.avgRating ?? 0)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto modal-scrollbar">
        <button onClick={onClose} className="absolute top-4 right-4 bg-white rounded-full p-1 shadow">✖</button>
        <div className="grid md:grid-cols-3 gap-4 p-6">
          <div className="md:col-span-1">
            <img src={poster} alt={movie.title} className="w-full rounded-xl object-cover max-h-[600px]" onError={(e)=>{e.target.onerror=null; e.target.src='/placeholder-poster.png'}} />
          </div>
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold">{movie.title}</h2>
            <p className="text-sm text-slate-600">{movie.year} • {movie.genres.join(', ')}</p>
            <div className="flex items-center gap-3">
              <StarRating movieId={movie.id} initialRating={displayAvg} readOnly />
              <span className="text-sm">{Number(displayAvg).toFixed(1)}</span>
            </div>
            <p className="text-slate-700 leading-relaxed">{movie.overview}</p>
            {movie.cast && movie.cast.length>0 && (
              <div>
                <h4 className="font-semibold">Cast</h4>
                <p className="text-slate-700">{movie.cast.join(', ')}</p>
              </div>
            )}
            <div>
              <h4 className="font-semibold">Your Rating</h4>
              <StarRating movieId={movie.id} initialRating={userRating} onChange={onRate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
