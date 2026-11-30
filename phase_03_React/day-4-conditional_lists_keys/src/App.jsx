import React from 'react'
import Dashboard from './Pages/Dashboard'
import LoginPage from './Pages/LoginPage'
import Students from './Pages/Students'
import TodoApplication from './Pages/TodoApplication'

const App = () => {
  // h1 tag 
  const age=17
  const isloggedIn=true
  // if(age>=18){
  //   return <h1>User is eligible to vote</h1>
  // }else{
  //   return <h1>User is not eligible to vote</h1>
  // }
  return (
    <div>
      {/* {
        isloggedIn ? 
        <Dashboard /> :
        <LoginPage />
      } */}
      {/* <Students /> */}
      
      <TodoApplication />
    </div>
  )
}

export default App