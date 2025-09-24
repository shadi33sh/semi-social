'use client'
import { useRouter } from 'next/navigation'
import React from 'react'
import { IoIosArrowBack } from "react-icons/io"
import Image from 'next/image'
import userImage from './../../../public/photo.jpg'
import { FaCommentDots, FaLess } from "react-icons/fa"
import image from './../../../public/wallpaperflare.png'
import { IoAddCircle, IoHeartSharp } from "react-icons/io5"
import { motion, useScroll } from 'framer-motion'
import Comment from '@/Components/Comment'
import { useState , useEffect } from 'react'
import Loading from '@/public/assets/Loading'
import axiosInstance from '@/app/AuthAxios'
import Link from 'next/link'
import { MdEdit } from 'react-icons/md'
import { FiTrash } from 'react-icons/fi'
import { CgSmile } from 'react-icons/cg'
import EmojiPicker from 'emoji-picker-react'
import LeoProfanity from 'leo-profanity'
import { containsBadWord } from '@/public/assets/AbuarChick'
import { validateFormData } from '@/Components/ContentCheck'

function Page({ params }) {

  const [post , setPost ] = useState('')
  const [user , setUser] = useState('')
  const [likesNumber , setLikesNumber] = useState('')
  const [commentsNumber , setcommentsNumber] = useState('')
  const [favorateNumber , setFavirates] = useState('')
  const [comment , setComment] = useState('')
  
  const [comments , setComments] = useState()
  const [comLoading , setLoading] = useState(false)
  const [isLike , setIsLike] = useState(false)
  const [total , setTotal] = useState(0)
  const [commentPageinate , setPaginate] = useState(1)
  const [loadingMore , setLoadingMore] = useState(false)
  const [lastpage , setLastPage] = useState(0)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)


  useEffect(() => {
    fetchPostData() 
    fetchComments()
    }, [])


    
  const handleEmojiClick = (emojiData, event) => {
    // Append the selected emoji to the text area
    setComment(prevText => prevText + emojiData.emoji)
    // Optionally, hide the emoji picker after selecting an emoji:
    // setShowEmojiPicker(false)
  }

  const fetchComments = async () => {
    try{
      await axiosInstance.post(`api/showcomments/${params.id}` , {page : 1}).then(res=>{
        setComments(res.data.data)
        setLastPage(res.data.last_page)
        setTotal(res.data.total)

      }).catch(e=>{
        console.log(e)
      })
    }catch(e){console.log(e)}
  }
  // load more comments by 2
  const loadMore = async () => {
    setLoadingMore(true)
    if(commentPageinate < lastpage+1)
    await axiosInstance.post(`api/showcomments/${params.id}` , {page : commentPageinate+1}).then(response =>{
      Object.values(response.data.data).map(ele => {setComments(perv => [...perv , ele])})
      setPaginate(perv=> perv+1)
    })
    
    setLoadingMore(false)
  }
  

  const addComment =async()=>{

    const formdata = new FormData()
    formdata.append('comment' , comment)

    if(validateFormData(formdata)){
      setLoading(true)
      await axiosInstance.post(`api/addcomment/${params.id}` , {body : comment}).then(res=>{
        setComments(perv => [res.data , ...perv])
        setComment('')
        setLoading(false)
      }).catch(e => {setLoading(false), console.log(e)})
    }

  }

  const fetchPostData = async () => {
    try {
      const response = await axiosInstance.post('/api/post/' + params.id);
      setPost(response.data.post)
      setUser(response.data.user)

      setLikesNumber(response.data.Likes)
      setcommentsNumber(response.data.Comments)
      setFavirates(response.data.Favourites)
      setIsLike(response.data.like)

    } catch (error) {
      console.log(error)
      // return(<div className='flex w-screen h-screen items-center justify-center'><h3>error while fetching data</h3></div>)
    } 
  }

  
  const likespost = async () => {
    try {
      if(isLike){
        console.log("disLike")
       await axiosInstance.delete(`api/dislikepost/${params.id}`).then(res =>{ 
          setIsLike(false)
          setLikesNumber(prevLikes => prevLikes - 1)
          console.log(res)
        })
      }else{
        console.log("like")
       await axiosInstance.post(`api/addlike/${params.id}`).then(res=>{
          setIsLike(true)
          setLikesNumber(prevLikes => prevLikes + 1)
          console.log(res)
        })
      }

    } catch (error) {
      console.error('Error adding like:', error);
    }
  }

