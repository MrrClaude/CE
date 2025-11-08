import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import Service from './pages/Service'
const App = () => {
  return (
    <>
      <nav>
        <Navbar/>
      </nav>
      <main>
        <Routes>
          <Route path='/' element={<Home/>}/>
          {/* <Route path='/about' element={<AboutUs/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/service' element={<Service/>}/> */}
        </Routes>
      </main>
      <footer>
        {/* <Footer/> */}
      </footer>
    </>
  )
}

export default App
