export function loadRatings(){
  try{
    const raw = localStorage.getItem('movie_ratings_v2')
    return raw ? JSON.parse(raw) : {}
  }catch{ return {} }
}

export function saveRatings(map){
  try{ localStorage.setItem('movie_ratings_v2', JSON.stringify(map)) }catch{}
}

export function saveRatingLocal(movieId, value){
  try{
    const raw = localStorage.getItem('movie_ratings_v2')
    const obj = raw ? JSON.parse(raw) : {}
    obj[movieId] = value
    localStorage.setItem('movie_ratings_v2', JSON.stringify(obj))
  }catch{}
}

export function loadRatingLocal(movieId){
  try{
    const raw = localStorage.getItem('movie_ratings_v2')
    const obj = raw ? JSON.parse(raw) : {}
    return obj ? obj[movieId] : null
  }catch{ return null }
}
