// import React from 'react' // Not needed with modern React
import ShowDetails from './ShowDetails.jsx';
import './App.css'
const name = "strangers Things";
const rating = 8;
const summary = "A thrilling series about a group of kids who uncover supernatural mysteries in their small town.";
let age = 19;
const canWatch = () => {
  if (age >= 18) return "available";
  else return "not available";
}
const App = () => {
  return (
    <>
      <ShowDetails name={name} rating={rating} summary={summary} canWatch={canWatch} />
      <ShowDetails name={name} rating={rating} summary={summary} canWatch={canWatch} />
    </>
  )
}
export default App;

