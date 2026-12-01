import React from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'
import Searchbar from './components/Searchbar'

const App = () => {
  return (
    <div className='h-screen w-full flex flex-col overflow-hidden'>
      <Navbar />
      <Searchbar />
      <Content />
    </div>
  )
}

export default App