import { useState } from "react"

export default function StarRating(movieId ){

 const [rating,setRating] = useState(0)

 return(

  <div className="flex gap-1 mt-4">

   {[1,2,3,4,5].map((star)=>(
    
    <span
     key={star}
     className={`text-2xl cursor-pointer ${
      star <= rating ? "text-yellow-400" : "text-gray-400"
     }`}
     onClick={()=>setRating(star)}
    >
     ★
    </span>

   ))}

   <p className="ml-2">Your Rating: {rating}</p>

  </div>

 )

}