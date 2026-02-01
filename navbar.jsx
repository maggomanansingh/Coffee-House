// rafce : react arrow function shortcut 

import React from 'react'
import './navbar.css'
import {Link} from 'react-router-dom'

const navbar = ({logoText , color ,items }) => {
  return (
    <div className="navDiv">
        <div className="logo">
         <img  className='nav-img' src="public\96126602.png" alt="logo" /> {logoText}</div>
        <ul>
            {items.map((item,index)=>{
                return <Link className='nav-elements' to={`/${item}`.toLowerCase().replace("home", "")} key={index}><li >{item}</li></Link>
            })}
            
        </ul>
    </div>
  )
}

export default navbar