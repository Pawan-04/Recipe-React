import React from 'react'
import { nanoid } from 'nanoid'
import { useForm } from 'react-hook-form'
import { useContext } from 'react'
import { contextVar } from '../context/Wrapper.jsx'

const Create = () => {
  const {read, write} = useContext(contextVar)
  const {
    register,
    handleSubmit,
    reset
  } = useForm()

  function submiting(data) {
    data.id = nanoid()
    write([...read, data])
    reset()
  }



  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800">

      <form onSubmit={handleSubmit(submiting)}>

        <input
          {...register('image')}
          placeholder = "Enter Image Url"
          type="url" />
          <p>Error will show here</p>

        <input
          {...register('title')}
          placeholder='Recipe Title' 
          type='text'/>

          <textarea
          {...register("desc")} placeholder="//start from here"/>

          <textarea {...register('ingredients')} placeholder="Write ingridients"/>

          <textarea {...register('instruction')} placeholder="//Instructions"/>

          <input {...register('chef')} placeholder="Chef Name" type="text" />

          <select {...register('categories')} name="">
            <option value="cat-1">Categories1</option>
            <option value="cat-2">Categories2</option>
            <option value="cat-3">Categories3</option>
          </select>
          

        <button type="submit"
          className="w-full bg-blue-500 text-white py-2 mt-4 rounded-lg hover:bg-blue-600 transition">Submit</button>


      </form>
    </div>
  )
}

export default Create
