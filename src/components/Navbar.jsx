import React from 'react'
import {Globe, Moon, Sun} from 'lucide-react'

const Navbar = ({mode, setMode}) => {
  const toggleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
  }
  return (
    <div className='h-20 w-full flex justify-between items-center p-5'>
        <div className='flex items-center gap-2'>
          <Globe size={35} color="#436bd9" strokeWidth={2} />
          <span className='text-2xl font-extrabold'>Where in the world?</span>
        </div>

        <div>
          <button className='text-xs flex items-center justify-center border border-gray-200 shadow-xs px-1 py-1 gap-1 sm:py-3 sm:px-2 sm:text-sm cursor-pointer rounded-lg' onClick={toggleMode}>
            {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {mode === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
        </div>

    </div>
  )
}

export default Navbar