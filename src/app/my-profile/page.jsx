'use client'
import react from "react"

import Image from "next/image"
import userImage from '@/public/photo.jpg'
import PostBox from "@/Components/BoxPost"
import { IoIosArrowBack } from "react-icons/io"
import { useRouter } from "next/navigation" 
import { useState ,useEffect} from "react"
import Loading from "@/public/assets/Loading"
import { FaDAndD, FaRegEdit } from "react-icons/fa"
import InfinityLoading from "@/public/assets/InfinityLoading"
import Link from "next/link"
import { motion, progress } from "framer-motion"
import axiosInstance from "../AuthAxios"
import { useUser } from "@/Context/UserContext"
import image from '@/public/photo.jpg'
import { IoAddCircle, IoAddOutline, IoAppsSharp } from "react-icons/io5"
import formatDate from "@/Components/DateFomatter"
import { BsPostcard, BsShieldLockFill } from "react-icons/bs"
import { RiEditBoxFill, RiEditFill } from "react-icons/ri"

function page() {

  const [deteleInfo , setDeleteInfo] = useState({})
  const [isVisible , setVisibleily] = useState(false)
  const [isLoading , setLoading] = useState(false)
  const [posts , setPosts ] = useState([])
  const {user} = useUser() 
  const router = useRouter()

  // const user = {name : 'Shadi Alatwani' , user_name : 'shadialatwani' , image_path : image}
  
  const GetMyPosts = async() =>{
    await axiosInstance.post('api/myposts').then(res=>{setPosts(res.data);console.log(res)})
  }
  useEffect(() =>{GetMyPosts()},[])

  const deleteWindow=(info)=>{
    setVisibleily(!isVisible)
    if(!info.id) setTimeout(()=>setDeleteInfo(info), 1000)
    else setDeleteInfo(info)
  }
  
  const deleteSumbition = ( id ) => {
    console.log(id)
    setLoading(true)
    try{
      axiosInstance.post('/api/delete/' + id).then(res=>{setData(res.data)}).catch(e=>setLoading(false))
    }catch(e) {
      setLoading(false)
    }
  }
  
  const postOff = [
    {
      id : 1 ,
      content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpadoloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.doloremque culpa, velcum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpadoloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.doloremque culpa, velcum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpadoloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam., velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.',
      user : {id: 12 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
      Image : '',
      likes : 41,
      comments : 812,
      Liked : false ,
      favorits  : 34,
    },

    {
      id : 2 ,
      content : 'Test Image sit  perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.',
      Image : '/_next/static/media/wallpaperflare.2a2104a9.png',
      user : {id: 4 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
      likes : 41,
      comments : 812,
      Liked : false ,
      favorits  : 34,
    }
    ,    {
      id : 3 ,
      content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.nisi perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.nisi perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.',
      user : {id: 5 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
      Image : "/_next/static/media/photo.3aefb636.jpg",
      likes : 41,
      comments : 812,
      Liked : false ,
      favorits  : 34,
    }
    ,    {
      id : 4 ,
      content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi',
      Image : "/_next/static/media/photo.3aefb636.jpg",
      user : {id: 3 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
      likes : 41,
      comments : 812,
      Liked : false ,
      favorits  : 34,
    }

    ,    {
      id : 5 ,
      content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi',
      Image : "/_next/static/media/wallpaperflare.2a2104a9.png",
      user : {id: 3 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
      likes : 41,
      comments : 812,
      Liked : false ,
      favorits  : 34,
    }
    
  ]

  if(!user) return(<div className='flex w-screen h-screen items-center justify-center'><InfinityLoading/></div>)

  return (
    <div className="overflow-hidden">
 
    <button
      size={'60px'} 
      className='p-7 absolute'
      onClick={() => router.back()}

    >
      <IoIosArrowBack />
    </button>

    
    <div className="flex flex-col items-center gap-16 justify-center w-screen h-screen md:hidden ">

    <div className="flex flex-col gap-5 bg-dark items-center w-[90%] rounded-2xl border-[1px] border-rose-800 p-3 py-16">
        <div className=' border-[4px] border-rose-600  p-[4px] rounded-full h-fit'>
            <div className="w-[120px] h-[120px] overflow-hidden relative rounded-full">
              <Image
                className=""
                src={`${process.env.NEXT_PUBLIC_API_URL}/imgs/${user.image_path}`}
                layout="fill"
                objectFit="cover"
                />
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
              <h2>{user.name}</h2>
              <h5 className='font-bold scale-125'>@ {user.user_name}</h5>
          </div>
          
          <div className="flex   items-center justify-between gap-3 ">
            <p className="font-bold text-nowrap">Follow {user.followings}</p> |
            <p className="font-bold text-nowrap">Followers {user.follower}</p> |
            <p className="font-bold text-nowrap">posts {posts?posts.length : '0'}</p>
          </div>

          <Link 
               href={'/post/add'}
               size={'60px'} 
               className='flex items-center h-10 hover:bg-rose-800 w-[80%] gap-3 p-4 bg-blackGray rounded-lg image-container'
             >
            <IoAddCircle/>
            <p className="text-bold">Add New Post</p >
          </Link>

          <Link 
               href={'/my-profile/edit'}
               size={'60px'} 
               className='flex items-center h-10 hover:bg-rose-800 w-[80%] gap-3 p-3 bg-blackGray rounded-lg'
             >
   <RiEditBoxFill/>
          <p>Edit Profile</p>
          </Link>

          <Link 
               href={'/my-profile/edit'}
               size={'60px'} 
               className='flex items-center h-10 hover:bg-rose-800 w-[80%] gap-3 p-3 bg-blackGray rounded-lg'
             >
            <BsShieldLockFill/>
          <p>Change Password</p>
          </Link>

          <p className="font-bold text-nowrap text-rose-800">joined at {formatDate(user.created_at)}</p>

  
      </div>

    </div>

    <div className="flex flex-col items-center w-screen md:hidden">
      
      <div className="flex flex-col md:w-[60vw] gap-10">

      {posts&&        
        posts.length!=0 ? <div className="flex flex-col md:w-full gap-10">
 
        <div className="flex items-center justify-center gap-2 border-[1px] border-rose-500 m-auto w-[90%] bg-opacity-80 h-10 rounded-t-xl rounded-b-2xl">
          <BsPostcard color="rgb(225 ,29, 72)" /> <p className="text-rose-500">{user.name}'s posts</p>
        </div>


        {posts.map(element => {
        return <PostBox
           id={element.post.id}
           Comments ={element.comments} 
           Favourites= {element.favourites} 
           Liked = {element.Liked}
           Likes= {element.likes}
           key={element.post.id}
           user={user}
           content={element.post.body}
           image={element.post.path}
           deleteAction={deleteWindow}
           userTools={true}
         /> 
        }
        )}
</div>
: <p> there is no posts for this user</p>
}
      </div>
    </div>

    <div className=" flex h-screen w-screen max-md:hidden">

    <div className="flex flex-col gap-4 h-screen basis-3/12 bg-dark items-center p-3">
        <div className=' border-[4px] border-rose-600  p-[4px] rounded-full h-fit mt-10'>
            <div className="w-[120px] h-[120px] overflow-hidden relative rounded-full">
              <Image
                className=""
                src={`${process.env.NEXT_PUBLIC_API_URL}/imgs/${user.image_path}`}
                layout="fill"
                objectFit="cover"
                />
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
              <h2>{user.name}</h2>
              <h5 className='font-bold scale-125'>@ {user.user_name}</h5>
          </div>
          
          <div className="flex   items-center justify-between gap-3 ">
            <p className="font-bold text-nowrap">Follow {user.followings}</p> |
            <p className="font-bold text-nowrap">Followers {user.follower}</p> |
            <p className="font-bold text-nowrap">posts {posts?posts.length : '0'}</p>
          </div>

          <Link 
               href={'/post/add'}
               size={'90px'} 
               className='flex items-center hover:bg-rose-800 w-[80%] gap-3 p-3 bg-blackGray rounded-lg image-container'
             >
            <IoAddCircle/>
            <p className="text-bold">Add New Post</p >
          </Link>

          <Link 
               href={'/my-profile/edit'}
               size={'60px'} 
               className='flex items-center hover:bg-rose-800 w-[80%] gap-3 p-3 bg-blackGray rounded-lg'
             >
            <RiEditBoxFill/>
          <p>Edit Profile</p>
          </Link>

          <Link 
               href={'/my-profile/edit'}
               size={'60px'} 
               className='flex items-center hover:bg-rose-800 w-[80%] gap-3 p-3 bg-blackGray rounded-lg'
             >
              <BsShieldLockFill/>
          <p>Change Password</p>
          </Link>
  
      </div>

      <div className="h-screen basis-9/12 bg-dark p-5">
        <div className=" h-full w-full rounded-2xl bg-black overflow-scroll p-4">
          <div className="flex flex-col items-center gap-4">
            {posts&&
              posts.length!=0 ?
              posts.map(element => {
              return <PostBox
                 Comments ={element.Comments} 
                 Favourites= {element.Favourites} 
                 Liked = {element.Liked}
                 Likes= {element.Likes}
                 key={element.post.id}
                 id={element.post.id}
                 user={user}
                 userTools={true}
                 content={element.post.body}
                 deleteAction={deleteWindow}
                 image={element.post.path}
               /> 
              }
            )
                 : <div className="h-screen flex items-center justify-center">
                    <h6 className="font-bold">there is no posts for this user</h6>
                 </div>
                 }
            </div>
        </div>
      </div>
    </div>
    
    {isVisible && <div onClick={deleteWindow} className="fixed w-screen h-screen bottom-0 left-0 backdrop-blur-sm z-30 bg-white bg-opacity-20"></div>}

    <motion.div
        className="h-[95vh] flex items-center flex-col  fixed bg-black bottom-4 ml-[5vw] w-[90vw] scroll-hidden overflow-y-scroll shadow-lg z-50 rounded-2xl"
        initial={{ y: '130%' }}
        animate={{ y: isVisible? 0 : '130%' }}
        transition={{ duration: 0.5 }}
        >
      
      {deteleInfo&& <>
      <div className='w-full scale-75 flex flex-col justify-center items-center'>
        <PostBox
        key={deteleInfo.id? deteleInfo.id : ''}
        id={deteleInfo.id? deteleInfo.id : ''}
        user={deteleInfo.user? deteleInfo.user : {id : ' ' , name : '' , username : ''}}
        content={deteleInfo.content? deteleInfo.content : ' '}
        image={deteleInfo.image? deteleInfo.image : ''}
        userTools={true}
       />
      </div>

      <div className=' flex flex-col items-center gap-3 p-5'>
        <p>Are you sure abour delete</p>
        <div className='flex gap-4'>
        {!isLoading?
        <><button onClick={()=>deleteWindow({})} ><p>cancel</p></button> <button onClick={()=>deleteSumbition(deteleInfo.id)} className='p-1 rounded bg-red-700'><p>delete</p></button></>
        :  <Loading className="loaderLight m-4"/>
      } 
        </div>
      </div>
      </>
      }
    </motion.div>
  </div>
  )
}

export default page