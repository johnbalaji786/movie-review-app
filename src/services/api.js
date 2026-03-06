const API_KEY = "35ee12d0a468cc2e7b992dc926d3af2c"
const BASE_URL = "https://api.themoviedb.org/3"

// Popular Movies
export const getPopularMovies = async () => {

 const res = await fetch(
  `${BASE_URL}/movie/popular?api_key=${API_KEY}`
 )

 const data = await res.json()

 return data.results
}

// Movie Details
export const getMovieDetails = async (id) => {

 const res = await fetch(
  `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
 )

 const data = await res.json()

 return data
}

// Genres
export const getGenres = async () => {

 const res = await fetch(
  `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
 )

 const data = await res.json()

 return data.genres
}

// Movie Cast (extra feature)
export const getMovieCast = async (id) => {

 const res = await fetch(
  `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`
 )

 const data = await res.json()

 return data.cast
}