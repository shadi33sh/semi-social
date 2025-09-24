import Image from 'next/image'
import React from 'react'

function SuggestedBox({user}) {
  return (
    <div className='w-fit h-fit flex flex-col p-4 gap-3 items-center  justify-center rounded-2xl border-[1px] border-gray border-opacity-40'>
        <div className="bg-black rounded-full p-[4px]">
            <Image
              src={process.env.NEXT_PUBLIC_API_URL + '/imgs/'+ user.image_path} 
              width={70}
              height={70}
              alt="" 
              className="w-9 h-9 rounded-full" 
            />
          </div>
          <h6>{user.name}</h6>
          <h6 className='text-[10px]'>@{user.user_name}</h6>

          <button className=' bg-white p-1 px-4 rounded-full text-black'><h6 className='text-[10px] font-semibold text-black'>follow</h6></button>
    </div>
  )
}

export default SuggestedBox