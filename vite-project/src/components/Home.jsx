import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidenav from '../templates/Sidenav';
import Topnav from '../templates/Topnav';
import Header from '../templates/Header';
import HorizontalCards from '../templates/HorizontalCards';
import Dropdown from '../templates/Dropdown';
import Loading from './Loading';

function Home() {
    document.title = "Major project | Homepage";

    const [wallpaper, setWallpaper] = useState(null);
    const [trending , settrending]  = useState(null);
    const [category , setcategory] =  useState("all");

    const GetHeaderWallpaper = async () => {
        try {
            const { data } = await axios.get('https://api.themoviedb.org/3/trending/all/day', {
                params: {
                    api_key: '2c9dc6c894aee4b2383072424f177370', 
                },
            });


            if (data.results.length === 0) {
                console.log('No trending data available');
                return;
            }

            let randomIndex = Math.floor(Math.random() * data.results.length);
            let randomData = data.results[randomIndex];

            // console.log('Selected wallpaper:', randomData);

            setWallpaper(randomData);

        } catch (error) {
            console.log("Error:", error);
        }
    };


          // trending of all in weeks or day like that .......


     const GetTrending = async () => {
        try {
            const { data } = await axios.get(`https://api.themoviedb.org/3/trending/${category}/day`, {
                params: {
                    api_key: '2c9dc6c894aee4b2383072424f177370', 
                },
            });


            if (data.results.length === 0) {
                console.log('No trending data available');
                return;
            }

            settrending(data.results); 

        } catch (error) {
            console.log("Error:", error);
        }
    };


    useEffect(() => {
         GetTrending();
     !wallpaper && GetHeaderWallpaper();

    }, [category]);

console.log(trending);

    return wallpaper && trending ? (
        <>
            <Sidenav />
            <div className='w-[80%] h-full overflow-auto overflow-x-hidden'>
                <Topnav />
                <Header data={wallpaper} />

                    <div className='flex justify-between p-5'>
                         <h1 className='text-3xl font-semibold text-zinc-400'>Trending</h1>
                          
                        <Dropdown title="Filter" options={['tv','movie','all']}
                          
                          func ={(e) => setcategory(e.target.value)} 

                        />
               
                         </div>

                <HorizontalCards data={trending} />

            </div>
        </>
    ) : (

       <Loading />
    );  
};

export default Home;
