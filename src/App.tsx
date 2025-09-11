// src/App.jsx

import WhyPeopleLoveGymscanner from "./component/WhyPeopleLoveGymscanner" 
import Banner from "./pages/Home/Banner"
import Footer from "./pages/Home/Footer"
import Home from "./pages/Home/Home"
import HowGymscannerWorks from "./pages/WorksCard"

 
 

const App = () => {
  return (
    <>
      <Home/>
      <HowGymscannerWorks/>
      <WhyPeopleLoveGymscanner/>
      <Banner/>
      <Footer/>
    </>
  )
}

export default App
