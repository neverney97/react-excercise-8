import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import About from './components/About'
import Home from './components/Home'
import Product from './components/Product'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import Details from './components/details'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/about" element={<About />}/>
    <Route path="/product" element={<Product />}/>
    <Route path="/product/:id" element={<Details />}/>
    <Route path="/contact" element={<Contact />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App