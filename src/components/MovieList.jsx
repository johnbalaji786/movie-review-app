import MovieCard from "./MovieCard"

export default function MovieList({ movies }){

 return(

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

   {movies.map(movie => (
    <MovieCard key={movie.id} movie={movie}/>
   ))}

  </div>

 )

}