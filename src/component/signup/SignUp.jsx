import React, { useState } from 'react'
import style from '../login/login.module.css'
import { Link, useNavigate } from 'react-router-dom';
import logo from "../photos/logo.jpg"
import logInPhoto from "../photos/logInPic.png"

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const changeUserName=(e)=>{
  
    setUserName(e.target.value)
}
const changeAge=(e)=>{
  
    setAge(e.target.value)
}
const changeGender=(e)=>{
  
    setGender(e.target.value)
}
  const changeEmail=(e)=>{
  
        setEmail(e.target.value)
  }

  const changePassword=(e)=>{
    setPassword(e.target.value)
}

const click= ()=>{
  if(email == "" || password== ""||gender == "" || age == "" || userName == ""){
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
                    <input type="text" placeholder='Enter User Name' onChange={changeUserName} value={userName}/>
                    <input type="text" placeholder='Enter Gender' onChange={changeGender} value={gender}/>
                    <input type="text" placeholder='Enter Age' onChange={changeAge} value={age}/>
                    <input type="text" placeholder='Enter Email' onChange={changeEmail} value={email}/>
                    <input type="password" placeholder='Enter Password' onChange={changePassword} value={password}/>
                </form>

            </div>
            <div id={style.backBox}>
              <button onClick={click}>SignUp</button>
            </div>

            <div>
                    <Link to= "/logIn"> Already have an Account? LogIn</Link>
            </div>
        </div>
        

    </div>
    </>
    
  )
}

export default SignUp