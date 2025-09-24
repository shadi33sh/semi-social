import React from 'react'
import { BsFillPostcardHeartFill } from "react-icons/bs";
import { RiUserFollowFill } from "react-icons/ri"
import Link from 'next/link';
import Image from 'next/image';
import Loading from '@/public/assets/Loading';
import profile from '@/public/Dummy Profile.svg'
import { useUser } from '@/Context/UserContext';

function Navmobile({toggleSearch, toggleSlidingWindow}) {
  const {user} = useUser()

  return (
    <div class="md:hidden fixed flex justify-evenly items-center z-30 w-[96vw] h-14  bottom-0 rounded-full m-[2vw] bg-dark">

        <div className="-translate-y-7 flex bg-pink-600 w-10 h-10 absolute -z-[10] blur-md"></div>

        {
          user?<Link href={"my-profile"} className='opacity-60 flex items-center gap-1 flex-col scale-75'>
          <div className="">
              <Image
                src={
                  user.image_path?process.env.NEXT_PUBLIC_API_URL + '/imgs/'+ user.image_path:profile} 
                width={40}
                height={40}
                alt="" 
                className="w-9 h-9 rounded-full" 
              />
            </div>
          <p className="">profile</p>
        </Link> : <Loading className='loaderLight'/>
        }

        <div className='flex  opacity-60 items-center gap-1 flex-col '>
          <button onClick={toggleSlidingWindow} className='flex rounded-full items-center justify-center'><RiUserFollowFill /></button>
          <p className="">following</p>
        </div>

        <Link href={'post/add'} className='flex items-center gap-1 flex-col -translate-y-3'>
          <button className='flex p-5 bg-pink-600 w-11 h-11 rounded-full items-center justify-center'><h3>+</h3></button>
          <p className="text-pink-600 opacity-80">create post</p>
        </Link>

        <Link href={'/posts'} className='flex  opacity-60 items-center gap-1 flex-col '>
          <button className='flex rounded-full items-center justify-center'><BsFillPostcardHeartFill /></button>
          <p className="">myposts</p>
        </Link>

        <div  className='flex opacity-60 items-center gap-1 flex-col scale-75 p-1'>
          <button onClick={toggleSearch} className='flex rounded-full items-center justify-center'><IoSearchSharp/></button>
          <p className="">search</p>
        </div>

    </div>
  )
}

export default Navmobile