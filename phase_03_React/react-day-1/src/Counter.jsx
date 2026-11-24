import { useState } from "react"
// Create One component NameChanger.jsx
// h1 => Welcome Name
// create button named as ChangeName , on clicking it ,will
// change name

function Counter(){
    const [count,setCount] = useState(0)

    const handleInc=()=>{
        setCount(count+1)
        console.log(count)
    }
    return (
       <>
        <h1>Count: {count} </h1>
        <button onClick={handleInc}>Increment</button>
        <button >Decrement</button>
       </> 
    )
}
export default Counter