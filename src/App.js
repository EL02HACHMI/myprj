import React from 'react'
import './index.css'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Products from './Components/Products'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Home/>
      <Products/>
      <Footer/>

    </div>
  )
}

export default App