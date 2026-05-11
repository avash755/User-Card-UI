import React from 'react'
import Cards from './elements/cards'

const App = () => {

  const profiles = [
     {
      userName: "asif_dev",
      position: "Senior Web Developer",
      following: 320,
      followers: 1200,
      img: "https://img.freepik.com/premium-photo/leaf-with-colorful-colors-it-sits-wooden-surface_806553-13362.jpg"
    },
    {
      userName: "maria_codes",
      position: "Frontend Engineer",
      following: 210,
      followers: 980,
      img: "https://wallpaperaccess.com/full/7228846.jpg"
    },
    {
      userName: "rahim_backend",
      position: "Backend Developer",
      following: 150,
      followers: 760,
      img: "https://wallpaperaccess.com/full/1138978.jpg"
    },
    {
      userName: "sadia_ui",
      position: "UI/UX Designer",
      following: 400,
      followers: 1500,
      img: "https://wallpaperaccess.com/full/1138984.jpg"
    },
    {
      userName: "tanvir_fullstack",
      position: "Full Stack Developer",
      following: 275,
      followers: 1100,
      img: "https://wallpaperaccess.com/full/1139013.jpg"
    }
  ];


  // color 

  const colors = ["#2790DC", "#ca2242", "#0d7c48", "#72428a", "#c58e21"];


  return (
    <div className='parent'>
      {
        profiles.map(function(elem, index){
          const color = colors[index % colors.length];

          return (
             < Cards key={index}
              userName = {elem.userName}
              position = {elem.position}
              followers = {elem.followers}
              following = {elem.following}
              colorCode = {color}
              profileImg = {elem.img}
            />
          );
        })
      }
      
    </div>
  )
}

export default App