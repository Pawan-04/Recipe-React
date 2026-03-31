import React from 'react'
import { useContext } from 'react'
import {contextVar} from '../context/Wrapper.jsx'

const Recipes = () => {
  const{read} = useContext(contextVar)
  

  const arr = read.map((elem,i) => <div key={i}>{elem.title}</div>)
  return (
    <div>
      Recipes Page
      {arr}


    </div>
  )
}

export default Recipes
