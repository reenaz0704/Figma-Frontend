
import Articles from "./components/Articles"
import Collection from "./components/Collection"
import Events from "./components/Events"
import Footer from "./components/Footer"
import Grow from "./components/Grow"
import Icon from "./components/Icon"
import LandingPage from "./components/LandingPage"
import Map from "./components/Map"
import Navbar from "./components/Navbar"
import Slideshow from "./components/Slideshow"

import Video from "./components/Video"


function App() {
 

  return (<div className="w-[1920px]  h-fit rounded-[42px] bg-[#FFFBEB] font-Roboto">
   <Navbar/>
   <LandingPage/>
   <Icon/>
   <Collection/>
   <Video/>
 <Slideshow/>
  <Grow/>
  <Map/>
  <Articles/>
  <Events/>
  <Footer/>
  </div>
  )
}

export default App
