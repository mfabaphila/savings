import { useState } from "react";
import "./login.css"

export default function Login({setIsLoggedIn}){
    const[username, setUsername] = useState("")
    const[password, setPassword] = useState("")
    const [loginError, setLoginError] =useState("")

    const loginUser =(e)=>{
e.preventDefault()
setLoginError("")
if(username==="phila" && password==="1234"){
    setIsLoggedIn(true)
}
else{
    setLoginError("Wrong Credentials, Please try again")
}
    }
    return(
        <>
        <form onSubmit={loginUser}>
<div className="login-page">
    <div className="hero-img">
        <img src="/happy.png"alt="hero-image"></img>
    </div>
    <div className="main">
        <h3>Welcome Back</h3>
        <h3>Login to your account</h3>

       
        <label htmlFor="username-input">Username</label>
        <input
        type="text"
        id="username"
        value={username}
        placeholder="Enter a Username"
        onChange={(e)=>setUsername(e.target.value)}
        required
        />

<label htmlFor="password-input">Password</label>
<input
  id="password-input"
  type="password"
  value={password}
  placeholder="Enter a Password"
  onChange={(e) => setPassword(e.target.value)}
  autoComplete="current-password"
  required
/>

<button id="loginBtn">Login</button>
 <p style={{color:"red"}}>{loginError}</p>
    </div>
</div>

        </form>
        </>
    )

}