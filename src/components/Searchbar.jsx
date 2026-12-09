import React from 'react'
import { Search } from 'lucide-react'

const Searchbar = ({searchQuery, setSearchQuery, selectedRegion, setSelectedRegion}) => {
  return (
    <div className='w-full flex flex-col gap-3 sm:flex-row sm:justify-between items-center justify-between bg-gray-100'>
        <div className='max-w-80 flex outline-none shadow-xs bg-white px-3 py-3 rounded-lg border border-gray-200'>
            <Search className='text-gray-400'/>
            <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search for a country or capital...'
            className='w-100 outline-none'
            />
        </div>

        <div className='relative w-48'>
          <select 
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className='w-full outline-none appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 shadow-xs cursor-pointer'>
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