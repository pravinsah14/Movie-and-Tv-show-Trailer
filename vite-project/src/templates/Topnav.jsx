import React, {useState} from 'react'
import { useEffect } from 'react'; 
import  axios from './utils/axios'
import { Link } from 'react-router-dom'
import noimage from '/noimage.avif'


function Topnav() {

      const [query, setquery] = useState("");
     const  [searches, setsearches] =  useState([]);
     
      const Getsearch = async() => {
         
              try {
               
                const {data} = await axios.get(`/search/multi?query=${query}`);
               
                setsearches(data.results)

              }  
                 catch(error) {
                  console.log("Error:" , error);  
                }
           }; 
      
       useEffect(() =>{
      
         Getsearch();
      
      }, [query]); 
      

  return (
    <div className = 'w-[80%] h-[10vh] relative flex mx-auto items-center'>
     
      <i className="text-zinc-400 text-3xl ri-search-line mt-2"></i>
      
      <input 
          
          onChange={(e) => setquery(e.target.value)}
          value = {query} 
          className = 'w-[50%] mr-2 p-5 outline-none border-none text-zinc-400 rounded text-xl' 
          type ="text" 
          placeholder = "search anything"  
      />   
        
        {query.length > 0 && ( 

           <i onClick ={() => setquery("")}
            class=" mt-2 text-zinc-400 text-3xl ri-close-line right-0"></i> 
        )} 
      

      <div className='z-[100] absolute w-[50%] max-h-[50vh] bg-zinc-200 top-[100%] left-[5%] overflow-auto rounded'>
            
          {searches.map((s,i) =>(

              <Link to={`/${s.media_type}/details/${s.id}`}

                key={i}
                
              className='hover:text-black hover:bg-zinc-300 duration-300 font-semibold text-zinc-600 w-[100%] p-10 flex justify-start items-center border-b-2 border-zinc-100'> 
           <img 
                 className='w-[10vh] h-[10vh] object-cover rounded mr-5 shadow-lg'
                src={
                      s.backdrop_path || 
                       
                    s.profile_path ? `https://image.tmdb.org/t/p/original/${s.backdrop_path || s.profile_path

                }` : noimage 
              
               } 
               
                alt="" /> 

           <span>{s.name || s.title || s.original_name || s.original_title}</span>  

            </Link>  
        ))}
         
         </div>
      </div>   
  )
}

export default Topnav
