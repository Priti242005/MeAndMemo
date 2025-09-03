import React, { useEffect, useState } from 'react'
import style from'./Front.module.css'
import { Link } from 'react-router-dom'
import post from './post'
import Card from "../card/Card"
import logo from "../photos/logo.jpg"
import obj from "../photos/obj"

const Front = () => {
  const [code, setCode] = useState(0)
  useEffect(()=>{
      if(obj.email!="" && obj.password != ""){
        setCode(1)
      }
  },[obj])
  return (
    <>
      <nav>
      <ul>
        <li>
          <img src={logo} className={style.logo} alt="Logo" />
        </li>

        <li>
          <Link to="/" className={style.Link}>Home</Link>
        </li>

        <li>
          <Link to="/post" className={style.Link}>Post</Link>
        </li>

        <li>
          <Link to="/filters" className={style.Link}>Filters</Link>
        </li>

        <li>
          <input type="search" className={style.search} placeholder="Search..." />
        </li>

        <li>
          {code === 1 ? (
            "Profile"
          ) : (
            <Link to="/logIn" className={style.Link}>LogIn</Link>
          )}
        </li>
      </ul>
    </nav>
      <div className={style.post}>
            {
              post.map((ele)=>{
                return <Card post={ele}/>
              })
            }
      </div>
    </>
  )
}

export default Front