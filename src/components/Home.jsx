import React from 'react'

const Home = () => {
  return (
    <div className=" h-[90vh] px-20 py-5">
        <div className="h-full bg-red-400 rounded-2xl relative overflow-hidden">
            <img src="https://wallpapercave.com/wp/wp12437040.jpg" className='h-full w-full object-cover ' />
        </div>
        <div className='absolute w-[28vw] bottom-50 left-30 text-amber-100 flex flex-col gap-4'>
            <h1 className='font-extrabold text-4xl'>COMMUNITY-DRIVEN CULTURE</h1>
            <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi culpa cupiditate maiores? Recusandae, illo nostrum.</p>
            <button className='py-2 px-5 w-fit bg-white text-black font-bold rounded-full cursor-pointer'>Shop Now</button>
        </div>
    </div>
  )
}

export default Home