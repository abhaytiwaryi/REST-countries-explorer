import React from 'react'
import { Link, useParams } from 'react-router-dom'


const CountryDetail = () => {
    const {name} = useParams()

  return (
    <div className='flex-1 min-h-0 overflow-y-auto p-5 bg-gray-100'>
        <Link to="/">Back</Link>
        <h1>{name}</h1>
    </div>
  )
}

export default CountryDetail