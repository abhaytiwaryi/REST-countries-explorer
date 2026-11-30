import React from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'
import Searchbar from './components/Searchbar'

const App = () => {
  return (
    <div className='min-h-screen min-w-screen flex flex-col gap-5'>
      <Navbar />
      <Searchbar />
      <Content />
    </div>
  )
}

export default App