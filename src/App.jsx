import React from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'
import Searchbar from './components/Searchbar'
import { Routes, Route } from 'react-router-dom'
import CountryDetail from './components/CountryDetail'

const App = () => {
  return (
    <div className='h-screen w-full flex flex-col overflow-hidden'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/country/:name" element={<CountryDetail />} />
      </Routes>
    </div>
  )
}

export default App