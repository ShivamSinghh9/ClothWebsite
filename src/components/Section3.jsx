import React from 'react'

const Section3 = (props) => {
  return (
    <div className='min-w-[22vw] py-2 px-2 flex flex-col gap-3 '>
      <img src={props.img} className='rounded-2xl object-cover h-[75vh] relative'/>
      <h2 className='text-2xl font-semibold'>{props.name}</h2>
      <p className='text-gray-600'>{props.desc}</p>
      <h3 className='text-xl font-medium'>${props.price}</h3>
    </div>
  )
}

export default Section3