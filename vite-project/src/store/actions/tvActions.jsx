export { removetv } from '../reducers/reducers/actions/tvSlice'
import axios from 'axios'
import { loadtv } from '../reducers/reducers/actions/tvSlice'


export const asyncloadtv = (id) => async (dispatch , getState) => {
     try{
 const detail = await axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=2c9dc6c894aee4b2383072424f177370`);
const externalid = await axios.get(`https://api.themoviedb.org/3/tv/${id}/external_ids?api_key=2c9dc6c894aee4b2383072424f177370`);
const recommendations = await axios.get(`https://api.themoviedb.org/3/tv/${id}/recommendations?api_key=2c9dc6c894aee4b2383072424f177370`);
const similar = await axios.get(`https://api.themoviedb.org/3/tv/${id}/similar?api_key=2c9dc6c894aee4b2383072424f177370`);
const videos = await axios.get(`https://api.themoviedb.org/3/tv/${id}/videos?api_key=2c9dc6c894aee4b2383072424f177370`);
const translations = await axios.get(`https://api.themoviedb.org/3/tv/${id}/translations?api_key=2c9dc6c894aee4b2383072424f177370`);
const watchproviders = await axios.get(`https://api.themoviedb.org/3/tv/${id}/watch/providers?api_key=2c9dc6c894aee4b2383072424f177370`);


         let theultimatedetails = {
              detail :  detail.data,
              externalid : externalid .data,
              recommendations : recommendations.data.results,
              translations : translations.data.translations.map((t) => t.english_name),
              similar : similar.data.results,
              videos: videos?.data?.results?.find((m) => m.type === "Trailer"),
              watchproviders : watchproviders.data.results, 
         }
          
         console.log(theultimatedetails);

         dispatch(loadtv(theultimatedetails)); 
         
     }
     catch (error) {
        console.log("Error:", error);
     }
}