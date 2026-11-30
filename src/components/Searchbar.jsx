import React from 'react'

const Searchbar = () => {
  return (
    <div className='h-20 flex border-2'>
        <div className=''>
            <input 
            type="text" 
            placeholder='Search for a country or capital...'
            className=''
            />
        </div>
    </div>
  )
}

export default Searchbar