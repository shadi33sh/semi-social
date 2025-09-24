'use client'
import React, { useState } from 'react'
import Loading from '@/public/assets/Loading'
import Image from 'next/image'
import { useUser } from '@/Context/UserContext'
import EmojiPicker from 'emoji-picker-react'
import { CgSmile } from 'react-icons/cg'
import { validateFormData } from '@/Components/ContentCheck'
import axiosInstance from '@/app/AuthAxios'

function Page() {
  const [file, setFile] = useState(null)
  const [image, setImage] = useState(null)
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [imageErr, setImgError] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const { user } = useUser()

  const handleImageChange = (event) => {
    const file = event.target.files[0]
    setImage(file)

    if (file) {
      const fileType = file.type.split('/')[0]
      if (fileType !== 'image') {
        setImgError(true)
        setTimeout(() => setImgError(false), 3000)
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setFile(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTextChange = (event) => {
    setText(event.target.value)
  }

  const handleEmojiClick = (emojiData, event) => {
    // Append the selected emoji to the current text.
    setText((prevText) => prevText + emojiData.emoji)
    // Optionally hide the picker after selection:
    // setShowEmojiPicker(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append('body', text)
    if (file) {
      formData.append('image', image)
    }

    if(await validateFormData(formData)){
    setLoading(true)

      try {
        const response = await axiosInstance.post('/api/createpost', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        console.log('Form submitted successfully:', response)
      } catch (error) {
        console.error('Error submitting form:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  if (!user)
    return (
      <div className="flex w-screen h-screen items-center justify-center">
        <Loading className="loaderLight" />
      </div>
    )

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center gap-10">
      <form
        onSubmit={handleSubmit}
        className="md:max-w-[600px] max-md:w-[90vw] w-[100%] rounded-3xl border-[1px] border-blue cursor-pointer h-auto duration-300 p-7 flex flex-col gap-7"
      >
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[3px] rounded-full">
            <div className="bg-black rounded-full p-[4px]">
              <Image
                src={process.env.NEXT_PUBLIC_API_URL + '/imgs/' + user.image_path}
                width={70}
                height={70}
                alt=""
                className="w-9 h-9 rounded-full"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <p>{user.name}</p>
            <h6>@{user.user_name}</h6>
          </div>
        </div>

        <div className="flex flex-col gap-4 items-center w-full justify-between">
          <textarea
            placeholder="Type what’s on your mind"
            className="bg-black focus:outline-none h-[100px] resize-none rounded-lg w-11/12 p-4 placeholder:font-semibold placeholder:text-sm placeholder:opacity-25 font-bold text-sm"
            value={text}
            onChange={handleTextChange}
          ></textarea>

          <div className="relative self-end">
            <button
              type="button"
              className="text-xl"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              <CgSmile/>
            </button>
            {showEmojiPicker && (
              <div className="absolute right-0 top-10 z-50">
                <EmojiPicker theme='dark' onEmojiClick={handleEmojiClick} />
              </div>
            )}
          </div>

          <label
            className="relative bg-dark resize-none rounded-lg h-[300px] w-11/12 flex items-center justify-center cursor-pointer"
            style={{ backgroundImage: `url(${file})`, backgroundSize: 'cover' }}
          >
            <input
              type="file"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={handleImageChange}
            />
            {!file && (
              <span className="opacity-35">
                <p>
                  {!imageErr ? "add image +" : <span className="text-red-600">the format is not supported</span>}
                </p>
              </span>
            )}
          </label>

          {file && (
            <p className="p-3 cursor-wait" onClick={() => setFile(null)}>
              remove image
            </p>
          )}
        </div>

        {loading ? (
          <Loading className="loaderLight self-center" />
        ) : (
          <button
            type="submit"
            className="self-center hover:scale-90 w-fit pl-8 pr-8 duration-300 transition-all p-3 rounded-full text-black bg-white"
          >
            <p>create</p>
          </button>
        )}
      </form>
    </div>
  )
}

export default Page
