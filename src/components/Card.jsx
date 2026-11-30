import React from 'react'

const Card = () => {
  return (
    <div className='h-[400px] w-[400px] rounded-lg overflow-hidden bg-white'>
        <img className='h-[220px] w-full' src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Flag_of_India.svg/3840px-Flag_of_India.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="India-flag" />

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
  )
}

export default Card