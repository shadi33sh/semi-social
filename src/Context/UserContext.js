'use client'
import { createContext, useState, useContext, useEffect } from "react";
import axiosInstance from "../app/AuthAxios";
import nextConfig from "../../next.config.mjs";
import response from "next/server"
import axios from "axios";

// Create the UserContext
const UserContext = createContext();

// Create a provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null) // Initial user state is null
  const [loading, setLoading] = useState(false) // For handling the loading state
  const [error, setError] = useState(null) // For handling errors
  const [registerError , setRegisterError] = useState(null)
  const [loginError , setLoginError] = useState(null)

  const GetUser = async()=>{
    try{
      await axiosInstance.post('/api/auth/me').then(response=>setUser(response.data.user_info))
    }catch(e){
      console.error(e)
    }
  }

  useEffect(()=>{
    GetUser()
    localStorage.removeItem('posts')
    localStorage.setItem('currentPage' ,2)
    localStorage.setItem('lastPage' ,0)


  },[])

  const updateUser = (newUser) => setUser(newUser)
  
  //register logic
  
  const register = async (form) => {
    try{
      setLoading(true)  
        await axiosInstance.post("/api/auth/register", form , {
          headers: {
            'Content-Type': 'multipart/form-data'
          }

        }).then((res) =>{ console.log(res)}).catch(e=>{

          console.log(e)

          if(e.response){

            setRegisterError(e.response.data)

          }else{

            setError("check your internet connection")}

          })
        .then(login(form.get('email'),form.get('password'))).catch(e=>console.log(e))
        setLoading(false)     
    }

    catch(err){
        setError("Register Filed")
        setLoading(false)
    }
  }

  const login = async (email, password) => {
    setLoading(true) // Start loading
    setError(null) // Reset error state

    await axiosInstance.post("/api/auth/login", {email : email, password : password }).then(response=>{
      const userData = response.data; 
      const {access_token, user } = userData;
      localStorage.setItem("Semitoken", access_token);
      setUser(user)
      setLoading(false)
      console.log(response)
      window.location.href = '/'
    }
  )
  .catch(e=>{
        console.log(e)
        if(e.response){
          console.log(response)
          setLoginError(e.response.data)
          setError("check your internet connection")
        }else{
          setError("check your internet connection")}
        })
        setLoading(false)
  }


  const logout = async() => {
    await axiosInstance.post("/api/auth/logout")
    setUser(null);
    localStorage.removeItem("Semitoken");
  }

  return (
    <UserContext.Provider value={{ user, updateUser, login, logout, loading, error, register , GetUser , registerError ,loginError }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use the UserContext
export const useUser = () => useContext(UserContext);
