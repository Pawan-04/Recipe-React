import React from 'react'
import { NavLink } from 'react-router-dom'
const Navigation = () => {
  return (
    <div className="bg-white shadow-md p-4 flex gap-6 justify-center">
  <NavLink 
    to="/" 
    className={({isActive}) => 
      isActive ? "text-blue-500 font-semibold" : "text-gray-700 hover:text-blue-400"
    }
  >
    Home
  </NavLink>

  <NavLink 
    to="/about" 
    className={({isActive}) => 
      isActive ? "text-blue-500 font-semibold" : "text-gray-700 hover:text-blue-400"
    }
  >
    About
  </NavLink>

  <NavLink 
    to="/recipes" 
    className={({isActive}) => 
      isActive ? "text-blue-500 font-semibold" : "text-gray-700 hover:text-blue-400"
    }
  >
    Recipes
  </NavLink>

  <NavLink 
    to="/create" 
    className={({isActive}) => 
      isActive ? "text-blue-500 font-semibold" : "text-gray-700 hover:text-blue-400"
    }
  >
    Create
  </NavLink>
</div>
  )
}

export default Navigation
