"use client"
import imagePost from "./../../public/Post.jpg"
import userImage from "./../../public/photo.jpg"
import { motion } from "framer-motion"
import UserBox from "@/Components/UserBox"
import PostBox from "@/Components/BoxPost"
import { HiOutlineX, HiRefresh } from "react-icons/hi"
import Image from "next/image"
import { useEffect, useState } from "react"
import { IoIosAdd } from "react-icons/io"
import InfinityLoading from "@/public/assets/InfinityLoading"
import Navmobile from "@/Components/Navmobile"
import axiosInstance from "../AuthAxios"
import { IoSearchSharp } from "react-icons/io5"
import Loading from "@/public/assets/Loading"
import Link from "next/link"
import { useRouter } from "next/navigation"
import SuggestedBox from "@/Components/SuggestedBox"

function page() {
  const [posts, setPosts] = useState()
  const [postsLength , setLength]  = useState(0)
  const [selectedImage, setSelectedImage] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const [overlay, setOverlay] = useState(false)
  const [search, setSearch] = useState(false)
  const [result, setResult] = useState()
  const [searchText, setSearchText] = useState()
  const [srshLoading, setSrchloading] = useState(false)
  const [folowing, setfolowing] = useState([])
  const [suddgesedUsers, setSuddgests] = useState([])
  const [lastpage, setLastPage] = useState(0)
  const [current, setCurrent] = useState(2)
  const [next , setNext] = useState([])
  const [isLoeadingMore , setisLoeadingMore ] = useState(false)


  useEffect(() => {
    const savedPage = localStorage.getItem("currentPage")
    const savedLastPage = localStorage.getItem("lastPage")
    
    if (savedPage) {
      setCurrent(parseInt(savedPage)) // Update state if needed
    }

    if (savedLastPage) {
      setLastPage(parseInt(savedLastPage)) // Restore lastPage
    }

    getPosts()
    getFollowing()
    getSudgestedUsers()
    
    setTimeout(() => {
      const storedPosts = JSON.parse(localStorage.getItem("posts"))
      if (storedPosts && storedPosts.length > 0) {
        const lastPost = storedPosts[storedPosts.length - 1]
        const lastPostElement = document.getElementById(lastPost.post.id)
        if (lastPostElement) {
          lastPostElement.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }
    }, 1000) 

    console.log(posts)

  }, [])
  

  const toggleSlidingWindow = () => {
    setOverlay(!overlay)
    setIsVisible(!isVisible)
  }
  
  const toggleSearch = () => {
    setSearch(!search)
    setOverlay(!overlay)
  }

  const handleImageClick = (image) => {
    setSelectedImage(image)
  }


  const closeOverlay = () => {
    setSelectedImage(null)
  }

  const getFollowing = async () => {
    await axiosInstance
      .post("/api/showfollowings")
      .then((res) => setfolowing(res.data.Followings))
  }

  const getSudgestedUsers = async () => {
    await axiosInstance.post("/api/suggestedUsers")
      .then((res) => setSuddgests(res.data.suggested_users))
  }

  const getPosts = async () => {
    const storedPosts = localStorage.getItem("posts")
    const storedLastPage = localStorage.getItem("lastPage")

        console.log(storedPosts)
    if (storedPosts) {
      console.log("local storage fecth")
      setPosts(JSON.parse(storedPosts))
      if (storedLastPage) {
        setLastPage(parseInt(storedLastPage)) // Restore lastPage
      }
      return
    }
  
    try {
      const res = await axiosInstance.post("/api/followingsposts", { page: 1 })
      console.log(res)
      setPosts(res.data.posts.data)
      setLastPage(res.data.posts.last_page)
  
      localStorage.setItem("posts", JSON.stringify(res.data.posts.data))
      localStorage.setItem("lastPage",res.data.posts.last_page)
    } catch (error) {
      console.error("Error fetching posts:", error)
    }
  }
  

  const loadMore = async () => {
    if (!isLoeadingMore && current < lastpage + 1) {
      console.log('paginate')
      setisLoeadingMore(true)
  
      await axiosInstance.post("api/followingsposts", { page: current }).then(res => {
        Object.values(res.data.posts.data).forEach(ele => {
          setPosts(prev => [...prev, ele])
        })
  
        localStorage.setItem("posts", JSON.stringify(posts)) // Update posts in local storage
        localStorage.setItem("currentPage", current + 1) // Save next page number in local storage
        
        setLastPage(res.data.posts.last_page)
        localStorage.setItem("lastPage", res.data.posts.last_page)
        
        setCurrent(prev => prev + 1)
        setLength(prev => prev + 2)
        
        setTimeout(() => setisLoeadingMore(false), 3000)
      })
    }
  }
  
  const searchAction = async () => {
    const searchText = event.target.value
    setSearchText(searchText)

    if (searchText.trim() === "") {
      setResult([])
      setSrchloading(false)
      return
    }

    setSrchloading(true)

    try {
      const response = await axiosInstance.post("/api/search", {
        name: searchText
      })
      setResult(response.data)
      console.log(response.data)
    } catch (error) {
      console.error("Error during search:", error)
    } finally {
      setSrchloading(false)
    }
  }


  const user = () => {
    return (
      <div className="flex items-center">
        <div className="relative flex items-center justify-center bg-gradient-to-br from-blue-500 from-pink-950 to-rose-800 p-[3px] rounded-full">
          <div className="bg-black rounded-full p-[1px]">
            <Image src={userImage} alt="" className="w-6 h-6 rounded-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!posts)
    return (
      <div className="flex w-screen h-screen items-center justify-center">
        <InfinityLoading />
      </div>
    )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* search logic */}
      {search && (
        <div className="fixed flex justify-center p-5 z-50 bg-black w-screen h-screen opacity-90">
          <div className='md:w-[70%] max-md:w-full'>
              <form action="" className="flex gap-4">
                <input
                  className="focus:border-none w-full placeholder:opacity-50 placeholder:text-xs "
                  type="text"
                  onChange={() => searchAction()}
                  placeholder="click for advanced search..."
                />
                <button>
                  <IoSearchSharp />
                </button>
                <button onClick={toggleSearch}>
                  <p>Cancel</p>
                </button>
              </form>
              <div className="scroll-hidden flex flex-col gap-4 w-full m-auto mt-8 h-screen overflow-scroll">
                {result &&
                  (result.length !== 0 ? (
                    result.map((element, index) => (
                      <Link href={"/user/" + element.id}>
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex p-3 flex-col gap-1 rounded-xl bg-blue bg-opacity-60"
                        >
                          <p>{element.name}</p>
                          <h6>@{element.user_name}</h6>
                        </motion.div>
                      </Link>
                    ))
                  ) : (
                    <p className="self-center text-[12px]">there are no users</p>
                  ))}
                {srshLoading && (
                  <Loading className="self-center loaderLight m-auto scale-50" />
                )}
              </div>
          </div>
        </div>
      )}

      {/* The Navigation Bar  */}

      <div className="flex h-[100vh] w-[100vw] max-md:h-screen overflow-hidden">
        {/* the folowers container */}

        <div
          id="Folowing"
          className="max-md:hidden flex p-4 flex-col gap-2 basis-1/4 overflow-scroll"
          style={{ direction: "rtl" }}
        >
          <div
            style={{ direction: "ltr" }}
            className="flex gap-3 sticky top-[-20px] z-30   pt-4 pb-4 bg-black"
          >
            {" "}
            <div className="rounded-full w-2 h-2 bg-pink-900"></div>
            <p>Folowers</p>
          </div>
          {folowing.map((element) => {
            return (
              <div className=" justify-self-start" style={{ direction: "ltr" }}>
                <UserBox
                  name={element.name}
                  username={element.user_name}
                  userImage={element.image_path}
                  id={element.id}
                />
              </div>
            )
          })}
        </div>

        {overlay && <div
            onClick={toggleSlidingWindow}
            className="absolute w-screen h-screen top-0 left-0 backdrop-blur-sm z-40 bg-white bg-opacity-20"
          ></div>
        }

        <motion.div
          className="fixed bottom-0 ml-[5vw] w-[90vw] bg-black h-[80vh] scroll-hidden overflow-y-scroll shadow-lg z-50 rounded-2xl "
          initial={{ y: "100%" }}
          animate={{ y: isVisible ? 0 : "100%" }}
          transition={{ duration: 0.5 }}
        >
          {/* bg-gradient-to-b from-black via-black */}

          <div className="flex items-center top-0 z-50 p-5 sticky  justify-between bg-black">
            <div className="flex items-center gap-3">
              <div className="rounded-full w-2 h-2 bg-pink-900"></div>
              <p>following users</p>
            </div>
            <button onClick={toggleSlidingWindow} className=" opacity-50">
              <HiOutlineX size={20} />
            </button>
          </div>

          <div
            id="Folowing"
            className="flex p-4 flex-col m-auto gap-2 basis-1/4 backdrop:blur-lg "
          >
            {folowing.map((element) => (
              <div key={element.id} style={{ direction: "ltr" }}>
                <UserBox
                  name={element.name}
                  username={element.user_name}
                  userImage={element.image_path}
                  id={element.id}
                />
              </div>
            ))}

      <p>users you may know</p>
          {suddgesedUsers.map((element) => {
            return (
              <div className=" justify-self-start" style={{ direction: "ltr" }}>
                <UserBox
                  name={element.name}
                  username={element.user_name}
                  userImage={element.image_path}
                  id={element.id}
                />
              </div>
            )
          })}

          </div>
        </motion.div>

        <Navmobile
          toggleSlidingWindow={toggleSlidingWindow}
          toggleSearch={toggleSearch}
        />

        <div className="flex basis-3/4 h-[100vh] md:justify-start">
          <div className="scroll-hidden flex md:p-4 flex-col max-md:items-center gap-5 md:basis-[90%] max-md:w-screen overflow-x-hidden overflow-y-scroll scroll-pt-[100px] backdrop:blur-lg max-md:pb-[100px]">
            <div
              style={{ direction: "ltr" }}
              className="flex gap-3 w-full max-md:justify-center items-center sticky top-0 md:top-[-20px] z-30 pt-4 pb-4 bg-black"
            >
              <div className="rounded-full w-2 h-2 bg-teal-900"></div>
              <p>New Posts</p>
            </div>
            {posts.map((element,index) => (
              <>
              <PostBox
                id={element.post.id}
                user={element.post.user}
                content={element.post.body}
                image={element.post.path}
                Comments={element.Commments}
                Favourites={element.Favourites}
                Liked={element.liked_by_user}
                Likes={element.Likes}
                onImageClick={() => handleImageClick(process.env.NEXT_PUBLIC_API_URL +'/imgs/'+element.post.path)}
              />
              {(index%4==0 && index>1)&&
              <div className='flex items-start gap-3'>
                {suddgesedUsers.map((element) => {
                  return (
                    <div className="" >
                      <SuggestedBox user={element}/>
                    </div>
                  )
          })}

              </div>
          
          }
              </>
            ))}

            <motion.div whileInView={()=>{loadMore()}} className="h-16 "></motion.div>

            {selectedImage && (
            <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-[7px] w-full h-full flex flex-col items-center justify-center z-50 p-10">
                <div className="relative w-full h-full">
                  <Image
                    src={selectedImage}
                    // width={400}
                    // height={400}
                    fill={true}
                    className="rounded-lg "
                  />
                </div>

                <button
                  onClick={closeOverlay}
                  className="fixed top-8 right-8  rounded-full p-2"
                >
                  <HiOutlineX size={30} />
                </button>
            </div>
          )}
        </div>
        </div>

          <div
            className="absolute max-md:hidden rounded-xl bg-dark right-0 h-[98vh] m-[1vh] w-fit">

            <div className="flex flex-col gap-3 p-2  items-center">
              <Link href={'my-profile'} className="rounded-2xl hover:bg-blue items-center justify-center">
                {user()}
              </Link>
              
              <button onClick={toggleSearch} className="p-2 flex items-center justify-center rounded-xl  text-white ">
                <IoSearchSharp/>
              </button>

              <Link href={'post/add'} className=" flex items-center justify-center rounded-xl  text-white ">
                <IoIosAdd size={"24px"} />
              </Link> 

              <button className="p-2 flex items-center justify-center rounded-xl  text-white ">
                <HiRefresh />
              </button>

            </div>
          </div>

      </div>
    </motion.div>
  )
}

export default page
