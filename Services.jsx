import React from 'react'
import { useState } from "react";
import './Services.css'
const Services = () => {
  const [text, setText] = useState("Hey Order the Coffee you want")
  const [isDiabetic, setisDiabetic] = useState("")
  const [additems, setadditems] = useState(false)
  const [additemss, setadditemss] = useState(false)
  const [additemssf, setadditemssf] = useState(false)
  // react for buttons and text

  const handClick1 = () => {
    setadditems(true)
    setadditemss(false)
    setadditemss(false)
    setText("Normal Coffee")
  }
  const handClick2 = () => {
    setadditemss(true)
    setadditems(false)
    setadditemssf(false)
    let ans = confirm("Are you want to add more sugar in ur coffee")
    if (ans === true) {
      setText("Normal Coffee with extra sugar")
    }
    else {
      setText("You cancel to add the coffee with extra Sugar")
    }
  }
  const handClick3 = () => {
    setadditemssf(true)
    setadditemss(false)
    setadditems(false)
    let ans = confirm("Are you want to remove sugar from ur coffee")
    if (ans === true) {
      setText("Normal Coffee without sugar")
    }
    else {
      setText("You cancel to add the coffee without Sugar")
    }

  }
  const handClick4 = () => {
    // setadditems(true)
    setText("Normal Coffee with extra milk")
  }
  const handClick5 = () => {
    // setadditems(true)
    setText("Extra Strong Coffee")
  }
  const handClick6 = () => {
    // setadditems(true)
    setText("Coffee With Extra Sugar and Extra Milk")
  }
  const handClick7 = () => {
    // setadditems(true)
    setText("Extra Strong Coffee With Extra Sugar")

  }
  const handClick8 = () => {
    // setadditems(true)
    setText("Coffee Without Sugar and Extra Milk")
  }
  const handClick9 = () => {
    // setadditems(true)
    setText("Extra Strong Coffee Without Sugar")
    if (handClick8) {
      setText("Extra Strong Coffee Without Sugar and Extra milk")
    }
  }



  return (
    <>
      <div className='whole-div'>


        <div className="diabatic-div">
          <h3>Are you Diabatic</h3>
          <button onClick={() => {
            let ans = confirm("Are you Diabatic")
            if (ans === true) {
              setisDiabetic(true)
            }
            else {
              setisDiabetic()
            }

          }}>Yes</button>

          <button onClick={() => {
            let ans = confirm("Are you Diabatic")
            if (ans === true) {
              setisDiabetic(false)
            }
            else {
              setisDiabetic()
            }
          }}>No</button>

        </div>
        <div className="order-div">
          <div className='text-div'>{text}</div>
          <div className='btn-div'>
            <button onClick={handClick1}>Buy Coffee </button>
            {/* {!isDiabetic && <button onClick={handClick2}>Buy Suggry Coffee</button>}
        <button onClick={handClick3}>Buy Sugarfree Coffee</button> */}

            {!isDiabetic ? <button onClick={handClick2}>Buy extra Sugar Coffee</button> : <button onClick={handClick3}>Buy Sugar-free Coffee</button>}
          </div>
          <div className="btn1-div">
            {additems ? <button onClick={handClick4}>Add extra Milk in Coffee</button> : ""}
            {additems ? <button onClick={handClick5}>Make Coffee extra strong</button> : ""}
            {additemss ? <button onClick={handClick6}>Add extra Milk in Coffee</button> : ""}
            {additemss ? <button onClick={handClick7}>Make Coffee extra strong</button> : ""}
            {additemssf ? <button onClick={handClick8}>Add extra Milk in Coffee</button> : ""}
            {additemssf ? <button onClick={handClick9}>Make Coffee extra strong</button> : ""}



          </div>
        </div>
      </div>
    </>
  )
}

export default Services