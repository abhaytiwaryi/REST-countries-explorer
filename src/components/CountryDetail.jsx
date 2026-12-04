import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'


const CountryDetail = () => {
    const {name} = useParams()

  return (
    <div className='flex-1 flex flex-col min-h-0 overflow-y-auto p-5 bg-gray-100 gap-5'>
        <Link className='flex w-20 rounded-lg border gap-2 items-center bg-white border-gray-200 shadow-xs px-2 py-1 text-xs sm:text-base' to="/"><ArrowLeft size={20}/>Back</Link>

        <div className='flex-1 flex flex-col gap-5 sm:flex-row sm:items-center'>
            <img className='rounded-lg sm:w-150' src="https://thumb.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/960px-Flag_of_India.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt="" />


            <div className='flex flex-col sm:flex-row justify-between gap-5'>
                
                <div className='flex flex-col gap-5'>
                    <h1 className='font-extrabold text-3xl'>India</h1>
                <p>
                    <span className='font-medium'>Native Name:</span> भारत (Bhārat)
                </p>
                <p>
                    <span className='font-medium'>Population:</span> 1,428,627,663
                </p>
                <p>
                    <span className='font-medium'>Region:</span> Asia
                </p>
                <p>
                    <span className='font-medium'>Sub Region:</span> Southern Asia
                </p>
                <p>
                    <span className='font-medium'>Capital:</span> New Delhi
                </p>
                </div>

                <div className='flex flex-col'>
                <p>
                    <span className='font-medium'>Top Level Domain:</span> .in
                </p>
                <p>
                    <span className='font-medium'>Currencies:</span> Indian rupee (₹)
                </p>
                <p>
                    <span className='font-medium'>Languages:</span> Hindi, English
                </p>
                </div>

                <div className='flex gap-3'>
                    <h1 className='font-medium'> Border Countries:</h1>
                    <button className='px-4 py-1.5 text-xs sm:text-sm rounded shadow-sm border transition-all bg-white border-slate-200 hover:bg-slate-50 text-slate-700'>Nepal</button>
                    <button className='px-4 py-1.5 text-xs sm:text-sm rounded shadow-sm border transition-all bg-white border-slate-200 hover:bg-slate-50 text-slate-700'>China</button>
                    <button className='px-4 py-1.5 text-xs sm:text-sm rounded shadow-sm border transition-all bg-white border-slate-200 hover:bg-slate-50 text-slate-700'>Bhutan</button>
                    <button className='px-4 py-1.5 text-xs sm:text-sm rounded shadow-sm border transition-all bg-white border-slate-200 hover:bg-slate-50 text-slate-700'>Bangladesh</button>
                </div>

            </div>

        </div>
    </div>
  )
}

export default CountryDetail