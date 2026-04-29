import React from 'react'
import Home from './pages/home'
import About from './pages/about'
import Login from './pages/login'
import Header from './components/header'
import Footer from './components/footer'
import Info from './pages/Info'
import Contacts from './pages/Contacts'
import Courses from './pages/Courses'
import Error from './components/Error'
import { Routes, Route } from 'react-router-dom'
import Callback from './pages/Callback'
import Ref from './pages/Ref'
import Prac from './pages/Prac'

const App = () => {
  return (
    <div>
      <Header />
      {/* <Footer /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login />} />
        <Route path='/info' element={<Info />} />
        <Route path='/contacts' element={<Contacts />} />
        <Route path='/courses/:mern' element={<Courses />} />
        <Route path='*' element={<Error />} />
      </Routes>  
      {/* <Callback /> */}
      {/* <Ref /> */}
      {/* <Prac /> */}
    </div>
  )
}

export default App
