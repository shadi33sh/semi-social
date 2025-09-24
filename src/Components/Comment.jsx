'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { IoHeartSharp } from 'react-icons/io5'
import axiosInstance from '@/app/AuthAxios'
import formatDate from './DateFomatter'
import { useUser } from '@/app/Context/UserContext'
import { FiDelete } from 'react-icons/fi'
import { MdDelete } from 'react-icons/md'

export default function Comment({ comment = {}, user }) {
  const [isLike, setIsLike] = useState(comment?.isLike || false)
  const [likesNumber, setLikesNumber] = useState(comment?.Likes || 0)
  const [isExpanded, setIsExpanded] = useState(false)
  const [showReplyInput, setShowReplyInput] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [replies, setReplies] = useState(comment?.replies || []) 
  const [showReplies, setShowReplies] = useState(false) // New state to toggle replies
  const contentLimit = 200

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  const likeComment = async () => {
    try {
      if (isLike) {
        console.log("Dislike")
        await axiosInstance.post(`api/dislikecomment/${comment.id}`)
        setIsLike(false)
        setLikesNumber(prevLikes => prevLikes - 1)
      } else {
        console.log("Like")
        await axiosInstance.post(`api/likecomment/${comment.id}`)
        setIsLike(true)
        setLikesNumber(prevLikes => prevLikes + 1)
      }
    } catch (error) {
      console.error('Error adding like:', error)
    }
  }

  const fetchReplies = async () => {
    try {
      const response = await axiosInstance.post(`api/replays/${comment.id}`)
      if (response.data) {
        setReplies(response.data.replays[0])
        // console.log(response.data.replays)
      }
    } catch (error) {
      console.error('Error fetching replies:', error)
    }
  }

  const toggleReplies = () => {
    if (!showReplies) {
      fetchReplies()
    }
    setShowReplies(!showReplies)
  }

  const handleReplySubmit = async () => {
    if (!replyText.trim()) return

    try {
      const response = await axiosInstance.post(`api/replay/${comment.id}`, { body: replyText })
      if (response.data && response.data.body) {
        setReplies([...replies, response.data])
      }
      setReplyText('')
      setShowReplyInput(false)
    } catch (error) {
      console.error('Error posting reply:', error)
    }
  }


  const truncatedContent = comment?.body
    ? (!isExpanded && comment.body.length > contentLimit
        ? comment.body.substring(0, contentLimit) + '...'
        : comment.body)
    : '' 

  const linkifyText = (text) => {
    if (!text) return ''
    return text.replace(/(https?:\/\/[^\s]+)/g, (url) => {
      return `<a href="${url}" target="_blank" class="text-rose-500">${url}</a>`
    })
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: '-100px' }}
      transition={{ duration: 1.2 }}
      className='flex flex-col gap-4 p-5 bg-dark rounded-2xl'
    >
      <div className='flex items-center w-full justify-between'>
        <div className='flex items-center gap-3'> 
          <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[2px] rounded-full">
            <div className="bg-black rounded-full p-[2px]">
              {user?.image_path && (
                <Image
                  src={process.env.NEXT_PUBLIC_API_URL + '/imgs/' + user.image_path} 
                  width={30}
                  height={30}
                  className="w-5 h-5 rounded-full"
                  alt="User Avatar"
                />
              )}
            </div>
          </div>

          <div className='flex flex-col'>
            <p className='text-[10px] font-bold'>{user?.name || 'Unknown'}</p>
            <h6 className='text-[8px]'>{user?.user_name || 'Anonymous'}</h6>
          </div>
        </div>

        <h6 className='text-[9px] text-blue p-1 pl-3 pr-3 font-bold rounded-full h-fit'>
          {comment?.created_at ? formatDate(comment.created_at): 'N/A'}
        </h6>     
      </div>

      {/* Comment body with clickable links */}
      <div style={{direction:'rtl'}}>
        <h6 
          className='text-gray font-semibold' 
          dangerouslySetInnerHTML={{ __html: linkifyText(truncatedContent) }}
        ></h6>
        
        {comment?.body?.length > contentLimit && (
          <button className='text-blue pl-1' onClick={toggleExpanded}>
            <p className='text-[9px]'>{isExpanded ? 'Show Less' : 'Read more'}</p>
          </button>
        )}
      </div>

      <div className='flex gap-3'>
        {/* Like button */}
        <div 
          onClick={likeComment} 
          className={`p-1 w-fit flex items-center gap-[2px] justify-center rounded-full duration-150 cursor-pointer hover:text-rose-700 ${isLike && 'text-rose-700'}`} 
        >
          <IoHeartSharp size={'13px'} />
          <h5 className='text-[10px]'>{likesNumber}</h5>
        </div>

        {/* Reply button */}
        <button 
          className="text-[10px] text-blue hover:underline"
          onClick={() => setShowReplyInput(!showReplyInput)}
        >
          Reply
        </button>

        {/* Toggle Replies Button */}
        {replies&& (
          <button 
            className="text-[10px] text-blue hover:underline" 
            onClick={toggleReplies}
          >
            {showReplies ? "Hide Replies" : `View ${replies.length} Replies`}
          </button>
        )}
      </div>

      {/* Reply input field */}
      {showReplyInput && (
        <div className="flex flex-col gap-2">
          <textarea
            className="bg-gray-900 bg-black text-white p-2 rounded-md text-sm w-full placeholder:text-xs placeholder:font-semibold"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a reply..."
          />
          <button
            onClick={handleReplySubmit}
            className="bg-blue-500 w-fit text-xs font-semibold px-3 py-1 rounded-md hover:bg-blue-600"
          >
            Reply
          </button>
        </div>
      )}

{/* Render Replies when toggled */}
{showReplies && replies.length > 0 && (
  <div className="pl-5 border-l border-gray-700 mt-3 space-y-2">
    {replies.map((reply, index) => (
      <div key={index} className="flex gap-2 bg-black p-3 rounded-2xl">
        
        {/* Reply User Image */}
        {reply?.user?.image_path && (
          <Image
            src={process.env.NEXT_PUBLIC_API_URL + '/imgs/' + reply.user.image_path}
            width={25}
            height={25}
            className="w-6 h-6 rounded-full border border-gray-600"
            alt="Reply User Avatar"
          />
        )}

        {/* Reply Content */}
        <div className="flex flex-col w-full">
          
          {/* User Name & Timestamp */}
          <div className="flex justify-between items-center">
            <h6 className="text-xs font-semibold text-gray-300">
              {reply?.user?.name || "Unknown"}
            </h6>
            <div className="flex">
              {useUser().user.id==reply.user.id&&<button className='text-[12px] text-blue'> <MdDelete/> </button>}
              <p className="text-[9px] text-blue p-1 pl-3 pr-3 font-bold rounded-full h-fit">
               {reply?.created_at ?  formatDate(reply.created_at): '' }
              </p>
            </div>
          </div>

          {/* Reply Body */}
          <p className="text-xs text-gray-400">
            {reply.body}
          </p>

        </div>

      </div>
    ))}
  </div>
)}

    </motion.div>
  )
}
