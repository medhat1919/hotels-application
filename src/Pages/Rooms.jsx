import React from 'react'
import { assets, roomsDummyData } from '../assets/assets'
 import { Link } from 'react-router-dom'
const Rooms = () => {

    const [filter , setFilter] = React.useState(false)
    const [selectedTypes, setSelectedTypes] = React.useState([])
    const [selectedPriceRanges, setSelectedPriceRanges] = React.useState([])
    const [sortBy, setSortBy] = React.useState(null)
    const [onlyFreeWifi, setOnlyFreeWifi] = React.useState(false)

    // define price ranges used by the UI
    const priceRanges = [
        { id: '0-500', min: 0, max: 500, label: '$ 0 to 500' },
        { id: '500-1000', min: 500, max: 1000, label: '$ 500 to 1000' },
        { id: '1000-2000', min: 1000, max: 2000, label: '$ 1000 to 2000' },
        { id: '2000-3000', min: 2000, max: 3000, label: '$ 2000 to 3000' },
    ]

    const toggleType = (type) => {
        setSelectedTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type])
    }

    const togglePriceRange = (id) => {
        setSelectedPriceRanges(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id])
    }

    const applySort = (rooms) => {
        if (!sortBy) return rooms
        const copy = [...rooms]
        if (sortBy === 'low-high') return copy.sort((a, b) => a.pricePerNight - b.pricePerNight)
        if (sortBy === 'high-low') return copy.sort((a, b) => b.pricePerNight - a.pricePerNight)
        if (sortBy === 'newest') return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        return rooms
    }

    // compute filtered list (kept simple to avoid hook dependency complexity)
    const filteredRooms = (() => {
        let filtered = roomsDummyData.filter(item => {
            if (onlyFreeWifi && !item.amenities.includes('Free WiFi')) return false
            if (selectedTypes.length && !selectedTypes.includes(item.roomType)) return false
            if (selectedPriceRanges.length) {
                const matchesRange = selectedPriceRanges.some(prId => {
                    const range = priceRanges.find(r => r.id === prId)
                    if (!range) return false
                    return item.pricePerNight >= range.min && item.pricePerNight <= range.max
                })
                if (!matchesRange) return false
            }
            return true
        })

        return applySort(filtered)
    })()
 
  return (
    <div className='flex md:flex-row flex-col-reverse  justify-between mt-[100px] ml-[50px]   md:mt-[150px] md:ml-[130px] md:mr-[130px]'>
        <div className='flex flex-col w-[65%]'>
<h1 className='text-3xl font-extrabold '>Hotel Rooms
</h1>
<p className='text-gray-400  md:w-[80%] mt-4'>Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.</p>




<div className='flex flex-col pb-10 gap-10 '>
    {filteredRooms.map((item , index) =>(
        <div key={index} className='flex md:gap-15 items-center md:flex-row flex-col  '>
 
            <div className='flex  justify-between items-center w-[400px] h-[250px] mt-10 '>
                <Link to={`/rooms/${item._id}`}>
                    <img src={item.images[0]} className='ml-10 md:ml-0 w-full rounded-3xl object-cover object-center' alt="" />
                </Link>
            </div>

            <div className='mt-5'>
                <p className='text-gray-400 '>{item.hotel.city}</p>
                <Link to={`/rooms/${item._id}`}>

                    <h1 className='text-3xl font-bold my-2'>{item.hotel.name}</h1>
                </Link>

                <div className='flex items-center mb-3 '>
                    <span><img src={assets.starIconFilled} alt="" /></span>
                    <span><img src={assets.starIconFilled} alt="" /></span>
                    <span><img src={assets.starIconFilled} alt="" /></span>
                    <span><img src={assets.starIconFilled} alt="" /></span>
                    <span><img src={assets.starIconFilled} alt="" /></span>
                    <span className='font-bold ml-3'>200+ reviews</span>
                </div>
                <div className='flex items-center gap-1'>
                    <img src={assets.locationIcon} alt="" />
                    <p className='text-gray-600'>{item.hotel.address}</p>
                </div>
                <div className='flex gap-4 mt-4'>
                    {item.amenities.map((amenity , idx) =>(
                        <h3 className='py-2 px-3 text-[10px] bg-gray-200 rounded-2xl' key={idx}>{amenity}</h3>
                    ))}
                </div>
                <h2 className='text-2xl font-bold mt-4 '>${item.pricePerNight} <span className='font-light text-gray-400'>/night</span></h2>
            </div>

        </div>
    ))}

</div>
</div>




<div className='w-[320px] h-fit border border-gray-200 mb-10'>
    <div className='flex justify-between items-center p-4 border-b border-gray-200'>
        <h1 className='text-2xl font-bold'>Filters</h1>
                <p onClick={()=>setFilter(true)} className={`cursor-pointer md:hidden text-[20px] ${filter ===(false) ? 'block' : 'hidden'} text-gray-500`}> Show </p>
                <p onClick={()=>setFilter(false)} className={` cursor-pointer md:hidden text-[20px] ${filter ===(true) ? 'block' : 'hidden'} text-gray-500`}> Hide </p>
 
        <p className='hidden md:block text-[20px] text-gray-500'>  Clear</p>
    </div>
    <div className={`flex flex-col ${filter ===(false) ? 'hidden' : 'block'}  md:block h-[690px ]`}>
<div className='flex flex-col gap-4 p-5'>
    <h1 className='text-[20px]  '> popular filters
    </h1>
    <label className='flex items-center'>
        <input
            type="checkbox"
            className='mr-2'
            checked={onlyFreeWifi}
            onChange={e => setOnlyFreeWifi(e.target.checked)}
        />
        <span className='text-[14px] text-gray-500  '>Free WiFi only</span>
    </label>
    <label className='flex items-center' >
        <input
            type="checkbox"
            className='mr-2'
            onChange={() => toggleType('Single Bed')}
            checked={selectedTypes.includes('Single Bed')}
        />
        <span className='text-[14px] text-gray-500  '>Single Bed</span>
    </label>
    <label className='flex items-center'>
        <input
            type="checkbox"
            className='mr-2'
            onChange={() => toggleType('Luxury Room')}
            checked={selectedTypes.includes('Luxury Room')}
        />
        <span  className='text-[14px] text-gray-500  '>Luxury  Room</span>
    </label>
    <label className='flex items-center'>
        <input
            type="checkbox"
            className='mr-2'
            onChange={() => toggleType('Double Bed')}
            checked={selectedTypes.includes('Double Bed')}
        />
        <span  className='text-[14px] text-gray-500  '>Double Bed</span>
    </label>
    <label className='flex items-center'>
        <input
            type="checkbox"
            className='mr-2'
            onChange={() => toggleType('Family Suit')}
            checked={selectedTypes.includes('Family Suit')}
        />
        <span  className='text-[14px] text-gray-500  '>Family Suit</span>
    </label>
</div>
<div className='flex flex-col gap-4 p-5'>
    <h1 className='text-[20px]  '> Price Range
    </h1>
    {priceRanges.map(pr => (
        <label key={pr.id} className='flex items-center'>
            <input
                type="checkbox"
                className='mr-2'
                onChange={() => togglePriceRange(pr.id)}
                checked={selectedPriceRanges.includes(pr.id)}
            />
            <span className='text-[14px] text-gray-500  '>{pr.label}</span>
        </label>
    ))}
</div>
<div className='flex flex-col gap-4 p-5'>
    <h1 className='text-[20px]  '> Sort By
    </h1>
    <label className='flex items-center'>
        <input
            type="radio"
            name="sort"
            className='mr-2'
            value="low-high"
            checked={sortBy === 'low-high'}
            onChange={() => setSortBy('low-high')}
        />
        <span className='text-[14px] text-gray-500  '>Price Low to High</span>
    </label>
    <label className='flex items-center'>
        <input
            type="radio"
            name="sort"
            className='mr-2'
            value="high-low"
            checked={sortBy === 'high-low'}
            onChange={() => setSortBy('high-low')}
        />
        <span  className='text-[14px] text-gray-500  '>Price High to Low</span>
    </label>
    <label className='flex items-center'>
        <input
            type="radio"
            name="sort"
            className='mr-2'
            value="newest"
            checked={sortBy === 'newest'}
            onChange={() => setSortBy('newest')}
        />
        <span  className='text-[14px] text-gray-500  '>Newest First</span>
    </label>
    <button className='text-sm text-blue-600 mt-2' onClick={() => setSortBy(null)}>Clear sort</button>
     </div>
</div>






</div>












    </div>
  )
}

export default Rooms