import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

//  ★  ☆
function App() {
  const [rating, setRating] = useState(["☆", "☆", "☆", "☆", "☆"])

  const AdjustRating = (stars) => {
    let newRating = []
    for(let i = 0; i < rating.length; i++)
    {
        if(stars > 0){
          newRating.push("★")
        }
        else {
          newRating.push("☆")
        }
        stars--;
        
    }
    setRating(newRating)
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        {rating.map((x, i) =>
          <div style={{ cursor: "pointer"}} onClick={() => {AdjustRating(i+1)}}>{x}</div>
        )}
      </header>
    </div>
  );
}

export default App;
