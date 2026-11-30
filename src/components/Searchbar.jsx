import React from 'react'
import { Search } from 'lucide-react'

const Searchbar = () => {
  return (
    <div className='h-20 flex items-center p-5 justify-between bg-gray-100'>
        <div className='flex gap-2 outline-none shadow-xs bg-white px-3 py-3 rounded-lg border border-gray-200'>
            <Search />
            <input 
            type="text" 
            placeholder='Search for a country or capital...'
            className='w-100'
            />
        </div>

        <div className='relative w-48'>
          <select className='outline-none appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 pr-10 shadow-xs cursor-pointer'>
            <option value="">Filter by Region</option>
            <option value="Asia">Asia</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Oceania">Oceania</option>
          </select>
        </div>

    </div>
  )
}

export default Searchbar