import './App.css';
import { useState } from 'react';

export default function MyApp() {

  function Profile({ name, className }) {
    return <h2 className={className}>Haloooo, aku {name} 😁😁</h2>;
  }

  return(
    <div>
      <Profile name="Zahrin" className='fontzahrin' />
      <MyButton />
    </div>
  )

  function MyButton() {
  const [countZahrin, setCountZahrin] = useState(0);
  const [countLoopy, setCountLoopy] = useState(0);

  function handleClickZahrin() {
    setCountZahrin(countZahrin + 1);
  }

  function handleClickLoopy() {
    setCountLoopy(countLoopy + 1);
  }

  function handleResetZahrin() {
    setCountZahrin(0);
  }

  function handleResetLoopy() {
    setCountLoopy(0);
  }

  let messageZahrin;
  if (countZahrin === 0) {
    messageZahrin = "Try to touch me 😏";
  } else if (countZahrin < 5) {
    messageZahrin = `You touch me ${countZahrin} times 🤭`;
  } else {
    messageZahrin = `Enough! ${countZahrin} times already 😵`;
  }

  let messageLoopy;
  if (countLoopy === 0) {
    messageLoopy = "Try to touch Loopy 😏";
  } else if (countLoopy < 5) {
    messageLoopy = `You touch Loopy ${countLoopy} times 🤭`;
  } else {
    messageLoopy = `Enough! ${countLoopy} times already 😵`;
  }

  return (
    <div className="cardContainer">
      
      <div className="card">
        <img
          className="imageloopy"
          src="src/images/zahrinpink.jpg"
          alt="Zahrin Savana"
          onClick={handleClickZahrin}
        />
        <div className="button">{messageZahrin}</div>
        <button 
          className="resetButton"
          onClick={handleResetZahrin}
        >
          Reset
        </button>
      </div>

      <div className="card">
        <img
          className="imageloopy"
          src="src/images/loopy.jpg"
          alt="Loopy"
          onClick={handleClickLoopy}
        />
        <div className="button">{messageLoopy}</div>
        <button 
          className="resetButton"
          onClick={handleResetLoopy}
        >
          Reset
        </button>
      </div>
    </div>
    );
  }

}