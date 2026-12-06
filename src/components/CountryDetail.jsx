import React, { use } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useState, useEffect } from 'react'

const CountryDetail = () => {
  const { name } = useParams()

  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect( () => {
    const fetchCountryDetails = async () => {
        setLoading(true)
        try {
            const res = await fetch(
                'https://api.restcountries.com/countries/v5?name=${encodeURIComponent(name)}',
                {
                    headers: {
                        Authorization: `Bearer ${import.meta.env.VITE_REST_COUNTRIES_KEY}`,
                    },
                }
            )

            const data = await res.json()
            console.log("Detail API Response:", data);

            if (!res.ok) {
                console.error('Detail API Error:', data)
                return
            }
            
            const list = Array.isArray(data.data?.objects) ? data.data.objects : []
            const exactMatch = 
                list.find(
                    (item) => item.names?.common?.toLowerCase() === name.toLowerCase()
                ) || list[0] || null

                setCountry(exactMatch)
        } catch (error) {
            console.error('error fetching country detail:', error)
        } finally {
            setLoading(false)
        }
    }
    fetchCountryDetails()
  },[name] )

  if (loading) {
     return <div className='p-10 text-center text-gray-600'>Loading country details...</div>
    }

    const nativeNameObj = country.names?.native
        ? Object.values(country.names.native)[0]
        : null
    const nativeName = nativeNameObj?.common || nativeNameObj?.official || country.names?.common

    const currencies = country.currencies?.length
        ? country.currencies.map((c) => `${c.name} (${c.symbol})`).join(', ')
        : 'N/A'

    const languages = country.languages?.length
        ? country.languages.map((l) => l.name || l.bcp47).join(', ')
        : 'N/A'

    if (!country) {
        return <div className='p-10 text-center text-gray-600'>Country not found.</div>
    }

  return (
    <div className='flex-1 min-h-0 overflow-y-auto bg-[#fafafa] px-6 sm:px-14 lg:px-20 py-8 sm:py-12'>
      <div className='max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14'>
        
        {/* Top Bar: Back Button + Optional Route Pill */}
        <div className='flex items-center justify-between'>
          <Link
            to="/"
            className='inline-flex items-center gap-2.5 bg-white text-gray-700 hover:text-gray-950 border border-gray-200/80 shadow-sm hover:shadow px-6 py-2 rounded-md text-sm font-medium transition-all'
          >
            <ArrowLeft size={16} />
            Back
          </Link>

          <span className='hidden sm:inline-block text-xs font-medium text-slate-500 bg-slate-200/70 px-3.5 py-1.5 rounded-full'>
            Route: /country/{name}
          </span>
        </div>

        {/* Main 50/50 Grid: Flag on Left, Details on Right */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center'>
          
          {/* Left Column: Flag */}
          <div className='w-full'>
            <img
              className='w-full aspect-[4/3] object-cover rounded-lg shadow-lg border border-gray-100'
              src={country.flag?.url_png || null}
              alt={country.flag?.description || `${country.names?.common} Flag`}
            />
          </div>

          {/* Right Column: Info & Borders */}
          <div className='flex flex-col gap-7'>
            <h1 className='font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight'>
              {country.names?.common}
            </h1>

            {/* Two Info Sub-Columns */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-[15px]'>
              <div className='flex flex-col gap-2.5'>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Native Name: </span>
                  {nativeName}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Population: </span>
                  {country.population?.toLocaleString()}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Region: </span>
                  {country.region || 'N/A'}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Sub Region: </span>
                  {country.subregion || N/A}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Capital: </span>
                  {country.capitals?.[0]?.name || 'N/A'}
                </p>
              </div>

              <div className='flex flex-col gap-2.5'>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Top Level Domain: </span>
                  {country.tlds?.join(', ') || 'N/A'}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Currencies: </span>
                  {currencies}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Languages: </span>
                  {languages}
                </p>
              </div>
            </div>

            {/* Border Countries */}
            <div className='flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2'>
              <span className='font-semibold text-sm text-gray-900 shrink-0'>
                Border Countries:
              </span>
              <div className='flex flex-wrap gap-2.5'>
                <div className='flex flex-wrap gap-2.5'>
              {country.borders?.length ? (
                country.borders.map((border) => (
                  <Link
                    key={border}
                    to={`/country/${border}`}
                    className='px-5 py-1.5 text-xs sm:text-sm bg-white text-gray-600 hover:text-gray-900 border border-gray-200/90 rounded shadow-xs hover:shadow transition-all'
                  >
                    {border}
                  </Link>
                ))
              ) : (
                <span className='text-sm text-gray-500'>None</span>
              )}
            </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default CountryDetail