import React from 'react'
import Title from './Title'
import { testimonials } from '../src/assets/assets'
import { assets } from '../src/assets/assets'

const Guests = () => {
  return (
    <div className='bg-gray-50 pb-10 pl-[100px] pr-[100px]'>
<Title Title='What Our Guests Say'
subtitle="Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world."
items="center" />


<div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 '>

{testimonials.map((item,index)=>(

<div key={index} className='bg-white shadow-md p-6 m-6 rounded-lg flex flex-col  justify-center  space-y-4'>
<div className='flex items-center space-x-4'>
    <img src={item.image} alt=""  className='rounded-full w-12'/>
    <h1 className='font-bold'>{item.name}</h1>
</div>
<div className='flex items-center space-x-1'>
<img src={assets.starIconFilled} alt="" />
<img src={assets.starIconFilled} alt="" />
<img src={assets.starIconFilled} alt="" />
<img src={assets.starIconFilled} alt="" /></div>
 <p className='text-gray-600'>"{item.review}"</p>

</div>


))}



</div>


    </div>
  )
}

export default Guests