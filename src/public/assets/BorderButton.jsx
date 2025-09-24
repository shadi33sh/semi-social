'use client'
import React from 'react'
import './../../app/globals.css'
function BorderButton({func , title}) {
  return (
    <button className='hover:scale-90 duration-300 transition-all p-3 pl-5 pr-5 rounded-full border-2 '> 
        <p className=''>{title}</p>
    </button>
  )
}

export default BorderButton