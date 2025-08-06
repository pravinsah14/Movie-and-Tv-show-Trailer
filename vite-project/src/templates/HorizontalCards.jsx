import React from 'react'
import { Link } from 'react-router-dom'
import noimage from '/noimage.avif'

function HorizontalCards({ data }) {
  // Ensure data is always an array
  const safeData = Array.isArray(data) ? data : data?.results || []

  return (
    <div className='w-full flex overflow-x-auto space-x-5 p-5 scrollbar-hide'>
      {safeData.length > 0 ? (
        safeData.map((d, i) => {
          // Skip rendering if no ID
          if (!d?.id) return null

          const imagePath = d.backdrop_path || d.poster_path
          const imageUrl = imagePath
            ? `https://image.tmdb.org/t/p/original${imagePath}`
            : noimage

          const title =
            d.title || d.name || d.original_name || d.original_title || 'No Title'

          return (
            <Link
              key={i}
              to={`/${d.media_type || 'movie'}/details/${d.id}`}
              className='min-w-[200px] h-[47vh] bg-zinc-900 rounded-lg overflow-hidden shadow-lg'
            >
              <img
                className='w-full h-[55%] object-cover'
                src={imageUrl}
                alt={title}
              />
              <div className='text-white p-3 h-[45%] overflow-y-auto'>
                <h1 className='text-md font-semibold line-clamp-2'>
                  {title}
                </h1>
                <p className='text-sm mt-1'>
                  {d.overview
                    ? `${d.overview.slice(0, 50)}...`
                    : 'No description'}
                  <span className='text-zinc-500'> more</span>
                </p>
              </div>
            </Link>
          )
        })
      ) : (
        <h1 className='text-3xl text-white text-center font-black mt-5'>
          Nothing to show
        </h1>
      )}
    </div>
  )
}

export default HorizontalCards
