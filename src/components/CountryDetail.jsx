import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const CountryDetail = () => {
  const { name } = useParams()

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
              src="https://thumb.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/960px-Flag_of_India.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
              alt="India Flag"
            />
          </div>

          {/* Right Column: Info & Borders */}
          <div className='flex flex-col gap-7'>
            <h1 className='font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight'>
              India
            </h1>

            {/* Two Info Sub-Columns */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-[15px]'>
              <div className='flex flex-col gap-2.5'>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Native Name: </span>
                  भारत (Bhārat)
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Population: </span>
                  1,428,627,663
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Region: </span>
                  Asia
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Sub Region: </span>
                  Southern Asia
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Capital: </span>
                  New Delhi
                </p>
              </div>

              <div className='flex flex-col gap-2.5'>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Top Level Domain: </span>
                  .in
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Currencies: </span>
                  Indian rupee (₹)
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-900'>Languages: </span>
                  Hindi, English
                </p>
              </div>
            </div>

            {/* Border Countries */}
            <div className='flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2'>
              <span className='font-semibold text-sm text-gray-900 shrink-0'>
                Border Countries:
              </span>
              <div className='flex flex-wrap gap-2.5'>
                {['Nepal', 'China', 'Bhutan', 'Bangladesh'].map((border) => (
                  <Link
                    key={border}
                    to={`/country/${border}`}
                    className='px-5 py-1.5 text-xs sm:text-sm bg-white text-gray-600 hover:text-gray-900 border border-gray-200/90 rounded shadow-xs hover:shadow transition-all'
                  >
                    {border}
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default CountryDetail