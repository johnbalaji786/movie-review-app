import { useEffect, useState } from "react"
import { getPopularMovies, getGenres } from "../services/api"
import MovieList from "../components/MovieList"
import SearchBar from "../components/SearchBar"
import GenreFilter from "../components/GenreFilter"
import YearFilter from "../components/YearFilter"

export default function Home(){

 const [movies,setMovies] = useState([])
 const [search,setSearch] = useState("")
 const [genres,setGenres] = useState([])
 const [selectedGenre,setSelectedGenre] = useState("")
 const [year,setYear] = useState("")

 useEffect(()=>{

  getPopularMovies().then(data=>{
   setMovies(data)
  })

  getGenres().then(data=>{
   setGenres(data)
  })

 },[])

 const filteredMovies = movies.filter(movie => {

  const matchTitle = movie.title
   .toLowerCase()
   .includes(search.toLowerCase())

  const matchGenre = selectedGenre
   ? movie.genre_ids.includes(Number(selectedGenre))
   : true

  const matchYear = year
   ? movie.release_date?.startsWith(year)
   : true

  return matchTitle && matchGenre && matchYear

 })

 return(

  <div className="p-6">

<h1 className="text-4xl font-bold mb-6 text-center">
🎬 Movie Review App
</h1>
   <div className="flex gap-4 mb-6 flex-wrap">

    <SearchBar onSearch={setSearch} />

    <GenreFilter
     genres={genres}
     setSelectedGenre={setSelectedGenre}
    />

    <YearFilter setYear={setYear}/>

   </div>

   <MovieList movies={filteredMovies}/>

  </div>

 )

}