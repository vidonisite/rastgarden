import { useState } from "react";
import "./App.css";
import { Lottie } from "lottie-react";
import dogAnimation from "./assets/dogAnimation.json";

function App() {
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  function openCheckIn() {
    isCheckInOpen ? setIsCheckInOpen(false) : setIsCheckInOpen(true);
  }
  return (
    <div className="appContainer" onClick={isCheckInOpen ? openCheckIn : ""}>
      <h1>Rastgården</h1>
      <div className="noDogsFound">
        <Lottie
          src={dogAnimation}
          loop={true}
          autoplay={true}
          style={{ width: 200, height: 200 }}
        />
        <p>Inga hundar är incheckade på rastgården just nu.</p>
      </div>
      <div className={`checkIn ${isCheckInOpen ? "open" : ""}`}>
        {!isCheckInOpen ? (
          <button className="checkInButton" onClick={openCheckIn}>
            +
          </button>
        ) : (
          <form onClick={(event) => event.stopPropagation()}>
            <h2>Checka in</h2>
            <button className="finalCheckInButton">Checka in</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;