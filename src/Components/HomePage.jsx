import React from 'react'
import img from './../public/Post.jpg'
import ShadiImage from './../public/photo.jpg'
import tarekImage from './../public/wallpaperflare.png'
import LighButton from '@/public/assets/LighButton'
import { FaCommentDots } from "react-icons/fa";
import { IoHeartSharp } from "react-icons/io5";
import Link from 'next/link'
import PostBox from './BoxPost'

function HomePage() {
  return (
    <div className='flex flex-col  justify-center items-center'>
      
        <main className="flex h-screen items-center gap-10 justify-center flex-col">
           <h1 className="w-[80%] text-center max-md:text-[58px] z-10">Stay Online With Your Friends</h1>
           <div className="relative w-fit">
              <div className='w-32 h-[22px] bg-green-500 rounded-full  blur-2xl'></div>
              <Link className="absolute top-[-50%] w-32 flex justify-center p-3 bg-white text-black rounded-full " href={'/Login'}> <p className="font-bold text-[10px]">Get Started</p> </Link>
           </div>
        </main>

        <div className='absolute top-[40%]'>
            <div className='floatingComment'>
             <div className=' p-[40px] bg-green-500 rounded-full blur-2xl'></div>
             <FaCommentDots size={"60px"} className='absolute top-3 left-3 text-green-400'/>
             </div>
            <div className='floatingHeart'>
             <div className=' p-[40px] bg-rose-500 rounded-full blur-2xl'></div>
            <IoHeartSharp size={"60px"} className='absolute top-3 left-3 text-pink-700 '/>
            </div>
        </div>
        
    </div>
  )
}

export default HomePage 