'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { useUser } from '@/Context/UserContext'
import Loading from '@/public/assets/Loading'
import { motion } from 'framer-motion'

function page() {
const { login, loading, error , loginError} = useUser()

  const [password , setPassword] = useState()
  const [username , setUserName] = useState()
  
  const imageHandler = ()=>{}
  
  const LoginHanlder = async (event)=>{ 
    event.preventDefault()
    await login(username,password)
  }
  
  
  return (
    <div className=' flex h-screen items-center justify-center bg-black overflow-hidden'>

      {/* <svg className="absolute w-[400px] -z-1 -top-56 left-56" version="1.1" id="Layer_1" x="0px" y="0px" viewBox="0 0 595.3 493.9" fill={'#da1c5c'}>
          <path d="M378.5,406.5c-1-43.4-34.2-79.7-75-75c-37.3,4.3-68.7,36.3-75,75c-5.7,35.4,18.6,45,75,75 C340.1,501,379.5,447.9,378.5,406.5z"/>
      </svg> */}
    
        <form onSubmit={LoginHanlder}  className='flex flex-col gap-8 bg-dark items-center max-md:w-[90%] md:w-[40%] rounded-2xl border-[1px] border-rose-800 md:p-16 max-md:p-7 py-16'>
        <h2>Login</h2>


            <div className='flex flex-col gap-3 w-full'>

              <label className="flex gap-4 items-center" htmlFor="email">
                <p className="text-white">Email</p>
                {loginError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{loginError.email&&loginError.email[0]}</motion.p>}
              </label>

              <input onChange={e=>setUserName(e.target.value)} className='' type="email"/>
            </div>
            
            <div className='flex flex-col gap-3 w-full'> 

              <label className="flex gap-4 items-center" htmlFor="email">
                <p className="text-white">Password</p>
                {loginError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{loginError.password&&loginError.password[0]}</motion.p>}
              </label>
              
                <input onChange={e=>setPassword(e.target.value)} type="password"/>
            </div>
            <div className="h-20 w-full flex items-center justify-center">
            {!loading ?
             <button className=' self-center px-8 p-3 rounded-full bg-gradient-to-bl from-pink-900 to-rose-800'>
                <p>login</p>
             </button>
            :<Loading className="loaderLight self-center"/>   
          }
          </div>
             <p className='self-center'>Dont have an account <Link href={'/Register'} className='text-rose-800'>click here</Link></p>

              <Link href={'/password-forgot'} className='text-rose-800 self-center'><p>forgot password ?</p></Link>


            {loginError&& loginError.error&&<p className='text-red-400'> Chick your email or password</p>}
        </form> 


        
    </div>
  )
}

export default page