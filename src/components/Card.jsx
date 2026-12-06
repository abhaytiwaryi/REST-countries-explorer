import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({country}) => {
  return (
    <Link to={`/country/${country.names.common}`} className='block'>
        <div className='h-full w-full  rounded-lg overflow-hidden bg-white shadow border border-gray-200 flex flex-col flex-cols-1 sm:grid-cols-2 lg:grid-cols-3 hover:scale-102 duration-300 ease-in-out hover:shadow-lg transition-transform cursor-pointer'>
            <img 
            className='h-60 w-full object-cover' 
            src={country.flag.url_png || null}
            alt={country.flag?.description ||  `${country.names.common} flag`}
            />

            <div className='flex flex-col justify-between gap-2 p-3'>
                <div>
                    <span className='font-bold text-2xl'>{country.names.common}</span>
                </div>

                <div>
                    <p>
                        <span className='font-medium'>Population:</span> {' '}
                        {country.population?.toLocaleString()}
                    </p>
                    <p>
                        <span className='font-medium'>Region:</span> {country.region}
                    </p>
                    <p>
                        <span className='font-medium'>Capital:</span> {' '} {country.capitals?.[0]?.name || 'N/A'}
                    </p>
                </div>
            </div>

        </div>
    </Link>
  )
}

export default Card