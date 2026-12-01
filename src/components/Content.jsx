import React from 'react'
import Card from './Card'

const Content = () => {
  return (
    <div className='flex-1 overflow-y-auto bg-gray-100'>
        <div className='w-full flex flex-col p-5 overflow-hidden gap-8'>
            <Card />
            <Card />
            <Card />
        </div>
    </div>
  )
}

export default Content