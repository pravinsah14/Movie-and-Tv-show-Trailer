import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Trending from "./components/Trending";
import Popular from './components/Popular';
import Movie from './components/Movie';
import Tvshows from './components/Tvshows';
import People from './components/People';
import Account from './components/Account'; 
import Contact from './components/Contact';
import Moviedetails from './components/Moviedetails';
import TvDetails from './components/TvDetails';
import PersonDetails from './components/PersonDetails';
import Trailer from './templates/Trailer';
import Notfound from './components/NotFound';

function App() {
  return (
    <div className='bg-[#1F1E24] w-screen h-screen flex'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/trending' element={<Trending />} /> 
        <Route path='/popular' element={<Popular />} />
        <Route path='/movie' element={<Movie />} />

        <Route path="/movie/details/:id" element={<Moviedetails />} >
        
        <Route 
        
        path="/movie/details/:id/trailer" 
        
        element={<Trailer />} /> 
        
        </Route>  

        <Route path='/tv' element={<Tvshows />} />

        <Route path="/tv/details/:id" element={<TvDetails />} > 
             <Route 
               path="/tv/details/:id/trailer" 
               element={<Trailer />} /> 
        
        </Route> 
         
        <Route path='/person' element={<People />} /> 
        <Route path="/person/details/:id" element={<PersonDetails />} />  
        <Route path='/account' element={<Account />} />
        <Route path='/contact-us' element={<Contact />} />
        <Route path='*' element={<Notfound />}></Route>
      </Routes>

    </div>
  )
}

export default App
