import React from 'react'
import './About.css'
const About = () => {
    return (
        <>

            <div className="hero-div-about">
                <h1>It All Started in a Kitchen</h1>
                <img height={200} id='Coffee-img-about' src="public\coffee-cup-wooden-table-with-gradient-photo-style.jpg" alt="coffee house img" />
            </div>
            <div className="story-div">
                <ul className='about-ul'>
                    <li className="about-li">The Spark Before Coffee house existed, there was just Ruchika Singh and a crazy idea. After spending years working in TCS , realized something was missing: a truly authentic coffee experience in Pune.</li>
                    <li className="about-li">The Journey In 2017, we took a leap of faith. We renovated an old shop on ShivaJi Marg, bought a refurbished espresso machine, and learned everything we could about the art of extraction. There were early mornings, late nights, and plenty of spills, but the dream of bringing people together over exceptional coffee kept us going.</li>
                    <li className="about-li">Where We Are Now Today, Coffee House has grown from a small passion project into a thriving team of coffee lovers. We are still learning, still tasting, and still striving to pour the perfect cup for you every single day.</li>

                </ul>

            </div>

        </>
    )
}

export default About