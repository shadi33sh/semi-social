'use client';
import { useState } from 'react';
import { HiPlus } from "react-icons/hi";
import { useUser } from '@/Context/UserContext';
import Loading from '@/public/assets/Loading';
import { motion } from 'framer-motion';
import { validateFormData } from '@/Components/ContentCheck';
import { useEffect } from 'react';
import echo from '@/echo'; 

      //if(checkImageNSFW(selectedImage)){
          //  alert('Please upload an image that meets the content restrictions.')
          //  return
          //}else{
          //}

function Register() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [ImageFile, setImage] = useState(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEamil] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const {register , error , loading , registerError , user} = useUser()

  // const user = {name : 'Shadi Alatwani' , user_name : 'shadialatwani' , image_path : "users/shadialatwani/profile.jpg"}


// useEffect(() => {
//   const channel = echo.private(`user.1`); // Replace with dynamic user ID
//   channel.listen('new-post', (data) => {
//     console.log('Real-time data:', data);
//   });
  
//   return () => {
//     echo.leave('user.1');
//   };
// }, []);






  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file)
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };

  // Generate username based on the name input
  const handleNameChange = (e) => {
    const inputName = e.target.value;
    setName(inputName);
    const generatedUsername = inputName.toLowerCase().replace(/\s+/g, ''); // Remove spaces
    setUsername(generatedUsername);
  };

  // Check if the passwords match
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleRepeatPasswordChange = (e) => {
    const repeatedPass = e.target.value;
    setRepeatPassword(repeatedPass);
    setTimeout(()=>setPasswordError(password !== repeatedPass) , 1000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

        const formData = new FormData()
        formData.append('name', name)
        formData.append('user_name', username)
        formData.append('email', email)
        formData.append('password', password)
        formData.append('password_confirmation', repeatPassword)
        if (ImageFile) {
          formData.append('image', ImageFile)
         }

        await validateFormData(formData) && await register(formData)
  }

  return (
    <div className="flex items-center justify-center py-16">
      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col gap-8 bg-dark items-center max-md:w-[90%] md:w-[40%] rounded-2xl py-7 border-[1px] border-rose-800 max-md:p-7 md:p-16"
      >

        <h2 className="text-white text-2xl font-bold text-center">Create an Account</h2>

        {/* Custom file input for avatar */}
        <div className="flex flex-col gap-3 self-center rounded-full bg-dark">
          <input
            type="file"
            id="fileInput"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
          <label
            htmlFor="fileInput"
            className={`rounded-full h-32 w-32 flex items-center justify-center cursor-pointer bg-blackGray overflow-hidden`}
            style={{
              backgroundImage: selectedImage ? `url(${selectedImage})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >

            {!selectedImage && <span className=""><p className='flex flex-col items-center gap-3 justify-center'><HiPlus /> add image</p></span>}
          </label>
          {registerError&&<p className="text-red-800 text-xs absolute">{registerError.image_path&&registerError.image_path[0]}</p>}

        </div>

        {/* Name input with username generation */}
        <div className='flex flex-col gap-3 w-full'>
          <label className="flex gap-4 items-center" htmlFor="name"> 
            <p className="text-white">Your Name</p>
          {registerError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{registerError.name&&registerError.name[0]}</motion.p>}
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={handleNameChange}
          />
        </div>

        <div className='flex flex-col gap-3 w-full'>
          <label className="flex gap-4 items-center" htmlFor="email">
            <p className="text-white">Email</p>
            {registerError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{registerError.email&&registerError.email[0]}</motion.p>}


          </label>
          <input
            type="email"
            id="emial"
            value={email}
            onChange={e=>setEamil(e.target.value)}
          />
        </div>


        {/* Generated Username */}
        <div className='flex flex-col gap-3 w-full'>
          <label className="flex gap-4 items-center" htmlFor="username">
            <p className="text-white">Username</p>
            {registerError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{registerError.user_name&&registerError.user_name[0]}</motion.p>}
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={e=>setUsername(e.target.value)}
          />
        </div>

        {/* Password input */}
        <div className='flex flex-col gap-3 w-full'>
          <label className="flex gap-4 items-center" htmlFor="password">
            <p className="text-white">Password</p>
            {registerError&&<motion.p  initial={{ opacity: 0 }} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">{registerError.password&&registerError.password[0]}</motion.p>}


          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordChange}
          />
        </div>

        {/* Repeat Password input with validation */}
        <div className='flex flex-col gap-3 w-full'>
          <label className="flex gap-4 items-center" htmlFor="repeatPassword">
            <p className="text-white">Repeat your password</p>
            {passwordError  &&<motion.p  initial={{ opacity: 0 }} animat={{opacity : 1}} whileInView={{ opacity:1.1  }} className="text-red-700 text-xs">password dose not match</motion.p>}

          </label>
          <input
            type="password"
            id="repeatPassword"
            value={repeatPassword}
            onChange={handleRepeatPasswordChange}
          />
        </div>

        <div className="h-20 w-full flex items-center justify-center">
            {!loading ?
             <button className=' self-center px-8 p-3 rounded-full bg-gradient-to-bl from-pink-900 to-rose-800'>
                <p>Register</p>
             </button>
            :<Loading className="loaderLight self-center"/>   
          }
          </div>
        {error&& <p className='text-red-700'>{error}</p>}

      </form>

    </div>
  );
}

export default Register;


