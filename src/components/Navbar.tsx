import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="flex items-center p-4 gap-4">
        <Link 
          href="/" 
          className="px-6 py-3 bg-pink-400 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          Home
        </Link>
        <Link 
          href="/about"
          className="px-6 py-3 bg-slate-400 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          About me
        </Link>
        <Link 
          href="/contact"
          className="px-6 py-3 bg-yellow-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
        >
          Contact us
        </Link>
    </nav>
  )
}

export default Navbar
