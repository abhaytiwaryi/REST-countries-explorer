import React from 'react'
import Card from './Card'
import Searchbar from './Searchbar'

const Content = () => {
  return (
    <div className='flex-1 overflow-y-auto scrollbar-none bg-gray-100'>
      <div className='w-full flex flex-col p-5 gap-8'>
            
            <Searchbar />

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
              <Card />
              <Card />
              <Card />
              <Card />
            </div>

      </div>
    </div>
  )
}

export default Content