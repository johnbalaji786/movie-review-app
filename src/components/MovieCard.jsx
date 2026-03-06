import { Link } from "react-router-dom"

export default function MovieCard({ movie }){

 return(

  <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition">

   <Link to={`/movie/${movie.id}`}>

    <img
     src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
     alt={movie.title}
     className="w-full h-80 object-cover"
    />

    <div className="p-3">

     <h2 className="font-bold text-lg">
      {movie.title}
     </h2>

     <p className="text-sm text-gray-500">
      {movie.release_date?.slice(0,4)}
     </p>

     <p className="text-yellow-500">
      ⭐ {movie.vote_average}
     </p>

    </div>

   </Link>

  </div>

 )

}