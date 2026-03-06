export default function GenreFilter({ genres, setSelectedGenre }) {

 return(

  <select
   className="border p-2 mt-4"
   onChange={(e)=>setSelectedGenre(e.target.value)}
  >

   <option value="">All Genres</option>

   {genres.map(genre=>(
    <option key={genre.id} value={genre.id}>
     {genre.name}
    </option>
   ))}

  </select>

 )

}