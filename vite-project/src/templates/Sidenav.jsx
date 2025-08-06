import React, { useEffect } from 'react'
import  axios from './utils/axios'
import {Link} from 'react-router-dom'

function Sidenav() {

  return (

        <div className='w-[20%] h-full border-r-2 border-zinc-400 p-10'>

             <h1 className='text-2xl text-white font-bold'>
                
                <i className="text-[#6556CD] ri-tv-fill mr-2"></i>
                 <span className = 'text-2xl'>SCSDB</span>

                </h1> 

           <nav className='flex flex-col text-zinc-400 text-xl gap-2'> 

                <h1 className='text-white font-semibold text-xl mt-8 mb-5'>
                New Feeds
                 </h1>
                 
                 <Link to="/trending" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                 <i className="ri-fire-fill"></i> 
                  Treading
                 </Link>

                 <Link to="/popular" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                   <i className="mr-1 ri-bard-fill"></i>  
                   Popular
                 </Link>

                 <Link to="/movie" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                   <i className="mr-1 ri-film-fill"></i>  
                   Movies
                 </Link>

                 <Link to="/tv" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                  <i className="mr-1 ri-tv-2-fill"></i>  
                  Tv Show
                 </Link>

                 <Link to="/person" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                  <i className="mr-1 ri-group-fill"></i>
                   People
                 </Link>

                </nav>

             <hr className='text-white mt-4 border-none h-[1px] bg-zinc-400' /> 

              <nav className='flex flex-col text-zinc-400 text-xl gap-2'> 

                <h1 className='text-white font-semibold text-xl mt-8 mb-5'>
                  Website Information 
                 </h1>
                 
                 <Link to ="/account" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                <i className="mr-1 ri-information-fill"></i>
                  Account
                 </Link>

                 <Link  to="/contact us" className='hover:bg-[#6556CD] hover:text-white duration-300 rounded-lg p-4'>
                 <i className="mr-1 ri-phone-fill"></i>
                  Contact Us
                 </Link>

                </nav>

            </div>
    )
}

export default Sidenav
