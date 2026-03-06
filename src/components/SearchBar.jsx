import { useState } from "react";

function SearchBar({ onSearch, setSelectedGenre }) {

  const [query, setQuery] = useState("");

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex gap-2">

      <input
        type="text"
        placeholder="Search movie..."
        className="border p-2 w-full"
        onChange={(e) => setQuery(e.target.value)}
      />

      <select
        className="border p-2"
        onChange={(e)=>setSelectedGenre(e.target.value)}
      >
        <option value="">All Genres</option>
        <option value="28">Action</option>
        <option value="35">Comedy</option>
        <option value="18">Drama</option>
        <option value="27">Horror</option>
      </select>

      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4"
      >
        Search
      </button>

    </div>
  );
}

export default SearchBar;