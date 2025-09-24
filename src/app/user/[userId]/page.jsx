'use client'
import react from "react"
import Image from "next/image"
import PostBox from "@/Components/BoxPost"
import { IoIosArrowBack } from "react-icons/io"
import { useRouter } from "next/navigation" 
import { useState ,useEffect} from "react"
import Loading from "@/public/assets/Loading"
import axiosInstance from "@/app/AuthAxios"
import formatDate from "@/Components/DateFomatter"
import { IoPrismOutline } from "react-icons/io5"
import { MdPostAdd } from "react-icons/md"
import { BsFilePost, BsPostcard, BsPostcardFill } from "react-icons/bs"

function page({params}) {
  const router = useRouter()
  const [user , setUser] = useState()
  const [loading , setLoading] = useState()
  const [post , setPost] = useState()
  const [followState  ,setState ] = useState()

  useEffect(() =>
    getUserDate
  ,[])
  
  const getUserDate = async()=>{
    try{
      await axiosInstance.post('/api/user/'+params.userId).then(response => {setUser(response.data.user_info) , setState(response.data.user_info.follow_status)}).catch(e =>console.log(e))
    getUserPosts()
    }catch(e){
      return <h1>error</h1>
    }
  }

  const unfollow =async()=>{
    setState('')
    await axiosInstance.post('api/unfollow/'+user.id).then(res =>setState('follow'))
  }

  const follow =async()=>{
    setState('')
    await axiosInstance.post('api/follow/'+user.id).then(res => setState('following'))
  }

  
  const renderContent = () => {
    switch (followState){
      case 'followback':
         
        return <button className="w-[90%] p-3 rounded-full  border border-rose-600 text-rose-600" onClick={follow}><p>follow back</p></button>

      case 'follow':

        return <button className="w-[90%] p-3 rounded-full bg-gradient-to-bl from-pink-900 to-rose-800" onClick={follow}><p>follow</p></button>

      case 'following':                   

        return <button className="w-[90%] p-3 rounded-full  border-2 border-rose-700 text-rose-700" onClick={unfollow} ><p>following</p></button>

      default :
      return <button className="p-1 flex justify-center pr-4 pl-4 " ><Loading className="loaderLight m-3"/></button>
    }
}


console.log(user)
  // const post = [
  //   {
  //     id : 1 ,
  //     content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpadoloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.doloremque culpa, velcum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpadoloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.doloremque culpa, velcum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpadoloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam., velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.',
  //     user : {id: 12 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
  //     Image : '',
  //     likes : 41,
  //     comments : 812,
  //     favorits  : 34,
  //   },

  //   {
  //     id : 2 ,
  //     content : 'Test Image sit  perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.',
  //     Image : '/_next/static/media/wallpaperflare.2a2104a9.png',
  //     user : {id: 4 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
  //     likes : 41,
  //     comments : 812,
  //     favorits  : 34,
  //   }
  //   ,    {
  //     id : 3 ,
  //     content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.nisi perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.nisi perferendis voluptatum inventore accusamus doloremque culpa, velit est magni eligendi itaque nemo amet dolorem at ipsum? Repudiandae, totam.',
  //     user : {id: 5 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
  //     Image : "/_next/static/media/photo.3aefb636.jpg",
  //     likes : 41,
  //     comments : 812,
  //     favorits  : 34,
  //   }
  //   ,    {
  //     id : 4 ,
  //     content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi',
  //     Image : "/_next/static/media/photo.3aefb636.jpg",
  //     user : {id: 3 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
  //     likes : 41,
  //     comments : 812,
  //     favorits  : 34,
  //   }

  //   ,    {
  //     id : 5 ,
  //     content : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cum exercitationem nisi',
  //     Image : "/_next/static/media/wallpaperflare.2a2104a9.png",
  //     user : {id: 3 , name :'Shadi Alatwani' , username : '@shadialatwani',image : userImage},
  //     likes : 41,
  //     comments : 812,
  //     favorits  : 34,
  //   }
    
  // ]

  const getUserPosts = async()=>{
    await axiosInstance.post('/api/userposts/'+params.userId).then(response =>{ setPost(response.data.Posts); console.log(response.data.Posts)}).catch(e => console.log(e))
  }

  if(!user) return(<div className='flex w-screen h-screen items-center justify-center'><Loading className="loaderLight"/></div>)

    return (
    <div className="overflow-hidden">

    <button
      size={'60px'} 
      className='p-4 absolute'
      onClick={() => router.back()}
      >
      <IoIosArrowBack />
    </button>

    <div className=" md:hidden ">
      <div className="flex h-screen  m-auto items-center gap-12 ">
      <div className="flex flex-col gap-5 bg-gradient-to-br from-dark to-slate-800 items-center w-[90%] rounded-2xl border-[1px] border-rose-800 p-3 py-24 m-auto">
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
   
          <div className="flex   items-center justify-between  w-[70%]">
              <p>Follow {user.followings}</p> |
              <p>Followers {user.follower}</p> |
              <p>posts {post?post.length : '0'}</p>
            </div>

            
    <div className='flex items-start justify-center  w-full '>
        {renderContent()}
      </div>

          <p className="font-bold text-nowrap text-rose-800">joined at {formatDate(user.created_at)}</p>

  
      </div>

      </div>
    </div>
     
    <div className="flex flex-col items-center w-screen md:hidden ">
      {post&&

      post.length!=0 ? <div className="flex flex-col max-md:w-[90%] gap-10">

      {/*        
       <div style={{ direction: 'ltr' }} className='flex gap-3 w-full max-md:justify-center items-center sticky top-0 md:top-[-20px] z-30 pt-4 pb-4 bg-black'>
            <div className='rounded-full w-2 h-2 bg-teal-900'></div>
            <p>{user.name}'s posts</p>            
        </div> */}

        <div className="flex items-center justify-center gap-2 border-[1px] border-rose-500 m-auto w-[90%] bg-opacity-80 h-10 rounded-t-xl rounded-b-2xl">
          <BsPostcard color="rgb(225 ,29, 72)" /> <p className="text-rose-500">{user.name}'s posts</p>
        </div>
        {post.map(element => {
        return <PostBox 
           Comments ={element.Comments} 
           Favourites= {element.Favourites} 
           Liked = {element.Liked}
           Likes= {element.Likes}
           key={element.post.id}
           id={element.post.id}
           user={element.post.user}
           content={element.post.body}
           image={element.post.path}
         /> 
        }
      )}
   </div>
      : <p> there is no posts for this user</p>
      }
    </div>
    
    <div className="flex h-screen w-screen max-md:hidden">
      <div className="flex flex-col gap-4 h-screen basis-3/12 bg-dark items-center p-3">
        <div className=' border-[4px] border-rose-600  p-[3px] rounded-full h-fit mt-10'>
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
            <p className="font-bold text-nowrap">posts {post?post.length : '0'}</p>
          </div>
          
          <div className='flex items-start justify-center h-40 w-full'>
            {renderContent()}
          </div>
      </div>
      
      <div className="h-screen basis-9/12 bg-dark p-5">
        <div className=" h-full w-full rounded-2xl bg-black overflow-scroll p-4">
          <div className="flex flex-col items-center ">
            {post&&
              post.length!=0 ?
              post.map(element => {
              return <PostBox
                 Comments ={element.Comments} 
                 Favourites= {element.Favourites} 
                 Liked = {element.Liked}
                 Likes= {element.Likes}
                 key={element.post.id}
                 id={element.post.id}
                 user={element.post.user}
                 content={element.post.body}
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


  </div>
  )
}

export default page