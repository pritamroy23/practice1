import React from 'react'

import './App.css'
const name = "strangers Things";
const rating = 8;
const summary = "A thrilling series about a group of kids who uncover supernatural mysteries in their small town.";
let age =19;
const  canWatch = () => {
  if(age>=18) return "available";
  else return "not available";
}
const App = () => {
  return (
  <div className="top-left-container">
      <div>
        <img src="public/images/image.png" alt="image.png" />
      </div>
      <h2>Name: {name}</h2>
      <h3>Rating: {rating}</h3>
      <p>
        summary : {summary}
      </p>
      <button>{canWatch() }</button>
    </div>
  )
}
export default App;

