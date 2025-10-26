import React from 'react'

const Title = ({Title,subtitle,items}) => {
  return (
    <div className={`text-center flex flex-col items-center justify-center ${items ==="left" && "items-start text-left md:pl-24 md:items-start"} py-12 gap-4`}>
      <h1 className="text-3xl font-bold">{Title}</h1>
      <p className="text-gray-600 w-[490px]">{subtitle}</p>
    </div>
  )
}

export default Title
 