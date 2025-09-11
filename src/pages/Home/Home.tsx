// src/pages/Home/Home.jsx
 
import NavbarCom from '../../component/Navbar'  
import Hero from './Hero'

function Home() {
  return (
    // Updated structure to include NavbarCom inside the same container as Hero
    <header className="relative h-screen  bg-[url('/src/assets/heroImg.svg')]  bg-cover bg-center">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <NavbarCom />
      <Hero />
    </header>
  )
}

export default Home;
