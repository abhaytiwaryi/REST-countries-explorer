import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'
import Searchbar from './components/Searchbar'
import { Routes, Route } from 'react-router-dom'
import CountryDetail from './components/CountryDetail'


const App = () => {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect( () => {
    if(mode === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', mode)
  },[mode] )

  return (
    <div className='h-screen w-full flex flex-col overflow-hidden'>
      <Navbar mode={mode} setMode={setMode}/>
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/country/:name" element={<CountryDetail />} />
      </Routes>
    </div>
  )
}

export default App