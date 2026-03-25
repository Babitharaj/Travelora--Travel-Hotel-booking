import React from 'react'
import { Link } from 'react-router-dom'
import "./Header.css"
import logo from "../assets/images/Travel Pro Logo.png"

const Header = () => {
  return (
    <header className='fixed top-0  p-3 h-20 z-99 bg-white w-full '>
        <div className='grid grid-cols-2 gap-2 items-center mx-3'>
          <div className='logo'>
            <Link to={'/'}><img  src={logo} alt="logo" /></Link>
          </div>
          <nav className='md:flex justify-evenly items-center gap-2 hidden'>
            <ul className='flex justify-between items-center gap-2'>
              <li className='px-3 py-2'><Link to={'/'}>Home</Link></li>
            <li className='px-3 py-2'><Link to={'/resorts'}>Resorts</Link></li>
            <li className='px-3 py-2'><Link to={'#services'}>Services</Link></li>
            <li className='px-3 py-2'><Link to={'/contact'}>Contact</Link></li>
            </ul>
            <div>
              <Link to={'/auth'}><button className='btn-design px-3 py-2 bg-amber-600 text-md rounded-xl'>Login</button></Link>
            </div>
          </nav>
        </div>

    
    </header>
  )
}

export default Header