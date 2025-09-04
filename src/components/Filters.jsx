import React from 'react'

export default function Filters({ genres, years, onGenre, onYear, onMinRating }) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <select onChange={e=>onGenre(e.target.value)} className="p-2 border rounded-xl">
        {genres.map(g=> <option key={g} value={g}>{g || 'All'}</option>)}
      </select>
      <select onChange={e=>onYear(e.target.value)} className="p-2 border rounded-xl">
        {years.map(y=> <option key={y} value={y}>{y || 'All'}</option>)}
      </select>
      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">Min rating</label>
        <input type="range" min="0" max="5" step="0.5" defaultValue={0} onChange={e=>onMinRating(Number(e.target.value))} />
      </div>
    </div>
  )
}
