import React from 'react'
import { assets } from '../src/assets/assets'
import { Link } from 'react-router-dom'

const Card = ({key,item}) => {
  return (
    <Link to={`/rooms/${item._id}`} onClick={scrollTo(0,0)} key={key} 
    className='bg-white rounded-lg shadow-md overflow-hidden flex flex-col gap-2 hover:shadow-xl transition-shadow duration-300'> 
<img src={item.images[0]} alt="item.name" className='object-center object-cover' />
<div className='flex justify-between mx-7'>
<h2 className='text-xl'>{item.hotel.name}</h2>
<span className='flex items-center gap-2'> <img src={assets.starIconFilled} alt="" /> 4.5</span></div>
<div className='flex items-center gap-2 mx-6 text-gray-600'>
    <img src={assets.locationFilledIcon} alt="" />
   <p>{item.hotel.address}</p>  
</div>

<div className='flex justify-between items-center mx-6 mb-4 mt-3 '>
    <h3>${item.pricePerNight} <span className='text-gray-600'> /night</span> </h3>
  <Link to={`/rooms/${item._id}`}>  <button className='px-3 py-2 border-2 hover:bg-gray-200 cursor-pointer border-gray-300 text-gray-600' >Book Now</button></Link>
</div>

    </Link>
  )
}

export default Card