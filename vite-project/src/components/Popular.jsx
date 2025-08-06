import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Topnav from '../templates/Topnav'; 
import Dropdown from '../templates/Dropdown';
import Cards from '../templates/Cards';
import Loading from '../components/Loading';
import InfiniteScroll from 'react-infinite-scroll-component';

const Popular = () => {
             
          document.title = "SCSDB | Popular"
           
           const navigate = useNavigate();
     
         const [category, setcategory] = useState("movie");
         const [popular, setpopular] = useState("day");
         const [page, setpage] = useState(1);
         const [hasMore, sethasMore] = useState(true);



          const GetPopular = async () => {
            try {
                const { data } = await axios.get(`https://api.themoviedb.org/3/${category}/popular?page=${page}`, {
                    params: {
                        api_key: '2c9dc6c894aee4b2383072424f177370', 
                    },
                });
    
    
                if (data.results.length === 0) {
                    console.log('No trending data available');
                    return;
                }
    
                // settrending(data.results);  
                  if(data.results.length > 0){
                     setpopular((prevState) => [...prevState, ...data.results]);
                     setpage(page + 1);
                  }  
                  
                   else{
                      sethasMore(false);
                  }

                console.log(data);
    
            } catch (error) {
                console.log("Error:", error);
            }
        };
        
        // console.log(trending);

       const refreshHandler = () => {
              if(popular.length === 0){
                  GetPopular();
              }
              
              else{
                 setpage(1);
                 setpopular([]);
                 GetPopular();
              }
      }


        useEffect(() => {
         refreshHandler()
        },[category])



  return popular.length > 0 ? (

    <div className='w-screen h-screen'>

      <div className='px-[5%] w-screen flex items-center justify-between'>
         
           <h1 className='text-2xl font-semibold text-zinc-400'>

              <i 
                 onClick={() => navigate(-1)}
                 className="hover:text-[#6556CD] ri-arrow-left-line">
                  
                </i>{" "}

                Popular

             </h1>

             <div className='flex items-center w-[80%]'>

             <Topnav /> 

             <Dropdown title="category" options={["movie","tv"]} 
                 func={(e) => setcategory(e.target.value)} 
             /> 

             <div className='w-[2%]'></div>

        </div> 
      </div>
       
       <InfiniteScroll 
         
         dataLength={popular.length}
         next={GetPopular}
         hasMore={hasMore} 
        loader={<h1>Loading...</h1>}
     >  

        <Cards data={popular} title={category} />

       </InfiniteScroll> 

    </div>
  ) : (
     <Loading />
  )

}


export default Popular
