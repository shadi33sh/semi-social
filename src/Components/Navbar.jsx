'use client'
import BorderButton from '@/public/assets/BorderButton'
import Image from 'next/image'
import Link from 'next/link'
import React, { useRef } from 'react'
import { FaBars } from 'react-icons/fa'
import userImage from './../public/photo.jpg'
import { useUser } from '@/Context/UserContext.js'
import axiosInstance from '@/app/AuthAxios'



function Navbar() {

  const nav = useRef()
  const overlay = useRef()
  const body = document.querySelector('body')
  const {user , logout} = useUser()

  const responsive = ()=>{  
    if(window.innerWidth < 960){
      if(overlay.current.style.display == 'none'){ 
        nav.current.style.right = '10%'
        overlay.current.style.display = 'block'
        body.style.overflow = 'hidden'
    }
    else{
        nav.current.style.right = '-80%'
        overlay.current.style.display = 'none'
        body.style.overflow = ''
    }
   }
  }

  return (
  <>
    <div ref={overlay} style={{display : 'none'}} className='fixed w top-0 w-[100vh] h-[100vh] z-50 backdrop-blur-[13px]'></div>
      <div className='fixed w-screen top-0 h-[90px] flex justify-center items-center z-50 backdrop-blur-sm'>
      <nav className='  flex w-[80%] justify-between items-center'>
        <h3>SemiSocial</h3>

        <div ref={nav} style={{right : '-80%'}} className='gap-7 flex justify-center duration-200 items-center max-md:absolute top-[100px] max-md:flex-col'>
        {!user?<>
          <Link href={'/Register'}><BorderButton title="Sign in"/></Link>
          <Link href={'/Login'}> <p>log in</p> </Link>
        </>:
        <>
          <div className='flex items-center gap-3'> 
            <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-teal-600 to-rose-800 p-[3px] rounded-full">
              <div className="bg-black rounded-full p-[4px]">
                <Image
                  src={user.image_path ? `${process.env.NEXT_PUBLIC_API_URL }/imgs/${user&&user.image_path}` : userImage} 
                  width={10}

                  height  ={10}
                  className="w-9 h-9 rounded-full" 
                  />
              </div>
            </div>
            
            <div className='flex flex-col'>
              <p>{user.name}</p>
            </div>
      </div>

      <button onClick={()=>logout()}>
        <p>logout</p>
      </button>
      </>
      } 
      <Link href={'/posts'}> <p>posts</p> </Link>
      </div>

        <button onClick={responsive} className='md:hidden'>
          <FaBars/>
        </button>
      </nav>
    </div>
  </>
  )
}

export default Navbar