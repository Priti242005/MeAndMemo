import React, { useState } from 'react'
import style from './login.module.css'
import { Link, useNavigate } from 'react-router-dom';
import obj from "../photos/obj"
import logo from "../photos/logo.jpg"
import logInPhoto from "../photos/logInPic.png"

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  

  const changeEmail=(e)=>{
        setEmail(e.target.value)
        obj.email = email;
  }

  const changePassword=(e)=>{
    setPassword(e.target.value)
    obj.password = password;
    console.log("password is ")
    console.log(obj.password)
  }

  const click= ()=>{
      if(email == "" || password== ""){
        alert("All fields are required plz");
      }
      else{
        navigate("/")
      }
  }
  return (
    <>
    <div className={style.megaContainer}>
            <div> 
              <img src={logInPhoto} className={style.logInPhoto}/>
            </div>

            <div id={style.container}>
                  <h1>Me And Memo</h1>
                  <h3>Writers Scream On Papers,Not On Mortals!!</h3>
                  <div id= {style.circle}>
                    <img src={logo} className={style.logo}/>
                  </div>
                  <div id={style.box}>
                      <form>
                          <input type="text" placeholder='Enter Email' onChange={changeEmail} value={email}/>
                          <input type="password" placeholder='Enter Password' onChange={changePassword} value={password}/>
                      </form>

                  </div>
                  <div id={style.backBox}>
                    <button onClick={click}>Login</button>
                  </div>
                    
                  <div>
                          <Link to= "/SignUp"> Dont have an Account? SignUp</Link>
                  </div>
              </div>
      </div>

    </>
    
  )
}

export default Login