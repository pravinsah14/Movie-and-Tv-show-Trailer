import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux';
import ReactPlayer from 'react-player'
import NotFound from '../components/NotFound';

const Trailer = () => {
    
     const navigate = useNavigate();

      const {pathname} = useLocation();

      const category = pathname.includes("movie") ? "movie" : "tv"

      const ytviedo = useSelector((state) => state[category].info.videos);

  return (
    <div className='bg-[rgba(0,0,0,.9)] absolute z-[100] top-0 left-0 w-screen h-screen flex items-center justify-center'>
              
               <Link
                    onClick={() => navigate(-1)}
                    className=' absolute hover:text-[#6556CD] ri-close-fill text-3xl text-white right-[5%] top-[5%]'
                  >
                  </Link>

         {ytviedo ?  (

            <ReactPlayer
                controls 
                height = {750}
                width = {1400}

            url = {`https://www.youtube.com/watch?v=${ytviedo.key}`} 
            /> 

         ) : (

            <NotFound />
         )}

        </div>

  )
  
} 

export default Trailer
