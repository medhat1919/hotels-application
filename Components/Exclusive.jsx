import React from 'react'
import Title from './Title'
import { assets } from '../src/assets/assets'
import { exclusiveOffers } from '../src/assets/assets'

const Exclusive = () => {
  return (
    <div>
<div className='flex justify-between items-center'>
<Title Title="Exclusive Offers" subtitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
items="left" />
<div className='flex items-center mr-[100px] space-x-3 cursor-pointer'>
<p className='font-bold text-xl'>View All Offers </p>
<img className='hover:translate-x-1' src={assets.arrowIcon} alt="" />
</div>
</div>


<div className='px-6 md:px-12 lg:px-24 py-6 md:py-12 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>

    {exclusiveOffers.map((item,index)=>(

        <div key={index} className='relative flex items-start gap-6 flex-col justify-between bg-cover bg-center
        h-[200px] md:h-[200px] lg:h-[300px] mb-6 p-6 md:p-12 text-white rounded-2xl'
         style={{backgroundImage:`url(${item.image})`}}>
            <p className='hidden lg:block absolute font-bold top-3  left-11 text-[13px] py-2 px-3 rounded-full bg-white text-black'>{item.priceOff}% Off</p>
<div className='mt-2'>
            <h1 className=' font-bold text-xl'>{item.title}</h1>
            <p className='font-medium '>{item.description}</p>
            <p className='text-[13px] text-gray-400 mt-5'>{item.expiryDate}</p>

            </div>
<div className='flex justify-between items-center space-x-2 mb-5'>
    <p className='font-bold '>View Offers</p>
    <img className='cursor-pointer invert hover:translate-x-1' src={assets.arrowIcon} alt="" />
</div>

 </div>
    ))}
 


 

</div>





    </div>
  )
}

export default Exclusive