'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import Loading from '@/public/assets/Loading'
import axiosInstance from '@/app/AuthAxios'

function page() {

  const [password , setPassword] = useState()
  const [newpassword , setNewPassword] = useState()
  const [passwordConfirm , setPasswordConfirm] = useState()

  const [loading, setLoading] = useState(false)

  const ResetHanlder=(e)=>{
    e.preventDefault()
    setLoading(true)

    axiosInstance.put(`api/password`, {password_confirmation : passwordConfirm , current_password : password , password : password}).then(res=>{
      setLoading(false)
    })
    .catch(e=>{
      setLoading(false)
    })
  }


  
  return (
    <div className=' flex h-screen items-center justify-center bg-black overflow-hidden'>


    
        <form onSubmit={ResetHanlder}  className='flex flex-col gap-8 bg-dark items-center max-md:w-[90%] md:w-[40%] rounded-2xl border-[1px] border-rose-800 md:p-16 max-md:p-7 py-16'>
        <h2>Change Password</h2>


        <div className='flex flex-col gap-3 w-full'> 

          <label className="flex gap-4 items-center" htmlFor="email">
            <p className="text-white">Old Password</p>
            {/* {loginError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{loginError.password&&loginError.password[0]}</motion.p>} */}
          </label>
            
            <input onChange={e=>setPassword(e.target.value)} type="password"/>
          </div>

          
            <div className='flex flex-col gap-3 w-full'> 

            <label className="flex gap-4 items-center" htmlFor="email">
              <p className="text-white">New Password</p>
              {/* {loginError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{loginError.password&&loginError.password[0]}</motion.p>} */}
            </label>
            
              <input onChange={e=>setNewPassword(e.target.value)} type="password"/>
            </div>


            <div className='flex flex-col gap-3 w-full'>

              <label className="flex gap-4 items-center" htmlFor="password">
                <p className="text-white">Password Comfirmation</p>
                {/* {loginError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{loginError.email&&loginError.email[0]}</motion.p>} */}
              </label>

              <input onChange={e=>setPasswordConfirm(e.target.value)} className='' type="password"/>
            </div>
            
      

            <div className="h-20 w-full flex items-center justify-center">
            {!loading ?
             <button className=' self-center px-8 p-3 rounded-full bg-gradient-to-bl from-pink-900 to-rose-800'>
                <p>Change Password</p>
             </button>
            :<Loading className="loaderLight self-center"/>   
          }
          </div>

          <Link href={'/password-forgot'} className='text-rose-800 self-center'><p>forgot password ?</p></Link>

            {/* {loginError&& loginError.error&&<p className='text-red-400'> Chick your email or password</p>} */}
        </form> 


        
    </div>
  )
}

export default page