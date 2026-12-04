import React from 'react'
import { Link } from 'react-router-dom'

const Card = () => {
  return (
    <Link to="/country/India" className='block'>
        <div className='max-h-100 max-w-100  rounded-lg overflow-hidden bg-white shadow border border-gray-200 flex flex-col flex-cols-1 sm:grid-cols-2 lg:grid-cols-3 hover:scale-102 duration-300 ease-in-out hover:shadow-lg transition-transform cursor-pointer'>
            <img 
            className='h-55 w-full object-cover' 
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Flag_of_India.svg/3840px-Flag_of_India.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="India-flag" />

            <div className='flex flex-col justify-between gap-2 p-3'>
                <div>
                    <span className='font-bold text-2xl'>India</span>
                </div>

                <div>
                    <p>
                        <span className='font-medium'>Population:</span> 1,435,567,987
                    </p>
                    <p>
                        <span className='font-medium'>Region:</span> Asia
                    </p>
                    <p>
                        <span className='font-medium'>Capital:</span> New Delhi
                    </p>
                </div>
            </div>

        </div>
    </Link>
  )
}

export default Card