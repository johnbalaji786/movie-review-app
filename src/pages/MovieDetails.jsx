import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getMovieDetails, getMovieCast } from "../services/api"
import StarRating from "../components/StarRating"

export default function MovieDetails(){

 const { id } = useParams()

 const [movie,setMovie] = useState(null)
 const [cast,setCast] = useState([])

 useEffect(()=>{

  getMovieDetails(id).then(data=>{
   setMovie(data)
  })

  getMovieCast(id).then(data=>{
   setCast(data.slice(0,5))
  })

 },[id])

 if(!movie) return <p className="p-6">Loading...</p>

 return(

  <div className="p-6">

   <h1 className="text-3xl font-bold mb-4">
    {movie.title}
   </h1>

   <img
    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
    
    alt={movie.title}
    className="mb-4 rounded"
   />

   <p className="mb-4">{movie.overview}</p>

   <p className="mb-2">
    Release Date: {movie.release_date}
   </p>

   <p className="mb-4">
    Rating: ⭐ {movie.vote_average}
   </p>

   {/* ⭐ User Rating */}
 <StarRating movieId={movie.id}/>

   <h2 className="text-xl font-semibold mt-6 mb-2">
    Top Cast
   </h2>

   <ul>
    {cast.map(actor => (
     <li key={actor.id}>
      {actor.name} as {actor.character}
     </li>
    ))}
   </ul>

  </div>

 )

}