import React from 'react'
import { useParams  } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { roomsDummyData } from '../assets/assets'
import { assets } from '../assets/assets'


const RoomsDetail = () => {

  const { id } = useParams()
  const [rooms ,setRooms] =useState(null)
  const [mainImage , setMainImage] = useState(null)

  useEffect(()=>{
const rooms= roomsDummyData.find((room) => room._id === id)
rooms && setRooms(rooms)
rooms && setMainImage(rooms.images[0])



  },[id])
  return rooms && (
    <div className='flex flex-col mt-[100px] md:mt-[130px] md:ml-[130px] md:mr-[130px] ml-5 mr-5   gap-10 justify-between '>
        <div>
            <div className='flex items-center gap-2'>
      <h1 className='text-2xl font-bold'> {rooms.hotel.name}</h1>
      <span className=' text-[15px] text-gray-500'>({rooms.roomType})</span>
            <span className='p-2 text-white text-[14px] font-bold rounded-full bg-orange-500'>20% off</span>

      </div>
     < div className='flex items-center mb-3  mt-3'>
       <span><img src={assets.starIconFilled} alt="" /></span>
           <span><img src={assets.starIconFilled} alt="" /></span>
           <span><img src={assets.starIconFilled} alt="" /></span>
           <span><img src={assets.starIconFilled} alt="" /></span>
           <span><img src={assets.starIconFilled} alt="" /></span>
          <span className='font-bold ml-3'>200+ reviews</span>
      </div>
<div className='flex items-center gap-1'>
    <img src={assets.locationIcon} alt="" />
<p className='text-gray-600'>{rooms.hotel.address}</p></div>
</div>
<div className='flex items-center md:flex-row flex-col'>
<div className='md:w-[620px]'>
      <img className='rounded-2xl' src={mainImage} alt="" />
</div>
<div className='md:w-[630px] grid grid-cols-2 gap-2 ml-5 mt-5 md:mt-0 md:grid'>
<img onClick={()=>setMainImage(rooms.images[1])} className={`rounded-2xl ${mainImage === rooms.images[1] && "border-2 border-orange-500"} cursor-pointer`} src={rooms.images[1]} alt="" />
<img onClick={()=>setMainImage(rooms.images[2])} className={`rounded-2xl ${mainImage === rooms.images[2] && "border-2 border-orange-500"} cursor-pointer`} src={rooms.images[2]} alt="" />
<img onClick={()=>setMainImage(rooms.images[3])} className={`rounded-2xl ${mainImage === rooms.images[3] && "border-2 border-orange-500"} cursor-pointer`} src={rooms.images[3]} alt="" />
<img onClick={()=>setMainImage(rooms.images[0])} className={`rounded-2xl ${mainImage === rooms.images[0] && "border-2 border-orange-500"} cursor-pointer`} src={rooms.images[0]} alt="" />
</div>
</div>


<div className='flex  flex-col md:flex-row  justify-between'>
  <div>
<h1 className='text-3xl'> Experience Luxury Like Never Before</h1>
<div className='flex gap-4 mt-4'>
    {rooms.amenities.map((amenity , idx) =>(
        <h3 className='py-2 px-3 text-[10px] bg-gray-200 rounded-2xl' key={idx}>{amenity}</h3>
    ))}
 
     </div>
</div>
<h2 className='text-2xl font-bold mt-4 '>${rooms.pricePerNight} <span className='font-light text-gray-400'>/night</span></h2>


</div>

 <form className='mt-4 bg-white shadow-xl w-fit mb-10 text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto  '>

            <div>
                <div className='flex items-center gap-2'>
                    <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                    </svg>
                    <label htmlFor="destinationInput">Destination</label>
                </div>
                <input list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" placeholder="Type here" required />
                <datalist id="destinations">
<option value="london"></option>
<option value="New York"></option>
<option value="Dubai"></option>
<option value="Singapore"></option>

                </datalist>
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                    </svg>
                    <label htmlFor="checkIn">Check in</label>
                </div>
                <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                    </svg>
                    <label htmlFor="checkOut">Check out</label>
                </div>
                <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                <label htmlFor="guests">Guests</label>
                <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
            </div>

            <button className='w-[300px] flex items-center justify-center gap-1 rounded-md bg-blue-600 py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
                 
                <span className='text-[20px]'>Check Availability  </span>
            </button>
        </form>


<div className='mb-10'>
<div className='flex items-center gap-3'>
    <img src={assets.homeIcon} alt="" />
    <div>
        <h1>Clean & Safe Stay
</h1>
<p className='text-gray-400'> A well-maintained and hygienic space just for you.

  </p>
    </div>
</div>
<div className='flex items-center gap-3 mt-4'>
    <img src={assets.badgeIcon} alt="" />
    <div>
        <h1>Clean & Safe Stay
</h1>
<p className='text-gray-400'> A well-maintained and hygienic space just for you.

  </p>
    </div>
</div>
<div className='flex items-center gap-3 mt-4'>
    <img src={assets.locationFilledIcon} alt="" />
    <div>
        <h1>Clean & Safe Stay
</h1>
<p className='text-gray-400'> A well-maintained and hygienic space just for you.

  </p>
    </div>
</div>
<div className='flex items-center gap-3 mt-4'>
    <img src={assets.heartIcon} alt="" />
    <div>
        <h1>Clean & Safe Stay
</h1>
<p className='text-gray-400'> A well-maintained and hygienic space just for you.

  </p>
    </div>
</div>


</div>
<hr className='md:w-[750px] text-gray-300' />
<p className='md:w-[750px] text-gray-600  mb-10 leading-7'>
Guests will be allocated on the ground floor according to availability. You get a comfortable Two bedroom apartment has a true city feeling. The price quoted is for two guest, at the guest slot please mark the number of guests to get the exact price for groups. The Guests will be allocated ground floor according to availability. You get the comfortable two bedroom apartment that has a true city feeling.

</p>
<hr className='md:w-[750px] text-gray-300'/>
    </div>
  )
}

export default RoomsDetail