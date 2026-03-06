export default function YearFilter({ setYear }){

 return(

  <select
   className="border p-2"
   onChange={(e)=>setYear(e.target.value)}
  >

   <option value="">All Years</option>
   <option value="2024">2024</option>
   <option value="2023">2023</option>
   <option value="2022">2022</option>
   <option value="2021">2021</option>
   <option value="2020">2020</option>

  </select>

 )

}