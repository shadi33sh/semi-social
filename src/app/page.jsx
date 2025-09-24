import HomePage from "@/Components/HomePage";
import Navbar from "@/Components/Navbar";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      <Navbar/>
      <HomePage/>
    </div>
  )
}