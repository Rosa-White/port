import React from 'react'
// import Login from '../pages/login'
import { Link, Links } from 'react-router-dom'

const Header = () => {
  return (
    // <div className='flex bg-blue-400 h-12 text-2xl justify-between p-2 items-center'>
    //   <div>Logo</div>
    //   <ul className='flex justify-center gap-8'>
    //     <li><Link to='/'>Home</Link></li>
    //     <li><Link to='/about'>About</Link></li>
    //     <li><Link to='/info'>Experience</Link></li>
    //     <li><Link to="/courses/mern">Skills</Link></li>
    //     <li><Link to='/contacts'>Contacts</Link></li>
    //   </ul>
    //   <div>
    //     <button><Link to='/login'><i class="ri-account-circle-fill"></i></Link></button>
    //   </div>
    // </div>

    // portfolio header

    <div>
      <ul className='flex justify-center gap-8 bg-black text-white font-bold text-2xl p-4'>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/info'>Skills</Link></li>
        <li><Link to='/contacts'>Contacts</Link></li>
      </ul>
    </div>
  )
}

export default Header
