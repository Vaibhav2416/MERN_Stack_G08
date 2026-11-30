import React from 'react'

const Students = () => {
  const names=["Neha","Kartik","Yash","Sanket"]  

  // map
//   const arr1=[1,2,3,4,5]
//   const arr2=arr1.map(el=>el*2) => [2,4,6,8,10]

  return (
    <div>
          {
            names.map((el)=>{
                return <div>
                    <h1>{el}</h1>
                </div>
            })
          }  
    </div>
  )
}

export default Students