import React from 'react'
import { useState } from "react";
import './Home.css'
import { Link } from 'react-router-dom'

const Home = () => {




  return (
    <>
      <section className={"home-section"}>
        <div className={"home-hero-div"}>
          <div className={"home-content-div"}>
            <h1 className={'home-h1'}>Having a Cup of Coffee</h1>
            <span className="home-back-span">
              <p >At The Daily Grind, we don’t just brew coffee; we craft moments. From the mist-covered highlands of Ethiopia to your favorite ceramic mug, our beans are ethically sourced, small-batch roasted, and delivered with passion The Daily Grind Official.</p>
              <p> Whether you’re chasing a bold morning wake-up call or a smooth, velvety afternoon escape, our Signature Roasts are designed to ignite your senses. Explore our curated selection of Single-Origin Beans and Brewing Essentials to elevate your home barista game.</p>
              <p>Stop settling for average. Join our Coffee Subscription today and wake up to the extraordinary.</p>
            </span>
          </div>
          <div className={"home-image-div"}>
            <img height={150} src='public\96126601.png' />
            <p className='img-para'>Ready to find your perfect pour?.</p>
            <div className={"home-button-div"}>
              <Link to={"/services"}><button className={""}>Order now</button></Link>
              <Link to={"/contact"}><button className={""}>Leave message</button></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home