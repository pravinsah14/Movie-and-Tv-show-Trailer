export { removemovie } from '../reducers/reducers/actions/movieSlice'
import axios from 'axios'
import { loadmovie } from '../reducers/reducers/actions/movieSlice'


export const asyncloadmovie = (id) => async (dispatch , getState) => {
  try {
    const detail = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=2c9dc6c894aee4b2383072424f177370`);
    const externalid = await axios.get(`https://api.themoviedb.org/3/movie/${id}/external_ids?api_key=2c9dc6c894aee4b2383072424f177370`);
    const recommendations = await axios.get(`https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=2c9dc6c894aee4b2383072424f177370`);
    const similar = await axios.get(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=2c9dc6c894aee4b2383072424f177370`);
    const videos = await axios.get(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=2c9dc6c894aee4b2383072424f177370`);
    const translations = await axios.get(`https://api.themoviedb.org/3/movie/${id}/translations?api_key=2c9dc6c894aee4b2383072424f177370`);
    const watchproviders = await axios.get(`https://api.themoviedb.org/3/movie/${id}/watch/providers?api_key=2c9dc6c894aee4b2383072424f177370`);

    let theultimatedetails = {
      detail: detail.data,
      externalid: externalid.data,
      recommendations: recommendations.data.results, // ✅ Fix here
      similar: similar.data.results,                // ✅ Fix here
      translations: translations.data.translations.map((t) => t.english_name),
      videos: videos?.data?.results?.find((m) => m.type === "Trailer"),
      watchproviders: watchproviders.data.results,
    };

    dispatch(loadmovie(theultimatedetails));
  } catch (error) {
    console.log("Error:", error);
  }
}
