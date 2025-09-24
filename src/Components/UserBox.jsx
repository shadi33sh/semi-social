'use client'
import Image from 'next/image'
import Link from 'next/link'
//border-[1px] border-pink-800
function UserBox({username,userImage , name ,id}) {
  return (
    <Link href={'/user/'+ id} className='p-2 w-[100%] flex  justify-start rounded-2xl duration-300 transition-all bg-dark hover:bg-pink-900 cursor-pointer'>
        <div className='flex items-center gap-3'>  
        <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[3px] rounded-full">
          <div className="bg-black rounded-full p-1">
            <Image
              src={process.env.NEXT_PUBLIC_API_URL + '/imgs/'+userImage} 
              alt=""
              width={90}
              height={90}
              className="w-9 h-9 rounded-full"
            />
          </div>
        </div>
        <div className='flex flex-col'>
          <p>{name}</p>
          <h6>{username}</h6>
        </div>
      </div>
    </Link>
  )
}

export default UserBox