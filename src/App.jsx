import React from 'react'
import Navbar from './components/Navbar'
import Content from './components/Content'

const App = () => {
  return (
    <div className='min-h-screen min-w-screen flex flex-col'>
      <Navbar />
      <Content />
    </div>
  )
}

export default App