import React from 'react'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Recipes from './pages/Recipes.jsx'
import Create from './pages/Create.jsx'
import Navigation from './componenets/Navigation.jsx'
import MainRouting from './Routes/MainRouting.jsx'



const App = () => {
  return (
    <div className="bg-red-500 text-white p-5">
      <Navigation />
      <MainRouting/>
    </div>
  )
}

export default App
