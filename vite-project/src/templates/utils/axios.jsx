import axios from 'axios'

const instance = axios.create({
    baseURL: "https://api.themoviedb.org/3/",
    headers: {accept: 'application/json'},
     
    params: {
    api_key: '2c9dc6c894aee4b2383072424f177370'  
  }
})

export default instance;