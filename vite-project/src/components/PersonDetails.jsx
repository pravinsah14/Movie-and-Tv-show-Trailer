import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { asyncloadperson, removeperson } from '../store/actions/personActions';
import HorizontalCards from '../templates/HorizontalCards'
import Loading from '../components/Loading'; 
import Dropdown from '../templates/Dropdown'
import { Outlet } from 'react-router-dom';

const PersonDetails = () => {
    
  const {pathname} = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const dispatch = useDispatch();
    const { info } = useSelector((state) => state.person);
    const [categroy , setcategory] = useState("movie");
  
    const region = "CA"; 
  
    useEffect(() => {
      dispatch(asyncloadperson(id));
  
      return () => {
        dispatch(removeperson());
      };
    }, [dispatch, id]);
  
    if (!info || !info.detail) {
      return <Loading />;
    }
  
    const imagePath = info.detail.backdrop_path;
    const imageUrl = `https://image.tmdb.org/t/p/original${imagePath}`;
  

  return info ? (
    <div className='px-[15%] w-screen bg-[#1F1E24] h-[175vh]'>
           
           {/* part 1 navigation */}

        <nav className='h-[10vh] w-full text-zinc-300 flex item-center gap-10 text-xl mt-5'>
      
              <Link
                onClick={() => navigate(-1)}
                className='hover:text-[#6556CD] ri-arrow-left-line'
              >
      
              </Link>

         </nav>

           <div className='w-full flex'>

             {/* part 2 left poster and details */}
              
              <div className='w-[25%]'>
                
                   <img
                      className='shadow-[8px_17px_38px_2px_rgba(0,0,0,0.5)] h-[45vh] object-cover mt-10'
                     src={`https://image.tmdb.org/t/p/original${
                     info.detail.profile_path 
              }`}

             alt=""
             /> 

             <hr className='mt-10 text-white mb-5 border-none h-[1px] bg-zinc-500' />
                
                {/* social media links */}

              <div className='text-2xl text-white gap-x-10'>
      
              <a target='_blank' href={`https://www.wikidata.org/wiki/${info?.externalid?.wikidata_id}/`}>
      
                <i className='ri-earth-fill'></i>
      
              </a>

              <a target='_blank' href={`https://www.facebook.com/${info?.externalid?.facebook_id}/`}>
      
                <i className='ri-facebook-circle-fill'></i>
      
              </a>

                 <a target='_blank' href={`https://www.instagram.com/${info?.externalid?.instagram_id}/`}>
      
                <i className='ri-instagram-fill'></i> 
      
              </a>

                 <a target='_blank' href={`https://twitter.com/${info?.externalid?.twitter_id}/`}>
      
                <i className='ri-twitter-x-fill'></i> 
      
              </a>

              </div>

              {/* personal information  */} 

              <h1 className ='text-2xl text-zinc-400 font-semibold my-4'>Person details</h1>

               <h1 className ='text-lg text-zinc-400 font-semibold'>Know for </h1>
               <h1 className ='text-zinc-400'>{info.detail.known_for_department}</h1>


                <h1 className ='text-lg text-zinc-400 font-semibold mt-3'>Gender</h1>
               <h1 className ='text-zinc-400'>{info.detail.gender === 2 ? "Male" : "Female"}</h1>

               <h1 className ='text-lg text-zinc-400 font-semibold mt-3'>Birthday</h1>
               <h1 className ='text-zinc-400'>{info.detail.birthday}</h1>

                  <h1 className ='text-lg text-zinc-400 font-semibold mt-3'>Deathday</h1>
               <h1 className ='text-zinc-400'>{info.detail.deathday ? 
                   info.detail.deathday : "Still Alive" }</h1>

                <h1 className ='text-lg text-zinc-400 font-semibold mt-3'>Place of birth</h1>
               <h1 className ='text-zinc-400'>{info.detail.place_of_birth}</h1>

               <h1 className ='text-lg text-zinc-400 font-semibold mt-3'>Also Known As</h1>
               <h1 className ='text-zinc-400'>{info.detail.also_known_as.join(",")}</h1>

              </div>


              {/* part 3 right details and information */}

              <div className='w-[80%] ml-[5%]'>
               
              <h1 className ='text-5xl text-zinc-400 font-black my-4'>
                
                {info.detail.name}
                
                </h1>

               <h1 className ='text-2xl text-zinc-400 font-semibold mt-3'>
                
                Biography
                
                </h1>

                <p className='text-zinc-400 mt-3'>{info.detail.biography}</p> 

                 <h1 className ='text-2xl text-zinc-400 font-semibold mt-3'>
                
                Summary
                </h1>

                <HorizontalCards data={info.combinedCredits.cast} /> 

                <div className='w-full flex justify-between'>
                  
                    <h1 className ='text-xl text-zinc-400 font-semibold mt-3'>
                   Acting 
              
                </h1>

                <Dropdown 
                
                title='Catgory' 
                options={["tv","movie"]} 
                func={(e) => setcategory(e.target.value)} 
                /> 

                </div>
             
             <div className='list-disc text-zinc-400 w-full h-[50vh] p-5 mt-5 overflow-x-hidden overflow-y-auto shadow-2xl shadow-zinc-600 border-2 border-zinc-700'>
           
               {info[categroy + "credits"]?.cast?.map((c,i) => (
                  
                   <li className='hover:text-white duration-300 cursor-pointer'>

                  <Link className='flex flex-col'>

                    <span> {
                         c.name ||
                         c.name ||
                         c.original_name ||
                         c.original.title
                      }
                    
                    </span>

                    <span className='block'>Character Name</span>
                  
                  </Link>
                 </li>

               ))} 

                
             </div>


            </div>
           
           </div>
      
    </div>

  ) : <Loading />

}

export default PersonDetails
