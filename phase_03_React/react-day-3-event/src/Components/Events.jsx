import React, { useState } from 'react'

const Events = () => {
  // useState => to initialise any values
  const [text,setText]=useState("")
  const handleClick=(name)=>{
    alert(`Welcome ${name}`)
  }
  const handleChange=(e)=>{
    console.log(e.target.value)
    setText(e.target.value)
  }

  return (
    <div>
        <button onClick={()=>handleClick("Aman")}>Greet Aman</button>
        <input type="text" placeholder='Enter name'
        onChange={handleChange} value={text}
        />
        <br />
        <h2>Text: {text}</h2>
    </div>
  )
}

export default Events