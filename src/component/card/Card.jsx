import React from 'react'
import style from "./Card.module.css"

const Card = (props) => {
    console.log(props.post)
  return (
    <div id= {style.card}>
        <div id= {style.photo_container} >
            <img src={props.post.image} id= {style.photo}/> 
        </div>
        <div id= {style.thought}>
          <h3>{props.post.title}</h3>
          <h4>{props.post.type}</h4>
            <p>{props.post.content.slice(0,50)+"..."}</p>
        </div>
    </div>
  )
}

export default Card