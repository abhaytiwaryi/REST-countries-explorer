import React from 'react'
import Card from './Card'
import Searchbar from './Searchbar'

const Content = () => {
  return (
    <div className='flex-1 overflow-y-auto scrollbar-none bg-gray-100'>
        <div className='w-full flex flex-col p-5 overflow-hidden gap-8'>
            <Searchbar />
            <Card />
            <Card />
            <Card />
        </div>
    </div>
  )
}

export default Content