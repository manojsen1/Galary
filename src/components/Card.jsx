import React from 'react'

const Card = (props) => {
  return (
    <div className='p-2'> 
      <a href={props.elem.url} target='_blank'>
        <div className='h-60 w-50 overflow-hidden rounded-xl border-gray-500 border  hover:opacity-50 hover:scale-103 transition-all duration-200 hover:scale-110cursor-pointer'>
          <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />

        </div>
        <h2 className='font-bold text-lg'> {props.elem.auther} </h2>
      </a>
    </div>
  )
}

export default Card

