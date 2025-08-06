import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { asyncloadtv, removetv } from '../store/actions/tvActions';
import HorizontalCards from '../templates/HorizontalCards'
import Loading from '../components/Loading'; 
import { Outlet } from 'react-router-dom';

const TvDetails = () => {

      const {pathname} = useLocation();
      const navigate = useNavigate();
      const { id } = useParams();
      const dispatch = useDispatch();
      const { info } = useSelector((state) => state.tv);
    
      const region = "CA"; 
    
      useEffect(() => {
        dispatch(asyncloadtv(id));
    
        return () => {
          dispatch(removetv());
        };
      }, [dispatch, id]);
    
      if (!info || !info.detail) {
        return <Loading />;
      }
    
      const imagePath = info.detail.backdrop_path;
      const imageUrl = `https://image.tmdb.org/t/p/original${imagePath}`;


   return (

    <div
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.7), rgba(0,0,0,.9)), url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}

      className='relative h-[212vh] w-screen px-[10%]'
    >    


         {/* { Part 1 nagivation} */} 

      <nav className='h-[10vh] w-full text-zinc-300 flex item-center gap-10 text-xl mt-5'>

        <Link
          onClick={() => navigate(-1)}
          className='hover:text-[#6556CD] ri-arrow-left-line'
        >

        </Link>

        <a target='_blank' href={info.detail.homepage}>

          <i className='ri-external-link-fill'></i>
        </a>

        <a target='_blank' href={`https://www.wikidata.org/wiki/${info?.externalid?.wikidata_id}/`}>

          <i className='ri-earth-fill'></i>

        </a>

        <a
       target="_blank"
        href={`https://www.imdb.com/title/${info?.externalid?.imdb_id}/`}
        rel="noopener noreferrer"
           >
           imdb
       </a>

      </nav>

       {/* { Part 2 Poster and details } */}


         <div className=' absolute content ml-[25%] text-white mt-15'> 

           <h1 className='text-5xl font-black'>
               {info.detail.title || info.detail.name || info.detail.original_name || info.detail.original_title}

                <small className='text-2xl font-bold text-zinc-400'>

                  ({info.detail.first_air_date.split("-")[0]})

                  </small>

              </h1>
          
          <div className=' flex text-zinc-200 items-center gap-x-5 gap-y-20'>
         <span className='rounded-full bg-yellow-400 font-semibold text-white w-[5vh] h-[5vh] flex justify-center items-center'>
             
             {(info.detail.vote_average * 10).toFixed()} <sup>%</sup>

             </span> 
             <h1 className='w-[60px] font-semibold text-2xl leading-6 mt-4'>User score</h1>
             <h1>{info.detail.first_air_date}</h1>
             <h1>{info.detail.genres.map((g) => g.name).join(",")}</h1>
             <h1>{info.detail.runtime}min</h1>
            </div> 

            <h1 className='text-2xl font-semibold italic mt-4 text-zinc-200'>{info.detail.tagline}</h1>

               <h1 className='text-2xl mt-4'>Overviews</h1>
               <p>{info.detail.overview}</p>
              
              <h1 className='text-2xl mt-4'>Tv Translated</h1>
               <p className='mb-10'>{info.translations.join(" ")}</p>

              <Link className='p-5 rounded-lg bg-[#6556CD]' to ={`${pathname}/trailer`}>
              Play trailer
              <i className="text-xl mr-4 ri-play-fill"></i>
              </Link>

       </div>


       <div  className='w-full flex'>
         
          <div className="w-[45vh] text-white">

            <img
          className='shadow-[8px_17px_38px_2px_rgba(0,0,0,0.5)] h-[55vh] object-cover mt-10'
          src={`https://image.tmdb.org/t/p/original${
            info.detail.backdrop_path || info.detail.poster_path
          }`}

          alt=""

        /> 

  {/* Flatrate Providers */}
  {info.watchproviders?.[region]?.flatrate?.length > 0 && (
    <div>
      <h2 className="text-white font-semibold mb-2">Available on Platform</h2>
      <div className="flex gap-3">
        {info.watchproviders[region].flatrate.map((provider) => (
          provider.logo_path && (
            <img 
              key={provider.provider_id}
              src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
              alt={provider.provider_name}
              className="w-[5vh] h-[5vh] object-cover rounded-md"
            />
          )
        ))}
      </div>
    </div>
  )}

  {/* Rent Providers */}
  {info.watchproviders?.[region]?.rent?.length > 0 && (
    <div>
      <h2 className="text-white font-semibold mb-2">Available on rent</h2>
      <div className="flex gap-3">
        {info.watchproviders[region].rent.map((provider) => (
          provider.logo_path && (
            <img
              key={provider.provider_id}
              src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
              alt={provider.provider_name}
              className="w-[5vh] h-[5vh] object-cover rounded-md"
            />
          )
        ))}
      </div>
    </div>
  )}

  {/* Buy Providers */}
  {info.watchproviders?.[region]?.buy?.length > 0 && (
    <div>
      <h2 className="text-white font-semibold mb-2">Available on buy</h2>
      <div className="flex gap-3">
        {info.watchproviders[region].buy.map((provider) => (
          provider.logo_path && (
            <img
              key={provider.provider_id}
              src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
              alt={provider.provider_name}
              className="w-[5vh] h-[5vh] object-cover rounded-md"
            />
          )
        ))}
      </div>
    </div>
  )}


     </div>

       </div>
            
            {/* season of a series*/} 
           
           <hr className='mt-10 text-white mb-5 border-none h-[1px] bg-zinc-500' />
          <h1 className='text-3xl mt -10 font-blod text-white'> Seasons </h1> 

         <div className='w-[100%] flex overflow-y-hidden mb-5 p-5'>

              {info.detail.seasons.length > 0 ? info.detail.seasons.map((s,i) => (
                  <div className='w-[15vh] mr-[8%]'>

                    <img
                        className='shadow-[8px_17px_38px_2px_rgba(0,0,0,0.5)] min-w-[25vh] h-[30vh] object-cover'
                          src={`https://image.tmdb.org/t/p/original${
                        s.backdrop_path || s.poster_path || s.profile_path
                    }`}

           alt=""

           /> 

          <h1 className='text-2xl text-zinc-300 mt-3 font-semibold'>

          {s.title || s.name || s.original_name || s.original_title}

           </h1> 

         </div>

              )) : <h1 className='text-3xl text-white text-center font-black mt-5'>Nothing to show </h1>}

            </div>

             
              {/* Recommandation and similar */}

           <hr className='mt-10 text-white mb-5 border-none h-[1px] bg-zinc-500' />
          <h1 className='text-3xl mt -10 font-blod text-white'>Recommantions & similar </h1>

          <HorizontalCards data  = 
          
          {info.recommendations.length > 0 ? info.recommendations : info.similar} 
          
          /> 

         <Outlet /> 

    </div>
  );
};

export default TvDetails
