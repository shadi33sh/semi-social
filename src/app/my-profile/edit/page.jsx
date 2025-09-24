'use client'
import axiosInstance from '@/app/AuthAxios'
import { usePathname } from 'next/navigation'
import {React , useState} from 'react'
function page() {
  const [userData ,setUserData] = useState()  

  const GetUserData = ()=> {
    axiosInstance.get('api/auth/me').then(response => setUserData(response.data))
  }
  
  return (
    <div className="flex items-center justify-center">
      <form action="" className="flex flex-col items-center">

        <input type="name"/>
        <input type="name"/>
        <input type="name"/>

      </form>
    </div>
  )
}

export default page