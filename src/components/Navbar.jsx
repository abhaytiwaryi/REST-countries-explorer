import React from 'react'
import {Globe, Moon} from 'lucide-react'

const Navbar = () => {
  return (
    <div className='h-[80px] w-full flex border-2 justify-between items-center p-5'>
        <div className='flex items-center gap-2'>
          <Globe size={35} color="#436bd9" strokeWidth={2} />
          <span className='text-2xl font-extrabold'>Where in the world?</span>
        </div>

        <div>
          <button className='flex gap-1'><Moon/>Dark mode</button>
        </div>

    </div>
  )
}

export default Navbar