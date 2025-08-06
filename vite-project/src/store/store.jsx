import { configureStore } from '@reduxjs/toolkit'
import movieReducer from './reducers/reducers/actions/movieSlice'
import tvReducer from './reducers/reducers/actions/tvSlice'
import personReducer from './reducers/reducers/actions/personSlice'

export const store = configureStore({
  reducer: {
    movie : movieReducer,
    tv : tvReducer,
    person : personReducer,
  },
})
