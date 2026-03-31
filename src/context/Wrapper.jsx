import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const contextVar = createContext(null)
const Wrapper = (props) => {
    const[read,write] = useState([])
  return (
    <contextVar.Provider value ={{read,write}}>
        {props.children}
    </contextVar.Provider>
  )
}

export default Wrapper
