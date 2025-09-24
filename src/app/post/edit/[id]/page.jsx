'use client'
import React, { useState, useEffect } from 'react'
import axiosInstance from '@/app/AuthAxios'
import Loading from '@/public/assets/Loading'
import userImage from '@/public/photo.jpg'
import Image from 'next/image'
import axios from 'axios'
import EmojiPicker from 'emoji-picker-react' // Import the emoji picker
import { CgSmile } from 'react-icons/cg'
import { validateFormData } from '@/Components/ContentCheck'

function Page({ params }) {
  const [file, setFile] = useState(null)
  const [text, setText] = useState('')
  const [image, setImage] = useState('')
  const [loading, setLoading] = useState(false)
  const [imageErr, setImgError] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)

  useEffect(() => {
    // Fetch the existing post data
    const fetchPostData = async () => {
      try {
        const response = await axiosInstance.post('/api/post/' + params.id).catch(e => console.log(e))
        const postData = response.data
        setText(postData.post.body)
        setFile(process.env.NEXT_PUBLIC_API_URL + '/imgs/' + postData.post.path)
      } catch (error) {
        console.error('Error fetching post data:', error)
      }
    }
    fetchPostData()
  }, [params.id])

  const handleTextChange = (event) => {
    setText(event.target.value)
  }

  const handleEmojiClick = (emojiData, event) => {
    // Append the selected emoji to the text area
    setText(prevText => prevText + emojiData.emoji)
    // Optionally, hide the emoji picker after selecting an emoji:
    // setShowEmojiPicker(false)
  }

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

  const handleSubmit = async (event) => {
    event.preventDefault()

    const formData = new FormData()
    formData.append('body', text)
    formData.append('_method', 'PUT')

    if (image) {
      formData.append('image', image)
    }
    if(await validateFormData(formData)){
      setLoading(true)
      try {
        const response = await axiosInstance.post('/api/updatepost/' + params.id, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        
      console.log('Post updated successfully:', response.data, response)
    } catch (e) {
      console.log('Error updating post:', e.response, e)
    } finally {
      setLoading(false)
    }
  }
  }

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center gap-10">
      <form onSubmit={handleSubmit} className="md:max-w-[600px] max-md:w-[90vw] w-[100%] rounded-3xl border-[1px] border-blue h-auto duration-300 p-7 flex flex-col gap-7">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[3px] rounded-full">
            <div className="bg-black rounded-full p-[4px]">
              <Image
                src={userImage}
                alt=""
                className="w-9 h-9 rounded-full"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <p>Shadi Alatwani</p>
            <h6>@shadialatwani</h6>
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center w-full justify-between relative">
          <textarea
            placeholder="type what on your mind"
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
                  {!imageErr
                    ? "add image +"
                    : <span className="text-red-600">the format is not supported</span>}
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
            <p>update your post</p>
          </button>
        )}
      </form>
    </div>
  )
}

export default Page
