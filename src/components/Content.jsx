import React from 'react'
import Card from './Card'

const Content = () => {
  return (
    <div className='flex-1 flex bg-gray-100'>
        <div className='flex p-5 gap-8'>
            <Card />
            <Card />
        </div>
    </div>
  )
}

export default Content