//   const comments = [
//     {comment : '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//      {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Shadi Alatwani' , image : userImage , username : '@username'},
//      {name : 'Oday Alhalabi' , image : userImage , username : '@username'},
//     ]},
//     {comment : '  Lorem ipsum dolor sit ametLorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus? consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//      {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Shadi Alatwani' , image : userImage , username : '@username'},
//      {name : 'Shadi Alatwani' , image : userImage , username : '@username'},
//      {name : 'Oday Alhalabi' , image : userImage , username : '@username'},
//     ]},
//     {comment : '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nLorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?am ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//      user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//      likes:[
//       {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//       {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//       {name : 'Oday Alhalabi' , image : userImage , username : '@username'},
//      ]},
//      {comment : '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//      {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//     ]},
//     {comment : '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//     ]},
//     {comment : '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//      {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Shadi Alatwani' , image : userImage , username : '@username'},
//      {name : 'Oday Alhalabi' , image : userImage , username : '@username'},
//     ]},
//     {comment : '  Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem dignissimos numquam nihil consectetur repellendus illum a molestias. Necessitatibus asperiores libero quod, nam ullam nemo, quaerat eius recusandae tenetur odit voluptatibus?',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//      {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Shadi Alatwani' , image : userImage , username : '@username'},
//      {name : 'Oday Alhalabi' , image : userImage , username : '@username'},
//     ]},
//     {comment : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias laboriosam assumenda tempore voluptate quis cum deserunt architecto, maiores, sint hic error dolores eveniet dignissimos distinctio praesentium iste blanditiis sed quasi nam. Debitis nostrum fugit mollitia, minima nihil velit quam facere alias sunt ea necessitatibus optio. Reiciendis tempora, iste beatae iure ratione possimus. Enim porro aspernatur veritatis aut et odit cupiditate voluptatem, quasi voluptatibus nesciunt hic nemo, cumque quidem sed facilis tempore labore? Sunt consectetur neque temporibus eligendi, atque tempora consequatur suscipit veniam exercitationem non quaerat accusamus cupiditate fuga doloribus deleniti itaque sed possimus, ipsum architecto ut unde quod ex. Dolor. ',
//     user : {name : 'Tarek Asfour' , image : userImage , username : '@username'},
//     likes:[
//      {name : 'Tarek Asfour' , image : userImage , username : '@asfour'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Tarek Slaha' , image : userImage , username : '@username'},
//      {name : 'Shadi Alatwani' , image : userImage , username : '@username'},
//      {name : 'Oday Alhalabi' , image : userImage , username : '@username'},
//  ]}
// ]
  const router = useRouter()

  if(!post) return(<div className='flex w-screen h-screen items-center justify-center'><Loading className="loaderLight"/></div>)
  
  return (
    <>
  <div>
    <div className=' w-[100%] rounded-3xl h-auto duration-300  p-7 flex flex-col items-start gap-7'>
    <div className='flex justify-between w-full'>
      <div className='flex items-center gap-3 w-full'>

      <button 
        size={'60px'} 
        className='p-2'
        onClick={() => router.back()}
      >
      <IoIosArrowBack />
      </button>

        <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[3px] rounded-full">
          <div className="bg-black rounded-full p-[4px]">
            <Image 
              src={process.env.NEXT_PUBLIC_API_URL + '/imgs/'+ user.image_path}
              width={70}
              height={70}
              alt=""
              className="w-9 h-9 rounded-full" 
              />
          </div>
        </div>

        <div className='flex flex-col'>
          <p>{user.name}</p>
          <h6>@{user.user_name}</h6>
        </div>
   

      </div>
           
      <div className="flex  items-center relative left-0 justify-self-end">
        <Link className="flex p-3" href={'post/edit/'+ params.id}>  <MdEdit className="w-5 h-5 opacity-60"/> </Link>
        <div className="flex p-3 z-50">  <FiTrash className="w-4 h-4 opacity-60 text-red-500" /></div>
      </div>

      </div>      
      <p style={{lineHeight : '19px'}} className=''>
        {post.body}
      </p>

      <h6 className='text-[8px] pt-6 rounded-full h-fit'>{new Date(post.created_at).toUTCString()}</h6>     

      {image && ( 
        <div
          className='self-center w-auto max-h-[500px] bg-cover rounded-3xl overflow-hidden'
        >
        <Image
        src={process.env.NEXT_PUBLIC_API_URL +'/imgs/'+ post.path}
        width={800}
        height={800}
        className='relative'
        />
        </div>
      )}

      
      <div className='flex gap-6 p-1'>
        <div onClick={likespost} className={`p-2 bg-dark h-7 flex items-center gap-2 justify-center rounded-full border-[1px] duration-150 ${!isLike&&'border-transparent'} hover:border-pink-800 hover:text-pink-700 shadow-sm hover:shadow-rose-900 ${isLike&&'border-pink-800 text-pink-700 shadow-sm shadow-rose-900'}`}><button><IoHeartSharp /></button><h5>{likesNumber}</h5></div>
        <div className='p-2 bg-dark h-7 flex items-center gap-2 justify-center rounded-full border-[1px] duration-150 border-transparent hover:border-teal-600 hover:text-teal-600 shadow-sm hover:shadow-teal-900'><button><IoAddCircle /></button><h5>{favorateNumber}</h5></div>
        <div className='p-2 bg-dark h-7 flex items-center gap-2 justify-center rounded-full border-[1px] duration-150 border-transparent hover:border-green-500 hover:text-green-500 shadow-sm hover:shadow-green-700'><button><FaCommentDots /></button><h5>{commentsNumber}</h5></div>
      </div>
    </div>
  </div>

    <div className='flex flex-col gap-4 m-auto  justify-center p-7'>

    <div className='flex flex-col relative gap-5'>
      <textarea type="text" className='p-3 w-full h-fit bg-dark rounded-lg resize-none' value={comment} onChange={e=>setComment(e.target.value)}/>
      <div className="absolute top-2 right-2 self-end">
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
      <button className='bg-dark w-16 h-8 rounded-lg' onClick={addComment}>
        <p>{!comLoading?'add' : 'adding...'}</p>
      </button>
    </div>


    {comments?
        <div className='flex flex-col gap-6'>
        
          {comments.map(element => {
          element.comment.isLike = element.isLike
          element.comment.num_Replays =  element.num_Replays
          element.comment.tool = element.tool
          element.comment.Likes = element.Likes
          return  <>
                    <Comment comment={element.comment} user={element.comment.user}/> 
                  </> 
          })}
                    
          {(comments.length < total)?<button className='p-4' onClick={loadMore}>{!loadingMore ? <p>load more</p>  : <Loading className='loaderLight self-center m-auto' />}
          </button> : <p className='self-center'>no more comments</p>}
        </div>
          : <Loading className='loaderLight self-center'/>
        }
    </div>
  </>
  )
}

export default Page