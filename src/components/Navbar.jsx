import React from 'react'

const Navbar = () => {
  return (
    <div className='h-15 flex items-center justify-between px-30 mt-4'>
        <div className="logo">
            <h2 className='text-2xl font-bold'>RAWBLOX</h2>
        </div>
        <div className='flex gap-6 text-[18px] font-semibold'>
            <a href="#">SHOP</a>
            <a href="#">COLLECTIONS</a>
            <a href="#">MEN</a>
            <a href="#">WOMEN</a>
            <a href="#">OUR STORY</a>
            <a href="#">CONTACT</a>
        </div>
    </div>
  )
}

export default Navbar