import React, { useEffect, useState } from 'react'
import { saveRatingLocal, loadRatingLocal } from '../utils/storage'

export default function StarRating({ movieId, initialRating=0, onChange, readOnly=false }) {
  const [value, setValue] = useState(initialRating || 0)

  useEffect(()=>{
    const saved = loadRatingLocal(movieId)
    if(saved!==null && saved!==undefined) setValue(Number(saved))
    else setValue(initialRating || 0)
  }, [movieId, initialRating])

  const handle = (n)=>{
    if(readOnly) return
    setValue(n)
    saveRatingLocal(movieId, n)
    onChange && onChange(movieId, n)
  }

  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map(n=>(
        <button key={n} onClick={()=>handle(n)} disabled={readOnly} className={`text-xl leading-none ${n<=Math.round(value) ? 'text-yellow-400' : 'text-slate-300'}`} aria-label={`Rate ${n} star`}>
          ★
        </button>
      ))}
    </div>
  )
}
