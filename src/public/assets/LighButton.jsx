'use client'
import React from 'react'
function LighButton({ func , title }) {
  return (
    <button className='hover:scale-90 duration-300 transition-all p-3 pl-5 pr-5 rounded-full text-black bg-white'>
        <p className=''>{title}</p>
    </button>
  )
}

export default LighButton