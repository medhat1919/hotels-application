import React from 'react'
import Title from './Title'
import { roomsDummyData } from '../src/assets/assets'
import Card from './Card'
const Featured = () => {
  return (
    <div className='bg-gray-50 pb-10'>
        
        <Title Title="Featured Destination" subtitle="Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences." items="center" />
        
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-12 pb-12'>
            {roomsDummyData.slice(0,4).map((item,index)=>(
                <Card key={item._id} item={item} index={index} />
            ))}
        </div>
<div className='flex justify-center items-center mb-10'>
        <button className=' py-2 px-4 border-2 hover:bg-gray-300 cursor-pointer border-gray-300 text-black font-bold'>View All Destinations</button>
        </div>
        
        
        
        
        
         </div>
         
        )
}

export default Featured