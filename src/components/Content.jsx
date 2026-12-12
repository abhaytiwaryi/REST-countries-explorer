import React from 'react'
import Card from './Card'
import Searchbar from './Searchbar'
import { useState, useEffect } from 'react'

const Content = () => {
  const [countries, setCountries] = useState([])
  const [Loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("")

  useEffect( () => {
    const fetchCountries = async () => {
      try {
        const res = await fetch('https://api.restcountries.com/countries/v5',
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_REST_COUNTRIES_KEY}`
            },
          }
        )
        const data = await res.json()
        if(!res.ok) {
          console.error('403 Details', data)
          return
        }
        setCountries(Array.isArray(data.data?.objects) ? data.data.objects : [])
      } catch(error) {
        console.error('error fetching countries:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCountries()
  },[])

  const filteredCountries = countries.filter((country) => {
    const query = searchQuery.toLowerCase()

    const matchesSearch =
      country.names?.common?.toLowerCase().includes(query) ||
      country.capitals?.[0]?.name?.toLowerCase().includes(query)

    const matchesRegion =
      selectedRegion === '' || country.region === selectedRegion

    return matchesSearch && matchesRegion
  })

  return (
    <div className='flex-1 overflow-y-auto scrollbar-none bg-gray-100'>
      <div className='w-full flex flex-col p-5 gap-8'>
            
            <Searchbar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedRegion={selectedRegion}
              setSelectedRegion={setSelectedRegion}
            />
            {Loading ? (
              <p className='text-center text-gray-600 font-medium'>Ruko Zara Sabar Karo... Loading Countries...</p>
            ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
              {filteredCountries.map((country) => (
              <Card key={country.codes.alpha_3} country={country} />
               ))}
            </div>
            )}

      </div>
    </div>
  )
}

export default Content