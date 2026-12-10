import { useState } from 'react'

import Login from "./login"


export default function App() {
  const [count, setCount] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if(!isLoggedIn){
    return <Login setIsLoggedIn={setIsLoggedIn}/>
  }

  return (
    <>
     <h1>Main page</h1>
    </>
  )
}


