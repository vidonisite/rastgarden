import { useState } from "react";
import "./App.css";
import { Lottie } from "lottie-react";
import dogAnimation from "./assets/dogAnimation.json";
import { useAuth } from './context/AuthContext';
import LoginPage from "./LoginPage";
import BottomNav from "./BottomNav"
import Settings from "./Settings"

function App() {
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const { user, session, loading } = useAuth();
  if (loading) {
    return <p>Öppnar grinden till Rastgården...</p>
  }
  if (!user) {
    return <LoginPage />;
  }


  function openCheckIn() {
    isCheckInOpen ? setIsCheckInOpen(false) : setIsCheckInOpen(true);
  }
  return (
    <div className="appContainer" onClick={isCheckInOpen ? openCheckIn : undefined}>
      {activeTab == "home" ? (
        <>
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
        </>
      ) : (
        <Settings />
      )}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;