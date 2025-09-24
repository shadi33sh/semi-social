'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import React, { useState } from 'react'
import { MdEdit } from "react-icons/md"
import { FiTrash } from "react-icons/fi"
import axiosInstance from '@/app/AuthAxios'
import { FaCommentDots } from "react-icons/fa"
import { IoAddCircle, IoHeartSharp } from "react-icons/io5"

// Updated linkify function using non-capturing groups and interleaving matches
// Updated linkify function with red link color
const linkify = (text = '') => {
  const urlRegex = /(?:https?:\/\/|www\.)[^\s]+/g;
  const parts = text.split(urlRegex);
  const matches = text.match(urlRegex);
  
  if (!matches) {
    return text;
  }
  
  const result = [];
  
  for (let i = 0; i < parts.length; i++) {
    result.push(parts[i]);
    if (i < matches.length) {
      const match = matches[i];
      const url = match.startsWith("http") ? match : `http://${match}`;
      result.push(
        <a
          key={`link-${i}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-rose-500 hover:underline" // Changed color to red
        >
          {match}
        </a>
      );
    }
  }
  return result;
};


function PostBox({
  id,
  content,
  image,
  user,
  date,
  onImageClick,
  userTools,
  deleteAction,
  Liked,
  Favourites,
  Comments,
  Likes,
}) {
  const [isLike, setIsLike] = useState(Liked);
  const [likesNumber, setLikesNumber] = useState(Likes);
  const [favorateNumber, setFavirates] = useState(Favourites);
  const [isExpanded, setIsExpanded] = useState(false);
  const contentLimit = 700;

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  // Truncate content if needed.
  const truncatedContent =
    !isExpanded && content.length > contentLimit
      ? content.substring(0, contentLimit) + ' . . .'
      : content;

  // Process the content through the linkify function.
  const renderedContent = linkify(truncatedContent);

  const likespost = async () => {
    try {
      if (isLike) {
        console.log("disLike");
        await axiosInstance.delete(`api/dislikepost/${id}`).then((res) => {
          setIsLike(false);
          setLikesNumber((prevLikes) => prevLikes - 1);
          console.log(res);
        });
      } else {
        console.log("like");
        await axiosInstance.post(`api/addlike/${id}`).then((res) => {
          setIsLike(true);
          setLikesNumber((prevLikes) => prevLikes + 1);
          console.log(res);
        });
      }
    } catch (error) {
      console.error('Error adding like:', error);
    }
  };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: '-100px' }}
      transition={{ duration: 1.2 }}
      className="md:min-w-[600px] max-md:w-[90vw] rounded-3xl border-[1px] border-blackGray cursor-pointer h-auto duration-300 p-5 flex flex-col items-start gap-5"
    >
      <div className="flex justify-between w-full items-center">
        <Link href={'/user/' + user.id} className="flex items-center gap-3">
          <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[2px] rounded-full">
            <div className="bg-black rounded-full p-[3px]">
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
            <h6 className="font-medium">@ {user.user_name}</h6>
          </div>
        </Link>
        {userTools && (
          <div className="flex">
            <Link className="flex p-3" href={'post/edit/' + id}>
              <MdEdit className="w-5 h-5 opacity-60" />
            </Link>
            <div className="flex p-3 z-50" onClick={() => deleteAction({ id, content, image, user })}>
              <FiTrash className="w-4 h-4 opacity-60 text-red-500" />
            </div>
          </div>
        )}
      </div>
      <p>
        <Link href={'/posts/' + id}>{renderedContent}</Link>
        {content.length > contentLimit && (
          <button className="text-blue pl-1" onClick={toggleExpanded}>
            {isExpanded ? 'Show Less' : 'Read more'}
          </button>
        )}
      </p>
      {image && (
        <div className="w-full max-h-[500px] bg-cover rounded-3xl overflow-hidden">
          <Image
            src={process.env.NEXT_PUBLIC_API_URL + '/imgs/' + image}
            width={1100}
            height={1400}
            onClick={() => onImageClick(image)}
            className="relative"
          />
        </div>
      )}
      <div className="flex gap-6 p-1">
        <div
          className={`p-2 bg-dark h-7 flex items-center gap-2 justify-center rounded-full border-[1px] duration-150 ${
            !isLike && 'border-transparent'
          } hover:border-pink-800 hover:text-pink-700 shadow-sm hover:shadow-rose-900 ${
            isLike && 'border-pink-800 text-pink-700 shadow-sm shadow-rose-900'
          }`}
          onClick={likespost}
        >
          <button>
            <IoHeartSharp />
          </button>
          <h5>{likesNumber}</h5>
        </div>
        <div className="p-2 bg-dark h-7 flex items-center gap-2 justify-center rounded-full border-[1px] duration-150 border-transparent hover:border-teal-600 hover:text-teal-600 shadow-sm hover:shadow-teal-900">
          <button>
            <IoAddCircle />
          </button>
          <h5>{favorateNumber}</h5>
        </div>
        <div className="p-2 bg-dark h-7 flex items-center gap-2 justify-center rounded-full border-[1px] duration-150 border-transparent hover:border-green-500 hover:text-green-500 shadow-sm hover:shadow-green-700">
          <button>
            <FaCommentDots />
          </button>
          <h5>{Comments}</h5>
        </div>
      </div>
    </motion.div>
  );
}

export default PostBox;
