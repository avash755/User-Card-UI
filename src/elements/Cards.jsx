import React from 'react'

const Cards = (props) => {
  return (
    <div>
        <div className="outerbox">
        <div className="innerbox">
          
          <div className="box1">

            <img src= {props.profileImg}/>

            <div className="innerBox1" style={{backgroundColor: props.colorCode}}>

            </div>
            <div className="innerBox2">
              <div className="innerUp">
                <h2 id='name' style={{color: props.colorCode}}> {props.userName} </h2>
              <p id='dep'>{props.position}</p>
              </div>
              
              <div className="innerDown">
                <div className="innerLeft">
                <h1>{props.followers}</h1>
                <h2 id='blue' style={{color: props.colorCode}}>Followers</h2>
                <button id='b1' style={{backgroundColor: props.colorCode}}>Follow</button>
              </div>

              <div className="innerRight">
                <h1>{props.following}</h1>
                <h2 id='blue' style={{color: props.colorCode}}>Following</h2>
                <button id='b2' style={{color: props.colorCode, borderColor: props.colorCode}}>Message</button>
              </div>
              </div>

            </div>
          </div>
          
          <div className="box2">
            <div className="oneOf5Box">
              <div className="inner1of5Box"></div>
            </div>
            <div className="twoOf5Box">
              <div className="inner2of5Box"></div>
            </div>
            <div className="threeOf5Box">
              <div className="inner3of5Box"></div>
            </div>
            <div className="fourOf5Box">
              <div className="inner4of5Box"></div>
            </div>
            <div className="fiveOf5Box">
              <div className="inner5of5Box"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cards