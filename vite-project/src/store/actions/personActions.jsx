export { removeperson } from '../reducers/reducers/actions/personSlice'
import axios from 'axios'
import { loadperson } from '../reducers/reducers/actions/personSlice' 


export const asyncloadperson = (id) => async (dispatch , getState) => {
  try {
    const detail = await axios.get(`https://api.themoviedb.org/3/person/${id}?api_key=2c9dc6c894aee4b2383072424f177370`);
    const externalid = await axios.get(`https://api.themoviedb.org/3/person/${id}/external_ids?api_key=2c9dc6c894aee4b2383072424f177370`);
     const combinedCredits = await axios.get(`https://api.themoviedb.org/3/person/${id}/combined_credits?api_key=2c9dc6c894aee4b2383072424f177370`);
     const tvCredits  = await axios.get(`https://api.themoviedb.org/3/person/${id}/tv_credits?api_key=2c9dc6c894aee4b2383072424f177370`);
     const movieCredits = await axios.get(`https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=2c9dc6c894aee4b2383072424f177370`);


    let theultimatedetails = {

      detail: detail.data,
      externalid: externalid.data,  
      combinedCredits : combinedCredits.data,  
      tvCredits : tvCredits.data,
      movieCredits : movieCredits.data 
       
    };

    console.log(theultimatedetails);

    dispatch(loadperson(theultimatedetails));
  } catch (error) {
    console.log("Error:", error);
  }
}
